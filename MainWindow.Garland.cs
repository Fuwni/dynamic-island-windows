using System.Windows;
using System.Windows.Media.Animation;
using System.Windows.Threading;
using DynamicIsland.Services;

namespace DynamicIsland;

/// <summary>
/// The New Year garland around the folded pill (Settings > Layout > Shape and look). It twinkles ~15 times a
/// second only while the pill is folded and can be seen; the open island, a game, a full-screen program or
/// light graphics stop it (light graphics keep it, shining steadily).
/// </summary>
public partial class MainWindow
{
    private readonly DispatcherTimer _garlandTimer = new(DispatcherPriority.Render) { Interval = TimeSpan.FromMilliseconds(66) };
    private DateTime _garlandLast;
    private bool _garlandShown;

    private void ApplyGarland()
    {
        var kind = Array.IndexOf(Views.GarlandView.Kinds, GarlandKind) >= 0 ? GarlandKind : "";
        Garland.Kind = kind;
        Garland.Docked = TopNotch;
        Garland.NoStrands = _edge == Edge.Bottom;   // in a taskbar along the bottom (or at the bottom edge) they would hang off the screen
        Garland.Still = Lite;
        Garland.Visibility = kind.Length > 0 ? Visibility.Visible : Visibility.Collapsed;
        if (Math.Abs(Island.Margin.Top - IslandTopMargin) > 0.1) ApplyDock(animate: false);   // room above for its upper lights
        if (_garlandTimer.Tag == null)
        {
            _garlandTimer.Tag = true;
            _garlandTimer.Tick += (_, _) => Measure("garland", GarlandTick);
        }
        _garlandShown = false;
        Garland.Opacity = 0;
        _garlandLast = DateTime.UtcNow;
        if (kind.Length > 0) _garlandTimer.Start(); else _garlandTimer.Stop();
        GarlandTick();
    }

    private void GarlandTick()
    {
        if (Garland.Kind.Length == 0) { _garlandTimer.Stop(); return; }
        if (Morphing) return;   // frames go to the island while it moves; the lights twinkle on after
        var now = DateTime.UtcNow;
        double dt = Math.Min((now - _garlandLast).TotalSeconds, 0.2);
        _garlandLast = now;
        bool show = _mode is Mode.Compact or Mode.Toast && !_hidden && !_fullscreenHidden && !_gameMode && IsVisible;
        if (show != _garlandShown)
        {
            _garlandShown = show;
            // away fast as the island opens (it would sit across the page), back gently once it has folded
            Garland.BeginAnimation(OpacityProperty, new DoubleAnimation(show ? 1 : 0, TimeSpan.FromMilliseconds(show ? 450 : 120))
            {
                BeginTime = TimeSpan.FromMilliseconds(show ? 250 : 0),
            });
        }
        if (!show) return;
        Garland.Still = Lite;
        if (Lite) { _garlandTimer.Interval = TimeSpan.FromMilliseconds(500); Garland.InvalidateVisual(); return; }
        _garlandTimer.Interval = TimeSpan.FromMilliseconds(66);
        if (Garland.Kind.Length > 0) Garland.Step(dt);
    }
}
