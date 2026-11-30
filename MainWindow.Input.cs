using System.Windows;
using DynamicIsland.Services;

namespace DynamicIsland;

public partial class MainWindow
{
    private string? _lastInputState;

    /// <summary>Keep non-compact content interactive even after an interrupted native/visual transition.</summary>
    private void EnsureContentInput()
    {
        if (_mode == Mode.Compact || _hidden || _fullscreenHidden || !IsEnabled) return;
        bool recovered = false;
        if (_yield.Reset()) { StopYield(reopen: false); recovered = true; }
        if (_hwnd != IntPtr.Zero && (Native.GetWindowLong(_hwnd, Native.GWL_EXSTYLE) & WS_EX_TRANSPARENT) != 0)
        {
            ClickThrough(false);
            recovered = true;
        }
        if (!Root.IsHitTestVisible) { Root.IsHitTestVisible = true; recovered = true; }
        foreach (var (mode, view) in new (Mode, FrameworkElement)[]
        {
            (Mode.Compact, CompactView), (Mode.Expanded, ExpandedView), (Mode.Toast, ToastView),
            (Mode.Claude, ClaudeView), (Mode.Drop, DropView), (Mode.Command, CommandView),
        })
        {
            bool accepts = mode == _mode;
            if (view.IsHitTestVisible == accepts) continue;
            view.IsHitTestVisible = accepts;
            recovered = true;
        }
        if (recovered) Log.Write($"input: restored content input, mode={_mode}");
    }

    private void TraceInputState()
    {
        bool transparent = _hwnd != IntPtr.Zero && (Native.GetWindowLong(_hwnd, Native.GWL_EXSTYLE) & WS_EX_TRANSPARENT) != 0;
        string state = $"mode={_mode}, enabled={IsEnabled}, root={Root.IsHitTestVisible}, island={Island.IsHitTestVisible}, expanded={ExpandedView.IsHitTestVisible}, transparent={transparent}, yielding={_yield.Yielding}, hidden={_hidden}, fullscreen={_fullscreenHidden}, dragging={_dragging}";
        if (state == _lastInputState) return;
        _lastInputState = state;
        Log.Write("input: " + state);
    }
}
