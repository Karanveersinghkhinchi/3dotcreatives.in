"use client";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 04 — The Businesses (formerly hotel-only "Problem")
 *
 * The world of clients appears — not a single hotel, but every type of
 * ambitious business that needs to be seen. Fragments of industries
 * materialize as abstract geometric portraits, then the universal
 * proposition lands.
 *
 * Timeline:
 *   0.00 → 0.20  Background settles (warm canvas)
 *   0.10 → 0.70  Industry fragments appear staggered
 *   0.65 → 0.80  "Different businesses." appears
 *   0.75 → 0.88  "Different audiences." appears
 *   0.82 → 0.93  "Different problems." appears
 *   0.88 → 1.00  "They need to be seen." appears — larger
 */
export default function Scene04_Problem({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Industry tiles — each with label and distinct geometric accent color
  const industries = [
    { label: "Hospitality",   icon: "⬡", accent: "#8B7355", appearAt: 0.10 },
    { label: "Fashion",       icon: "◈", accent: "#6B5B73", appearAt: 0.18 },
    { label: "Food & Drink",  icon: "◎", accent: "#7A5C3A", appearAt: 0.24 },
    { label: "Architecture",  icon: "▣", accent: "#5A6B5C", appearAt: 0.30 },
    { label: "Natural Stone", icon: "◫", accent: "#857A6F", appearAt: 0.36 },
    { label: "Jewellery",     icon: "◆", accent: "#7A6B5A", appearAt: 0.42 },
    { label: "Education",     icon: "◉", accent: "#4A5E5A", appearAt: 0.48 },
    { label: "Events",        icon: "◬", accent: "#6B6B4A", appearAt: 0.54 },
    { label: "Sports",        icon: "◷", accent: "#5A4A6B", appearAt: 0.60 },
  ];

  // Text sequence
  const line1P = remap(progress, 0.65, 0.80);
  const line2P = remap(progress, 0.75, 0.88);
  const line3P = remap(progress, 0.82, 0.93);
  const propP  = remap(progress, 0.88, 1.00);

  return (
    <section
      aria-label="Businesses scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "var(--color-canvas)",
        overflow: "hidden",
      }}
    >
      {/* Industry fragment grid */}
      <div
        className="scene04-industry-grid"
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gap: "1px",
        }}
      >
        {industries.map((ind) => {
          const p = remap(progress, ind.appearAt, ind.appearAt + 0.16);
          return (
            <div
              key={ind.label}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                background: "var(--color-canvas)",
                border: "1px solid rgba(20,21,16,0.06)",
                opacity: 0.08 + p * 0.92,
                transform: `scale(${0.94 + p * 0.06})`,
                willChange: "opacity, transform",
                transition: "none",
                overflow: "hidden",
              }}
            >
              {/* Geometric accent — fills from bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: `${p * 100}%`,
                  background: `${ind.accent}08`,
                  transition: "none",
                  willChange: "height",
                }}
              />
              {/* Industry symbol */}
              <span
                style={{
                  fontSize: "clamp(18px, 2.5vw, 28px)",
                  color: ind.accent,
                  opacity: 0.6 + p * 0.4,
                  position: "relative",
                  lineHeight: 1,
                }}
                aria-hidden="true"
              >
                {ind.icon}
              </span>
              {/* Label */}
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(9px, 1vw, 12px)",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(20,21,16,0.5)",
                  position: "relative",
                }}
              >
                {ind.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Text proposition — bottom overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(24px, 4vw, 48px) clamp(24px, 6vw, 64px)",
          background: "linear-gradient(to top, rgba(235,237,223,0.98) 0%, rgba(235,237,223,0.8) 60%, transparent 100%)",
          pointerEvents: "none",
        }}
      >
        <div style={{ maxWidth: "min(640px, 80vw)" }}>
          {/* "Different businesses." */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(14px, 1.8vw, 24px)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(20,21,16,0.5)",
              margin: "0 0 4px",
              letterSpacing: "-0.01em",
              opacity: line1P,
              transform: `translateY(${(1 - line1P) * 12}px)`,
              willChange: "opacity, transform",
            }}
          >
            Different businesses.
          </p>

          {/* "Different audiences." */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(14px, 1.8vw, 24px)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(20,21,16,0.5)",
              margin: "0 0 4px",
              letterSpacing: "-0.01em",
              opacity: line2P,
              transform: `translateY(${(1 - line2P) * 12}px)`,
              willChange: "opacity, transform",
            }}
          >
            Different audiences.
          </p>

          {/* "Different problems." */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(14px, 1.8vw, 24px)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(20,21,16,0.5)",
              margin: "0 0 20px",
              letterSpacing: "-0.01em",
              opacity: line3P,
              transform: `translateY(${(1 - line3P) * 12}px)`,
              willChange: "opacity, transform",
            }}
          >
            Different problems.
          </p>

          {/* THE PROPOSITION */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px, 3.5vw, 52px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "var(--color-ink)",
              margin: 0,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              opacity: propP,
              transform: `translateY(${(1 - propP) * 16}px)`,
              willChange: "opacity, transform",
            }}
          >
            They need to be seen.
          </p>
        </div>
      </div>
    </section>
  );
}
