using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Threading;
using DynamicIsland.Services;

namespace DynamicIsland;

public partial class MainWindow
{
    private SpeechDictation? _dictation;
    private IntPtr _dictationKeyboardHook;
    private Native.HookProc? _dictationKeyboardHookProc;
    private IntPtr _dictationTargetWindow;
    private bool _dictationRequested;
    private bool _dictationStarting;
    private bool _dictationToTextTools;
    private bool _capturingDictationHotkey;
    private bool _dictationDraftActive;
    private int _dictationDraftStart;
    private int _dictationDraftLength;
    private string _dictationProvisionalText = "";
    private int _dictationPhysicalKeyDown;

    private void InitDictationControls()
    {
        if (_dictationKeyboardHook != IntPtr.Zero) return;
        _dictationKeyboardHookProc = DictationKeyboardHook;
        _dictationKeyboardHook = Native.SetWindowsHookEx(Native.WH_KEYBOARD_LL, _dictationKeyboardHookProc, Native.GetModuleHandle(null), 0);
        if (_dictationKeyboardHook == IntPtr.Zero)
            Log.Write("dictation hotkey: keyboard hook failed: " + new Win32Exception(Marshal.GetLastWin32Error()).Message);
    }

    private void ShutdownDictationKeyboardHook()
    {
        if (_dictationKeyboardHook == IntPtr.Zero) return;
        if (!Native.UnhookWindowsHookEx(_dictationKeyboardHook))
            Log.Write("dictation hotkey: keyboard hook cleanup failed");
        _dictationKeyboardHook = IntPtr.Zero;
        _dictationKeyboardHookProc = null;
    }

    private void ShutdownDictation()
    {
        ShutdownDictationKeyboardHook();
        _dictationRequested = false;
        var session = _dictation;
        _dictation = null;
        if (session != null) _ = StopDictationSessionQuietlyAsync(session);
    }

    private static async Task StopDictationSessionQuietlyAsync(SpeechDictation session)
    {
        try { await session.StopAsync(); }
        catch (Exception ex) { Log.Write("dictation shutdown: " + ex.GetType().Name); }
    }

    private IntPtr DictationKeyboardHook(int code, IntPtr message, IntPtr data)
    {
        if (code == Native.HC_ACTION && !_capturingDictationHotkey
            && Enum.TryParse<Key>(_settings.DictationHotkey, out var key))
        {
            int vk = KeyInterop.VirtualKeyFromKey(key);
            var info = Marshal.PtrToStructure<Native.KBDLLHOOKSTRUCT>(data);
            int msg = message.ToInt32();
            bool down = msg == Native.WM_KEYDOWN || msg == Native.WM_SYSKEYDOWN;
            bool up = msg == Native.WM_KEYUP || msg == Native.WM_SYSKEYUP;
            if (info.vkCode == (uint)vk && (down || up))
            {
                if (down && !Native.KeyDown(17) && !Native.KeyDown(18) && !Native.KeyDown(16)
                    && !Native.KeyDown(91) && !Native.KeyDown(92))
                {
                    if (Interlocked.Exchange(ref _dictationPhysicalKeyDown, 1) == 0)
                    {
                        Dispatcher.BeginInvoke((Action)(() =>
                        {
                            if (_settings.DictationMode == "Hold")
                                _ = StartDictationAsync(toTextTools: false);
                            else if (_dictationRequested)
                                _ = StopDictationAsync();
                            else
                                _ = StartDictationAsync(toTextTools: false);
                        }), DispatcherPriority.Background);
                    }
                    return new IntPtr(1);
                }
                if (up && Interlocked.Exchange(ref _dictationPhysicalKeyDown, 0) == 1)
                {
                    if (_settings.DictationMode == "Hold")
                        Dispatcher.BeginInvoke((Action)(() => _ = StopDictationAsync()), DispatcherPriority.Background);
                    return new IntPtr(1);
                }
            }
        }
        return Native.CallNextHookEx(_dictationKeyboardHook, code, message, data);
    }

    private async Task StartDictationAsync(bool toTextTools)
    {
        if (Settings.ReadOnly || _dictationRequested || _dictationStarting) return;
        _dictationRequested = true;
        _dictationStarting = true;
        _dictationToTextTools = toTextTools;
        _dictationDraftActive = false;
        _dictationProvisionalText = "";
        _dictationTargetWindow = Native.GetForegroundWindow();
        if (toTextTools) TextToolsBox.Focus();
        DictationButton.Content = L.T("Подключаюсь…");
        DictationStatus.Text = L.T("Подключаю микрофон…");
        try
        {
            var session = await SpeechDictation.StartAsync(_settings.DictationLanguage);
            if (!_dictationRequested)
            {
                await session.StopAsync();
                return;
            }
            _dictation = session;
            session.TextHypothesized += InsertDictationHypothesis;
            session.TextRecognized += InsertDictatedText;
            DictationButton.Content = L.T("Идёт диктовка · Стоп");
            DictationStatus.Text = _settings.DictationMode == "Hold"
                ? L.T("Говорите; отпустите клавишу, чтобы остановить.")
                : L.T("Говорите; нажмите клавишу ещё раз, чтобы остановить.");
        }
        catch (Exception ex)
        {
            _dictationRequested = false;
            DictationButton.Content = L.T("Начать диктовку");
            DictationStatus.Text = L.T("Не удалось включить распознавание:") + " " + ex.Message;
            Log.Write("dictation start: " + ex.GetType().Name);
        }
        finally
        {
            _dictationStarting = false;
        }
    }

    private async Task StopDictationAsync()
    {
        if (!_dictationRequested && _dictation == null) return;
        CommitDictationDraft();
        _dictationRequested = false;
        var session = _dictation;
        _dictation = null;
        if (session != null)
        {
            session.TextHypothesized -= InsertDictationHypothesis;
            session.TextRecognized -= InsertDictatedText;
            try { await session.StopAsync(); }
            catch (Exception ex) { Log.Write("dictation stop: " + ex.GetType().Name); }
        }
        DictationButton.Content = L.T("Начать диктовку");
        DictationStatus.Text = L.T("Диктовка остановлена.");
    }

    private void InsertDictationHypothesis(string text)
    {
        if (string.IsNullOrWhiteSpace(text)) return;
        Dispatcher.BeginInvoke((Action)(() => ReplaceDictationDraft(text.Trim(), final: false)));
    }

    private void InsertDictatedText(string text)
    {
        if (string.IsNullOrWhiteSpace(text)) return;
        Dispatcher.BeginInvoke((Action)(() => ReplaceDictationDraft(text.Trim(), final: true)));
    }

    private void ReplaceDictationDraft(string text, bool final)
    {
        if (!_dictationRequested) return;
        string text2 = final ? text + " " : text;
        if (_dictationToTextTools)
        {
            if (!_dictationDraftActive)
            {
                _dictationDraftStart = TextToolsBox.SelectionStart;
                _dictationDraftLength = TextToolsBox.SelectionLength;
                _dictationDraftActive = true;
            }
            TextToolsBox.Select(_dictationDraftStart, _dictationDraftLength);
            TextToolsBox.SelectedText = text2;
            _dictationDraftLength = text2.Length;
            TextToolsBox.CaretIndex = _dictationDraftStart + text2.Length;
            TextToolsBox.Focus();
        }
        else
        {
            if (_dictationTargetWindow == IntPtr.Zero || Native.GetForegroundWindow() != _dictationTargetWindow)
            {
                _dictationProvisionalText = "";
                DictationStatus.Text = L.T("Активное окно изменилось; диктовка остановлена, чтобы не вставить текст не туда.");
                _ = StopDictationAsync();
                return;
            }
            try
            {
                if (_dictationProvisionalText.Length > 0)
                    Native.BackspaceText(_dictationProvisionalText);
                Native.TypeText(text2);
            }
            catch (Exception ex)
            {
                DictationStatus.Text = L.T("Не удалось вставить распознанный текст:") + " " + ex.Message;
                _ = StopDictationAsync();
                return;
            }
        }
        _dictationProvisionalText = final ? "" : text2;
        if (final) _dictationDraftActive = false;
    }

    private void CommitDictationDraft()
    {
        string provisional = _dictationProvisionalText;
        if (provisional.Length == 0) return;
        _dictationProvisionalText = "";
        if (_shutDown) return;
        try
        {
            if (_dictationToTextTools)
            {
                TextToolsBox.Select(_dictationDraftStart, _dictationDraftLength);
                TextToolsBox.SelectedText = provisional + " ";
                TextToolsBox.CaretIndex = _dictationDraftStart + provisional.Length + 1;
                _dictationDraftActive = false;
            }
            else if (_dictationTargetWindow != IntPtr.Zero && Native.GetForegroundWindow() == _dictationTargetWindow)
            {
                Native.BackspaceText(provisional);
                Native.TypeText(provisional + " ");
            }
        }
        catch (Exception ex)
        {
            Log.Write("dictation draft: " + ex.GetType().Name);
        }
    }

    private void DictationButton_Click(object sender, RoutedEventArgs e)
    {
        if (_settings.DictationMode == "Hold") return;
        if (_dictationRequested) _ = StopDictationAsync();
        else _ = StartDictationAsync(toTextTools: true);
    }

    private void DictationButton_MouseDown(object sender, MouseButtonEventArgs e)
    {
        if (_settings.DictationMode == "Hold") _ = StartDictationAsync(toTextTools: true);
    }

    private void DictationButton_MouseUp(object sender, MouseButtonEventArgs e)
    {
        if (_settings.DictationMode == "Hold") _ = StopDictationAsync();
    }

    private void DictationHotkeyCapture_Click(object sender, RoutedEventArgs e)
    {
        _capturingDictationHotkey = true;
        DictationHotkeyButton.Content = L.T("Нажмите F1–F24…");
        DictationHotkeyButton.Focus();
    }

    private void DictationHotkeyCapture_PreviewKeyDown(object sender, KeyEventArgs e)
    {
        if (!_capturingDictationHotkey) return;
        e.Handled = true;
        var key = e.Key == Key.System ? e.SystemKey : e.Key;
        if (key == Key.Escape)
        {
            _capturingDictationHotkey = false;
            DictationHotkeyButton.Content = L.F("Клавиша: {0}", _settings.DictationHotkey);
        }
        else if ((int)key < (int)Key.F1 || (int)key > (int)Key.F24)
        {
            DictationStatus.Text = L.T("Выберите одну из клавиш F1–F24.");
        }
        else
        {
            _settings.DictationHotkey = key.ToString();
            _settings.Save();
            _capturingDictationHotkey = false;
            DictationHotkeyButton.Content = L.F("Клавиша: {0}", _settings.DictationHotkey);
        }
    }

    private void DictationMode_Changed(object sender, SelectionChangedEventArgs e)
    {
        if (_settingsLoading || DictationModeBox.SelectedItem is not ComboBoxItem { Tag: string tag }) return;
        _settings.DictationMode = tag;
        _settings.Save();
    }

    private void DictationLanguage_Changed(object sender, SelectionChangedEventArgs e)
    {
        if (_settingsLoading || DictationLanguageBox.SelectedItem is not ComboBoxItem { Tag: string tag }) return;
        _settings.DictationLanguage = tag;
        _settings.Save();
    }
}
