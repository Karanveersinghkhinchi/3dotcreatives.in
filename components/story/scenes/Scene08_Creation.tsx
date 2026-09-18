"use client";

import StoryCharacter from "@/components/story/StoryCharacter";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 08 — Creation
 *
 * HIGH ENERGY scene. Creative asset cards fly into frame from different
 * directions. Characters appear small in the distance. Large typography
 * overlay appears at the end.
 *
 * Timeline:
 *   0.10 → 0.20  Card 1 (Brand Identity) flies in
 *   0.15 → 0.25  Card 2 (Photography) flies in
 *   0.20 → 0.30  Card 3 (Film) flies in
 *   0.25 → 0.35  Card 4 (Social Content) flies in
 *   0.30 → 0.40  Card 5 (Website) flies in
 *   0.35 → 0.45  Card 6 (Campaign) flies in
 *   0.40 → 0.50  Card 7 (Typography) flies in
 *   0.45 → 0.55  Card 8 (Strategy) flies in
 *   0.50 → 0.70  Characters appear in distance
 *   0.60 → 0.85  Typography overlay fades in
 */
export default function Scene08_Creation({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Card definitions: label, aspect ratio (w:h), gradient, fly-in origin
  const cards: {
    label: string;
    w: number;
    h: number;
    gradient: string;
    fromX: number;
    fromY: number;
    inStart: number;
    inEnd: number;
    // Layout position: top/left as % of scene
    top: string;
    left: string;
    rotate: number;
  }[] = [
    {
      label: "Brand Identity",
      w: 160, h: 160,
      gradient: "linear-gradient(135deg, #313B30 0%, #4A5640 100%)",
      fromX: -120, fromY: -80,
      inStart: 0.1, inEnd: 0.22,
      top: "8%", left: "4%",
      rotate: -3,
    },
    {
      label: "Photography",
      w: 200, h: 112,
      gradient: "linear-gradient(160deg, #C8CDB8 0%, #8A9280 100%)",
      fromX: 140, fromY: -100,
      inStart: 0.15, inEnd: 0.27,
      top: "5%", left: "30%",
      rotate: 2,
    },
    {
      label: "Film",
      w: 120, h: 150,
      gradient: "linear-gradient(200deg, #141510 0%, #313B30 100%)",
      fromX: 160, fromY: 80,
      inStart: 0.2, inEnd: 0.32,
      top: "6%", left: "60%",
      rotate: -1,
    },
    {
      label: "Social Content",
      w: 130, h: 162,
      gradient: "linear-gradient(110deg, #737669 0%, #C8CDB8 100%)",
      fromX: -160, fromY: 100,
      inStart: 0.25, inEnd: 0.37,
      top: "50%", left: "2%",
      rotate: 4,
    },
    {
      label: "Website",
      w: 220, h: 140,
      gradient: "linear-gradient(145deg, #EBEDDF 0%, #C8CDB8 100%)",
      fromX: 0, fromY: 140,
      inStart: 0.3, inEnd: 0.42,
      top: "55%", left: "28%",
      rotate: -2,
    },
    {
      label: "Campaign",
      w: 160, h: 200,
      gradient: "linear-gradient(180deg, #4A5640 0%, #737669 100%)",
      fromX: 180, fromY: 60,
      inStart: 0.35, inEnd: 0.47,
      top: "40%", left: "62%",
      rotate: 3,
    },
    {
      label: "Typography",
      w: 140, h: 140,
      gradient: "linear-gradient(225deg, #313B30 0%, #8A9280 100%)",
      fromX: -100, fromY: 120,
      inStart: 0.4, inEnd: 0.52,
      top: "72%", left: "8%",
      rotate: -5,
    },
    {
      label: "Strategy",
      w: 180, h: 100,
      gradient: "linear-gradient(90deg, #737669 0%, #313B30 100%)",
      fromX: 120, fromY: 120,
      inStart: 0.45, inEnd: 0.57,
      top: "74%", left: "55%",
      rotate: 2,
    },
  ];

  // Characters appear small in the distance
  const charP = remap(progress, 0.5, 0.72);

  // Typography overlay
  const typoP = remap(progress, 0.6, 0.85);

  return (
    <section
      aria-label="Creation scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "var(--color-canvas)",
        overflow: "hidden",
      }}
    >
      {/* Asset cards */}
      {cards.map((card, i) => {
        const p = remap(progress, card.inStart, card.inEnd);
        // Ease-out cubic approximation
        const eased = 1 - Math.pow(1 - p, 3);
        const tx = card.fromX * (1 - eased);
        const ty = card.fromY * (1 - eased);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: card.top,
              left: card.left,
              width: `${card.w}px`,
              height: `${card.h}px`,
              background: card.gradient,
              borderRadius: "6px",
              transform: `translate(${tx}px, ${ty}px) rotate(${card.rotate}deg)`,
              opacity: eased,
              willChange: "transform, opacity",
              display: "flex",
              alignItems: "flex-end",
              padding: "10px 12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "9px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.75)",
                fontWeight: 600,
              }}
            >
              {card.label}
            </span>
          </div>
        );
      })}

      {/* Characters — small, distant, low opacity */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: "50%",
          transform: `translateX(-50%)`,
          display: "flex",
          alignItems: "flex-end",
          gap: "8px",
          opacity: charP * 0.35,
          willChange: "opacity",
        }}
      >
        <StoryCharacter variant="visionary" scale={0.42} />
        <StoryCharacter variant="builder"   scale={0.48} />
        <StoryCharacter variant="creative"  scale={0.42} />
      </div>

      {/* Typography overlay — bottom-left */}
      <div
        style={{
          position: "absolute",
          bottom: "8vh",
          left: "clamp(24px, 5vw, 80px)",
          opacity: typoP,
          transform: `translateY(${(1 - typoP) * 20}px)`,
          willChange: "transform, opacity",
          pointerEvents: "none",
          maxWidth: "clamp(280px, 50vw, 680px)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(24px, 4vw, 64px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "var(--color-ink)",
            margin: 0,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          This is where it all becomes real.
        </p>
      </div>
    </section>
  );
}
