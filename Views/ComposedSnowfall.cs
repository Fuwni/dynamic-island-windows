using System.Diagnostics;
using System.Numerics;
using System.Windows;
using DynamicIsland.Services;
using Windows.UI.Composition;
using Windows.UI.Composition.Desktop;
using WinColor = Windows.UI.Color;

namespace DynamicIsland.Views;

/// <summary>
/// The snowfall drawn by Windows' composition: each flake is a small soft dot (a crystal, a few thin lines) that DWM
/// draws on the graphics card, and moves too — every frame of the screen, on a path of sums handed over once
/// (<see cref="SnowSky.At"/>). Atoll does nothing for the snow to fall: it only looks, a few times a second, which
/// flakes have reached the island, and starts those again above the screen. (Moved by Atoll before 2.4.1, the snow
/// went 30 steps a second, 15 while the island moved, and each step was a batch of changes for DWM.)
/// The window has no surface of its own and lets clicks through.
/// </summary>
public sealed class ComposedSnowfall : ISnowfall
{
    private readonly SnowSky _sky = new();
    private readonly double _k;   // pixels per DIP
    private IntPtr _hwnd;
    private readonly DesktopWindowTarget _target;
    private readonly Compositor _c;
    private readonly ContainerVisual _root;
    private readonly ShapeVisual _crystals;
    private readonly CompositionBrush[] _soft;
    private readonly CompositionBrush _halo;
    private readonly CompositionGeometry[] _lines;
    private readonly CompositionColorBrush _stroke;
    // the snow's clock: 0 → Period seconds, over and over; every flake's path reads it
    private readonly CompositionPropertySet _clock;
    private readonly ScalarKeyFrameAnimation _tick;
    private readonly ExpressionAnimation _dotPath, _crystalPath, _crystalTurn;
    private long _clockFrom;   // when the clock was started (Stopwatch); 0: stopped
    private double _span, _wrap;
    private readonly List<SpriteVisual> _dots = [];
    private readonly List<int> _dotBorn = [];
    private readonly Dictionary<int, CompositionContainerShape> _crystalShapes = [];
    private bool _hideFromCapture;

    public Rect Monitor { get; private set; }
    public double Density { get; set; } = 1;
    public Func<Point, double, bool>? Land { get; set; }
    public Rect Island { get; set; } = Rect.Empty;
    public IntPtr Handle => _hwnd;
    public bool IsVisible => _hwnd != IntPtr.Zero && Native.IsWindowVisible(_hwnd);
    public event EventHandler? Closed;

    /// <summary>Only to see which flakes reached the island: 20 looks a second (a flake falls 1 to 4 DIP between them).</summary>
    public int FrameMs => 50;

    // where a flake is across and down at the clock's time (the sum of SnowSky.At, in the compositor's words)
    private const string X = "Mod(x0 + Floor((y0 + vy * c.T) / span) * shift + dw * (-a1 * Cos(w1 * c.T) - a2 * Cos(w2 * c.T + 1.3)) + sway * Sin(sw * c.T + ph), wrap) - side";
    private const string Y = "Mod(y0 + vy * c.T, span) - above";

    /// <summary>The snowfall on Windows' composition, or null where it can't be had (then the old window is used).</summary>
    public static ComposedSnowfall? TryCreate(Rect monitor, double pixelsPerDip)
    {
        if (Composition.Compositor is not { } compositor) return null;
        IntPtr hwnd = IntPtr.Zero;
        try
        {
            // no surface of its own (only composition draws in it); layered + transparent: clicks pass through
            hwnd = Native.CreateWindowEx(Native.WS_EX_NOREDIRECTIONBITMAP | Native.WS_EX_LAYERED | Native.WS_EX_TRANSPARENT | Native.WS_EX_TOOLWINDOW | Native.WS_EX_NOACTIVATE,
                "Static", "Atoll snow", Native.WS_POPUP, 0, 0, 1, 1, IntPtr.Zero, IntPtr.Zero, Native.GetModuleHandle(null), IntPtr.Zero);
            if (hwnd == IntPtr.Zero) { Log.Write("snowfall: no window for composition"); return null; }
            Native.SetLayeredWindowAttributes(hwnd, 0, 255, Native.LWA_ALPHA);
            if (Composition.TargetFor(hwnd, topmost: false) is not { } target) { Native.DestroyWindow(hwnd); return null; }
            return new ComposedSnowfall(hwnd, target, compositor, monitor, pixelsPerDip);
        }
        catch (Exception e)
        {
            Log.Write("snowfall: composition failed (" + e.GetType().Name + ": " + e.Message + "), drawn the old way");
            if (hwnd != IntPtr.Zero) Native.DestroyWindow(hwnd);
            return null;
        }
    }

    private ComposedSnowfall(IntPtr hwnd, DesktopWindowTarget target, Compositor c, Rect monitor, double k)
    {
        _hwnd = hwnd;
        _target = target;
        _c = c;
        _k = k;
        _root = c.CreateContainerVisual();
        target.Root = _root;
        _crystals = c.CreateShapeVisual();
        _root.Children.InsertAtTop(_crystals);
        // the same soft dots as before, fainter the further away; a softer glow behind each crystal
        _soft = [Soft(0x70), Soft(0xB0), Soft(0xF0)];
        _halo = Soft(0x55);
        _stroke = c.CreateColorBrush(WinColor.FromArgb(0xF2, 0xFF, 0xFF, 0xFF));
        _lines = CrystalLines().Select(l =>
        {
            var g = c.CreateLineGeometry();
            g.Start = new Vector2((float)l.A.X, (float)l.A.Y);
            g.End = new Vector2((float)l.B.X, (float)l.B.Y);
            return (CompositionGeometry)g;
        }).ToArray();

        _clock = c.CreatePropertySet();
        _clock.InsertScalar("T", 0);
        _tick = c.CreateScalarKeyFrameAnimation();
        var linear = c.CreateLinearEasingFunction();
        _tick.InsertKeyFrame(0, 0, linear);
        _tick.InsertKeyFrame(1, (float)SnowSky.Period, linear);
        _tick.Duration = TimeSpan.FromSeconds(SnowSky.Period);
        _tick.IterationBehavior = AnimationIterationBehavior.Forever;
        _dotPath = c.CreateExpressionAnimation($"Vector3(({X} - r) * k, ({Y} - r) * k, 0)");
        _crystalPath = c.CreateExpressionAnimation($"Vector2(({X}) * k, ({Y}) * k)");
        _crystalTurn = c.CreateExpressionAnimation("s0 + spin * c.T");
        foreach (var e in new[] { _dotPath, _crystalPath, _crystalTurn })
        {
            e.SetReferenceParameter("c", _clock);
            e.SetScalarParameter("k", (float)k);
            e.SetScalarParameter("side", (float)SnowSky.Side);
            e.SetScalarParameter("above", (float)SnowSky.Above);
            e.SetScalarParameter("a1", (float)SnowSky.WindA1);
            e.SetScalarParameter("a2", (float)SnowSky.WindA2);
            e.SetScalarParameter("w1", (float)SnowSky.WindW1);
            e.SetScalarParameter("w2", (float)SnowSky.WindW2);
        }
        _crystalTurn.SetScalarParameter("spin", (float)SnowSky.SpinW);
        MoveTo(monitor);
    }

    private CompositionBrush Soft(byte a)
    {
        var b = _c.CreateRadialGradientBrush();
        b.ColorStops.Add(_c.CreateColorGradientStop(0, WinColor.FromArgb(a, 0xFF, 0xFF, 0xFF)));
        b.ColorStops.Add(_c.CreateColorGradientStop(0.45f, WinColor.FromArgb((byte)(a * 0.75), 0xF2, 0xF7, 0xFF)));
        b.ColorStops.Add(_c.CreateColorGradientStop(1, WinColor.FromArgb(0, 0xE8, 0xF1, 0xFF)));
        return b;
    }

    /// <summary>A six-pointed crystal on a unit circle: each arm with two little branches (pairs of points to join).</summary>
    public static IEnumerable<(Point A, Point B)> CrystalLines()
    {
        for (int i = 0; i < 6; i++)
        {
            double a = i * Math.PI / 3;
            System.Windows.Vector d = new(Math.Cos(a), Math.Sin(a)), n = new(-d.Y, d.X);
            yield return (new Point(0, 0), (Point)d);
            var b = (Point)(d * 0.55);
            yield return (b + n * 0.28 + d * 0.18, b);
            yield return (b, b - n * 0.28 + d * 0.18);
        }
    }

    public bool HideFromCapture
    {
        get => _hideFromCapture;
        set
        {
            _hideFromCapture = value;
            if (_hwnd != IntPtr.Zero) Native.SetWindowDisplayAffinity(_hwnd, value ? Native.WDA_EXCLUDEFROMCAPTURE : 0);
        }
    }

    public void Show()
    {
        if (_hwnd == IntPtr.Zero) return;
        Native.ShowWindow(_hwnd, 4);   // SW_SHOWNOACTIVATE
        if (_clockFrom != 0) return;
        _clock.StartAnimation("T", _tick);
        _clockFrom = Stopwatch.GetTimestamp();
    }

    /// <summary>Hidden (a program over the whole screen, a game): the clock stops, nothing is moved for nobody.</summary>
    public void Hide()
    {
        if (_hwnd == IntPtr.Zero || !Native.IsWindowVisible(_hwnd)) return;
        Native.ShowWindow(_hwnd, 0);
        _clock.StopAnimation("T");
        _clockFrom = 0;
    }

    public void Close()
    {
        if (_hwnd == IntPtr.Zero) return;
        Native.DestroyWindow(_hwnd);
        _hwnd = IntPtr.Zero;
        _clock.StopAnimation("T");
        foreach (var v in _dots) v.Dispose();
        _dots.Clear();
        foreach (var born in _crystalShapes.Keys.ToList()) DropCrystal(born);
        _crystals.Dispose();
        _root.Dispose();
        _target.Dispose();
        _dotPath.Dispose(); _crystalPath.Dispose(); _crystalTurn.Dispose(); _tick.Dispose(); _clock.Dispose();
        Closed?.Invoke(this, EventArgs.Empty);
    }

    public void KeepOnDesktop() => JustAboveDesktop(_hwnd);

    /// <summary>
    /// Down to just above the desktop (the wallpaper and its icons), under every program's window. Nothing about the
    /// desktop is changed.
    /// </summary>
    internal static void JustAboveDesktop(IntPtr h)
    {
        var desk = Native.DesktopWindow();
        if (h == IntPtr.Zero || desk == IntPtr.Zero || Native.NextWindow(h) == desk) return;
        var above = Native.PreviousWindow(desk);
        const uint SWP_NOSIZE = 0x1, SWP_NOMOVE = 0x2, SWP_NOACTIVATE = 0x10, SWP_NOOWNERZORDER = 0x200;
        // under the window that is right above the desktop = right above the desktop
        Native.SetWindowPos(h, above == IntPtr.Zero || above == h ? new IntPtr(1) : above, 0, 0, 0, 0, SWP_NOSIZE | SWP_NOMOVE | SWP_NOACTIVATE | SWP_NOOWNERZORDER);
    }

    public void MoveTo(Rect monitor)
    {
        Monitor = monitor;
        int x = (int)Math.Round(monitor.Left * _k), y = (int)Math.Round(monitor.Top * _k), w = (int)Math.Round(monitor.Width * _k), h = (int)Math.Round(monitor.Height * _k);
        const uint SWP_NOZORDER = 0x4, SWP_NOACTIVATE = 0x10;
        Native.SetWindowPos(_hwnd, IntPtr.Zero, x, y, w, h, SWP_NOZORDER | SWP_NOACTIVATE);
        _root.Size = new Vector2(w, h);
        _crystals.Size = new Vector2(w, h);
        _sky.Clear();
    }

    /// <summary>The clock's time now, as DWM has it (give or take a frame).</summary>
    private double Now() => _clockFrom == 0 ? 0 : (Stopwatch.GetTimestamp() - _clockFrom) / (double)Stopwatch.Frequency % SnowSky.Period;

    public void Step(double dt)
    {
        if (_hwnd == IntPtr.Zero) return;
        _sky.Step(Now(), Monitor, Density, Island, Land);
        // a screen of another size: the paths' fall and width change for all
        if (_sky.Span != _span || _sky.Wrap != _wrap)
        {
            _span = _sky.Span; _wrap = _sky.Wrap;
            foreach (var e in new[] { _dotPath, _crystalPath })
            {
                e.SetScalarParameter("span", (float)_span);
                e.SetScalarParameter("wrap", (float)_wrap);
            }
        }
        var flakes = _sky.Flakes;
        while (_dots.Count < flakes.Count)
        {
            var v = _c.CreateSpriteVisual();
            _root.Children.InsertBelow(v, _crystals);
            _dots.Add(v);
            _dotBorn.Add(0);
        }
        while (_dots.Count > flakes.Count)
        {
            int last = _dots.Count - 1;
            _root.Children.Remove(_dots[last]);
            _dots[last].Dispose();
            _dots.RemoveAt(last);
            DropCrystal(_dotBorn[last]);
            _dotBorn.RemoveAt(last);
        }
        // only a new flake (or one started again above the screen) is told its path; the rest move by themselves
        for (int i = 0; i < flakes.Count; i++)
        {
            var f = flakes[i];
            if (_dotBorn[i] == f.Born) continue;
            DropCrystal(_dotBorn[i]);
            _dotBorn[i] = f.Born;
            var v = _dots[i];
            double r = f.Crystal ? f.Size * 1.1 : f.Size;
            v.Brush = f.Crystal ? _halo : _soft[f.Depth];
            v.Size = new Vector2((float)(r * 2 * _k));
            Path(_dotPath, f, r);
            v.StartAnimation("Offset", _dotPath);
            if (f.Crystal) AddCrystal(f);
        }
    }

    private static void Path(ExpressionAnimation e, in SnowSky.Flake f, double r)
    {
        e.SetScalarParameter("x0", (float)f.X0);
        e.SetScalarParameter("y0", (float)f.Y0);
        e.SetScalarParameter("vy", (float)f.Vy);
        e.SetScalarParameter("shift", (float)f.Shift);
        e.SetScalarParameter("dw", (float)SnowSky.DepthWind(f.Depth));
        e.SetScalarParameter("sway", (float)f.Sway);
        e.SetScalarParameter("sw", (float)f.SwayW);
        e.SetScalarParameter("ph", (float)f.Phase);
        e.SetScalarParameter("r", (float)r);
    }

    private void AddCrystal(in SnowSky.Flake f)
    {
        var shape = _c.CreateContainerShape();
        foreach (var g in _lines)
        {
            var line = _c.CreateSpriteShape(g);
            line.StrokeBrush = _stroke;
            line.StrokeThickness = 0.2f;
            line.StrokeStartCap = CompositionStrokeCap.Round;
            line.StrokeEndCap = CompositionStrokeCap.Round;
            shape.Shapes.Add(line);
        }
        shape.Scale = new Vector2((float)(f.Size * _k));
        Path(_crystalPath, f, 0);
        shape.StartAnimation("Offset", _crystalPath);
        _crystalTurn.SetScalarParameter("s0", (float)f.Spin0);
        shape.StartAnimation("RotationAngle", _crystalTurn);
        _crystals.Shapes.Add(shape);
        _crystalShapes[f.Born] = shape;
    }

    private void DropCrystal(int born)
    {
        if (!_crystalShapes.Remove(born, out var shape)) return;
        _crystals.Shapes.Remove(shape);
        foreach (var s in shape.Shapes) s.Dispose();
        shape.Dispose();
    }

    public (int Flakes, int Near) TestState => _sky.TestState;

#if DEBUG
    /// <summary>Benchmarks: the window stays up with nothing drawn in it.</summary>
    public bool TestEmpty { set => _root.IsVisible = !value; }
    /// <summary>Benchmarks: only the soft dots, no crystals.</summary>
    public bool TestNoCrystals { set => _crystals.IsVisible = !value; }
    /// <summary>Tests: where the sums say each flake is now (screen DIP): DWM's flakes should be just there.</summary>
    internal List<(Point At, double Radius, int Depth, bool Crystal)> TestReckoned()
    {
        double t = Now();
        return _sky.Flakes.Select(f => { var (x, y) = _sky.At(f, t); return (new Point(x + Monitor.Left, y + Monitor.Top), f.Crystal ? f.Size * 1.1 : f.Size, f.Depth, f.Crystal); }).ToList();
    }
#endif
}
