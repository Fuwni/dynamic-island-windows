#if DEBUG   // a test: not in the release build
using System.IO;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using DynamicIsland.Services;

namespace DynamicIsland;

public partial class MainWindow
{
    /// <summary>Test (with --cover, while tools/fake_axel.py runs): what each number of Axel Keys does, through real broadcasts; pictures of the pill and the settings tile.</summary>
    private async Task RunAxelKeysTestAsync(string dir)
    {
        Directory.CreateDirectory(dir);
        var lines = new List<string>();
        void Check(string what, bool ok) => lines.Add((ok ? "ok    " : "FAIL  ") + what);
        async Task Send(int number) { Native.PostMessage(0xFFFF, _axelEventMsg, number, IntPtr.Zero); await Task.Delay(400); }
        void Shot(FrameworkElement el, string name)
        {
            var rtb = new RenderTargetBitmap((int)Math.Ceiling(el.ActualWidth * 2), (int)Math.Ceiling(el.ActualHeight * 2), 192, 192, PixelFormats.Pbgra32);
            rtb.Render(el);
            CaptureService.SavePng(rtb, Path.Combine(dir, name + ".png"));
        }
        Island.IsHitTestVisible = false; _settings.ExpandOnHover = false;
        await Task.Delay(4000);
        SetMode(Mode.Compact); await Task.Delay(1200);

        ListenToAxelKeys(); await Task.Delay(1000);
        Check($"it answers when Atoll starts later: state {_axelState}", _axelState == AxelOn);

        foreach (var (n, title) in new[] { (1, "Слово исправлено"), (2, "Раскладка исправлена"), (3, "Пробелы исправлены"), (4, "Текст исправлен") })
        {
            HideKeyPill(); _keyTitle?.SetCurrentValue(System.Windows.Controls.TextBlock.TextProperty, "");
            await Send(n);
            Check($"{n}: \"{_keyTitle?.Text}\" \"{_keySub?.Text}\"", _keyTitle?.Text == L.T(title) && _keySub?.Text == "Axel Keys" && _keyTimer.IsEnabled);
            if (n == 1) Shot(Root, "pill");
        }
        HideKeyPill();
        foreach (var n in new[] { 0, 5, 9, 13, 99, -1 }) await Send(n);
        Check("unknown numbers are skipped", !_keyTimer.IsEnabled && _axelState == AxelOn);
        _settings.ShowAxelKeys = false; await Send(1);
        Check("switched off: no pill", !_keyTimer.IsEnabled);
        _settings.ShowAxelKeys = true;
        await Send(11); Check("11: paused, no pill", _axelState == AxelPaused && !_keyTimer.IsEnabled);
        await Send(12); Check("12: closed, no pill", _axelState == AxelClosed && !_keyTimer.IsEnabled);
        Visibility = Visibility.Hidden; await Send(10);
        Check("10: heard with the island hidden", _axelState == AxelOn);
        Visibility = Visibility.Visible;

        // no message is handled between these calls, so nobody answers
        for (int i = 0; i < 3; i++) { _axelNews = DateTime.Now.AddMinutes(-2); WatchAxelKeys(); }
        Check("three questions unanswered: still on", _axelState == AxelOn);
        _axelNews = DateTime.Now.AddMinutes(-2); WatchAxelKeys();
        Check("then taken for closed", _axelState == AxelClosed);

        await Send(10);
        var tile = AxelKeysTile();
        var host = new Window { Content = new System.Windows.Controls.Border { Padding = new Thickness(12), Background = new SolidColorBrush(Color.FromRgb(0x14, 0x14, 0x16)), Child = tile }, Width = 520, SizeToContent = SizeToContent.Height, WindowStyle = WindowStyle.None, ShowInTaskbar = false, ShowActivated = false, Left = -4000, Top = 0, Background = new SolidColorBrush(Color.FromRgb(0x14, 0x14, 0x16)) };
        host.Resources.MergedDictionaries.Add(Resources);
        host.Show(); await Task.Delay(600);
        Shot((FrameworkElement)host.Content, "tile");
        host.Close();

        File.WriteAllLines(Path.Combine(dir, "axel.txt"), lines);
        Application.Current.Shutdown();
    }
}
#endif
