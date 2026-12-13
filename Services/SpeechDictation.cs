using Windows.Globalization;
using Windows.Media.SpeechRecognition;

namespace DynamicIsland.Services;

public sealed class SpeechDictation : IAsyncDisposable
{
    private readonly SpeechRecognizer _recognizer;
    private int _stopped;

    public event Action<string>? TextRecognized;
    public event Action<string>? TextHypothesized;

    private SpeechDictation(SpeechRecognizer recognizer)
    {
        _recognizer = recognizer;
        _recognizer.ContinuousRecognitionSession.ResultGenerated += (_, args) =>
        {
            if (args.Result.Status == SpeechRecognitionResultStatus.Success && !string.IsNullOrWhiteSpace(args.Result.Text))
                TextRecognized?.Invoke(args.Result.Text.Trim());
        };
        _recognizer.HypothesisGenerated += (_, args) =>
        {
            if (!string.IsNullOrWhiteSpace(args.Hypothesis.Text))
                TextHypothesized?.Invoke(args.Hypothesis.Text.Trim());
        };
    }

    public static async Task<SpeechDictation> StartAsync(string languageTag)
    {
        var recognizer = new SpeechRecognizer(new Language(languageTag));
        try
        {
            recognizer.Constraints.Add(new SpeechRecognitionTopicConstraint(SpeechRecognitionScenario.Dictation, "dictation"));
            recognizer.Timeouts.EndSilenceTimeout = TimeSpan.FromMilliseconds(450);
            var compilation = await recognizer.CompileConstraintsAsync();
            if (compilation.Status != SpeechRecognitionResultStatus.Success)
                throw new InvalidOperationException($"Speech recognition for {languageTag} is unavailable: {compilation.Status}.");

            var dictation = new SpeechDictation(recognizer);
            await recognizer.ContinuousRecognitionSession.StartAsync();
            return dictation;
        }
        catch
        {
            recognizer.Dispose();
            throw;
        }
    }

    public async Task StopAsync()
    {
        if (Interlocked.Exchange(ref _stopped, 1) != 0) return;
        try { await _recognizer.ContinuousRecognitionSession.StopAsync(); }
        finally { _recognizer.Dispose(); }
    }

    public async ValueTask DisposeAsync() => await StopAsync();
}
