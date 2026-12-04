"use client";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 10 — Portal
 *
 * The world splits open. Dark curtain parts to reveal warm canvas light.
 * Threshold moment between story and real work.
 *
 * Timeline:
 *   0.00 → 0.30  Solid dark background, vertical split line appears
 *   0.30 → 0.50  Split line fully visible
 *   0.50 → 0.70  Left panel slides left, right panel slides right — gap opens
 *   0.70 → 0.90  Canvas warm light bleeds through widening gap
 *   0.60 → 0.85  Typography fades in at the gap
 *   0.90 → 1.00  Gap fully wide, real work light fills center
 */
export default function Scene10_Portal({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Vertical split line
  const lineP = remap(progress, 0.2, 0.35);

  // Panel split — how far panels slide apart
  const splitP = remap(progress, 0.5, 0.85);
  const splitEased = 1 - Math.pow(1 - splitP, 2);
  // Each panel slides its half-width amount
  const panelOffset = splitEased * 48; // vw %

  // Gap light brightness
  const lightP = remap(progress, 0.7, 1.0);

  // Typography
  const typoP = remap(progress, 0.6, 0.82);

  // Eyebrow
  const eyebrowP = remap(progress, 0.1, 0.3);

  return (
    <section
      aria-label="Portal scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#141510",
        overflow: "hidden",
      }}
    >
      {/* Left panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "50%",
          height: "100%",
          background: "#141510",
          transform: `translateX(${-panelOffset}vw)`,
          willChange: "transform",
          zIndex: 2,
        }}
      />

      {/* Right panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "50%",
          height: "100%",
          background: "#0A0B08",
          transform: `translateX(${panelOffset}vw)`,
          willChange: "transform",
          zIndex: 2,
        }}
      />

      {/* Warm canvas light — behind the panels */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 60% 80% at 50% 50%, 
            rgba(235,237,223,${lightP * 0.9}) 0%, 
            rgba(200,205,184,${lightP * 0.6}) 35%,
            rgba(49,59,48,${lightP * 0.3}) 65%,
            transparent 100%
          )`,
          zIndex: 1,
          willChange: "opacity",
        }}
      />

      {/* Vertical split line at center */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "100%",
          background: "rgba(255,255,255,0.15)",
          opacity: lineP * (1 - splitEased * 0.8),
          zIndex: 3,
          willChange: "opacity",
        }}
      />

      {/* Center gap glow — light bleeding through */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: `${splitEased * 40 + 2}vw`,
          height: "100%",
          background: `linear-gradient(to right, 
            transparent 0%, 
            rgba(235,237,223,${lightP * 0.4}) 20%,
            rgba(235,237,223,${lightP * 0.7}) 50%,
            rgba(235,237,223,${lightP * 0.4}) 80%,
            transparent 100%
          )`,
          zIndex: 2,
          willChange: "width, opacity",
          pointerEvents: "none",
        }}
      />

      {/* Eyebrow — top left */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "32px",
          opacity: eyebrowP,
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          The threshold
        </span>
      </div>

      {/* Typography centered at the gap — three beat sequence */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, calc(-50% + ${(1 - typoP) * 24}px))`,
          opacity: typoP,
          zIndex: 10,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        {/* Beat 1 — the universal truth */}
        <p
          className="story-nowrap-safe"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(13px, 1.8vw, 24px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.5)",
            margin: "0 0 4px",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            textShadow: "0 2px 16px rgba(0,0,0,0.6)",
            whiteSpace: "nowrap",
          }}
        >
          Ideas are easy to have.
        </p>
        {/* Beat 2 — the positioning */}
        <p
          className="story-nowrap-safe"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(14px, 2vw, 28px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.7)",
            margin: "0 0 20px",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            textShadow: "0 2px 16px rgba(0,0,0,0.6)",
            whiteSpace: "nowrap",
          }}
        >
          Making them visible is the work.
        </p>
        {/* Beat 3 — the reveal */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(24px, 4vw, 64px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#ffffff",
            margin: 0,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            textShadow: "0 2px 24px rgba(0,0,0,0.6)",
            whiteSpace: "nowrap",
          }}
        >
          Here&rsquo;s what we made.
        </p>
      </div>
    </section>
  );
}
