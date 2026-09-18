"use client";

import Link from "next/link";
import ThreeDotMotif from "@/components/story/ThreeDotMotif";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 13 — CTA (Final Frame)
 *
 * Absolute void. The conclusion of the story. Everything is centered.
 * Feels like the last frame of a film.
 *
 * Timeline:
 *   0.00 → 0.20  ThreeDotMotif fades in
 *   0.20 → 0.45  Main statement fades in + rises
 *   0.50 → 0.65  Wordmark fades in
 *   0.70 → 0.82  CTA pill fades in
 *   0.85 → 0.96  Secondary links fade in
 */
export default function Scene13_CTA({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  const motifP    = remap(progress, 0.0, 0.22);
  const statementP = remap(progress, 0.2, 0.45);
  const wordmarkP  = remap(progress, 0.5, 0.65);
  const ctaP       = remap(progress, 0.7, 0.82);
  const linksP     = remap(progress, 0.85, 0.96);

  // Ease-out cubic for statement
  const statementEased = 1 - Math.pow(1 - statementP, 3);

  return (
    <section
      aria-label="Final CTA scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#0A0B08",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0",
      }}
    >
      {/* ThreeDotMotif */}
      <div
        style={{
          opacity: motifP,
          transform: `translateY(${(1 - motifP) * 10}px)`,
          willChange: "transform, opacity",
          marginBottom: "2rem",
        }}
      >
        <ThreeDotMotif
          size={6}
          gap={8}
          color="rgba(255,255,255,0.25)"
          animate="none"
          opacity={1}
        />
      </div>

      {/* Main statement */}
      <div
        style={{
          opacity: statementEased,
          transform: `translateY(${(1 - statementEased) * 24}px)`,
          willChange: "transform, opacity",
          textAlign: "center",
          pointerEvents: "none",
          marginBottom: "2.25rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 6vw, 96px)",
            fontWeight: 400,
            color: "#ffffff",
            margin: 0,
            lineHeight: 0.9,
            letterSpacing: "-0.05em",
            textAlign: "center",
          }}
        >
          THERE&rsquo;S ALWAYS
          <br />
          ANOTHER IDEA.
        </p>
      </div>

      {/* Wordmark */}
      <div
        style={{
          opacity: wordmarkP,
          transform: `translateY(${(1 - wordmarkP) * 8}px)`,
          willChange: "transform, opacity",
          marginBottom: "3rem",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.3)",
            textTransform: "uppercase",
          }}
        >
          3DOTCREATIVES
        </span>
      </div>

      {/* CTA Pill */}
      <div
        style={{
          opacity: ctaP,
          transform: `translateY(${(1 - ctaP) * 12}px)`,
          willChange: "transform, opacity",
          marginBottom: "2rem",
        }}
      >
        <Link
          href="/contact"
          style={{
            display: "inline-block",
            paddingInline: "1.75rem",
            paddingBlock: "0.875rem",
            borderRadius: "9999px",
            backgroundColor: "var(--color-olive-pale)",
            color: "var(--color-void)",
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            fontWeight: 600,
            letterSpacing: "0.01em",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          Start a Project →
        </Link>
      </div>

      {/* Secondary links */}
      <div
        style={{
          opacity: linksP,
          transform: `translateY(${(1 - linksP) * 8}px)`,
          willChange: "transform, opacity",
          display: "flex",
          alignItems: "center",
          gap: "32px",
        }}
      >
        <Link
          href="/vault"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
            textDecoration: "none",
          }}
        >
          View Work
        </Link>
        <span
          style={{
            width: "1px",
            height: "12px",
            background: "rgba(255,255,255,0.12)",
            display: "inline-block",
          }}
        />
        <Link
          href="/studio"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
            textDecoration: "none",
          }}
        >
          About Studio
        </Link>
      </div>
    </section>
  );
}
