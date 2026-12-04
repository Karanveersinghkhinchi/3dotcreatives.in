"use client";

import { useState } from "react";
import type { ProjectMeta } from "@/lib/data/projects";

// ── CaseStudyMedia — editorial gallery for case study pages ──────────────────
// P0-04: All grids now have className hooks for mobile CSS breakpoints

type Props = { project: ProjectMeta };

export default function CaseStudyMedia({ project }: Props) {
  const hasVideo = Boolean(project.heroVideo);
  const gallery = project.gallery ?? [];

  return (
    <section
      aria-label="Project media"
      style={{
        backgroundColor: "var(--color-void)",
        paddingBlock: "3px",
      }}
    >
      {/* ── Hero video — full width ── */}
      {hasVideo && (
        <div
          className="case-study-hero-video"
          style={{
            position: "relative",
            aspectRatio: "21 / 9",
            backgroundColor: "#050605",
            marginBottom: "3px",
            overflow: "hidden",
          }}
        >
          <video
            src={project.heroVideo}
            poster={project.heroImage}
            muted
            autoPlay
            loop
            playsInline
            aria-label={`${project.title} — brand film`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      )}

      {/* ── Gallery stills — intentional layout ── */}
      {gallery.length > 0 && (
        <GalleryLayout images={gallery} projectTitle={project.title} />
      )}
    </section>
  );
}

function GalleryLayout({ images, projectTitle }: { images: string[]; projectTitle: string }) {
  if (images.length === 0) return null;

  const [first, second, third, fourth, ...rest] = images;

  return (
    <div>
      {/* First image: large 16:9 */}
      {first && (
        <div style={{ marginBottom: "3px" }}>
          <MediaFrame src={first} alt={`${projectTitle} — still 01`} ratio="16 / 9" />
        </div>
      )}

      {/* Second + third: 60/40 split — P0-04: className for mobile collapse */}
      {second && third && (
        <div
          className="case-study-60-40"
          style={{ display: "grid", gridTemplateColumns: "60fr 40fr", gap: "3px", marginBottom: "3px" }}
        >
          <MediaFrame src={second} alt={`${projectTitle} — still 02`} ratio="4 / 3" />
          <MediaFrame src={third} alt={`${projectTitle} — still 03`} ratio="4 / 3" />
        </div>
      )}

      {/* Single second image if no third */}
      {second && !third && (
        <div style={{ marginBottom: "3px" }}>
          <MediaFrame src={second} alt={`${projectTitle} — still 02`} ratio="16 / 9" />
        </div>
      )}

      {/* Fourth: full width */}
      {fourth && (
        <div style={{ marginBottom: "3px" }}>
          <MediaFrame src={fourth} alt={`${projectTitle} — still 04`} ratio="21 / 9" />
        </div>
      )}

      {/* Remaining: 3-col grid — P0-04: className for mobile collapse */}
      {rest.length > 0 && (
        <div
          className="case-study-rest-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "3px",
          }}
        >
          {rest.map((img, i) => (
            <MediaFrame
              key={img}
              src={img}
              alt={`${projectTitle} — still ${String(i + 5).padStart(2, "0")}`}
              ratio="4 / 3"
            />
          ))}
        </div>
      )}
    </div>
  );
}

function MediaFrame({
  src,
  alt,
  ratio,
}: {
  src: string;
  alt: string;
  ratio: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        aspectRatio: ratio,
        overflow: "hidden",
        backgroundColor: "#0a0b08",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          opacity: loaded ? 1 : 0,
          transform: hovered ? "scale(1.03)" : "scale(1)",
          transition: "opacity 0.6s ease, transform 1.2s var(--ease-cinematic)",
        }}
      />
    </div>
  );
}
