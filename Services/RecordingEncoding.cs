using ScreenRecorderLib;

namespace DynamicIsland.Services;

/// <summary>Saved recording preferences. Defaults match the original recorder.</summary>
public sealed record RecordingEncoding
{
    public string Codec { get; init; } = "h264";
    public string RateControl { get; init; } = "quality";
    public int Quality { get; init; } = 80;
    public int BitrateMbps { get; init; } = 12;
    public int Framerate { get; init; } = 60;
    public bool FixedFramerate { get; init; }
    public bool HardwareEncoding { get; init; } = true;
    public bool CaptureCursor { get; init; } = true;

    public RecordingEncoding Normalize() => this with
    {
        Codec = Codec == "h265" ? "h265" : "h264",
        RateControl = RateControl == "cbr" ? "cbr" : "quality",
        Quality = Math.Clamp(Quality, 1, 100),
        BitrateMbps = Math.Clamp(BitrateMbps, 1, 100),
        Framerate = Framerate is 24 or 30 or 60 ? Framerate : 60,
    };

    internal VideoEncoderOptions CreateVideoOptions()
    {
        var value = Normalize();
        var options = new VideoEncoderOptions
        {
            Framerate = value.Framerate,
            IsFixedFramerate = value.FixedFramerate,
            IsHardwareEncodingEnabled = value.HardwareEncoding,
            Quality = value.Quality,
            Bitrate = value.BitrateMbps * 1_000_000,
        };
        if (value.Codec == "h265")
            options.Encoder = new H265VideoEncoder
            {
                BitrateMode = value.RateControl == "cbr" ? H265BitrateControlMode.CBR : H265BitrateControlMode.Quality,
            };
        else
            options.Encoder = new H264VideoEncoder
            {
                BitrateMode = value.RateControl == "cbr" ? H264BitrateControlMode.CBR : H264BitrateControlMode.Quality,
                EncoderProfile = H264Profile.High,
            };
        return options;
    }
}
