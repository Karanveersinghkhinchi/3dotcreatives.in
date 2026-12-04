"use client";

import StoryCharacter from "@/components/story/StoryCharacter";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 08 — Creation
 *
 * HIGH ENERGY scene. Real 3dotcreatives portfolio images fly into frame
 * from different directions. Characters appear in the distance.
 * Typography overlay closes the sequence.
 *
 * Real Cloudinary assets used — spans multiple industries:
 * Hospitality, Stone, Fashion, Food, Events, Sports
 *
 * Timeline:
 *   0.08 → 0.18  Card 1 flies in
 *   0.13 → 0.23  Card 2 flies in
 *   ...staggered through 0.52
 *   0.50 → 0.70  Characters appear (small, distant)
 *   0.60 → 0.85  Typography overlay fades in
 */
export default function Scene08_Creation({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Real portfolio images from multiple industries
  // Using Cloudinary poster frames at specific seconds for best composition
  const CLD = "https://res.cloudinary.com/dtymagpoi";
  const CLD_STONE = "https://res.cloudinary.com/hyycns4x";
  const CLD_FASHION = "https://res.cloudinary.com/dkgzikfwu";

  const cards: {
    src: string;
    label: string;
    industry: string;
    w: number;
    h: number;
    fromX: number;
    fromY: number;
    inStart: number;
    inEnd: number;
    top: string;
    left: string;
    rotate: number;
  }[] = [
    {
      src: `${CLD}/video/upload/so_6/q_auto/f_jpg/chandravilla_qpohmm.jpg`,
      label: "Chandravilla",
      industry: "Hospitality",
      w: 200, h: 112,
      fromX: -120, fromY: -80,
      inStart: 0.08, inEnd: 0.20,
      top: "6%", left: "3%",
      rotate: -2,
    },
    {
      src: `${CLD}/video/upload/so_4/q_auto/f_jpg/Chomu_Palce_dv1e8w.jpg`,
      label: "Chomu Palace",
      industry: "Heritage",
      w: 160, h: 200,
      fromX: 140, fromY: -100,
      inStart: 0.13, inEnd: 0.25,
      top: "4%", left: "32%",
      rotate: 2,
    },
    {
      src: `${CLD_STONE}/video/upload/so_5/q_auto/f_jpg/fvdyijbsfsvmdawtofvp.jpg`,
      label: "Natural Stone",
      industry: "Stone",
      w: 180, h: 180,
      fromX: 160, fromY: 80,
      inStart: 0.18, inEnd: 0.30,
      top: "5%", left: "60%",
      rotate: -1,
    },
    {
      src: `${CLD_FASHION}/video/upload/so_2/q_auto/f_jpg/eoifgmnhrjjdsgypvwzw.jpg`,
      label: "Fashion Campaign",
      industry: "Fashion",
      w: 130, h: 162,
      fromX: -160, fromY: 100,
      inStart: 0.23, inEnd: 0.35,
      top: "50%", left: "2%",
      rotate: 4,
    },
    {
      src: `${CLD}/video/upload/so_3/q_auto/f_jpg/Sequence_01_1_h3pfpy.jpg`,
      label: "Production",
      industry: "Film",
      w: 220, h: 130,
      fromX: 0, fromY: 140,
      inStart: 0.28, inEnd: 0.40,
      top: "55%", left: "27%",
      rotate: -2,
    },
    {
      src: `${CLD}/video/upload/so_8/q_auto/f_jpg/Over_All_sgvroz.jpg`,
      label: "Aerial",
      industry: "Drone",
      w: 200, h: 112,
      fromX: 180, fromY: 60,
      inStart: 0.33, inEnd: 0.45,
      top: "42%", left: "62%",
      rotate: 3,
    },
    {
      src: `${CLD}/video/upload/so_4/q_auto/f_jpg/Chandra_Villaamp4_d5sdzb.jpg`,
      label: "F&B",
      industry: "Food",
      w: 150, h: 150,
      fromX: -100, fromY: 120,
      inStart: 0.38, inEnd: 0.50,
      top: "72%", left: "7%",
      rotate: -3,
    },
    {
      src: `${CLD_STONE}/video/upload/so_3/q_auto/f_jpg/fvdyijbsfsvmdawtofvp.jpg`,
      label: "Brand Film",
      industry: "Campaign",
      w: 180, h: 112,
      fromX: 120, fromY: 120,
      inStart: 0.43, inEnd: 0.55,
      top: "74%", left: "55%",
      rotate: 2,
    },
  ];

  // Characters appear small — deep in the scene
  const charP = remap(progress, 0.50, 0.70);

  // Typography overlay
  const typoP = remap(progress, 0.60, 0.84);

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
      {/* Real portfolio cards */}
      {cards.map((card, i) => {
        const p = remap(progress, card.inStart, card.inEnd);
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
              borderRadius: "4px",
              transform: `translate(${tx}px, ${ty}px) rotate(${card.rotate}deg)`,
              opacity: eased,
              willChange: "transform, opacity",
              boxShadow: "0 8px 32px rgba(0,0,0,0.14)",
              overflow: "hidden",
              background: "#C8CDB8", // fallback while image loads
            }}
          >
            {/* Real image */}
            <img
              src={card.src}
              alt={`${card.label} — ${card.industry} by 3dotcreatives`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              loading="lazy"
              decoding="async"
            />
            {/* Industry label overlay */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "20px 10px 8px",
                background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "8px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.8)",
                  fontWeight: 600,
                }}
              >
                {card.industry}
              </span>
            </div>
          </div>
        );
      })}

      {/* Characters — small, distant, at the back */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "flex-end",
          gap: "8px",
          opacity: charP * 0.3,
          willChange: "opacity",
        }}
      >
        <StoryCharacter variant="visionary" scale={0.42} />
        <StoryCharacter variant="builder"   scale={0.48} />
        <StoryCharacter variant="creative"  scale={0.42} />
      </div>

      {/* Typography — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: "8vh",
          left: "clamp(24px, 5vw, 80px)",
          opacity: typoP,
          transform: `translateY(${(1 - typoP) * 20}px)`,
          willChange: "transform, opacity",
          pointerEvents: "none",
          maxWidth: "clamp(280px, 50vw, 640px)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px, 3.8vw, 60px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "var(--color-ink)",
            margin: 0,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
          }}
        >
          This is where it all becomes real.
        </p>
      </div>
    </section>
  );
}
