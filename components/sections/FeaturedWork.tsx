"use client";

import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { FEATURED_PROJECTS, type ProjectMeta } from "@/lib/data/projects";

// ── Single project — MEDIA DOMINANT, minimal text ───────────────────────────
function Project({
  project,
  index,
  wide = false,
}: {
  project: ProjectMeta;
  index: number;
  wide?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !project.heroVideo) return;
    if (hovered) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      vid.currentTime = 0;
    }
  }, [hovered, project.heroVideo]);

  return (
    <Link
      href={`/vault/${project.slug}`}
      aria-label={`${project.client} — view project`}
      style={{ display: "block", textDecoration: "none", position: "relative" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Media */}
      <div
        style={{
          position: "relative",
          aspectRatio: wide ? "21 / 8" : "4 / 3",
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
            transform: hovered ? "scale(1.04)" : "scale(1.0)",
            transition: "transform 1.4s cubic-bezier(0.65,0,0.05,1)",
          }}
        />

        {/* Video on hover */}
        {project.heroVideo && (
          <video
            ref={videoRef}
            src={project.heroVideo}
            muted
            loop
            playsInline
            preload="none"
            onCanPlay={() => setVideoLoaded(true)}
            aria-hidden="true"
            tabIndex={-1}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: hovered && videoLoaded ? 1 : 0,
              transition: "opacity 0.9s ease",
            }}
          />
        )}

        {/* Subtle vignette — always present, stronger on hover */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(7,16,13,0.7) 0%, transparent 55%)",
            opacity: hovered ? 1 : 0.5,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Client name — bottom left, fades in on hover */}
        <div
          style={{
            position: "absolute",
            bottom: "1.25rem",
            left: "1.5rem",
            right: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            zIndex: 2,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "none" : "translateY(6px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1rem, 2vw, 1.375rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "white",
            }}
          >
            {project.client}
          </p>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.45)",
              flexShrink: 0,
              marginLeft: "1rem",
            }}
          >
            VIEW →
          </span>
        </div>

        {/* Index — top left, always visible but faint */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "1.25rem",
            left: "1.5rem",
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.25)",
            zIndex: 2,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </Link>
  );
}

export default function FeaturedWork() {
  const featured = FEATURED_PROJECTS.slice(0, 5);
  const [p1, p2, p3, p4, p5] = featured;

  return (
    <section
      aria-labelledby="selected-work-heading"
      style={{ backgroundColor: "var(--color-void)" }}
    >
      {/* ── Section label — minimal ── */}
      <div
        className="container"
        style={{
          paddingTop: "clamp(5rem, 10vw, 8rem)",
          paddingBottom: "clamp(2rem, 4vw, 3rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <p
          id="selected-work-heading"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          Selected Work
        </p>
        <Link
          href="/vault"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
            textDecoration: "none",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            paddingBottom: "1px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.2)")}
        >
          All Work →
        </Link>
      </div>

      {/* ── Editorial rhythm — 4px gaps between media ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>

        {/* 01 — Full bleed cinema */}
        {p1 && <Project project={p1} index={0} wide />}

        {/* 02 + 03 — Asymmetric 60/40 */}
        {p2 && p3 && (
          <div
            className="featured-split"
            style={{ display: "grid", gridTemplateColumns: "60fr 40fr", gap: "4px" }}
          >
            <Project project={p2} index={1} />
            <Project project={p3} index={2} />
          </div>
        )}

        {/* 04 — Full bleed */}
        {p4 && <Project project={p4} index={3} wide />}

        {/* 05 — Single + text panel */}
        {p5 && (
          <div
            className="featured-split"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}
          >
            <Project project={p5} index={4} />
            {/* Typographic panel — dark with identity statement */}
            <div
              style={{
                backgroundColor: "#07100d",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                minHeight: "300px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.2)",
                  marginBottom: "1.25rem",
                }}
              >
                23 productions · 8 industries
              </p>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.0,
                  color: "white",
                  marginBottom: "2rem",
                }}
              >
                Film.
                <br />
                Photography.
                <br />
                <em style={{ fontStyle: "italic", color: "var(--color-olive-pale)" }}>
                  Direction.
                </em>
              </p>
              <Link
                href="/vault"
                aria-label="View all 23 projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  paddingInline: "1.5rem",
                  paddingBlock: "0.75rem",
                  borderRadius: "9999px",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--color-void)",
                  backgroundColor: "var(--color-olive-pale)",
                  textDecoration: "none",
                  alignSelf: "flex-start",
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "white")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-olive-pale)")}
              >
                View all work →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
