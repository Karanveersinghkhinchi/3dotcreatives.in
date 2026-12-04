"use client";

import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 01 — Opening
 *
 * Black void. Three dots appear. The story begins with people, not a product.
 * Driven entirely by `progress` — no internal timers.
 *
 * Timeline:
 *   0.00 → 0.30  ThreeDotMotif fades in
 *   0.35 → 0.58  First line fades in + rises
 *   0.62 → 0.80  Second line fades in + rises
 *   0.85 → 0.97  Eyebrow label fades in
 */
export default function Scene01_Opening({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  const dotsOpacity = remap(progress, 0.0, 0.3);

  // Line 1 — "Every business begins with an idea."
  const line1P = remap(progress, 0.35, 0.58);
  const line1Opacity = line1P;
  const line1Y = (1 - line1P) * 22;

  // Line 2 — "Ours began with three people."
  const line2P = remap(progress, 0.62, 0.80);
  const line2Opacity = line2P;
  const line2Y = (1 - line2P) * 18;

  // Eyebrow
  const eyebrowP = remap(progress, 0.85, 0.97);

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

      {/* Line 1 — the universal truth */}
      <div
        style={{
          position: "absolute",
          bottom: "20vh",
          left: "50%",
          transform: `translate(-50%, ${line1Y}px)`,
          opacity: line1Opacity,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
          width: "min(640px, 80vw)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(20px, 3.2vw, 44px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          Every business begins with an idea.
        </p>
      </div>

      {/* Line 2 — ours was people */}
      <div
        style={{
          position: "absolute",
          bottom: "12vh",
          left: "50%",
          transform: `translate(-50%, ${line2Y}px)`,
          opacity: line2Opacity,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
          width: "min(640px, 80vw)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(24px, 4.2vw, 60px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#ffffff",
            lineHeight: 1.0,
            margin: 0,
            letterSpacing: "-0.03em",
          }}
        >
          Ours began with three people.
        </p>
      </div>

      {/* Eyebrow — Nathdwara origin */}
      <div
        style={{
          position: "absolute",
          bottom: "6vh",
          left: "50%",
          transform: `translate(-50%, ${(1 - eyebrowP) * 10}px)`,
          opacity: eyebrowP,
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
            color: "rgba(255,255,255,0.3)",
          }}
        >
          — Nathdwara, Rajasthan · 2019
        </span>
      </div>
    </section>
  );
}
