"use client";

import StoryCharacter from "@/components/story/StoryCharacter";
import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 02 — Three People
 *
 * Three human characters emerge from the deep green void.
 * Each carries a line that defines their function in the studio.
 * Tags: VISION · BUILD · CREATE
 *
 * Timeline:
 *   0.00 → 0.10  bg shifts #0A0B08 → #0F1A12
 *   0.10 → 0.32  Karanveer (Visionary) fades + rises
 *   0.30 → 0.52  Pradhuman (Builder) fades + rises
 *   0.50 → 0.70  Preet (Creative) fades + rises
 *   0.62 → 0.76  Character lines appear under each
 *   0.76 → 0.90  "That became 3dotcreatives." fades in
 *   0.90 → 1.00  ThreeDotMotif + wordmark fades in
 */
export default function Scene02_Call({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background: void → deep botanical green
  const bgP = remap(progress, 0.0, 0.8);
  const bgR = Math.round(10 + (15 - 10) * bgP);
  const bgG = Math.round(11 + (26 - 11) * bgP);
  const bgB = Math.round(8 + (18 - 8) * bgP);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  // Character appearances — staggered
  const char1p = remap(progress, 0.10, 0.32);
  const char2p = remap(progress, 0.30, 0.52);
  const char3p = remap(progress, 0.50, 0.70);

  const charStyle = (p: number): React.CSSProperties => ({
    opacity: p,
    transform: `translateY(${(1 - p) * 40}px)`,
    willChange: "transform, opacity",
    transition: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
  });

  // Character descriptive lines — appear as characters settle
  const linesP = remap(progress, 0.62, 0.76);

  const taglineP = remap(progress, 0.76, 0.90);
  const wordmarkP = remap(progress, 0.90, 1.00);

  const lineStyle: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "clamp(10px, 1.1vw, 13px)",
    fontWeight: 400,
    color: "rgba(255,255,255,0.45)",
    letterSpacing: "0.04em",
    lineHeight: 1.4,
    textAlign: "center",
    maxWidth: "18ch",
    margin: 0,
    opacity: linesP,
    willChange: "opacity",
    transition: "none",
  };

  const tagStyle: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "9px",
    fontWeight: 700,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.25)",
    marginTop: "2px",
    opacity: linesP,
    willChange: "opacity",
  };

  return (
    <section
      aria-label="Three founders scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: bgColor,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0",
      }}
    >
      {/* Characters row */}
      <div
        className="story-char-row"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "clamp(24px, 5vw, 72px)",
          marginBottom: "40px",
        }}
      >
        {/* Karanveer — VISION */}
        <div className="story-char-col" style={charStyle(char1p)}>
          <StoryCharacter variant="visionary" scale={1.3} />
          <div style={{ textAlign: "center" }}>
            <p style={lineStyle}>One saw what could exist.</p>
            <span style={tagStyle}>VISION</span>
          </div>
        </div>

        {/* Pradhuman — BUILD */}
        <div style={charStyle(char2p)}>
          <StoryCharacter variant="builder" scale={1.4} />
          <div style={{ textAlign: "center" }}>
            <p style={lineStyle}>One figured out how to build it.</p>
            <span style={tagStyle}>BUILD</span>
          </div>
        </div>

        {/* Preet — CREATE */}
        <div style={charStyle(char3p)}>
          <StoryCharacter variant="creative" scale={1.3} />
          <div style={{ textAlign: "center" }}>
            <p style={lineStyle}>One made people feel it.</p>
            <span style={tagStyle}>CREATE</span>
          </div>
        </div>
      </div>

      {/* "That became 3dotcreatives." */}
      <div
        style={{
          opacity: taglineP,
          transform: `translateY(${(1 - taglineP) * 16}px)`,
          willChange: "transform, opacity",
          textAlign: "center",
          marginBottom: "24px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(14px, 2vw, 26px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          That became 3dotcreatives.
        </p>
      </div>

      {/* Wordmark */}
      <div
        style={{
          opacity: wordmarkP,
          transform: `translateY(${(1 - wordmarkP) * 12}px)`,
          willChange: "transform, opacity",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <ThreeDotMotif
          size={6}
          gap={5}
          color="rgba(255,255,255,0.6)"
          animate="none"
          opacity={1}
        />
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          3dotcreatives
        </span>
      </div>
    </section>
  );
}
