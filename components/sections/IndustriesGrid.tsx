"use client";

import Link from "next/link";
import { useState } from "react";
import { UNIVERSES, useUniverseStore, type UniverseType } from "@/lib/store/universe";

// ── Industries — editorial rows, name only + arrow ───────────────────────────
const INDUSTRIES: Array<{ id: UniverseType; thumb: string }> = [
  { id: "hospitality", thumb: "https://res.cloudinary.com/dtymagpoi/video/upload/so_6/q_auto/f_jpg/Over_All_sgvroz.jpg" },
  { id: "fashion",     thumb: "https://res.cloudinary.com/dkgzikfwu/video/upload/so_2/q_auto/f_jpg/Sunflower_d4matrika_mpb7a2.jpg" },
  { id: "food",        thumb: "https://res.cloudinary.com/dtymagpoi/video/upload/so_2/q_auto/f_jpg/Sakhdi01_thcvqj.jpg" },
  { id: "events",      thumb: "https://res.cloudinary.com/dtymagpoi/video/upload/so_2/q_auto/f_jpg/boostculture_dlzj5d.jpg" },
  { id: "education",   thumb: "https://res.cloudinary.com/uereox6s/video/upload/so_1/q_auto/f_jpg/Sss_Final.jpg" },
  { id: "stone",       thumb: "https://res.cloudinary.com/hyycns4x/video/upload/so_8/q_auto/f_jpg/Rk_Marbel_New.jpg" },
];

function IndustryRow({ industry, index }: { industry: typeof INDUSTRIES[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { setUniverse } = useUniverseStore();
  const universe = UNIVERSES[industry.id];

  return (
    <Link
      href={`/industries/${industry.id}`}
      onClick={() => setUniverse(industry.id)}
      aria-label={`${universe.label} — view projects`}
      style={{ display: "block", textDecoration: "none", color: "inherit" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "3rem 1fr auto auto",
          alignItems: "center",
          gap: "1.5rem",
          paddingBlock: "1.25rem",
          paddingInline: "var(--grid-margin)",
          borderTop: "1px solid var(--color-border)",
          backgroundColor: hovered ? "var(--color-mist)" : "transparent",
          transition: "background-color 0.3s cubic-bezier(0.65,0,0.05,1)",
        }}
      >
        {/* Index */}
        <span
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "var(--color-slate)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Industry name — only visible text */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
            letterSpacing: "-0.035em",
            lineHeight: 1.1,
            color: "var(--color-ink)",
          }}
        >
          {universe.label}
        </p>

        {/* Thumbnail — appears on hover */}
        <div
          aria-hidden="true"
          style={{
            width: "clamp(56px, 7vw, 88px)",
            aspectRatio: "4/3",
            borderRadius: "2px",
            overflow: "hidden",
            backgroundColor: "#0a0b08",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scale(1)" : "scale(0.88)",
            transition: "opacity 0.4s cubic-bezier(0.65,0,0.05,1), transform 0.4s cubic-bezier(0.65,0,0.05,1)",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={industry.thumb}
            alt=""
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Arrow */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          style={{
            color: "var(--color-slate)",
            transform: hovered ? "translateX(4px)" : "translateX(0)",
            transition: "transform 0.3s cubic-bezier(0.65,0,0.05,1)",
            flexShrink: 0,
          }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

export default function IndustriesGrid() {
  return (
    <section
      aria-labelledby="industries-heading"
      style={{
        backgroundColor: "var(--color-canvas)",
        paddingBottom: "clamp(4rem, 8vw, 6rem)",
      }}
    >
      {/* ── Section label — stripped ── */}
      <div
        className="container"
        style={{ paddingTop: "clamp(5rem, 10vw, 8rem)", paddingBottom: "2.5rem" }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-slate)",
          }}
        >
          Where We Work
        </p>
      </div>

      {/* ── Industry list — name + arrow only ── */}
      <div role="list" aria-label="Industries">
        {INDUSTRIES.map((industry, i) => (
          <div key={industry.id} role="listitem">
            <IndustryRow industry={industry} index={i} />
          </div>
        ))}
        <div
          aria-hidden="true"
          style={{ borderTop: "1px solid var(--color-border)", marginInline: "var(--grid-margin)" }}
        />
      </div>
    </section>
  );
}
