using System.Text.Json;
using DynamicIsland.Services;
using ScreenRecorderLib;
using Xunit;

namespace DynamicIsland.Tests;

public class RecordingEncodingTests
{
    [Fact]
    public void DefaultsPreserveTheOriginalEncoding()
    {
        var value = new RecordingEncoding();
        var options = value.CreateVideoOptions();
        var encoder = Assert.IsType<H264VideoEncoder>(options.Encoder);
        Assert.Equal(H264BitrateControlMode.Quality, encoder.BitrateMode);
        Assert.Equal(H264Profile.High, encoder.EncoderProfile);
        Assert.Equal(60, options.Framerate);
        Assert.Equal(80, options.Quality);
        Assert.True(options.IsHardwareEncodingEnabled);
        Assert.True(value.CaptureCursor);
    }

    [Fact]
    public void HevcAndBitrateSettingsReachTheEncoder()
    {
        var value = new RecordingEncoding { Codec = "h265", RateControl = "cbr", BitrateMbps = 8, Framerate = 30, FixedFramerate = true, HardwareEncoding = false };
        var options = value.CreateVideoOptions();
        var encoder = Assert.IsType<H265VideoEncoder>(options.Encoder);
        Assert.Equal(H265BitrateControlMode.CBR, encoder.BitrateMode);
        Assert.Equal(8_000_000, options.Bitrate);
        Assert.Equal(30, options.Framerate);
        Assert.True(options.IsFixedFramerate);
        Assert.False(options.IsHardwareEncodingEnabled);
    }

    [Fact]
    public void InvalidSavedValuesAreBoundedAndUnknownCodecsFallBack()
    {
        var value = new RecordingEncoding { Codec = "av1", RateControl = "unknown", Quality = 500, BitrateMbps = int.MaxValue, Framerate = 0 }.Normalize();
        Assert.Equal("h264", value.Codec);
        Assert.Equal("quality", value.RateControl);
        Assert.Equal(100, value.Quality);
        Assert.Equal(100, value.BitrateMbps);
        Assert.Equal(60, value.Framerate);
        Assert.Equal(1, (value with { Quality = -1, BitrateMbps = -1 }).Normalize().Quality);
    }

    [Fact]
    public void PreferencesRoundTripAndOldSettingsKeepDefaults()
    {
        var value = new RecordingEncoding { Codec = "h265", RateControl = "cbr", Quality = 65, BitrateMbps = 20, Framerate = 24, HardwareEncoding = false, CaptureCursor = false };
        Assert.Equal(value, JsonSerializer.Deserialize<RecordingEncoding>(JsonSerializer.Serialize(value)));
        Assert.Equal(new RecordingEncoding(), JsonSerializer.Deserialize<Settings>("{}")!.RecordingEncoding);
    }
}
