"use client";

import { useEffect, useRef, useState } from "react";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/** Simple CSS hotel building silhouette */
function HotelBuilding({ progress }: { progress: number }) {
  return (
    <svg
      viewBox="0 0 180 280"
      width="180"
      height="280"
      fill="none"
      aria-label="Hotel building silhouette"
      role="img"
    >
      {/* Main tower */}
      <rect x="20" y="60" width="140" height="220" rx="3" fill="#B8B2A7" />
      {/* Roof details */}
      <rect x="35" y="40" width="110" height="22" rx="2" fill="#A8A29A" />
      <rect x="60" y="28" width="60" height="14" rx="2" fill="#989289" />
      {/* Lobby entrance */}
      <rect x="65" y="238" width="50" height="42" rx="2" fill="#8A847A" />
      {/* Door */}
      <rect x="76" y="250" width="14" height="30" rx="1" fill="#6E6960" />
      <rect x="92" y="250" width="14" height="30" rx="1" fill="#6E6960" />
      {/* Windows row 1 */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`w1-${i}`} x={28 + i * 34} y={78} width="20" height="26" rx="1.5" fill="#7A7570" opacity="0.7" />
      ))}
      {/* Windows row 2 */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`w2-${i}`} x={28 + i * 34} y={118} width="20" height="26" rx="1.5" fill="#7A7570" opacity="0.7" />
      ))}
      {/* Windows row 3 */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`w3-${i}`} x={28 + i * 34} y={158} width="20" height="26" rx="1.5" fill="#7A7570" opacity="0.7" />
      ))}
      {/* Windows row 4 */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`w4-${i}`} x={28 + i * 34} y={198} width="20" height="22" rx="1.5" fill="#7A7570" opacity="0.5" />
      ))}
      {/* Lit windows — slight accent */}
      <rect x="62" y="118" width="20" height="26" rx="1.5" fill="#C4B99A" opacity={0.4 + progress * 0.3} />
      <rect x="96" y="78" width="20" height="26" rx="1.5" fill="#C4B99A" opacity={0.3 + progress * 0.3} />
      {/* Flag/sign at top */}
      <rect x="86" y="16" width="8" height="14" rx="1" fill="#9A9489" />
    </svg>
  );
}

/** Floating problem label */
interface FloatLabelProps {
  text: string;
  progress: number;
  appearAt: number;
  style: React.CSSProperties;
}

function FloatLabel({ text, progress, appearAt, style }: FloatLabelProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));
  const p = remap(progress, appearAt, appearAt + 0.15);
  // Sine-wave float — uses CSS animation for the cycle, progress controls presence
  return (
    <div
      style={{
        position: "absolute",
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        willChange: "transform, opacity",
        pointerEvents: "none",
        ...style,
      }}
    >
      <span
        style={{
          display: "block",
          fontFamily: "var(--font-body)",
          fontSize: "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(0,0,0,0.4)",
          animation: p > 0.9 ? "floatLabel 3s ease-in-out infinite" : "none",
          animationDelay: `${appearAt * -2}s`,
        }}
      >
        {text}
      </span>
    </div>
  );
}

/**
 * Scene 04 — The Problem
 *
 * Hotel building rises, problem words float around it.
 * A phone notification slides in to dramatize the tension.
 *
 * Timeline:
 *   0.10 → 0.35  Building rises from bottom
 *   0.40 → 0.70  Problem labels appear, one at a time
 *   0.70 → 0.90  Phone notification bar slides down
 */
export default function Scene04_Problem({ progress, active }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  const buildingP = remap(progress, 0.1, 0.35);
  const buildingY = (1 - buildingP) * 120; // rises up from 120px below

  const notifP = remap(progress, 0.7, 0.9);

  // Float animation keyframe injected once
  const styleRef = useRef<boolean>(false);
  useEffect(() => {
    if (styleRef.current) return;
    styleRef.current = true;
    const style = document.createElement("style");
    style.textContent = `
      @keyframes floatLabel {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      }
    `;
    document.head.appendChild(style);
  }, []);

  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);

  return (
    <section
      aria-label="Problem scene"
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
      {/* Building container */}
      <div
        style={{
          position: "relative",
          transform: `translateY(${buildingY}px)`,
          opacity: buildingP,
          willChange: "transform, opacity",
          zIndex: 2,
        }}
      >
        <HotelBuilding progress={progress} />
      </div>

      {/* Problem labels — positioned around building */}
      {/* TOP-LEFT */}
      <FloatLabel
        text="LOW BOOKINGS"
        progress={progress}
        appearAt={0.40}
        style={{ top: "22%", left: "8%" }}
      />
      {/* TOP-RIGHT */}
      <FloatLabel
        text="NO STORY"
        progress={progress}
        appearAt={0.48}
        style={{ top: "22%", right: "8%" }}
      />
      {/* BOTTOM-LEFT */}
      <FloatLabel
        text="INVISIBLE ONLINE"
        progress={progress}
        appearAt={0.56}
        style={{ bottom: "28%", left: "6%" }}
      />
      {/* BOTTOM-RIGHT */}
      <FloatLabel
        text="NO VISUAL IDENTITY"
        progress={progress}
        appearAt={0.64}
        style={{ bottom: "28%", right: "5%" }}
      />

      {/* Phone notification bar */}
      {isClient && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: `translate(-50%, ${-100 + notifP * 100}%)`,
            opacity: notifP,
            willChange: "transform, opacity",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(20,21,16,0.92)",
              backdropFilter: "blur(8px)",
              borderRadius: "0 0 12px 12px",
              padding: "14px 28px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              minWidth: "240px",
            }}
          >
            {/* Small dot indicator */}
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#E84444",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "0.02em",
              }}
            >
              We have a problem.
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
