#if DEBUG
using System.Diagnostics;
using System.IO;
using System.Windows;
using System.Windows.Media.Imaging;
using DynamicIsland.Services;

namespace DynamicIsland;

/// <summary>Stage 5's checks: the debug panel, and the scenarios that need no real mouse.</summary>
public partial class MainWindow
{
    /// <summary>
    /// Stage 5's scenarios that need no real mouse: quick hovers in and out, a notice in the middle of opening and of
    /// folding, Windows' animations off, a full-screen program in front. (Other refresh rates: SpringTests.)
    /// </summary>
    private async Task RunScenariosAsync(string dir)
    {
        Directory.CreateDirectory(dir);
        int failed = 0;
        void Check(string what, bool ok) { if (!ok) failed++; Log.Write($"scenarios: {(ok ? "ok" : "FAIL")}: {what}"); }
        Settings.ReadOnly = true;
        Island.IsHitTestVisible = false;   // the real mouse stays out of it
        _settings.ExpandOnHover = true;
        await Task.Delay(6000);
        _demoIdle = true; UpdateMediaUi(); SetMode(Mode.Compact);
        await Task.Delay(2000);

        bool Settled() => _w.IsSettled && _h.IsSettled && Math.Abs(_w.Value - _w.Target) < 1 && Math.Abs(_h.Value - _h.Target) < 1;
        bool SizeOfMode() { var t = TargetSize(_mode); return Math.Abs(_w.Target - t.Width) < 2 && Math.Abs(_h.Target - t.Height) < 2; }
        string Where() => $"mode {_mode}, {_w.Value:0}x{_h.Value:0} of {_w.Target:0}x{_h.Target:0}, frames running {_rendering}";
        double maxW = 0, minW = double.MaxValue;
        void Watch(object? s, EventArgs e) { maxW = Math.Max(maxW, _w.Value); minW = Math.Min(minW, _w.Value); }
        System.Windows.Media.CompositionTarget.Rendering += Watch;

        var open = TargetSize(Mode.Expanded);
        var folded = TargetSize(Mode.Compact);
        var rnd = new Random(5);
        for (int i = 0; i < 40; i++)
        {
            Island_MouseEnter(Island, null!);
            await Task.Delay(rnd.Next(20, 250));   // sometimes long enough to start opening (the hover delay), never to finish
            Island_MouseLeave(Island, null!);
            await Task.Delay(rnd.Next(20, 250));
        }
        await Task.Delay(3000);
        // the outline overshoots by design, ~8% of its travel (the width's damping 0.62): many hovers, no more than one move's worth
        double travel = open.Width - folded.Width;
        Check($"40 quick hovers: settles folded ({Where()}); widest {maxW:0} of open {open.Width:0}, thinnest {minW:0} of folded {folded.Width:0}",
              _mode == Mode.Compact && Settled() && SizeOfMode() && maxW < open.Width + 0.12 * travel && minW > folded.Width - 0.12 * travel);

        TabHome.IsChecked = true; _pinnedOpen = true; Expand();
        await Task.Delay(120);
        ShowToast("\uE7E7", "Уведомление", "посреди раскрытия", ms: 1200);
        await Task.Delay(3000);
        Check($"a notice in the middle of opening: settles at its mode's size ({Where()})", Settled() && SizeOfMode());
        _pinnedOpen = false; SetMode(Mode.Compact);
        await Task.Delay(100);
        ShowToast("\uE7E7", "Уведомление", "посреди сворачивания", ms: 1200);
        await Task.Delay(150);
        ShowToast("\uE7E7", "Второе", "сразу следом", ms: 1200);
        await Task.Delay(5000);
        Check($"a notice in the middle of folding, a second right after: back to folded ({Where()})", _mode == Mode.Compact && Settled() && SizeOfMode());

        Motion.TestSystemReduced = true; CheckSystemSettings();
        maxW = 0;
        _pinnedOpen = true; Expand();
        await Task.Delay(1500);
        Check($"Windows' animations off: opens with no overshoot (widest {maxW:0.0} of {_w.Target:0.0}; {Where()})", maxW <= _w.Target + 0.5 && Settled());
        _pinnedOpen = false; SetMode(Mode.Compact);
        await Task.Delay(300);
        ShowToast("\uE7E7", "Уведомление", "без анимаций", ms: 1000);
        await Task.Delay(3500);
        Check($"Windows' animations off: a notice comes and goes, folded again ({Where()})", _mode == Mode.Compact && Settled());
        Motion.TestSystemReduced = false; CheckSystemSettings();
        System.Windows.Media.CompositionTarget.Rendering -= Watch;
        await Task.Delay(1500);

        bool hide0 = _settings.HideInFullscreen, stats0 = _settings.GameStats;
        _settings.HideInFullscreen = true; _settings.GameStats = false; _testFullscreen = true; WatchFullscreen();
        await Task.Delay(2000);
        long f0 = _islandFrames;
        var cpu0 = CpuTime();
        var sw = Stopwatch.StartNew();
        await Task.Delay(5000);
        double core = (CpuTime() - cpu0).TotalMilliseconds / sw.Elapsed.TotalMilliseconds * 100;
        Check($"a full-screen program in front: hidden ({_fullscreenHidden}), island frames in 5 s {_islandFrames - f0}, glass covering {_frostCovers}, snowfall seen {_desktopSeen}, CPU {core:0.0}% of one core",
              _fullscreenHidden && _islandFrames - f0 == 0 && !_frostCovers);   // (the snowfall also asks which window is in front: the desktop clicked keeps it)
        _testFullscreen = false; WatchFullscreen();
        await Task.Delay(1500);
        Check($"the full-screen program gone: the island is back (hidden {_fullscreenHidden}, {Root.Visibility}, {Where()})", !_fullscreenHidden && Root.Visibility == Visibility.Visible && Settled());
        _settings.HideInFullscreen = hide0; _settings.GameStats = stats0;
        Log.Write($"scenarios: {(failed == 0 ? "all ok" : failed + " failed")}");
        Application.Current.Shutdown();
    }

    /// <summary>The debug panel without its hotkey: sliders reach the springs and the glass, reset brings them back, closed it stops.</summary>
    private async Task RunDebugPanelTestAsync(string dir)
    {
        Directory.CreateDirectory(dir);
        void Say(string s) => Log.Write("debugpanel: " + s);
        Settings.ReadOnly = true;
        Island.IsHitTestVisible = false;
        _settings.ExpandOnHover = false;
        await Task.Delay(6000);
        var w0 = MotionSpec.Width;
        double corner0 = _r.Stiffness;
        ToggleDebugPanel();
        await Task.Delay(1500);
        var list = (System.Windows.Controls.StackPanel)((System.Windows.Controls.ScrollViewer)_debugPanel!.Content).Content;
        var sliders = list.Children.OfType<System.Windows.Controls.Slider>().ToList();
        var buttons = list.Children.OfType<System.Windows.Controls.StackPanel>().Last().Children.OfType<System.Windows.Controls.Button>().ToList();
        Say($"{sliders.Count} sliders, {buttons.Count} buttons");
        sliders[4].Value = 0.6;     // the corners: response 0.6 s
        sliders[0].Value = 0.5;     // the width: response 0.5 s
        int bend0 = _settings.LiquidBend;
        sliders[17].Value = 80;     // the lens's strength, through the settings' slider
        Say($"corner spring {corner0:0} -> {_r.Stiffness:0} (expected {MotionSpec.Preset.Of(0.6, Ratio(MotionSpec.Corner)).Stiffness:0}); " +
            $"width preset {w0.Stiffness:0} -> {MotionSpec.Width.Stiffness:0}; lens strength {bend0} -> {_settings.LiquidBend} (settings slider {LiquidBendSlider.Value:0})");
        for (int i = 0; i < 3; i++)
        {
            TabHome.IsChecked = true; _pinnedOpen = true; Expand(); await Task.Delay(700);
            Say($"open: width spring k={_w.Stiffness:0}; " + _debugStats!.Text.Replace(Environment.NewLine, " | "));
            _pinnedOpen = false; SetMode(Mode.Compact); await Task.Delay(900);
        }
        await Task.Delay(1500);
        Say("at rest: " + _debugStats!.Text.Replace(Environment.NewLine, " | "));
        var shot = new RenderTargetBitmap((int)(_debugPanel.ActualWidth * 1.5), (int)(_debugPanel.ActualHeight * 1.5), 144, 144, System.Windows.Media.PixelFormats.Pbgra32);
        shot.Render((System.Windows.Media.Visual)_debugPanel.Content);
        SavePngBitmap(shot, Path.Combine(dir, "debug-panel.png"));
        buttons[0].RaiseEvent(new RoutedEventArgs(System.Windows.Controls.Primitives.ButtonBase.ClickEvent));
        Say($"reset: width {MotionSpec.Width == w0}, corner spring {_r.Stiffness:0} (was {corner0:0}), sliders[0] {sliders[0].Value:0.00}");
        ToggleDebugPanel();
        await Task.Delay(1200);
        Say($"hidden: visible {_debugPanel.IsVisible}, ticking {_debugTick?.IsEnabled}");
        Application.Current.Shutdown();
    }
}
#endif
