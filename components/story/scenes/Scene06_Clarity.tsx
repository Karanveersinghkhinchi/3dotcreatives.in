"use client";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 06 — Clarity / The Strategic Pivot
 *
 * White silence. The single most important positioning statement.
 * "So we don't start with a camera."
 * "We start with the business."
 *
 * Then three diagnostic questions appear — showing strategic thinking,
 * not just creative execution.
 *
 * Timeline:
 *   0.00 → 0.20  Scene settles (bg shift to light)
 *   0.25 → 0.44  "So we don't start with a camera." fades in
 *   0.44 → 0.62  "We start with the business." fades in (larger, bolder)
 *   0.62 → 0.73  Separator line draws
 *   0.68 → 0.79  "What are you selling?" question 1
 *   0.76 → 0.85  "Who are you trying to move?" question 2
 *   0.83 → 0.93  "Why should they care?" question 3
 *   0.93 → 1.00  Scene exit fade
 */
export default function Scene06_Clarity({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background: #D8D4CB → #F8F7F2
  const bgP = progress;
  const bgR = Math.round(216 + (248 - 216) * bgP);
  const bgG = Math.round(212 + (247 - 212) * bgP);
  const bgB = Math.round(203 + (242 - 203) * bgP);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  // Line 1 — "So we don't start with a camera."
  const line1P = remap(progress, 0.25, 0.44);

  // Line 2 — "We start with the business." — THE main statement
  const line2P = remap(progress, 0.44, 0.62);

  // Separator
  const separatorP = remap(progress, 0.62, 0.73);

  // Three diagnostic questions
  const q1P = remap(progress, 0.68, 0.79);
  const q2P = remap(progress, 0.76, 0.85);
  const q3P = remap(progress, 0.83, 0.93);

  // Scene exit fade
  const exitP = remap(progress, 0.95, 1.0);
  const sceneOpacity = 1 - exitP;

  const questionStyle = (p: number): React.CSSProperties => ({
    fontFamily: "var(--font-body)",
    fontSize: "clamp(11px, 1.3vw, 16px)",
    fontWeight: 400,
    color: "rgba(20,21,16,0.45)",
    letterSpacing: "0.03em",
    lineHeight: 1.5,
    margin: "0 0 4px",
    opacity: p,
    transform: `translateY(${(1 - p) * 10}px)`,
    willChange: "opacity, transform",
    transition: "none",
  });

  return (
    <section
      aria-label="Strategic clarity scene"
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
      <div
        style={{
          position: "absolute",
          left: "clamp(32px, 8vw, 100px)",
          top: "50%",
          transform: "translateY(-50%)",
          maxWidth: "min(640px, 72vw)",
          pointerEvents: "none",
        }}
      >
        {/* Line 1 — the reframe */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(16px, 2.2vw, 30px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(20,21,16,0.45)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            margin: "0 0 16px",
            opacity: line1P,
            transform: `translateY(${(1 - line1P) * 24}px)`,
            willChange: "transform, opacity",
          }}
        >
          So we don&apos;t start with a camera.
        </p>

        {/* Line 2 — THE statement */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 4.2vw, 62px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "var(--color-ink)",
            letterSpacing: "-0.04em",
            lineHeight: 1.0,
            margin: "0 0 32px",
            opacity: line2P,
            transform: `translateY(${(1 - line2P) * 24}px)`,
            willChange: "transform, opacity",
          }}
        >
          We start with the business.
        </h2>

        {/* Separator */}
        <div
          style={{
            width: `${separatorP * 100}px`,
            height: "1px",
            background: "rgba(0,0,0,0.1)",
            marginBottom: "28px",
            willChange: "width",
          }}
        />

        {/* Three diagnostic questions */}
        <p style={questionStyle(q1P)}>What are you selling?</p>
        <p style={questionStyle(q2P)}>Who are you trying to move?</p>
        <p style={questionStyle(q3P)}>Why should they care?</p>
      </div>
    </section>
  );
}
