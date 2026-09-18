"use client";

import { useEffect, useRef } from "react";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 09 — Production
 *
 * A large camera silhouette rises from below. Inside the lens, a real video
 * plays. Storyboard strips appear beneath it.
 *
 * Timeline:
 *   0.00 → 0.40  Camera rises from below (translateY 120→0)
 *   0.40 → 0.65  Video fades in inside lens
 *   0.60 → 0.80  Storyboard strips fade in below camera
 */
export default function Scene09_Production({ progress, active }: SceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Camera rises from below
  const cameraP = remap(progress, 0.0, 0.4);
  const cameraEased = 1 - Math.pow(1 - cameraP, 3);
  const cameraY = (1 - cameraEased) * 160;

  // Video fades into the lens
  const videoP = remap(progress, 0.4, 0.65);

  // Storyboard strips
  const stripP = remap(progress, 0.6, 0.8);

  // Eyebrow
  const eyebrowP = remap(progress, 0.15, 0.4);

  // Manage video playback based on active state
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (active && progress >= 0.4) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [active, progress]);

  const LENS_SIZE = 200;
  const CAMERA_BODY_W = 340;
  const CAMERA_BODY_H = 200;

  // Storyboard strip gradients — film frame feel
  const stripGradients = [
    "linear-gradient(90deg, #1e2018 0%, #2a2e24 50%, #1a1d14 100%)",
    "linear-gradient(90deg, #2a2e24 0%, #383d30 50%, #252820 100%)",
    "linear-gradient(90deg, #1a1d14 0%, #252820 50%, #1e2018 100%)",
  ];

  return (
    <section
      aria-label="Production scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#141510",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Top-right label */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          right: "32px",
          opacity: eyebrowP * 0.3,
          willChange: "opacity",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.3)",
            textAlign: "right",
            display: "block",
          }}
        >
          Sony FX3 · DJI Inspire 3 · Nathdwara, 2024
        </span>
      </div>

      {/* Eyebrow label top-left */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "32px",
          opacity: eyebrowP,
          willChange: "opacity",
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
          The production
        </span>
      </div>

      {/* Camera assembly — rises from below */}
      <div
        style={{
          transform: `translateY(${cameraY}px)`,
          opacity: Math.min(1, cameraEased * 1.4),
          willChange: "transform, opacity",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0px",
          zIndex: 2,
        }}
      >
        {/* Camera body */}
        <div
          style={{
            position: "relative",
            width: `${CAMERA_BODY_W}px`,
            height: `${CAMERA_BODY_H}px`,
            background: "#1C1E18",
            borderRadius: "10px",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 24px 48px rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Top accessory rail */}
          <div
            style={{
              position: "absolute",
              top: "-14px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "180px",
              height: "14px",
              background: "#242620",
              borderRadius: "4px 4px 0 0",
            }}
          />

          {/* Flash / hot-shoe */}
          <div
            style={{
              position: "absolute",
              top: "-24px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "40px",
              height: "12px",
              background: "#2E3128",
              borderRadius: "3px",
            }}
          />

          {/* Control buttons cluster — right side */}
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                right: `${20 + idx * 16}px`,
                top: "28px",
                width: "9px",
                height: "9px",
                borderRadius: "50%",
                background: idx === 0 ? "#5C6B4A" : "#2E3128",
                boxShadow: idx === 0 ? "0 0 6px rgba(92,107,74,0.5)" : "none",
              }}
            />
          ))}

          {/* Record button — right side */}
          <div
            style={{
              position: "absolute",
              right: "18px",
              bottom: "24px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#8B2020",
              boxShadow: "0 0 8px rgba(139,32,32,0.5)",
            }}
          />

          {/* Lens mount ring */}
          <div
            style={{
              position: "absolute",
              left: "36px",
              top: "50%",
              transform: "translateY(-50%)",
              width: `${LENS_SIZE + 24}px`,
              height: `${LENS_SIZE + 24}px`,
              borderRadius: "50%",
              background: "#111310",
              boxShadow: "0 0 0 3px rgba(255,255,255,0.06), inset 0 2px 12px rgba(0,0,0,0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Lens aperture ring */}
            <div
              style={{
                width: `${LENS_SIZE + 10}px`,
                height: `${LENS_SIZE + 10}px`,
                borderRadius: "50%",
                background: "transparent",
                boxShadow: "0 0 0 2px rgba(255,255,255,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* The lens — clips the video */}
              <div
                style={{
                  width: `${LENS_SIZE}px`,
                  height: `${LENS_SIZE}px`,
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#0A0B08",
                  position: "relative",
                  boxShadow: "inset 0 0 24px rgba(0,0,0,0.9)",
                }}
              >
                {/* Glass reflection overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.06) 0%, transparent 60%)",
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                />

                {/* Video inside lens */}
                <video
                  ref={videoRef}
                  src="https://res.cloudinary.com/dtymagpoi/video/upload/q_auto,f_auto/chandravilla_qpohmm.mp4"
                  poster="https://res.cloudinary.com/dtymagpoi/video/upload/so_4/q_auto/f_jpg/chandravilla_qpohmm.jpg"
                  autoPlay={false}
                  muted
                  loop
                  playsInline
                  style={{
                    position: "absolute",
                    inset: "-20%",
                    width: "140%",
                    height: "140%",
                    objectFit: "cover",
                    opacity: videoP,
                    willChange: "opacity",
                    transition: "opacity 0.3s linear",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Viewfinder — top right of body */}
          <div
            style={{
              position: "absolute",
              right: "28px",
              top: "16px",
              width: "52px",
              height: "32px",
              background: "#0D0F0A",
              borderRadius: "4px",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          />

          {/* Handgrip — right side protrusion */}
          <div
            style={{
              position: "absolute",
              right: "-18px",
              top: "20px",
              width: "22px",
              height: "140px",
              background: "#181A14",
              borderRadius: "0 8px 8px 0",
              boxShadow: "2px 0 8px rgba(0,0,0,0.4)",
            }}
          />
        </div>

        {/* Storyboard strips below camera */}
        <div
          style={{
            marginTop: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "3px",
            opacity: stripP,
            transform: `translateY(${(1 - stripP) * 20}px)`,
            willChange: "transform, opacity",
          }}
        >
          {stripGradients.map((grad, i) => (
            <div
              key={i}
              style={{
                width: `${CAMERA_BODY_W}px`,
                height: "28px",
                background: grad,
                borderRadius: "3px",
                display: "flex",
                alignItems: "center",
                paddingInline: "8px",
                gap: "6px",
              }}
            >
              {/* Film sprocket holes */}
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <div
                  key={dot}
                  style={{
                    width: "4px",
                    height: "6px",
                    borderRadius: "1px",
                    background: "rgba(0,0,0,0.4)",
                    flexShrink: 0,
                  }}
                />
              ))}
              {/* Frame dividers */}
              {[0, 1, 2].map((seg) => (
                <div
                  key={seg}
                  style={{
                    flex: 1,
                    height: "18px",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: "2px",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
