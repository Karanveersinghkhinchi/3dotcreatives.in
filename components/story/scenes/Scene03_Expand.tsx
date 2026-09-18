"use client";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/** Minimal SVG icon components — camera, laptop, sketchbook, lens */
function CameraIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="1" y="5" width="18" height="13" rx="2" stroke={color} strokeWidth="1.5" />
      <circle cx="10" cy="11.5" r="3.5" stroke={color} strokeWidth="1.5" />
      <path d="M7 5L8.5 2.5h3L13 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="15.5" cy="8" r="1" fill={color} />
    </svg>
  );
}

function LaptopIcon({ color }: { color: string }) {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none" aria-hidden="true">
      <rect x="3" y="2" width="16" height="11" rx="1.5" stroke={color} strokeWidth="1.5" />
      <path d="M1 16h20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 13l-1 3M14 13l1 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SketchbookIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
      <rect x="3" y="1" width="14" height="20" rx="1.5" stroke={color} strokeWidth="1.5" />
      <line x1="3" y1="1" x2="3" y2="21" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="7" y1="7" x2="14" y2="7" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="7" y1="11" x2="14" y2="11" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="7" y1="15" x2="11" y2="15" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function LensIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7" stroke={color} strokeWidth="1.5" />
      <circle cx="9" cy="9" r="3.5" stroke={color} strokeWidth="1.2" opacity="0.5" />
      <line x1="14" y1="14" x2="19" y2="19" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Scene 03 — Expand
 *
 * Dark world opens outward, warm canvas color emerges.
 * A "room" rectangle expands from small to full viewport.
 * Tool icons scatter to corners as room expands.
 *
 * Timeline:
 *   0.00 → 1.00  Background #0F1A12 → var(--color-canvas)
 *   0.00 → 1.00  Room rectangle: 200×150px → 100vw×100vh
 *   0.20 → 0.80  Icons scatter to corners, opacity rises
 *   0.60 → 0.90  Eyebrow label fades in
 */
export default function Scene03_Expand({ progress, active: _active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Background interpolation: #0F1A12 → #EBEDDF
  const bgP = progress;
  const bgR = Math.round(15 + (235 - 15) * bgP);
  const bgG = Math.round(26 + (237 - 26) * bgP);
  const bgB = Math.round(18 + (223 - 18) * bgP);
  const bgColor = `rgb(${bgR},${bgG},${bgB})`;

  // Room expansion via CSS scale transform (GPU-friendly, no layout impact)
  // 1× at progress=0 → 15× at progress=1 (effectively fills viewport from 200×150 seed)
  const roomScale = 1 + progress * 14;

  // Room border color: white → barely visible as bg lightens
  const roomBorderAlpha = Math.max(0, 0.08 - progress * 0.07);

  // Icon scatter
  const iconsP = remap(progress, 0.2, 0.8);

  // Icon stroke color: white at start → olive-deep at end
  const iconR = Math.round(255 + (49 - 255) * progress);
  const iconG = Math.round(255 + (59 - 255) * progress);
  const iconB = Math.round(255 + (48 - 255) * progress);
  const iconColor = `rgb(${Math.max(0, iconR)},${Math.max(0, iconG)},${Math.max(0, iconB)})`;

  const eyebrowP = remap(progress, 0.6, 0.9);

  // Each icon scatters to a different corner
  const iconPositions = [
    { label: "camera", baseX: "18%", baseY: "22%", offsetX: -iconsP * 6, offsetY: -iconsP * 8 },
    { label: "laptop", baseX: "72%", baseY: "20%", offsetX: iconsP * 6, offsetY: -iconsP * 8 },
    { label: "sketchbook", baseX: "16%", baseY: "70%", offsetX: -iconsP * 6, offsetY: iconsP * 8 },
    { label: "lens", baseX: "74%", baseY: "68%", offsetX: iconsP * 6, offsetY: iconsP * 8 },
  ];

  const iconComponents = [
    <CameraIcon key="camera" color={iconColor} />,
    <LaptopIcon key="laptop" color={iconColor} />,
    <SketchbookIcon key="sketchbook" color={iconColor} />,
    <LensIcon key="lens" color={iconColor} />,
  ];

  return (
    <section
      aria-label="Studio expansion scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: bgColor,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Expanding room rectangle */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "200px",
          height: "150px",
          transform: `translate(-50%, -50%) scale(${roomScale})`,
          border: `1px solid rgba(255,255,255,${roomBorderAlpha})`,
          willChange: "transform",
          transformOrigin: "center center",
          pointerEvents: "none",
        }}
      />

      {/* Scattered tool icons */}
      {iconPositions.map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: pos.baseX,
            top: pos.baseY,
            transform: `translate(${pos.offsetX}vw, ${pos.offsetY}vh)`,
            opacity: iconsP * 0.85,
            willChange: "transform, opacity",
            pointerEvents: "none",
          }}
        >
          {iconComponents[i]}
        </div>
      ))}

      {/* Eyebrow label */}
      <div
        style={{
          position: "absolute",
          bottom: "10vh",
          left: "50%",
          transform: `translate(-50%, ${(1 - eyebrowP) * 10}px)`,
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
            color: progress > 0.5 ? "rgba(20,21,16,0.5)" : "rgba(255,255,255,0.45)",
          }}
        >
          The studio comes to life
        </span>
      </div>
    </section>
  );
}
