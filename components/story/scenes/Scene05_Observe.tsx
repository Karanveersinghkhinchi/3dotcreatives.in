"use client";

import StoryCharacter from "@/components/story/StoryCharacter";

interface SceneProps {
  progress: number;
  active: boolean;
}

/** A floating problem word that drifts and fades */
interface ProblemWordProps {
  text: string;
  progress: number;
  appearAt: number;
  x: string;  // CSS left percentage
  y: string;  // CSS top percentage
  size?: "sm" | "md" | "lg";
}

function ProblemWord({ text, progress, appearAt, x, y, size = "md" }: ProblemWordProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));
  const p = remap(progress, appearAt, appearAt + 0.14);
  // Slow exit — words fade as the scene resolves
  const exitP = remap(progress, 0.78, 0.92);

  const fontSize = size === "sm" ? "clamp(9px, 0.9vw, 11px)"
    : size === "lg" ? "clamp(13px, 1.6vw, 20px)"
    : "clamp(10px, 1.1vw, 14px)";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: p * (1 - exitP * 0.5),
        transform: `translateY(${(1 - p) * 14}px)`,
        willChange: "opacity, transform",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize,
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(20,21,16,0.35)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

/** The powerful closing line — large, italic, decisive */
interface ClosingLineProps {
  text: string;
  progress: number;
  appearAt: number;
  size?: "normal" | "large";
}

function ClosingLine({ text, progress, appearAt, size = "normal" }: ClosingLineProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));
  const p = remap(progress, appearAt, appearAt + 0.14);
  return (
    <p
      style={{
        fontFamily: "var(--font-display)",
        fontStyle: "italic",
        fontSize: size === "large"
          ? "clamp(22px, 3.5vw, 52px)"
          : "clamp(16px, 2.2vw, 32px)",
        fontWeight: 400,
        color: size === "large" ? "var(--color-ink)" : "rgba(20,21,16,0.55)",
        letterSpacing: "-0.02em",
        lineHeight: 1.15,
        margin: size === "large" ? "0" : "0 0 6px",
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        willChange: "opacity, transform",
        pointerEvents: "none",
      }}
    >
      {text}
    </p>
  );
}

/**
 * Scene 05 — The Problem (universal business problems)
 *
 * Karanveer observes. Problem words float around him:
 * universal visibility/branding problems, not hotel-specific.
 * Resolves with the core thesis.
 *
 * Timeline:
 *   0.00 → 0.25  Scene settles, eyebrow + character appear
 *   0.20 → 0.70  Problem words float in staggered
 *   0.70 → 0.84  "Being good is no longer enough." appears
 *   0.82 → 0.96  "You have to be impossible to overlook." appears
 */
export default function Scene05_Observe({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  const charP = remap(progress, 0.05, 0.25);
  const eyebrowP = remap(progress, 0.05, 0.20);

  // Universal business/brand problems — not hotel-specific
  const problems: Omit<ProblemWordProps, "progress">[] = [
    { text: "INVISIBLE ONLINE",    x: "6%",   y: "14%", appearAt: 0.20, size: "md" },
    { text: "NO STORY",            x: "68%",  y: "12%", appearAt: 0.27, size: "lg" },
    { text: "FORGETTABLE CONTENT", x: "5%",   y: "42%", appearAt: 0.34, size: "sm" },
    { text: "WRONG AUDIENCE",      x: "64%",  y: "38%", appearAt: 0.40, size: "md" },
    { text: "NO DISTINCTION",      x: "72%",  y: "58%", appearAt: 0.47, size: "sm" },
    { text: "NO ATTENTION",        x: "4%",   y: "65%", appearAt: 0.53, size: "md" },
    { text: "MISSING IDENTITY",    x: "62%",  y: "72%", appearAt: 0.60, size: "sm" },
    { text: "BEING IGNORED",       x: "8%",   y: "80%", appearAt: 0.66, size: "lg" },
  ];

  return (
    <section
      aria-label="The problem scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#D8D4CB",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          position: "absolute",
          top: "7vh",
          left: "50%",
          transform: `translate(-50%, ${(1 - eyebrowP) * -8}px)`,
          opacity: eyebrowP,
          willChange: "transform, opacity",
          textAlign: "center",
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(20,21,16,0.35)",
          }}
        >
          — The observation
        </span>
      </div>

      {/* Character — centre, observing */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          opacity: charP,
          transform: `translateY(${(1 - charP) * 30}px)`,
          willChange: "transform, opacity",
          marginBottom: "80px",
        }}
      >
        <StoryCharacter variant="visionary" scale={1.6} />
      </div>

      {/* Floating problem words */}
      {problems.map((p) => (
        <ProblemWord key={p.text} {...p} progress={progress} />
      ))}

      {/* Closing lines — bottom */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(48px, 10vh, 80px)",
          left: "clamp(24px, 8vw, 80px)",
          maxWidth: "min(560px, 80vw)",
          zIndex: 6,
          pointerEvents: "none",
        }}
      >
        <ClosingLine
          text="Being good is no longer enough."
          progress={progress}
          appearAt={0.70}
          size="normal"
        />
        <ClosingLine
          text="You have to be impossible to overlook."
          progress={progress}
          appearAt={0.82}
          size="large"
        />
      </div>
    </section>
  );
}
