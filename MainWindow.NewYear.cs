using System.Windows;
using DynamicIsland.Services;

namespace DynamicIsland;

/// <summary>
/// The New Year mood (Settings > Layout > New Year): by itself from 1 December to the Old New Year (14 January),
/// always, or never. While it is on: the garland round the pill (fairy lights unless another is chosen), snow
/// settling on it, frost in its corners when it is freezing outside, Santa hats on the characters (waving now
/// and then in the last week of the year), fireworks at midnight, and — if asked for — sleigh bells when the
/// island opens in December. Each can be switched off on its own.
/// </summary>
public partial class MainWindow
{
    private bool _newYearOn;
    private int _newYearMinute = -1;
    private DateTime _nextWave;
    private readonly DateTime _startedAt = DateTime.Now;   // the early-offer waits a minute after start

    private bool NewYearOn => NewYear.On(_settings.NewYearMode, DateTime.Today, _settings.NewYearEarlyYear);

    /// <summary>"Switch it on already": on now, and off by itself after the Old New Year.</summary>
    private void NewYearEarly()
    {
        if (_settings.NewYearMode == "off") _settings.NewYearMode = "auto";
        if (!NewYearOn) _settings.NewYearEarlyYear = DateTime.Today.Year;
        if (!NewYearOn) _settings.NewYearMode = "on";   // far from December: just on
        _settings.Save();
        ApplyNewYear();
        if (_layoutBuilt) { LayoutHost.Children.Clear(); _layoutBuilt = false; BuildLayoutPage(); }
    }

    /// <summary>The garland that shows now: the chosen one (fairy lights by default) while the mood is on, else none.</summary>
    // (not on a side or in the taskbar: no room round the column, and its strands would hang over the taskbar's buttons)
    private string GarlandKind => NewYearOn && !Vertical ? _settings.Garland ?? "lights" : "";   // in the taskbar too

    private void ApplyNewYear()
    {
        _newYearOn = NewYearOn;
        bool hats = _newYearOn && _settings.NewYearHats;
        Character.Hat = hats;
        MenuBuddy.Hat = hats;
        Character.InvalidateVisual();
        MenuBuddy.InvalidateVisual();
        UpdateFrost();
        ApplySnow();
        ApplyGarland();
    }

    // ---------------------------------------------------------------- snow

    private readonly System.Windows.Threading.DispatcherTimer _snowTimer = new(System.Windows.Threading.DispatcherPriority.Render) { Interval = TimeSpan.FromMilliseconds(33) };
    private DateTime _snowLast;
    private Views.SnowfallWindow? _snowfall;

    /// <summary>Snow settles on the island (its own switch).</summary>
    private bool SnowOn => _newYearOn && _settings.NewYearSnow;
    /// <summary>Snow falls on the desktop (its own switch; light graphics: none).</summary>
    private bool SnowfallOn => _newYearOn && _settings.NewYearSnowfall && !Lite;

    private void ApplySnow()
    {
        // without the snowfall, a few flakes of the island's own fall onto it
        SnowLayer.Snow = SnowOn && !SnowfallOn;
        if (!SnowOn) SnowLayer.Clear();
        SnowLayer.Visibility = _newYearOn && (_settings.NewYearSnow || _settings.NewYearFrost) ? Visibility.Visible : Visibility.Collapsed;
        if (!SnowfallOn) CloseSnowfall();
        if (IsLoaded && Math.Abs(Island.Margin.Top - IslandTopMargin) > 0.1) ApplyDock(animate: false);   // room above for the drift
        if (_snowTimer.Tag == null)
        {
            _snowTimer.Tag = true;
            _snowTimer.Tick += (_, _) => Measure("snow", SnowTick);
        }
        _snowLast = DateTime.UtcNow;
        // the timer moves the island's snow AND the snowfall on the desktop: on while either is (beta 1: the snowfall froze with the island's snow and frost off)
        if (SnowLayer.Visibility == Visibility.Visible || SnowfallOn) _snowTimer.Start(); else _snowTimer.Stop();
    }

    /// <summary>
    /// ~30 times a second while it snows: the snowfall over the screen moves on, flakes that reach the island land
    /// in its drift, and the drift follows the island's size. Nobody to see it (hidden, a game or anything full
    /// screen in front): the snowfall goes away and nothing is drawn.
    /// </summary>
    private void SnowTick()
    {
        var now = DateTime.UtcNow;
        double dt = Math.Min((now - _snowLast).TotalSeconds, 0.1);
        _snowLast = now;
        bool seen = !_hidden && !_fullscreenHidden && !_fullscreenFront && !_gameMode && IsVisible && _hwnd != IntPtr.Zero;
        if (++_snowLook % 15 == 0 || _snowLook == 1) LookAtDesktop();
        if (SnowfallOn && seen && _desktopSeen) ShowSnowfall(); else _snowfall?.Hide();
        _snowTimer.Interval = TimeSpan.FromMilliseconds(_snowfall is { IsVisible: true } ? 33 : 66);
        if (!seen) return;
        ShapeSnow();
        SnowLayer.Warmed = Island.IsMouseOver;
        SnowLayer.Step(dt);
        if (_snowfall is { IsVisible: true } fall)
        {
            fall.Island = IslandOnScreen();
            fall.Step(dt);
        }
    }

    /// <summary>Tells the drift the island's shape: its top corners, where it is on the screen, whether it has a top at all.</summary>
    private void ShapeSnow()
    {
        double w = Island.Width, h = Island.Height;
        if (double.IsNaN(w) || double.IsNaN(h)) return;
        double r = Radius(Vertical ? w : h);
        SnowLayer.CornerLeft = _edge == Edge.Left ? 0 : r;
        SnowLayer.CornerRight = _edge == Edge.Right ? 0 : r;
        SnowLayer.Docked = TopNotch || (_inBar && _edge == Edge.Top);
        SnowLayer.FrostShape = _mode is Mode.Compact or Mode.Toast && !Vertical;
        try { SnowLayer.ScreenLeft = Island.PointToScreen(new Point(0, 0)).X / Dpi / UiScale; }
        catch (InvalidOperationException) { }
    }

    /// <summary>The island's box on the screen (DIP).</summary>
    private Rect IslandOnScreen()
    {
        try
        {
            var tl = Island.PointToScreen(new Point(0, 0));
            var br = Island.PointToScreen(new Point(Island.ActualWidth, Island.ActualHeight));
            double k = Dpi;
            return new Rect(new Point(tl.X / k, tl.Y / k), new Point(br.X / k, br.Y / k));
        }
        catch (InvalidOperationException) { return Rect.Empty; }
    }

    /// <summary>The snowfall over the island's screen (moves along when the island goes to another one).</summary>
    private void ShowSnowfall()
    {
        var box = IslandOnScreen();
        if (box.IsEmpty) return;
        double k = Dpi;
        var b = System.Windows.Forms.Screen.FromPoint(new System.Drawing.Point((int)((box.Left + box.Width / 2) * k), (int)((box.Top + box.Height / 2) * k))).Bounds;
        var monitor = new Rect(b.X / k, b.Y / k, b.Width / k, b.Height / k);
        if (_snowfall == null)
        {
            _snowfall = new Views.SnowfallWindow(monitor) { HideFromCapture = HideFromCapture };
            // a flake lands on the island only when snow settles there and the desktop (not a window) is above it
            _snowfall.Land = (p, size) =>
            {
                if (!SnowOn || !_snowOverDesktop) return false;
                try { return SnowLayer.TryLand(SnowLayer.PointFromScreen(new Point(p.X * Dpi, p.Y * Dpi)), size); }
                catch (InvalidOperationException) { return false; }
            };
            _snowfall.Closed += (_, _) => { _snowfall = null; MagCapture.Also = IntPtr.Zero; };
        }
        else if (!SameRect(_snowfall.Monitor, monitor)) _snowfall.MoveTo(monitor);
        if (_snowfall.IsVisible) return;
        _snowfall.Show();
        _snowfall.KeepOnDesktop();
        MagCapture.Also = _snowfall.Handle;   // the glass looks through the snow: it would retake its picture for every flake
    }

    private static bool SameRect(Rect a, Rect b) => Math.Abs(a.X - b.X) + Math.Abs(a.Y - b.Y) + Math.Abs(a.Width - b.Width) + Math.Abs(a.Height - b.Height) < 1;

    private int _snowLook;
    private bool _desktopSeen = true, _snowOverDesktop = true;

    /// <summary>
    /// Twice a second: can the desktop be seen at all (a maximized program in front hides it: no snowfall then, nothing
    /// to draw), and is it the desktop right above the island (else no snow reaches the island: a window is in the way)?
    /// The snowfall is put back just above the wallpaper in case "show the desktop" or a new window moved it.
    /// </summary>
    private void LookAtDesktop()
    {
        var fg = Native.GetForegroundWindow();
        bool desk(IntPtr w)
        {
            if (w == IntPtr.Zero) return true;
            if (Native.RootWindow(w) is var root && root != IntPtr.Zero) w = root;
            return Native.ClassName(w) is "Progman" or "WorkerW" or "Shell_TrayWnd" || w == _hwnd || OwnsWindow(w) || (_snowfall != null && w == _snowfall.Handle);
        }
        _desktopSeen = desk(fg) || !(Native.IsZoomed(fg) || Native.IsFullscreenAppActive(_hwnd));
        var box = IslandOnScreen();
        if (!box.IsEmpty)
        {
            double k = Dpi, y = (box.Top - 6) * k;
            _snowOverDesktop = Enumerable.Range(1, 3).All(i => desk(Native.WindowFromPoint(new Native.POINT { X = (int)((box.Left + box.Width * i / 4) * k), Y = (int)y })));
        }
        if (_snowfall is { IsVisible: true } fall) fall.KeepOnDesktop();
    }

    private void CloseSnowfall()
    {
        _snowfall?.Close();
        _snowfall = null;
    }

    private void UpdateFrost() =>
        SnowLayer.Freezing = NewYearOn && _settings.NewYearFrost && _lastWeather is { } w && w.Temp <= 0;

    /// <summary>Once a second from the slow tick; does its work once a minute.</summary>
    private void NewYearMinute()
    {
        var now = DateTime.Now;
        int minute = now.Hour * 60 + now.Minute;
        if (minute == _newYearMinute) return;
        _newYearMinute = minute;
        if (NewYearOn != _newYearOn) ApplyNewYear();   // 1 December, 15 January
        UpdateFrost();
        // from 15 November, once: "it's here already — switch it on?"
        if (!_newYearOn && (_settings.NewYearMode ?? "auto") == "auto" && NewYear.OfferEarly(now, _settings.NewYearOffered)
            && _mode == Mode.Compact && !_fullscreenFront && !_hidden && (DateTime.Now - _startedAt).TotalMinutes > 1)
        {
            _settings.NewYearOffered = now.Year;
            _settings.Save();
            ShowToast("\uE734", L.T("Новогоднее настроение уже можно включить"), L.T("Нажмите — гирлянда, снег и шапки появятся сейчас"),
                NewYearEarly, (System.Windows.Media.Brush)FindResource("Accent"), ms: 12000);
        }
        if (!_newYearOn) return;
        if (_settings.NewYearFireworks && NewYear.FireworksYear(now) is int year && _settings.FireworksYear != year && !_fullscreenFront && !_hidden)
        {
            _settings.FireworksYear = year;
            _settings.Save();
            ShowFireworks();
            ShowToast("", L.F("С Новым {0} годом!", year), L.T("Пусть он будет добрым"), null, (System.Windows.Media.Brush)FindResource("Accent"), ms: 9000);
        }
        // the last week of the year: the character waves now and then
        if (_settings.NewYearHats && NewYear.LastWeek(now) && now >= _nextWave && _mode == Mode.Compact)
        {
            _nextWave = now.AddMinutes(6 + Random.Shared.Next(6));
            Character.Greet();
        }
    }

    /// <summary>Fireworks from the island over its whole screen (also the preview button in Settings).</summary>
    private void ShowFireworks()
    {
        try
        {
            var dpi = System.Windows.Media.VisualTreeHelper.GetDpi(this);
            var c = Island.PointToScreen(new Point(Island.ActualWidth / 2, Island.ActualHeight));
            var b = System.Windows.Forms.Screen.FromPoint(new System.Drawing.Point((int)c.X, (int)c.Y)).Bounds;
            var monitor = new Rect(b.X / dpi.DpiScaleX, b.Y / dpi.DpiScaleY, b.Width / dpi.DpiScaleX, b.Height / dpi.DpiScaleY);
            _fireworks = new Views.FireworksWindow(monitor, new Point(c.X / dpi.DpiScaleX, c.Y / dpi.DpiScaleY));
            _fireworks.Closed += (_, _) => _fireworks = null;
            _fireworks.Show();
        }
        catch (Exception e) { Log.Write("fireworks: " + e.Message); }
    }

    private Views.FireworksWindow? _fireworks;

    /// <summary>The island opened: bells, in December, if asked for.</summary>
    private void NewYearOpened()
    {
        if (_newYearOn && _settings.NewYearBells && DateTime.Today.Month == 12 && !Settings.ReadOnly) Jingle.Play();
    }

    /// <summary>Settings > Layout: the New Year tile.</summary>
    private UIElement NewYearTile(
        Func<string, string, (string, string)[], Func<string>, Action<string>, UIElement> choice,
        Func<string, Func<bool>, Action<bool>, System.Windows.Controls.CheckBox> toggle)
    {
        System.Windows.Controls.CheckBox Toggle(string text, Func<bool> get, Action<bool> set) =>
            toggle(text, get, v => { set(v); _settings.Save(); ApplyNewYear(); });
        var preview = new System.Windows.Controls.Button
        {
            Style = (Style)FindResource("GhostPill"), Content = L.T("Показать салют"), Padding = new Thickness(12, 5, 12, 5),
            HorizontalAlignment = HorizontalAlignment.Left, Margin = new Thickness(0, 4, 0, 0),
        };
        preview.Click += (_, _) => { if (_fireworks == null) ShowFireworks(); };
        var bells = new System.Windows.Controls.Button
        {
            Style = (Style)FindResource("GhostPill"), Content = L.T("Послушать"), Padding = new Thickness(12, 5, 12, 5),
            HorizontalAlignment = HorizontalAlignment.Left, Margin = new Thickness(8, 4, 0, 0),
        };
        bells.Click += (_, _) => Jingle.Play(0.3f);
        var buttons = new System.Windows.Controls.StackPanel { Orientation = System.Windows.Controls.Orientation.Horizontal, Children = { preview, bells } };
        var early = new System.Windows.Controls.Button
        {
            Style = (Style)FindResource("AccentPill"), Content = L.T("Включить уже сейчас"), Padding = new Thickness(14, 6, 14, 6),
            HorizontalAlignment = HorizontalAlignment.Left, Margin = new Thickness(0, 0, 0, 10),
            Visibility = NewYearOn ? Visibility.Collapsed : Visibility.Visible,
            ToolTip = L.T("До праздников; 15 января выключится само"),
        };
        early.Click += (_, _) => NewYearEarly();
        var stack = new System.Windows.Controls.StackPanel();
        stack.Children.Add(new System.Windows.Controls.TextBlock { Style = (Style)FindResource("Caption"), Text = L.T("НОВЫЙ ГОД"), Margin = new Thickness(0, 0, 0, 10) });
        foreach (var row in new[]
        {
            early,
            choice(L.T("Настроение"), "NewYearMode",
                [("auto", L.T("Само с 1 декабря по 14 января")), ("on", L.T("Всегда")), ("off", L.T("Выключено"))],
                () => _settings.NewYearMode ?? "auto", v => { _settings.NewYearMode = v; _settings.Save(); ApplyNewYear(); }),
            choice(L.T("Гирлянда"), "IslandGarland",
                [("", L.T("Нет")), ("lights", L.T("Огоньки")), ("tinsel", L.T("Мишура")), ("bulbs", L.T("Цветные лампы")), ("stars", L.T("Звёзды"))],
                () => _settings.Garland ?? "lights", v => { _settings.Garland = v; _settings.Save(); ApplyGarland(); }),
            Toggle(L.T("Снегопад на рабочем столе"), () => _settings.NewYearSnowfall, v => _settings.NewYearSnowfall = v),
            Toggle(L.T("Снег оседает на острове (встряхните — осыплется)"), () => _settings.NewYearSnow, v => _settings.NewYearSnow = v),
            Toggle(L.T("Иней по краям, когда на улице мороз"), () => _settings.NewYearFrost, v => _settings.NewYearFrost = v),
            Toggle(L.T("Шапки Деда Мороза на персонажах"), () => _settings.NewYearHats, v => _settings.NewYearHats = v),
            Toggle(L.T("Салют в полночь 1 января"), () => _settings.NewYearFireworks, v => _settings.NewYearFireworks = v),
            Toggle(L.T("Бубенцы, когда остров открывается (в декабре)"), () => _settings.NewYearBells, v => _settings.NewYearBells = v),
            buttons,
        }) stack.Children.Add(row);
        return new System.Windows.Controls.Border { Style = (Style)FindResource("Tile"), Margin = new Thickness(0, 0, 0, 10), Child = stack };
    }

#if DEBUG
    /// <summary>
    /// Pictures (--run newyearshot &lt;dir&gt; [what], with --cover): over our own picture covering the screen — the
    /// season themes folded and open, the four garlands, the snow (falling, lying, spilling out as the island opens,
    /// falling off as it folds, on a side), the Santa hats. "what": seasons, garlands, snow or all.
    /// </summary>
    private async Task RunNewYearShotsAsync(string dir, string what)
    {
        Settings.ReadOnly = true;
        Island.IsHitTestVisible = false; _settings.ExpandOnHover = false; NoClickOutside = true;
        _settings.YieldToCursor = false; _settings.PlacePerApp = false; _settings.FollowMonitor = false; _settings.LiteGraphics = false;
        System.IO.Directory.CreateDirectory(dir);
        var scr = System.Windows.Forms.Screen.FromHandle(_hwnd).Bounds;
        double k = Dpi;
        var wall = new System.Windows.Media.Imaging.BitmapImage(new Uri(System.IO.Path.Combine(dir, "wall.png")));
        // our picture only round the top middle (the rest of the screen stays usable), and one at the left edge for the side
        Window Backdrop(double x, double y, double wd, double ht) => new()
        {
            WindowStyle = WindowStyle.None, ResizeMode = ResizeMode.NoResize, ShowInTaskbar = false, Topmost = true, ShowActivated = false,
            Left = x, Top = y, Width = wd, Height = ht, Background = new System.Windows.Media.ImageBrush(wall) { Stretch = System.Windows.Media.Stretch.UniformToFill },
        };
        var backdrop = Backdrop((scr.Left + scr.Width / 2.0) / k - 760, scr.Top / k, 1520, 820);
        backdrop.Show();
        await Task.Delay(5000);
        _demoMedia = _demoMedia! with { IsPlaying = true }; UpdateMediaUi();
        void Up() { if (_snowfall != null) Native.KeepTopmost(_snowfall.Handle); Native.KeepTopmost(_hwnd); }
        // only our own windows may be in the picture: anything else in front (a switcher, a notification) and it is skipped
        bool OnlyOurs(System.Drawing.Rectangle r)
        {
            for (int i = 0; i <= 10; i++)
                for (int j = 0; j <= 8; j++)
                {
                    var h = Native.WindowFromPoint(new Native.POINT { X = r.Left + r.Width * i / 10, Y = r.Top + r.Height * j / 8 });
                    if (h == IntPtr.Zero || Native.GetWindowThreadProcessId(h, out uint pid) == 0 || pid != (uint)Environment.ProcessId) return false;
                }
            return true;
        }
        void Shot(string name, System.Drawing.Rectangle r)
        {
            r.Intersect(scr);
            if (!OnlyOurs(r)) { Log.Write($"newyearshot: {name}: another program's window is in the way, no picture"); return; }
            using var bmp = new System.Drawing.Bitmap(r.Width, r.Height);
            using (var g = System.Drawing.Graphics.FromImage(bmp)) g.CopyFromScreen(r.Left, r.Top, 0, 0, r.Size);
            bmp.Save(System.IO.Path.Combine(dir, name + ".png"));
        }
        System.Drawing.Rectangle Around(int padX = 60, int padTop = 50, int padBottom = 90)
        {
            var b = IslandOnScreen();
            return System.Drawing.Rectangle.FromLTRB((int)(b.Left * k) - padX, (int)(b.Top * k) - padTop, (int)(b.Right * k) + padX, (int)(b.Bottom * k) + padBottom);
        }
        async Task Open() { _pinnedOpen = true; TabMusic.IsChecked = true; Expand(); await Task.Delay(1500); }
        async Task Fold(int ms = 1700) { _pinnedOpen = false; SetMode(Mode.Compact); await Task.Delay(ms); }
        async Task Place(string attach, double x, double y)
        {
            _settings.Attach = attach; _settings.Docked = false;
            if (attach == "") { _settings.CenterX = x; _settings.Top = y; } else _settings.AttachAt = [x, y];
            ApplyDock(animate: false); ClampPosition(); Up(); await Task.Delay(1200);
        }
        double midX = (scr.Left + scr.Width / 2.0) / k, top = scr.Top / k + 60;
        await Place("", midX, top);

        if (what is "all" or "seasons")
        {
            foreach (var id in new[] { "spring", "summer", "autumn", "winter" })
            {
                ApplyThemePreset(BuiltInThemes.First(t => t.Id == id)); Up();
                await Task.Delay(2500); Shot($"season-{id}-folded", Around(120, 40, 60));
                await Open(); await Task.Delay(1500); Shot($"season-{id}-open", Around(40, 30, 30));
                await Fold();
            }
        }

        // the New Year theme turns the mood on
        ApplyThemePreset(BuiltInThemes.First(t => t.Id == "newyear"));
        _settings.NewYearMode = "on"; _settings.NewYearSnow = true; _settings.NewYearSnowfall = true; _settings.NewYearHats = true;
        ApplyNewYear(); Up();
        await Task.Delay(1500);

        if (what is "all" or "frost")
        {
            _settings.Garland = ""; ApplyGarland();
            for (int i = 0; i < 2; i++)
            {
                SnowLayer.Freezing = true; SnowLayer.TestFrost(1); await Task.Delay(900);
                Shot($"frost-{i}", Around(60, 40, 50));
                ApplyThemePreset(BuiltInThemes.First(t => t.Id == "midnight")); _settings.NewYearMode = "on"; ApplyNewYear(); Up();
            }
            ShowSnowfall(); await Task.Delay(1500);
            Log.Write($"newyearshot: snowfall right above the desktop: {(_snowfall != null && Native.NextWindow(_snowfall.Handle) == Native.DesktopWindow())}, desktop window '{Native.ClassName(Native.DesktopWindow())}'");
            _settings.Garland = "lights"; ApplyGarland();
        }
        if (what is "all" or "garlands")
            foreach (var g in Views.GarlandView.Kinds)
            {
                _settings.Garland = g; ApplyGarland(); Up();
                await Task.Delay(2200); Shot($"garland-{g}", Around(90, 60, 110));
            }
        _settings.Garland = "lights"; ApplyGarland();

        if (what is "all" or "snow")
        {
            // snow falling over the screen, some lying on the island already
            SnowLayer.TestFill(4.5); Up();
            await Task.Delay(4000);
            Log.Write($"newyearshot: snowfall {_snowfall?.TestState}, on the island {SnowLayer.TestDrift}");
            Shot("snow-screen", new System.Drawing.Rectangle(scr.Left + scr.Width / 2 - 700, scr.Top, 1400, 700));
            Shot("snow-folded", Around(90, 60, 110));
            var before = SnowLayer.TestDrift;
            await Open(); await Task.Delay(300); Shot("snow-opening", Around(30, 40, 30));
            await Task.Delay(1800); Shot("snow-open", Around(30, 40, 30));
            var open = SnowLayer.TestDrift;
            await Fold(160); Shot("snow-folding", Around(220, 60, 200));
            await Task.Delay(1500); Shot("snow-folded-again", Around(220, 60, 200));
            var after = SnowLayer.TestDrift;
            Log.Write($"newyearshot: drift folded {before} -> open {open} (spread over {open.Covered} of {open.Width}) -> folded again {after}");
            // upright on the left side: only its small top catches a handful
            var side = Backdrop(scr.Left / k, scr.Top / k + scr.Height / k * 0.2, 420, scr.Height / k * 0.5);
            side.Show();
            await Place("left", scr.Left / k + 30, scr.Top / k + scr.Height / k * 0.45);
            SnowLayer.TestFill(4.5);
            await Task.Delay(3000);
            var b = IslandOnScreen();
            Shot("snow-side", System.Drawing.Rectangle.FromLTRB(scr.Left, (int)(b.Top * k) - 120, scr.Left + 420, (int)(b.Bottom * k) + 60));
            Log.Write($"newyearshot: on the left side: {SnowLayer.TestDrift}");
            side.Close();
            await Place("", midX, top);
        }
        backdrop.Close();
        CloseSnowfall();
        Application.Current.Shutdown();
    }

    /// <summary>Test (--run snowbench, with --cover): what the snow costs — the whole process's CPU, without snow, with the island's own snow, with the snowfall over the screen.</summary>
    private async Task RunSnowBenchAsync()
    {
        Settings.ReadOnly = true;
        Island.IsHitTestVisible = false; _settings.ExpandOnHover = false; _settings.LiteGraphics = false;
        await Task.Delay(5000);
        var me = System.Diagnostics.Process.GetCurrentProcess();
        async Task Phase(string name)
        {
            await Task.Delay(2500);
            ResetCosts(); me.Refresh(); var c0 = me.TotalProcessorTime; var t0 = DateTime.Now;
            await Task.Delay(10000);
            me.Refresh();
            double wall = (DateTime.Now - t0).TotalMilliseconds, cpu = (me.TotalProcessorTime - c0).TotalMilliseconds;
            Log.Write($"snowbench: {name}: CPU {cpu / wall * 100 / Environment.ProcessorCount:0.00}% of the PC ({cpu / wall * 100:0.0}% of one core), snowfall {_snowfall?.TestState}");
            Log.Write($"snowbench: {name}: " + TopCosts(_costs, (long)(wall / 1000 * System.Diagnostics.Stopwatch.Frequency), cpu / wall * 100 / Environment.ProcessorCount).Replace(Environment.NewLine, " | "));
        }
        _settings.NewYearMode = "off"; ApplyNewYear();
        await Phase("no New Year");
        _settings.NewYearMode = "on"; _settings.NewYearSnow = true; _settings.NewYearSnowfall = false; _settings.Garland = "lights"; ApplyNewYear();
        await Phase("garland and the island's own snow");
        _settings.NewYearSnowfall = true; ApplyNewYear();
        await Phase("garland and snowfall over the screen");
        CloseSnowfall();
        Application.Current.Shutdown();
    }
#endif

#if DEBUG
    /// <summary>
    /// Test (--run memprobe, with --cover): what each part of Atoll holds in memory. Parts are switched on one by
    /// one, each time after a full garbage collection, and the private memory is logged with the change.
    /// </summary>
    private async Task RunMemProbeAsync()
    {
        Settings.ReadOnly = true;
        Island.IsHitTestVisible = false; _settings.ExpandOnHover = false; _settings.LiteGraphics = false;
        await Task.Delay(6000);
        var me = System.Diagnostics.Process.GetCurrentProcess();
        long last = 0;
        async Task Step(string what)
        {
            await Task.Delay(2500);
            for (int i = 0; i < 3; i++) { GC.Collect(); GC.WaitForPendingFinalizers(); }
            await Task.Delay(1500);
            me.Refresh();
            long p = me.PrivateMemorySize64 / 1048576;
            Log.Write($"memprobe: {what}: private {p} MB ({(last == 0 ? "" : (p - last).ToString("+0;-0"))}), working set {me.WorkingSet64 / 1048576} MB, managed {GC.GetTotalMemory(false) / 1048576} MB, windows {Application.Current.Windows.Count}, render tier {System.Windows.Media.RenderCapability.Tier >> 16}");
            last = p;
        }
        await Step("started (demo, no glass, no widgets)");
        ApplyThemePreset(BuiltInThemes.First(t => t.Id == "clear")); _settings.CaptureHidden = false; ApplyCaptureExclusion(); ApplyGlass();
        await Step("theme See-through (no pictures)");
        ApplyThemePreset(BuiltInThemes.First(t => t.Id == "liquid")); ApplyGlass();
        await Step("theme Liquid glass (magnifier pictures)");
        foreach (var id in new[] { "music", "weather", "month" }) AddWidget(id, pop: false);
        await Step($"3 desktop widgets (wallpaper: {string.Join(", ", _wallpaper.Monitors.Select(m => $"{m.Blurred.PixelWidth}x{m.Blurred.PixelHeight} + {m.Clear.PixelWidth}x{m.Clear.PixelHeight}, {m.Pixels.Length / 1048576} MB of pixels"))})");
        _pinnedOpen = true; TabMusic.IsChecked = true; Expand(); await Task.Delay(1500);
        foreach (var t in new[] { TabHome, TabWeather, TabTimer, TabClip, TabNotes, TabCalendar, TabSystem, TabWidgets, TabSettings }) { t.IsChecked = true; await Task.Delay(700); }
        _pinnedOpen = false; SetMode(Mode.Compact);
        await Step("opened, every tab but Chat looked at once");
        _settings.NewYearMode = "on"; _settings.Garland = "lights"; _settings.NewYearSnow = true; _settings.NewYearSnowfall = true; ApplyNewYear();
        await Step("New Year: garland, snow on the island, snowfall over the screen");
        await Task.Delay(60000);
        await Step("one minute later, everything still on");
        foreach (var id in _widgets.Keys.ToList()) RemoveWidget(id, undo: false);
        await Step("desktop widgets removed again");
        CloseSnowfall(); _settings.NewYearMode = "off"; ApplyNewYear();
        await Step("New Year off again");
        Application.Current.Shutdown();
    }
#endif
}
