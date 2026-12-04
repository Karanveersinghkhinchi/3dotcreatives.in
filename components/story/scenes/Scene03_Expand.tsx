"use client";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 03 — Expand / Their skills converge
 *
 * Background opens from deep green → warm ivory canvas.
 * Three concept pills appear (IDEA · SYSTEM · EXPERIENCE),
 * then an arrow connects them, then the studio name anchors it.
 *
 * This replaces the icon-scatter metaphor with a clearer
 * strategic framing of how the three roles combine.
 *
 * Timeline:
 *   0.00 → 1.00  Background #0F1A12 → #EBEDDF
 *   0.15 → 0.40  "IDEA" pill appears
 *   0.35 → 0.55  Arrow appears
 *   0.50 → 0.65  "SYSTEM" pill appears
 *   0.60 → 0.75  Arrow appears
 *   0.68 → 0.82  "EXPERIENCE" pill appears
 *   0.82 → 0.96  Closing line fades in
 */
export default function Scene03_Expand({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background: deep green → warm ivory
  const bgP = progress;
  const bgR = Math.round(15 + (235 - 15) * bgP);
  const bgG = Math.round(26 + (237 - 26) * bgP);
  const bgB = Math.round(18 + (223 - 18) * bgP);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  // Content color flips as bg lightens
  const textColor = bgP > 0.5 ? "rgba(20,21,16,0.85)" : "rgba(255,255,255,0.85)";
  const subtextColor = bgP > 0.5 ? "rgba(20,21,16,0.4)" : "rgba(255,255,255,0.4)";
  const borderColor = bgP > 0.5 ? "rgba(20,21,16,0.12)" : "rgba(255,255,255,0.12)";
  const arrowColor = bgP > 0.5 ? "rgba(20,21,16,0.2)" : "rgba(255,255,255,0.2)";

  // Pill progressions
  const pill1P = remap(progress, 0.15, 0.40);
  const arrow1P = remap(progress, 0.35, 0.55);
  const pill2P = remap(progress, 0.50, 0.65);
  const arrow2P = remap(progress, 0.60, 0.75);
  const pill3P = remap(progress, 0.68, 0.82);

  // Closing line
  const closingP = remap(progress, 0.82, 0.96);

  // Eyebrow
  const eyebrowP = remap(progress, 0.08, 0.25);

  const pill = (
    label: string,
    sub: string,
    p: number,
    offsetX = 0
  ): React.ReactNode => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px) translateX(${offsetX}px)`,
        willChange: "transform, opacity",
        transition: "none",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          border: `1px solid ${borderColor}`,
          borderRadius: "4px",
          padding: "12px 24px",
          minWidth: "120px",
          textAlign: "center",
          background: bgP > 0.5 ? "rgba(20,21,16,0.03)" : "rgba(255,255,255,0.04)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(11px, 1.3vw, 15px)",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: textColor,
          }}
        >
          {label}
        </span>
      </div>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "10px",
          letterSpacing: "0.1em",
          color: subtextColor,
        }}
      >
        {sub}
      </span>
    </div>
  );

  const arrow = (p: number): React.ReactNode => (
    <svg
      width="48"
      height="16"
      viewBox="0 0 48 16"
      fill="none"
      aria-hidden="true"
      className="story-pipeline-arrow"
      style={{
        opacity: p,
        willChange: "opacity",
        flexShrink: 0,
        marginTop: "-18px", // align with pill top
      }}
    >
      <line x1="0" y1="8" x2="38" y2="8" stroke={arrowColor} strokeWidth="1" />
      <path d="M35 4l6 4-6 4" stroke={arrowColor} strokeWidth="1" fill="none" />
    </svg>
  );

  return (
    <section
      aria-label="Studio structure scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: bgColor,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "0",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          position: "absolute",
          top: "8vh",
          left: "50%",
          transform: `translate(-50%, ${(1 - eyebrowP) * -8}px)`,
          opacity: eyebrowP,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: bgP > 0.5 ? "rgba(20,21,16,0.35)" : "rgba(255,255,255,0.35)",
          }}
        >
          — How it works
        </span>
      </div>

      {/* Three pills connected by arrows */}
      <div
        className="story-pipeline-row"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(8px, 2vw, 20px)",
          marginBottom: "56px",
        }}
      >
        {pill("IDEA", "Vision", pill1P)}
        {arrow(arrow1P)}
        {pill("SYSTEM", "Build", pill2P)}
        {arrow(arrow2P)}
        {pill("EXPERIENCE", "Create", pill3P)}
      </div>

      {/* Closing line */}
      <div
        style={{
          opacity: closingP,
          transform: `translateY(${(1 - closingP) * 18}px)`,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
          maxWidth: "min(560px, 80vw)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(18px, 2.8vw, 40px)",
            fontStyle: "italic",
            fontWeight: 400,
            color: bgP > 0.5 ? "var(--color-ink)" : "rgba(255,255,255,0.8)",
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          Strategy gives the work a reason to exist.
        </p>
      </div>
    </section>
  );
}
