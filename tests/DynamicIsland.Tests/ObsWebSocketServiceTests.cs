using DynamicIsland.Services;
using Xunit;

namespace DynamicIsland.Tests;

public class ObsWebSocketServiceTests
{
    [Fact]
    public void AuthenticationMatchesObsWebSocketV5ChallengeFormula() =>
        Assert.Equal(
            "zTM5ki6L2vVvBQiTG9ckH1Lh64AbnCf6XZ226UmnkIA=",
            ObsWebSocketService.BuildAuthentication("password", "salt", "challenge"));
}
