"use client";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

interface IdeaLabelProps {
  text: string;
  progress: number;
  appearAt: number;   // progress at which this idea appears
  disappearAt: number; // progress at which this idea vanishes (crossed out era)
  left: string;
  top: string;
}

/** A crossed-out idea label that appears then fades away */
function IdeaLabel({ text, progress, appearAt, disappearAt, left, top }: IdeaLabelProps) {
  const remap = (v: number, a: number, b: number) =>
    Math.min(1, Math.max(0, (v - a) / (b - a)));

  const inP = remap(progress, appearAt, appearAt + 0.06);
  const outP = remap(progress, disappearAt, disappearAt + 0.06);
  const opacity = inP * (1 - outP);
  const crossedOut = progress > disappearAt - 0.02;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        opacity,
        willChange: "opacity",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(12px, 1.4vw, 17px)",
          fontWeight: 400,
          color: crossedOut ? "rgba(20,21,16,0.25)" : "rgba(20,21,16,0.6)",
          letterSpacing: "0.01em",
          textDecoration: crossedOut ? "line-through" : "none",
          display: "inline-block",
          paddingBottom: "2px",
          borderBottom: crossedOut ? "none" : "1px solid rgba(20,21,16,0.2)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

/**
 * Scene 07 — Strategy
 *
 * A board slides in. Rejected ideas appear one by one, then vanish.
 * The single surviving idea emerges with authority.
 *
 * Timeline:
 *   0.10 → 0.25  Board slides from left (translateX -100% → 0)
 *   0.20 → 0.60  5 idea labels appear staggered
 *   0.60 → 0.70  All 5 idea labels fade out (crossed out feel)
 *   0.70 → 0.85  Surviving idea appears — large, italic
 *   0.85 → 1.00  '— THE IDEA' label appears below
 */
export default function Scene07_Strategy({ progress, active: _active }: SceneProps) {
  const remap = (v: number, a: number, b: number) =>
    Math.min(1, Math.max(0, (v - a) / (b - a)));

  const boardP = remap(progress, 0.1, 0.28);
  const boardX = (1 - boardP) * -100; // vw units → use percentage

  const survivingP = remap(progress, 0.7, 0.85);
  const ideaLabelP = remap(progress, 0.85, 1.0);

  // Ideas: appear staggered from 0.20, disappear at 0.60
  const ideas: Array<{ text: string; left: string; top: string; appear: number }> = [
    { text: "Better photography",      left: "8%",  top: "18%", appear: 0.20 },
    { text: "More Instagram posts",    left: "8%",  top: "32%", appear: 0.27 },
    { text: "Lower prices",           left: "8%",  top: "46%", appear: 0.34 },
    { text: "A new logo",             left: "8%",  top: "60%", appear: 0.41 },
    { text: "Better website",         left: "8%",  top: "74%", appear: 0.48 },
  ];

  const disappearAt = 0.60;

  return (
    <section
      aria-label="Strategy scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#F8F7F2",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* The board */}
      <div
        style={{
          position: "relative",
          width: "min(80vw, 900px)",
          height: "min(50vh, 480px)",
          border: "1px solid rgba(20,21,16,0.12)",
          background: "#FAFAF6",
          transform: `translateX(${boardX}%)`,
          opacity: boardP,
          willChange: "transform, opacity",
          borderRadius: "2px",
          flexShrink: 0,
        }}
      >
        {/* Board header bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "36px",
            borderBottom: "1px solid rgba(20,21,16,0.07)",
            display: "flex",
            alignItems: "center",
            paddingLeft: "16px",
            gap: "8px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "rgba(20,21,16,0.1)",
              }}
            />
          ))}
        </div>

        {/* Idea labels on the board */}
        {ideas.map((idea) => (
          <IdeaLabel
            key={idea.text}
            text={idea.text}
            progress={progress}
            appearAt={idea.appear}
            disappearAt={disappearAt}
            left={idea.left}
            top={idea.top}
          />
        ))}

        {/* Surviving idea */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, calc(-50% + ${(1 - survivingP) * 20}px))`,
            opacity: survivingP,
            willChange: "transform, opacity",
            textAlign: "center",
            width: "min(480px, 80%)",
            pointerEvents: "none",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(18px, 2.5vw, 36px)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Show them a world they want to belong to.
          </p>

          {/* THE IDEA label */}
          <div
            style={{
              marginTop: "24px",
              opacity: ideaLabelP,
              transform: `translateY(${(1 - ideaLabelP) * 8}px)`,
              willChange: "transform, opacity",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-slate)",
              }}
            >
              — The Idea
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
