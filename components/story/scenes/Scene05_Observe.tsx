"use client";

import StoryCharacter from "@/components/story/StoryCharacter";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/** Social media frame silhouette — left zone */
function SocialFrame() {
  return (
    <svg
      viewBox="0 0 140 220"
      width="140"
      height="220"
      fill="none"
      aria-label="Social media frame"
      role="img"
    >
      {/* Phone shape */}
      <rect x="10" y="1" width="120" height="218" rx="14" stroke="rgba(20,21,16,0.2)" strokeWidth="1.5" />
      {/* Screen content — blurred bars */}
      <rect x="18" y="24" width="104" height="10" rx="3" fill="rgba(20,21,16,0.08)" />
      {/* Profile area */}
      <circle cx="35" cy="58" r="14" fill="rgba(20,21,16,0.1)" />
      <rect x="56" y="50" width="60" height="7" rx="2" fill="rgba(20,21,16,0.08)" />
      <rect x="56" y="62" width="40" height="5" rx="2" fill="rgba(20,21,16,0.06)" />
      {/* Image placeholder — blurred */}
      <rect x="18" y="82" width="104" height="72" rx="4" fill="rgba(20,21,16,0.06)" />
      <rect x="28" y="96" width="84" height="44" rx="3" fill="rgba(20,21,16,0.05)" />
      {/* Caption lines */}
      <rect x="18" y="162" width="90" height="5" rx="2" fill="rgba(20,21,16,0.07)" />
      <rect x="18" y="172" width="66" height="5" rx="2" fill="rgba(20,21,16,0.05)" />
      {/* Interaction icons */}
      <circle cx="28" cy="192" r="5" stroke="rgba(20,21,16,0.15)" strokeWidth="1.2" />
      <circle cx="46" cy="192" r="5" stroke="rgba(20,21,16,0.15)" strokeWidth="1.2" />
      <circle cx="64" cy="192" r="5" stroke="rgba(20,21,16,0.15)" strokeWidth="1.2" />
      {/* "GENERIC" watermark */}
      <text
        x="70"
        y="122"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontSize="7"
        fill="rgba(20,21,16,0.2)"
        letterSpacing="3"
      >
        GENERIC
      </text>
    </svg>
  );
}

/** Competitor silhouettes — right zone */
function CompetitorGroup() {
  return (
    <svg
      viewBox="0 0 160 220"
      width="160"
      height="220"
      fill="none"
      aria-label="Competitor silhouettes"
      role="img"
    >
      {/* Silhouette 1 — further back, smaller */}
      <ellipse cx="50" cy="42" rx="14" ry="14" fill="rgba(20,21,16,0.18)" />
      <rect x="32" y="56" width="36" height="56" rx="4" fill="rgba(20,21,16,0.15)" />
      <rect x="34" y="108" width="12" height="40" rx="3" fill="rgba(20,21,16,0.12)" />
      <rect x="50" y="108" width="12" height="40" rx="3" fill="rgba(20,21,16,0.12)" />
      {/* Silhouette 2 — front, larger */}
      <ellipse cx="112" cy="38" rx="17" ry="17" fill="rgba(20,21,16,0.22)" />
      <rect x="90" y="54" width="44" height="66" rx="5" fill="rgba(20,21,16,0.18)" />
      <rect x="92" y="116" width="16" height="46" rx="3" fill="rgba(20,21,16,0.15)" />
      <rect x="114" y="116" width="16" height="46" rx="3" fill="rgba(20,21,16,0.15)" />
      {/* Label */}
      <text
        x="80"
        y="176"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontSize="8"
        fill="rgba(20,21,16,0.3)"
        letterSpacing="2.5"
      >
        OTHERS
      </text>
    </svg>
  );
}

interface QuestionLineProps {
  text: string;
  progress: number;
  appearAt: number;
}

function QuestionLine({ text, progress, appearAt }: QuestionLineProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));
  const p = remap(progress, appearAt, appearAt + 0.12);
  return (
    <p
      style={{
        fontFamily: "var(--font-display)",
        fontStyle: "italic",
        fontSize: "clamp(20px, 3vw, 36px)",
        fontWeight: 400,
        color: "var(--color-ink)",
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
        margin: "0 0 8px",
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        willChange: "transform, opacity",
        pointerEvents: "none",
      }}
    >
      {text}
    </p>
  );
}

/**
 * Scene 05 — Observe
 *
 * Investigation sequence — three zones examining what people see,
 * what stops them, what they should feel.
 *
 * Timeline:
 *   0.00  All zones visible (faint, investigative)
 *   0.30  "What are people actually seeing?" appears
 *   0.60  "What's stopping them from choosing?" appears
 *   0.80  "What should they feel?" appears
 */
export default function Scene05_Observe({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  const zonesP = remap(progress, 0.0, 0.25);
  const eyebrowP = remap(progress, 0.05, 0.2);

  return (
    <section
      aria-label="Observation scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#D8D4CB",
        overflow: "hidden",
        display: "grid",
        gridTemplateRows: "1fr auto",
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
            color: "rgba(20,21,16,0.4)",
          }}
        >
          — The observation
        </span>
      </div>

      {/* Three zones */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          height: "100%",
          opacity: 0.3 + zonesP * 0.7,
          willChange: "opacity",
        }}
      >
        {/* LEFT — Social media frame */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRight: "1px solid rgba(20,21,16,0.06)",
          }}
        >
          <SocialFrame />
        </div>

        {/* CENTER — Visionary character + observation indicator */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            borderRight: "1px solid rgba(20,21,16,0.06)",
          }}
        >
          <StoryCharacter
            variant="visionary"
            scale={1.3}
          />
          {/* "Looking at" arrow line */}
          <div
            style={{
              width: "1px",
              height: "32px",
              background: "rgba(20,21,16,0.2)",
            }}
          />
          <div
            style={{
              width: "32px",
              height: "1px",
              background: "rgba(20,21,16,0.2)",
            }}
          />
        </div>

        {/* RIGHT — Competitor silhouettes */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CompetitorGroup />
        </div>
      </div>

      {/* Questions overlay — bottom section */}
      <div
        style={{
          position: "absolute",
          bottom: "14vh",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          width: "min(560px, 80vw)",
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        <QuestionLine
          text="What are people actually seeing?"
          progress={progress}
          appearAt={0.3}
        />
        <QuestionLine
          text="What's stopping them from choosing?"
          progress={progress}
          appearAt={0.6}
        />
        <QuestionLine
          text="What should they feel?"
          progress={progress}
          appearAt={0.8}
        />
      </div>
    </section>
  );
}
