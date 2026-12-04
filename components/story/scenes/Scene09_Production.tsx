"use client";

import { useEffect, useRef } from "react";

interface SceneProps {
  progress: number;
  active: boolean;
}

/**
 * Scene 09 — Production
 *
 * The real 3dotcreatives cinema camera (Sony FX3) rises from below.
 * Uses the photorealistic camera image generated for the site.
 * A real portfolio video plays inside a circular lens portal (CSS).
 * Storyboard film strips appear below as the scene settles.
 *
 * Timeline:
 *   0.00 → 0.38  Camera image rises from below (translateY 140→0, ease-out cubic)
 *   0.38 → 0.62  Video fades in inside the lens portal
 *   0.58 → 0.78  Storyboard strips fade in below
 *   0.65 → 0.90  Cinematic spec label fades in top-right
 */
export default function Scene09_Production({ progress, active }: SceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Camera image rises from below
  const cameraP = remap(progress, 0.0, 0.38);
  const cameraEased = 1 - Math.pow(1 - cameraP, 3);
  const cameraY = (1 - cameraEased) * 160;

  // Video fades in inside lens
  const videoP = remap(progress, 0.38, 0.62);

  // Storyboard strips
  const stripP = remap(progress, 0.58, 0.78);

  // Labels
  const eyebrowP = remap(progress, 0.15, 0.38);
  const specP = remap(progress, 0.65, 0.90);

  // Manage video playback
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (active && progress >= 0.38) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [active, progress]);

  const LENS_SIZE = 180;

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
      {/* Eyebrow — top left */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "32px",
          opacity: eyebrowP,
          willChange: "opacity",
          pointerEvents: "none",
          zIndex: 10,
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

      {/* Spec label — top right */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          right: "32px",
          opacity: specP * 0.45,
          willChange: "opacity",
          pointerEvents: "none",
          textAlign: "right",
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.10em",
            color: "rgba(255,255,255,0.7)",
            display: "block",
          }}
        >
          Sony FX3 · DJI Inspire 3
        </span>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.06em",
            color: "rgba(255,255,255,0.35)",
            display: "block",
            marginTop: "2px",
          }}
        >
          Nathdwara, Rajasthan · 2024
        </span>
      </div>

      {/* Camera assembly — rises from below */}
      <div
        style={{
          transform: `translateY(${cameraY}px)`,
          opacity: Math.min(1, cameraEased * 1.5),
          willChange: "transform, opacity",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0px",
          zIndex: 2,
          position: "relative",
        }}
      >
        {/* THE REAL CAMERA IMAGE — photorealistic FX3 */}
        <div
          className="scene09-camera-wrap"
          style={{
            position: "relative",
            width: "clamp(280px, 36vw, 480px)",
          }}
        >
          <img
            src="/cinema-camera.jpg"
            alt="Sony FX3 cinema camera — 3dotcreatives production equipment"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "4px",
              // Subtle drop shadow to lift off dark bg
              filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.8))",
            }}
            draggable={false}
          />

          {/* Lens portal — circular video overlay positioned over the camera lens */}
          {/* Positioned at approx 65% from right, 50% from top of the image */}
          <div
            style={{
              position: "absolute",
              // FX3 lens is on the right side (camera facing right in image)
              right: "8%",
              top: "50%",
              transform: "translate(0, -50%)",
              width: `${LENS_SIZE}px`,
              height: `${LENS_SIZE}px`,
              borderRadius: "50%",
              overflow: "hidden",
              background: "#0A0B08",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.95), 0 0 0 2px rgba(255,255,255,0.06)",
            }}
          >
            {/* Glass reflection */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.07) 0%, transparent 60%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            {/* Real video inside lens */}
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

        {/* Film strip below camera */}
        <div
          style={{
            marginTop: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "3px",
            opacity: stripP,
            transform: `translateY(${(1 - stripP) * 20}px)`,
            willChange: "transform, opacity",
            width: "clamp(280px, 36vw, 480px)",
          }}
        >
          {stripGradients.map((grad, i) => (
            <div
              key={i}
              style={{
                width: "100%",
                height: "24px",
                background: grad,
                borderRadius: "2px",
                display: "flex",
                alignItems: "center",
                paddingInline: "8px",
                gap: "6px",
              }}
            >
              {/* Film sprocket holes */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => (
                <div
                  key={dot}
                  style={{
                    width: "3px",
                    height: "5px",
                    borderRadius: "1px",
                    background: "rgba(0,0,0,0.4)",
                    flexShrink: 0,
                  }}
                />
              ))}
              {/* Frame segments */}
              {[0, 1, 2, 3].map((seg) => (
                <div
                  key={seg}
                  style={{
                    flex: 1,
                    height: "14px",
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: "1px",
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
