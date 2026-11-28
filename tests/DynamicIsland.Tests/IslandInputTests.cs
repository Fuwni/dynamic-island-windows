using System.Reflection;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using DynamicIsland.Views;
using Xunit;

namespace DynamicIsland.Tests;

public class IslandInputTests
{
    private static bool IsInteractive(DependencyObject element) => (bool)typeof(MainWindow)
        .GetMethod("IsInteractive", BindingFlags.Static | BindingFlags.NonPublic)!.Invoke(null, [element])!;

    [Fact]
    public void CardContentDoesNotStartAnIslandDrag() => OnSta(() =>
    {
        var label = new TextBlock { Text = "Music" };
        var content = new StackPanel();
        content.Children.Add(label);
        var card = new Border { Cursor = Cursors.Hand, Child = content };

        Assert.True(IsInteractive(label));
        Assert.True(IsInteractive(card));
    });

    [Fact]
    public void ControlsWithTheirOwnGesturesDoNotStartAnIslandDrag() => OnSta(() =>
    {
        Assert.True(IsInteractive(new Scrubber()));
        Assert.True(IsInteractive(new ComboBox()));
        Assert.True(IsInteractive(new ScrollViewer()));
    });

    [Fact]
    public void EmptyBackgroundRemainsDraggable() => OnSta(() =>
    {
        var label = new TextBlock { Text = "Background" };
        var background = new Border { Child = label };

        Assert.False(IsInteractive(label));
        Assert.False(IsInteractive(background));
    });

    private static void OnSta(Action check)
    {
        Exception? error = null;
        var thread = new Thread(() => { try { check(); } catch (Exception e) { error = e; } });
        thread.SetApartmentState(ApartmentState.STA);
        thread.Start();
        thread.Join();
        if (error != null) System.Runtime.ExceptionServices.ExceptionDispatchInfo.Capture(error).Throw();
    }
}
