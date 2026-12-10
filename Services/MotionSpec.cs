namespace DynamicIsland.Services;

/// <summary>
/// The island's motion in one place: the spring of every moving part, the delays between them and how close counts
/// as there. A spring is told by how long one swing takes (response, s) and how quickly it calms down (damping
/// ratio: 1 arrives without overshoot, less bounces); stiffness and damping follow from those two.
/// </summary>
public static class MotionSpec
{
    public readonly record struct Preset(double Stiffness, double Damping, double Mass = 1)
    {
        public static Preset Of(double response, double dampingRatio, double mass = 1)
        {
            double w = 2 * Math.PI / response;
            return new Preset(w * w * mass, 2 * dampingRatio * w * mass, mass);
        }

        /// <summary>The same curve, played <paramref name="f"/> times faster.</summary>
        public Preset Faster(double f) => this with { Stiffness = Stiffness * f * f, Damping = Damping * f };

        /// <summary>Just as quick, without the overshoot (damping ratio 1).</summary>
        public Preset Calm => this with { Damping = 2 * Math.Sqrt(Stiffness * Mass) };
    }

    // the four characters, for anything new
    public static readonly Preset Snappy = Preset.Of(0.30, 0.80);
    public static readonly Preset Bouncy = Preset.Of(0.40, 0.55);
    public static readonly Preset Smooth = Preset.Of(0.35, 1.00);
    public static readonly Preset Gentle = Preset.Of(0.60, 0.90);

    // ---- the island's outline
    // Width and height after Morph island (designbookmark.com, tokens.css): the width is stiffer, so a change lands
    // sideways first and then drops into place; folding, the height is 1.3 times stiffer.
    public static readonly Preset Width = new(380, 24);
    public static readonly Preset Height = new(300, 22);
    public static readonly Preset HeightFolding = new(390, 22);
    /// <summary>A sung line's width: livelier than usual, a little past the size and back.</summary>
    public static readonly Preset WidthLively = new(230, 19);
    /// <summary>The corner radius never overshoots: a corner bulging past round looks broken, not alive.</summary>
    public static readonly Preset Corner = Smooth;
    /// <summary>In from the edge and away into it.</summary>
    public static readonly Preset Lift = new(300, 24);
    /// <summary>Settings → "Fast animations": everything this many times quicker, with the same feel.</summary>
    public static readonly double FastFactor = Math.Sqrt(1.65);

    // ---- the island's body
    public static readonly Preset Press = new(520, 18);
    /// <summary>Squash and stretch: underdamped, wobbles a couple of times like a drop of water.</summary>
    public static readonly Preset Jelly = new(420, 12);
    public static readonly Preset Skew = new(300, 10);
    /// <summary>Floating to a place after a drag: the throw and the settle stay soft.</summary>
    public static readonly Preset Glide = new(560, 38);
    /// <summary>In the hand: follows it closely, without lag or wobble.</summary>
    public static readonly Preset Hand = new(1500, 72);
    public static readonly Preset Reach = new(210, 17);
    public static readonly Preset Lean = new(190, 16);
    /// <summary>The point of the outline nearest the cursor: quick, a little springy.</summary>
    public static readonly Preset Lead = new(240, 15);
    /// <summary>The whole island after it: slower, goes part of the way.</summary>
    public static readonly Preset Body = new(85, 13);
    public static readonly Preset CharacterJump = new(260, 9);

    // ---- content (a page, the pill's text) as the shape changes
    public static readonly Preset ContentIn = Preset.Of(0.42, 1);
    public static readonly Preset ContentOut = Preset.Of(0.19, 1);
    public static readonly Preset ContentGrow = Width;
    public static readonly Preset ContentShrink = Preset.Of(0.26, 1);
    /// <summary>New content waits this long (s) for the outline to get going.</summary>
    public const double ContentDelay = 0.09;
    /// <summary>The scale content grows in from and shrinks out to.</summary>
    public const double ContentScale = 0.9;
    /// <summary>The blur (px) of content that is fully transparent; none at full opacity.</summary>
    public const double ContentBlur = 6;

    /// <summary>
    /// Opening, the height starts this long (s) after the width (it widens, then drops open); folding, the width
    /// waits for the height. Only when both change: a sung line that only widens must not lag behind the song.
    /// </summary>
    public const double StageDelay = 0.05;

    // ---- how close counts as there, in the value's own units
    public const double Px = 0.15;
    public const double Scale = 0.0006;
    public const double Degrees = 0.02;
    public const double Fraction = 0.002;

    /// <summary>The longest step one frame takes (s): after a hitch the motion goes on from where it was instead of jumping ahead.</summary>
    public const double MaxStep = 1 / 30.0;
}
