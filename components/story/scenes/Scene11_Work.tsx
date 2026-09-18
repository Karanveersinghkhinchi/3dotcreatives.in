"use client";

import { PROJECTS } from "@/lib/data/projects";

interface SceneProps {
  progress: number; // 0–1, scroll progress through this scene
  active: boolean;  // whether this scene is currently active
}

/**
 * Scene 11 — Work
 *
 * Featured real projects appear in the story world as a horizontal film strip.
 * The strip parallax-scrolls as progress increases.
 *
 * Timeline:
 *   0.00 → 0.25  Strip and eyebrow fade in
 *   0.00 → 1.00  Strip translateX from +15% → -5% (horizontal parallax)
 *   0.60 → 0.80  "View all work →" link fades in
 */
export default function Scene11_Work({ progress }: SceneProps) {
  const remap = (value: number, inStart: number, inEnd: number): number =>
    Math.min(1, Math.max(0, (value - inStart) / (inEnd - inStart)));

  // 3 featured projects
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  // Strip fade-in
  const stripFadeP = remap(progress, 0.0, 0.25);
  const stripFadeEased = 1 - Math.pow(1 - stripFadeP, 2);

  // Horizontal parallax: 15% → -5% as progress 0 → 1
  const stripTX = 15 - progress * 20;

  // Eyebrow
  const eyebrowP = remap(progress, 0.0, 0.2);

  // View all link
  const linkP = remap(progress, 0.6, 0.8);

  return (
    <section
      aria-label="Selected work scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "var(--color-void)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "32px",
          opacity: eyebrowP,
          willChange: "opacity",
          pointerEvents: "none",
          zIndex: 5,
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
          Selected work
        </span>
      </div>

      {/* Horizontal project strip */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          width: "100%",
          transform: `translate(${stripTX}%, -50%)`,
          opacity: stripFadeEased,
          willChange: "transform, opacity",
          display: "flex",
          alignItems: "stretch",
          gap: "4px",
          // Strip is slightly taller than you'd expect — cinema ratio feel
          height: "clamp(340px, 55vh, 520px)",
          paddingInline: "clamp(16px, 4vw, 48px)",
          boxSizing: "border-box",
        }}
      >
        {featured.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* "View all work →" link */}
      <div
        style={{
          position: "absolute",
          bottom: "10vh",
          left: "50%",
          transform: `translateX(-50%)`,
          opacity: linkP,
          willChange: "opacity",
          zIndex: 5,
        }}
      >
        <a
          href="/vault"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            letterSpacing: "0.06em",
            color: "rgba(255,255,255,0.4)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          View all work →
        </a>
      </div>
    </section>
  );
}

// ─── ProjectCard ─────────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: {
    id: string;
    client: string;
    title: string;
    heroImage: string;
  };
  index: number;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      style={{
        // 4:5 aspect ratio, flex sizing
        flex: "0 0 auto",
        width: "clamp(220px, 28vw, 380px)",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        borderRadius: "4px",
        background: "#1a1c16",
        cursor: "pointer",
      }}
    >
      {/* Hero image */}
      {project.heroImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      )}

      {/* Gradient overlay — always subtle at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(to top, rgba(10,11,8,0.85) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Text overlay — visible on hover via CSS class trick using inline opacity */}
      <div
        style={{
          position: "absolute",
          bottom: "16px",
          left: "16px",
          right: "16px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "9px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            margin: "0 0 4px",
          }}
        >
          {project.client}
        </p>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(14px, 1.4vw, 20px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.9)",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {project.title}
        </p>
      </div>
    </div>
  );
}
