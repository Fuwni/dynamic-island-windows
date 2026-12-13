using System.ComponentModel;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Threading;
using DynamicIsland.Services;

namespace DynamicIsland;

public partial class MainWindow
{
    private bool _obsIsRecording;
    private bool _obsStarting;
    private bool _obsSuppressKeyUp;
    private IntPtr _obsKeyboardHook;
    private Native.HookProc? _obsKeyboardHookProc;
    private readonly HashSet<uint> _obsPressedKeys = [];
    private readonly object _obsPressedKeysLock = new();

    private void InitObsKeyboardHook()
    {
        if (_obsKeyboardHook != IntPtr.Zero) return;
        _obsKeyboardHookProc = ObsKeyboardHook;
        _obsKeyboardHook = Native.SetWindowsHookEx(Native.WH_KEYBOARD_LL, _obsKeyboardHookProc, Native.GetModuleHandle(null), 0);
        if (_obsKeyboardHook == IntPtr.Zero)
            Log.Write("OBS hotkey: keyboard hook failed: " + new Win32Exception(Marshal.GetLastWin32Error()).Message);
    }

    private void ShutdownObsKeyboardHook()
    {
        if (_obsKeyboardHook != IntPtr.Zero && !Native.UnhookWindowsHookEx(_obsKeyboardHook))
            Log.Write("OBS hotkey: keyboard hook cleanup failed");
        _obsKeyboardHook = IntPtr.Zero;
        _obsKeyboardHookProc = null;
        lock (_obsPressedKeysLock) _obsPressedKeys.Clear();
        _obsSuppressKeyUp = false;
    }

    private IntPtr ObsKeyboardHook(int code, IntPtr message, IntPtr data)
    {
        if (code != Native.HC_ACTION || !_settings.UseObsForRecording)
            return Native.CallNextHookEx(_obsKeyboardHook, code, message, data);

        var input = Marshal.PtrToStructure<Native.KBDLLHOOKSTRUCT>(data);
        var kind = message.ToInt32();
        bool down = kind is Native.WM_KEYDOWN or Native.WM_SYSKEYDOWN;
        bool up = kind is Native.WM_KEYUP or Native.WM_SYSKEYUP;
        if (!down && !up) return Native.CallNextHookEx(_obsKeyboardHook, code, message, data);

        bool handle;
        bool start = false;
        lock (_obsPressedKeysLock)
        {
            uint key = input.vkCode;
            if (down)
            {
                bool firstDown = _obsPressedKeys.Add(key);
                bool win = _obsPressedKeys.Contains(0x5B) || _obsPressedKeys.Contains(0x5C);
                bool alt = _obsPressedKeys.Contains(0x12) || _obsPressedKeys.Contains(0xA4) || _obsPressedKeys.Contains(0xA5);
                handle = win && alt && key == 0x52;
                if (handle && firstDown)
                {
                    _obsSuppressKeyUp = true;
                    start = true;
                }
            }
            else
            {
                _obsPressedKeys.Remove(key);
                handle = key == 0x52 && _obsSuppressKeyUp;
                if (handle) _obsSuppressKeyUp = false;
            }
        }

        if (start)
            Dispatcher.BeginInvoke((Action)(() => _ = RunAction("record")), DispatcherPriority.Background);
        return handle ? new IntPtr(1) : Native.CallNextHookEx(_obsKeyboardHook, code, message, data);
    }

    private async Task StartObsRecordingAsync()
    {
        if (_obsStarting) return;
        _obsStarting = true;
        try
        {
            if (!IsObsRunning())
            {
                var path = FindObsPath();
                if (path == null)
                {
                    ShowToast("", L.T("OBS не найден"), L.T("Установите OBS Studio или укажите путь к obs64.exe в настройках записи."), ms: 4000);
                    return;
                }

                using var process = Process.Start(new ProcessStartInfo(path)
                {
                    UseShellExecute = false,
                    WorkingDirectory = Path.GetDirectoryName(path)!,
                });
                if (process == null) throw new InvalidOperationException(L.T("Не удалось запустить OBS."));
                await Task.Delay(TimeSpan.FromSeconds(2.5));
            }

            var service = new ObsWebSocketService(_settings.ObsWebSocketPort, _settings.ObsWebSocketPassword);
            using (service)
                await service.SendRequestAsync("StartRecord");

            _obsIsRecording = true;
            BuildHome();
            ShowToast("", L.T("Запись начата"), L.T("Запись экрана в OBS началась автоматически."), ms: 3000);
        }
        catch (Exception ex)
        {
            Log.Write("obs start recording: " + ex.Message);
            ShowToast("", L.T("Не удалось начать запись"), ex.Message, ms: 4000);
        }
        finally
        {
            _obsStarting = false;
        }
    }

    private async Task StopObsRecordingAsync()
    {
        try
        {
            using var service = new ObsWebSocketService(_settings.ObsWebSocketPort, _settings.ObsWebSocketPassword);
            await service.SendRequestAsync("StopRecord");

            _obsIsRecording = false;
            BuildHome();
            ShowToast("", L.T("Остановлено"), L.T("Запись в OBS остановлена. Окно OBS остаётся открытым."), ms: 3000);
        }
        catch (Exception ex)
        {
            Log.Write("obs stop recording: " + ex.Message);
            ShowToast("", L.T("Ошибка остановки"), ex.Message, ms: 4000);
        }
    }

    private string? FindObsPath()
    {
        if (!string.IsNullOrWhiteSpace(_settings.ObsPath))
            return File.Exists(_settings.ObsPath) ? _settings.ObsPath : null;

        return new[]
        {
            @"C:\Program Files\obs-studio\bin\64bit\obs64.exe",
            @"C:\Program Files\obs-studio\bin\32bit\obs32.exe",
            @"C:\Program Files (x86)\obs-studio\bin\64bit\obs64.exe",
            @"C:\Program Files (x86)\obs-studio\bin\32bit\obs32.exe",
        }.FirstOrDefault(File.Exists);
    }

    private static bool IsObsRunning()
    {
        foreach (var name in new[] { "obs64", "obs32", "obs" })
        {
            var processes = Process.GetProcessesByName(name);
            try { if (processes.Length > 0) return true; }
            finally { foreach (var process in processes) process.Dispose(); }
        }
        return false;
    }
}
