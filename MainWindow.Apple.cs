using System.Text;
using System.Text.RegularExpressions;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using DynamicIsland.Services;

namespace DynamicIsland;

/// <summary>Apple's current conventions on the island: title-style section headers, interactive glass buttons.</summary>
public partial class MainWindow
{
    private static readonly HashSet<string> Acronyms =
        ["CPU", "GPU", "RAM", "VPN", "USB", "FPS", "AI", "ID", "API", "URL", "PIN", "SSD", "HDD", "DNS", "IP", "UV", "PC", "OS", "RGB", "HDR",
         "EQ", "TV", "GB", "MB", "ICS", "SMS", "PDF", "ZIP", "OCR", "AM", "FM", "PRO", "LIVE", "AUX", "HDMI", "NFC", "GPS", "BT"];

    /// <summary>"ПУНКТ УПРАВЛЕНИЯ" → "Пункт управления" (abbreviations stay as they are; text that already has lowercase is left alone).</summary>
    internal static string SentenceCase(string s)
    {
        if (string.IsNullOrWhiteSpace(s) || s.Any(char.IsLower) || !s.Any(char.IsLetter)) return s;
        var sb = new StringBuilder();
        bool first = true;
        foreach (var part in Regex.Split(s, @"([^\p{L}\p{N}]+)"))
        {
            if (part.Length == 0) continue;
            if (!char.IsLetterOrDigit(part[0])) { sb.Append(part); continue; }
            bool keep = Acronyms.Contains(part);
            var word = keep ? part : part.ToLower(Loc.Culture);
            if (first && !keep && char.IsLetter(word[0])) word = char.ToUpper(word[0], Loc.Culture) + word[1..];
            first = false;
            sb.Append(word);
        }
        return sb.ToString();
    }

    private void TitleCaseCaptions(DependencyObject root)
    {
        var caption = TryFindResource("Caption") as Style;
        void Walk(DependencyObject d)
        {
            if (d is TextBlock tb && ReferenceEquals(tb.Style, caption) && tb.Text is { Length: > 0 } t) tb.Text = SentenceCase(t);
            foreach (var c in LogicalTreeHelper.GetChildren(d).OfType<DependencyObject>()) Walk(c);
        }
        Walk(root);
    }

}
