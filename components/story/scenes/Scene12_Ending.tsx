"use client";

import type React from "react";
import StoryCharacter from "@/components/story/StoryCharacter";
import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 12 — Ending
 *
 * The three characters return, closer together. A new project notification
 * slides down from the top. Characters shift together. ThreeDotMotif appears.
 * Scene fades to black.
 *
 * Timeline:
 *   0.00 → 0.10  Visionary fades in
 *   0.10 → 0.20  Builder fades in
 *   0.20 → 0.30  Creative fades in
 *   0.40 → 0.55  Notification slides down
 *   0.60 → 0.70  Characters shift toward each other
 *   0.80 → 0.90  ThreeDotMotif appears above them
 *   0.90 → 1.00  Scene fades to black
 */
export default function Scene12_Ending({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // Individual character appearances
  const char1P = remap(progress, 0.0, 0.15);
  const char2P = remap(progress, 0.1, 0.25);
  const char3P = remap(progress, 0.2, 0.35);

  // Characters lean toward each other (react to notification)
  const reactP = remap(progress, 0.6, 0.72);
  const reactEased = 1 - Math.pow(1 - reactP, 2);
  // Outer characters shift in by ~12px
  const outerShift = reactEased * 12;

  // Notification slide-down
  const notifP = remap(progress, 0.4, 0.55);
  const notifEased = 1 - Math.pow(1 - notifP, 3);
  const notifY = (1 - notifEased) * -60; // starts above

  // ThreeDotMotif
  const motifP = remap(progress, 0.8, 0.92);

  // Final fade to black
  const fadeOutP = remap(progress, 0.9, 1.0);

  const charStyle = (
    p: number,
    shiftX = 0
  ): React.CSSProperties => ({
    opacity: p,
    transform: `translateY(${(1 - p) * 32}px) translateX(${shiftX}px)`,
    willChange: "transform, opacity",
    transition: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  });

  return (
    <section
      aria-label="Ending scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "var(--color-void)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Final fade-to-black overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#0A0B08",
          opacity: fadeOutP,
          zIndex: 20,
          pointerEvents: "none",
          willChange: "opacity",
        }}
      />

      {/* Notification — slides down from top */}
      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "50%",
          transform: `translate(-50%, ${notifY}px)`,
          opacity: notifEased,
          willChange: "transform, opacity",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "210px",
            height: "48px",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            paddingInline: "14px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          {/* Status dot */}
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#5C6B4A",
              flexShrink: 0,
              boxShadow: "0 0 6px rgba(92,107,74,0.7)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.01em",
            }}
          >
            New message. Another project.
          </span>
        </div>
      </div>

      {/* ThreeDotMotif — above characters */}
      <div
        style={{
          opacity: motifP,
          transform: `translateY(${(1 - motifP) * 12}px)`,
          willChange: "transform, opacity",
          marginBottom: "20px",
          zIndex: 5,
        }}
      >
        <ThreeDotMotif
          size={6}
          gap={7}
          color="rgba(255,255,255,0.45)"
          animate={motifP > 0.5 ? "pulse" : "none"}
          opacity={1}
        />
      </div>

      {/* Characters — grouped closer, bottom-center */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: "12px",
          zIndex: 5,
        }}
      >
        {/* Karanveer — left */}
        <div style={charStyle(char1P, outerShift)}>
          <StoryCharacter variant="visionary" scale={0.7} />
        </div>

        {/* Pradhuman — center */}
        <div style={charStyle(char2P)}>
          <StoryCharacter variant="builder" scale={0.78} />
        </div>

        {/* Preet — right */}
        <div style={charStyle(char3P, -outerShift)}>
          <StoryCharacter variant="creative" scale={0.7} />
        </div>
      </div>
    </section>
  );
}
