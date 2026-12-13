using System.IO;
using System.Net.WebSockets;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace DynamicIsland.Services;

/// <summary>Small OBS WebSocket 5.x client for local recording controls.</summary>
public sealed class ObsWebSocketService : IDisposable
{
    private const int MaxMessageBytes = 1024 * 1024;
    private readonly ClientWebSocket _socket = new();
    private readonly Uri _uri;
    private readonly string? _password;

    public ObsWebSocketService(int port, string? password = null)
    {
        if (port is < 1 or > 65535) throw new ArgumentOutOfRangeException(nameof(port));
        _uri = new Uri($"ws://localhost:{port}");
        _password = string.IsNullOrWhiteSpace(password) ? null : password;
    }

    public async Task SendRequestAsync(string requestType, CancellationToken cancellationToken = default)
    {
        try
        {
            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeout.CancelAfter(TimeSpan.FromSeconds(5));
            await _socket.ConnectAsync(_uri, timeout.Token);

            var hello = await ReceiveJsonAsync(timeout.Token);
            if (!hello.TryGetProperty("op", out var helloOp) || helloOp.GetInt32() != 0)
                throw new InvalidDataException("OBS did not send a WebSocket Hello message.");

            var identify = new Dictionary<string, object?>
            {
                ["rpcVersion"] = 1,
            };
            if (_password != null && hello.GetProperty("d").TryGetProperty("authentication", out var auth))
            {
                var salt = auth.GetProperty("salt").GetString() ?? throw new InvalidDataException("OBS sent no authentication salt.");
                var challenge = auth.GetProperty("challenge").GetString() ?? throw new InvalidDataException("OBS sent no authentication challenge.");
                identify["authentication"] = BuildAuthentication(_password, salt, challenge);
            }
            await SendJsonAsync(new { op = 1, d = identify }, timeout.Token);

            var identified = await ReceiveJsonAsync(timeout.Token);
            if (!identified.TryGetProperty("op", out var identifiedOp) || identifiedOp.GetInt32() != 2)
                throw new InvalidOperationException("OBS WebSocket identification failed. Check the password and WebSocket settings.");

            var requestId = Guid.NewGuid().ToString("N");
            await SendJsonAsync(new
            {
                op = 6,
                d = new { requestType, requestId }
            }, timeout.Token);

            while (true)
            {
                var response = await ReceiveJsonAsync(timeout.Token);
                if (!response.TryGetProperty("op", out var responseOp) || responseOp.GetInt32() != 7 ||
                    !response.TryGetProperty("d", out var data) ||
                    !data.TryGetProperty("requestId", out var id) ||
                    id.GetString() != requestId)
                    continue;

                if (!data.TryGetProperty("requestStatus", out var status) ||
                    !status.TryGetProperty("result", out var result))
                    throw new InvalidDataException("OBS sent an invalid request response.");
                if (!result.GetBoolean())
                {
                    var reason = status.TryGetProperty("comment", out var comment) ? comment.GetString() : null;
                    throw new InvalidOperationException(string.IsNullOrWhiteSpace(reason)
                        ? $"OBS rejected the {requestType} request."
                        : reason);
                }
                return;
            }
        }
        finally
        {
            if (_socket.State == WebSocketState.Open)
            {
                try { await _socket.CloseOutputAsync(WebSocketCloseStatus.NormalClosure, "bye", CancellationToken.None); }
                catch (WebSocketException) { }
            }
        }
    }

    internal static string BuildAuthentication(string password, string salt, string challenge)
    {
        var secret = Convert.ToBase64String(SHA256.HashData(Encoding.UTF8.GetBytes(password + salt)));
        return Convert.ToBase64String(SHA256.HashData(Encoding.UTF8.GetBytes(secret + challenge)));
    }

    private async Task SendJsonAsync(object value, CancellationToken cancellationToken)
    {
        var bytes = JsonSerializer.SerializeToUtf8Bytes(value);
        await _socket.SendAsync(new ArraySegment<byte>(bytes), WebSocketMessageType.Text, true, cancellationToken);
    }

    private async Task<JsonElement> ReceiveJsonAsync(CancellationToken cancellationToken)
    {
        var buffer = new byte[4096];
        using var message = new MemoryStream();
        WebSocketReceiveResult result;
        do
        {
            result = await _socket.ReceiveAsync(new ArraySegment<byte>(buffer), cancellationToken);
            if (result.MessageType == WebSocketMessageType.Close)
                throw new WebSocketException("OBS closed the WebSocket connection.");
            if (message.Length + result.Count > MaxMessageBytes)
                throw new InvalidDataException("OBS WebSocket message exceeded the size limit.");
            message.Write(buffer, 0, result.Count);
        } while (!result.EndOfMessage);

        using var document = JsonDocument.Parse(message.ToArray());
        return document.RootElement.Clone();
    }

    public void Dispose() => _socket.Dispose();
}
