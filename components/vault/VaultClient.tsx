"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectMeta } from "@/lib/data/projects";
import { useUniverseStore, type UniverseType } from "@/lib/store/universe";

const FILTERS = [
  { id: "all",         label: "All" },
  { id: "hospitality", label: "Hospitality" },
  { id: "fashion",     label: "Fashion" },
  { id: "food",        label: "Food" },
  { id: "events",      label: "Events" },
  { id: "stone",       label: "Stone" },
  { id: "education",   label: "Education" },
  { id: "sports",      label: "Sports" },
];

// ── Media-silent project tile — poster only, name fades on hover ─────────────
function ProjectTile({
  project,
  size = "normal",
}: {
  project: ProjectMeta;
  size?: "normal" | "wide" | "tall";
}) {
  const [hovered, setHovered] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !project.heroVideo) return;
    if (hovered) vid.play().catch(() => {});
    else { vid.pause(); vid.currentTime = 0; }
  }, [hovered, project.heroVideo]);

  const aspectRatio = size === "wide" ? "16/7" : size === "tall" ? "3/4" : "4/3";

  return (
    <Link
      href={`/vault/${project.slug}`}
      aria-label={`${project.client} — ${project.title}`}
      style={{ display: "block", textDecoration: "none", position: "relative" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "relative",
          aspectRatio,
          overflow: "hidden",
          backgroundColor: "#07100d",
        }}
      >
        {/* Poster */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${project.heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: hovered ? "scale(1.05)" : "scale(1.0)",
            transition: "transform 1.2s cubic-bezier(0.65,0,0.05,1)",
          }}
        />

        {/* Video */}
        {project.heroVideo && (
          <video
            ref={videoRef}
            src={project.heroVideo}
            muted loop playsInline preload="none"
            onCanPlay={() => setVideoLoaded(true)}
            aria-hidden="true" tabIndex={-1}
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover",
              opacity: hovered && videoLoaded ? 1 : 0,
              transition: "opacity 0.8s ease",
            }}
          />
        )}

        {/* Vignette */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(7,16,13,0.75) 0%, transparent 55%)",
            opacity: hovered ? 1 : 0.45,
            transition: "opacity 0.45s ease",
          }}
        />

        {/* Hover reveal: client name + VIEW */}
        <div
          style={{
            position: "absolute", bottom: "1.25rem", left: "1.25rem", right: "1.25rem",
            display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            zIndex: 2,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}
        >
          <div>
            <p style={{
              fontFamily: "var(--font-body)", fontSize: "9px", fontWeight: 600,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)", marginBottom: "0.25rem",
            }}>
              {project.industry}
            </p>
            <p style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "clamp(0.875rem, 1.5vw, 1.25rem)",
              letterSpacing: "-0.03em", lineHeight: 1, color: "white",
            }}>
              {project.client}
            </p>
          </div>
          <span style={{
            fontFamily: "var(--font-body)", fontSize: "9px", fontWeight: 700,
            letterSpacing: "0.16em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
          }}>
            VIEW →
          </span>
        </div>
      </div>
    </Link>
  );
}

// ── Art-directed grid: vary sizes for visual rhythm ───────────────────────────
function ArtGrid({ projects }: { projects: ProjectMeta[] }) {
  if (projects.length === 0) {
    return (
      <div style={{ textAlign: "center", paddingBlock: "8rem" }}>
        <p style={{
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "2rem",
          letterSpacing: "-0.04em", color: "white", marginBottom: "0.75rem",
        }}>
          Nothing here yet.
        </p>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.875rem" }}>
          Be the first brand in this space.
        </p>
        <a
          href="https://wa.me/917296902012"
          target="_blank" rel="noopener noreferrer"
          style={{
            display: "inline-block", marginTop: "2rem",
            paddingInline: "1.5rem", paddingBlock: "0.75rem",
            backgroundColor: "var(--color-olive-pale)", color: "var(--color-void)",
            borderRadius: "9999px", fontSize: "0.8125rem", fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Start a project →
        </a>
      </div>
    );
  }

  // Art-directed: first project wide, then pairs, occasional tall
  const rows: React.ReactNode[] = [];
  let i = 0;

  while (i < projects.length) {
    const remaining = projects.length - i;

    if (i === 0 && remaining >= 1) {
      // First: wide single
      rows.push(
        <div key={`row-${i}`} style={{ marginBottom: "3px" }}>
          <ProjectTile project={projects[i]} size="wide" />
        </div>
      );
      i += 1;
    } else if (remaining >= 3 && (i / 3) % 2 === 0) {
      // Three column
      rows.push(
        <div key={`row-${i}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "3px", marginBottom: "3px" }}>
          <ProjectTile project={projects[i]} size="normal" />
          <ProjectTile project={projects[i + 1]} size="normal" />
          <ProjectTile project={projects[i + 2]} size="normal" />
        </div>
      );
      i += 3;
    } else if (remaining >= 2) {
      // Two column asymmetric
      const isLeft = Math.floor(i / 2) % 2 === 0;
      rows.push(
        <div
          key={`row-${i}`}
          className="vault-art-row-split"
          style={{
            display: "grid",
            gridTemplateColumns: isLeft ? "60fr 40fr" : "40fr 60fr",
            gap: "3px", marginBottom: "3px",
          }}
        >
          <ProjectTile project={projects[i]} size="normal" />
          <ProjectTile project={projects[i + 1]} size="normal" />
        </div>
      );
      i += 2;
    } else {
      // Single full-width
      rows.push(
        <div key={`row-${i}`} style={{ marginBottom: "3px" }}>
          <ProjectTile project={projects[i]} size="wide" />
        </div>
      );
      i += 1;
    }
  }

  return <div>{rows}</div>;
}


export default function VaultClient() {
  const { current, setUniverse } = useUniverseStore();
  const [activeIndustry, setActiveIndustry] = useState("all");

  useEffect(() => {
    if (current !== "default") setActiveIndustry(current);
  }, [current]);

  const filtered = PROJECTS.filter((p) =>
    activeIndustry === "all" || p.universeId === activeIndustry
  );

  return (
    <div style={{ backgroundColor: "var(--color-void)", minHeight: "100vh" }}>

      {/* ── Page header — minimal ── */}
      <section
        style={{ paddingTop: "clamp(7rem, 14vw, 10rem)", paddingBottom: "clamp(3rem, 5vw, 4rem)" }}
        aria-labelledby="vault-heading"
      >
        <div className="container">
          <p style={{
            fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.22)", marginBottom: "1.5rem",
          }}>
            The Work
          </p>
          <h1
            id="vault-heading"
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "var(--text-h1)", letterSpacing: "-0.05em",
              lineHeight: 0.92, color: "white",
            }}
          >
            Every production.
            <br />
            <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.22)" }}>
              Every frame.
            </em>
          </h1>
        </div>
      </section>

      {/* ── Filter bar — understated ── */}
      <div
        style={{
          position: "sticky", top: "60px", zIndex: 30,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          backgroundColor: "rgba(7,16,13,0.95)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex", alignItems: "center", gap: "0.25rem",
            overflowX: "auto", paddingBlock: "0.875rem",
            scrollbarWidth: "none",
          }}
        >
          {FILTERS.map((f) => {
            const active = activeIndustry === f.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setActiveIndustry(f.id);
                  setUniverse(f.id === "all" ? "default" : f.id as UniverseType);
                }}
                aria-pressed={active}
                style={{
                  flexShrink: 0,
                  paddingInline: "1rem", paddingBlock: "0.4rem",
                  borderRadius: "9999px",
                  fontSize: "11px", fontWeight: active ? 600 : 500,
                  letterSpacing: "0.06em",
                  backgroundColor: active ? "white" : "transparent",
                  color: active ? "var(--color-ink)" : "rgba(255,255,255,0.35)",
                  border: `1px solid ${active ? "white" : "rgba(255,255,255,0.1)"}`,
                  cursor: "pointer", transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {f.label}
              </button>
            );
          })}
          <span style={{
            marginLeft: "auto", flexShrink: 0, paddingLeft: "1rem",
            fontSize: "10px", color: "rgba(255,255,255,0.18)",
            fontVariantNumeric: "tabular-nums",
          }}>
            {filtered.length}
          </span>
        </div>
      </div>

      {/* ── Art-directed project grid ── */}
      <section aria-label="Projects" style={{ paddingBottom: "6rem" }}>
        <ArtGrid projects={filtered} />
      </section>
    </div>
  );
}
