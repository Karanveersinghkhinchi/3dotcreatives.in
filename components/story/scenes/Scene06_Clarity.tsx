"use client";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 06 — Clarity
 *
 * White silence. The single most important statement.
 * Deliberately devoid of other elements.
 *
 * Timeline:
 *   0.00 → 0.20  Scene is near-empty, background settling
 *   0.40 → 0.65  THE statement fades in, rises
 *   0.70 → 0.85  Subtle separator line appears
 *   0.90 → 1.00  Entire scene fades out (opacity → 0)
 *
 * Background: #D8D4CB → #F8F7F2
 */
export default function Scene06_Clarity({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background interpolation: #D8D4CB → #F8F7F2
  const bgP = progress;
  const bgR = Math.round(216 + (248 - 216) * bgP);
  const bgG = Math.round(212 + (247 - 212) * bgP);
  const bgB = Math.round(203 + (242 - 203) * bgP);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  const statementP = remap(progress, 0.4, 0.65);
  const statementOpacity = statementP;
  const statementY = (1 - statementP) * 28;

  const separatorP = remap(progress, 0.7, 0.85);

  // Scene exit fade
  const exitP = remap(progress, 0.9, 1.0);
  const sceneOpacity = 1 - exitP;

  return (
    <section
      aria-label="Clarity scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: bgColor,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        opacity: sceneOpacity,
        willChange: "opacity",
      }}
    >
      {/* The Statement — center-left positioned */}
      <div
        style={{
          position: "absolute",
          left: "clamp(40px, 10vw, 120px)",
          top: "50%",
          transform: `translateY(calc(-50% + ${statementY}px))`,
          opacity: statementOpacity,
          willChange: "transform, opacity",
          maxWidth: "min(680px, 70vw)",
          pointerEvents: "none",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px, 3.5vw, 52px)",
            fontWeight: 400,
            fontStyle: "normal",
            color: "var(--color-ink)",
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          The problem wasn't the business.
          <br />
          The problem was how the world saw it.
        </h2>

        {/* Separator line */}
        <div
          style={{
            marginTop: "36px",
            width: `${separatorP * 120}px`,
            height: "1px",
            background: "rgba(0,0,0,0.1)",
            willChange: "width",
            transition: "none",
          }}
        />
      </div>
    </section>
  );
}
