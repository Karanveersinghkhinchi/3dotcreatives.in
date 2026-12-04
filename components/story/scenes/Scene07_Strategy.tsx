"use client";

import StoryCharacter from "@/components/story/StoryCharacter";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 07 — Strategy / Production Pipeline
 *
 * The actual production process materialises as a vertical pipeline.
 * Three characters appear — each owning a phase.
 * Ends with the core strategic principle.
 *
 * Timeline:
 *   0.08 → 0.28  Pipeline slides in from left
 *   0.18 → 0.50  Steps appear one by one
 *   0.48 → 0.64  Characters appear
 *   0.68 → 0.84  "Only then do we create." appears
 *   0.84 → 1.00  Tagline appears
 */
export default function Scene07_Strategy({ progress, active: _active }: SceneProps) {
  const remap = (v: number, a: number, b: number) =>
    Math.min(1, Math.max(0, (v - a) / (b - a)));

  const boardP = remap(progress, 0.08, 0.28);

  // Pipeline steps
  const steps = [
    { label: "BRIEF",              owner: "Karanveer", appear: 0.18 },
    { label: "RESEARCH",           owner: "Karanveer", appear: 0.24 },
    { label: "CONCEPT",            owner: "All three", appear: 0.29 },
    { label: "CREATIVE DIRECTION", owner: "Pradhuman", appear: 0.33 },
    { label: "PRODUCTION",         owner: "Preet",     appear: 0.37 },
    { label: "POST PRODUCTION",    owner: "Preet",     appear: 0.41 },
    { label: "DISTRIBUTION",       owner: "All three", appear: 0.46 },
  ];

  // Characters
  const char1P = remap(progress, 0.48, 0.60);
  const char2P = remap(progress, 0.52, 0.64);
  const char3P = remap(progress, 0.56, 0.68);

  // Closing text
  const onlyP = remap(progress, 0.68, 0.82);
  const tagP  = remap(progress, 0.84, 1.00);

  return (
    <section
      aria-label="Strategy scene"
      className="story-strategy-layout"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#F8F7F2",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(32px, 6vw, 80px)",
      }}
    >
      {/* LEFT — Pipeline board */}
      <div
        className="story-strategy-board"
        style={{
          transform: `translateX(${(1 - boardP) * -80}px)`,
          opacity: boardP,
          willChange: "transform, opacity",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            border: "1px solid rgba(20,21,16,0.10)",
            borderRadius: "3px",
            background: "#FAFAF6",
            padding: "clamp(20px, 2.5vw, 32px)",
            minWidth: "clamp(180px, 22vw, 280px)",
          }}
        >
          {/* Board header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginBottom: "20px",
              paddingBottom: "14px",
              borderBottom: "1px solid rgba(20,21,16,0.06)",
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "rgba(20,21,16,0.1)",
                }}
              />
            ))}
            <span
              style={{
                marginLeft: "4px",
                fontFamily: "var(--font-body)",
                fontSize: "9px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "rgba(20,21,16,0.3)",
                textTransform: "uppercase",
              }}
            >
              Production Pipeline
            </span>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {steps.map((step, idx) => {
              const p = remap(progress, step.appear, step.appear + 0.07);
              const isLast = idx === steps.length - 1;
              return (
                <div
                  key={step.label}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    opacity: p,
                    transform: `translateX(${(1 - p) * -12}px)`,
                    willChange: "opacity, transform",
                    paddingBottom: isLast ? 0 : "14px",
                    position: "relative",
                  }}
                >
                  {/* Connector line + dot */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flexShrink: 0,
                      paddingTop: "3px",
                    }}
                  >
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        border: "1.5px solid rgba(49,59,48,0.5)",
                        background: "transparent",
                        flexShrink: 0,
                      }}
                    />
                    {!isLast && (
                      <div
                        style={{
                          width: "1px",
                          flex: 1,
                          minHeight: "14px",
                          background: "rgba(20,21,16,0.08)",
                          marginTop: "4px",
                        }}
                      />
                    )}
                  </div>
                  {/* Step label */}
                  <div style={{ paddingTop: "0px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "clamp(9px, 1vw, 12px)",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(20,21,16,0.7)",
                        display: "block",
                      }}
                    >
                      {step.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "9px",
                        letterSpacing: "0.06em",
                        color: "rgba(20,21,16,0.3)",
                      }}
                    >
                      {step.owner}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT — Characters + closing copy */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "24px",
        }}
      >
        {/* Three characters — small scale, side by side */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "clamp(8px, 2vw, 20px)",
          }}
        >
          <div
            style={{
              opacity: char1P,
              transform: `translateY(${(1 - char1P) * 24}px)`,
              willChange: "transform, opacity",
            }}
          >
            <StoryCharacter variant="visionary" scale={0.75} />
          </div>
          <div
            style={{
              opacity: char2P,
              transform: `translateY(${(1 - char2P) * 24}px)`,
              willChange: "transform, opacity",
            }}
          >
            <StoryCharacter variant="builder" scale={0.8} />
          </div>
          <div
            style={{
              opacity: char3P,
              transform: `translateY(${(1 - char3P) * 24}px)`,
              willChange: "transform, opacity",
            }}
          >
            <StoryCharacter variant="creative" scale={0.75} />
          </div>
        </div>

        {/* Closing statement */}
        <div style={{ maxWidth: "min(380px, 55vw)", pointerEvents: "none" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(16px, 2.2vw, 30px)",
              fontWeight: 400,
              color: "rgba(20,21,16,0.45)",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              margin: "0 0 8px",
              opacity: onlyP,
              transform: `translateY(${(1 - onlyP) * 16}px)`,
              willChange: "opacity, transform",
            }}
          >
            Only then do we create.
          </p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(20px, 2.8vw, 42px)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              margin: 0,
              opacity: tagP,
              transform: `translateY(${(1 - tagP) * 14}px)`,
              willChange: "opacity, transform",
            }}
          >
            Strategy gives the work a reason to exist.
          </p>
        </div>
      </div>
    </section>
  );
}
