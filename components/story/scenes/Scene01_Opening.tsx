"use client";

import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 01 — Opening
 *
 * Black void. Three dots appear. A question surfaces.
 * Driven entirely by `progress` — no internal timers.
 *
 * Timeline:
 *   0.00 → 0.00  Empty void
 *   0.00 → 0.30  ThreeDotMotif fades in (opacity 0→1)
 *   0.40 → 0.65  Main question fades in + rises
 *   0.80 → 0.95  Eyebrow label fades in
 */
export default function Scene01_Opening({ progress, active: _active }: SceneProps) {
  // Utility: map progress range [inStart, inEnd] → [0, 1], clamped
  const remap = (value: number, inStart: number, inEnd: number): number => {
    return Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));
  };

  const dotsOpacity = remap(progress, 0.0, 0.3);

  const questionProgress = remap(progress, 0.4, 0.65);
  const questionOpacity = questionProgress;
  const questionY = (1 - questionProgress) * 24; // px offset, descends from +24 to 0

  const eyebrowProgress = remap(progress, 0.8, 0.95);
  const eyebrowOpacity = eyebrowProgress;
  const eyebrowY = (1 - eyebrowProgress) * 12;

  return (
    <section
      aria-label="Opening scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "var(--color-void)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Three dot motif — centre of void */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: dotsOpacity,
          transition: "opacity 0.1s linear",
          willChange: "opacity",
        }}
      >
        <ThreeDotMotif
          size={10}
          gap={12}
          color="rgba(255,255,255,0.85)"
          animate="none"
          opacity={1}
        />
      </div>

      {/* Main question — bottom-center */}
      <div
        style={{
          position: "absolute",
          bottom: "14vh",
          left: "50%",
          transform: `translate(-50%, ${questionY}px)`,
          opacity: questionOpacity,
          willChange: "transform, opacity",
          textAlign: "left",
          maxWidth: "10ch",
          pointerEvents: "none",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 5vw, 64px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#ffffff",
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          What if we built…
        </p>
      </div>

      {/* Eyebrow label — below the question */}
      <div
        style={{
          position: "absolute",
          bottom: "8vh",
          left: "50%",
          transform: `translate(-50%, ${eyebrowY}px)`,
          opacity: eyebrowOpacity,
          willChange: "transform, opacity",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          — Nathdwara, 2019
        </span>
      </div>
    </section>
  );
}
