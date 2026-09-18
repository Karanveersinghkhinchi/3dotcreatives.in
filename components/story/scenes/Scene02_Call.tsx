"use client";

import StoryCharacter from "@/components/story/StoryCharacter";
import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 02 — The Call
 *
 * Three characters emerge from the void, then the 3dotcreatives wordmark forms.
 *
 * Timeline:
 *   0.00 → 0.10  void transition starts (bg shift)
 *   0.10 → 0.30  Visionary character fades + rises
 *   0.30 → 0.50  Builder character fades + rises
 *   0.50 → 0.70  Creative character fades + rises
 *   0.70 → 0.85  "Three people. One idea." fades in
 *   0.85 → 1.00  ThreeDotMotif + wordmark fades in
 */
export default function Scene02_Call({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background: void → #0F1A12
  const bgProgress = remap(progress, 0.0, 0.8);
  const bgR = Math.round(10 + (15 - 10) * bgProgress);
  const bgG = Math.round(11 + (26 - 11) * bgProgress);
  const bgB = Math.round(8 + (18 - 8) * bgProgress);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  // Character appearances
  const char1p = remap(progress, 0.1, 0.3);
  const char2p = remap(progress, 0.3, 0.5);
  const char3p = remap(progress, 0.5, 0.7);

  const charStyle = (p: number): React.CSSProperties => ({
    opacity: p,
    transform: `translateY(${(1 - p) * 40}px)`,
    willChange: "transform, opacity",
    transition: "none",
  });

  const taglineP = remap(progress, 0.7, 0.85);
  const wordmarkP = remap(progress, 0.85, 1.0);

  return (
    <section
      aria-label="The call scene"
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
      {/* Characters row — three human founders */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "clamp(20px, 4vw, 60px)",
          marginBottom: "48px",
        }}
      >
        {/* Karanveer — The Visionary */}
        <div style={charStyle(char1p)}>
          <StoryCharacter
            variant="visionary"
            scale={1.3}
          />
        </div>

        {/* Pradhuman — The Builder — slightly taller center */}
        <div style={charStyle(char2p)}>
          <StoryCharacter
            variant="builder"
            scale={1.4}
          />
        </div>

        {/* Preet — The Creative */}
        <div style={charStyle(char3p)}>
          <StoryCharacter
            variant="creative"
            scale={1.3}
          />
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineP,
          transform: `translateY(${(1 - taglineP) * 16}px)`,
          willChange: "transform, opacity",
          textAlign: "center",
          marginBottom: "28px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(16px, 2.2vw, 28px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "rgba(255,255,255,0.75)",
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Three people. One idea.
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
          color="rgba(255,255,255,0.7)"
          animate="none"
          opacity={1}
        />
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          3dotcreatives
        </span>
      </div>
    </section>
  );
}
