"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const HERO_VIDEO = "https://res.cloudinary.com/dtymagpoi/video/upload/q_auto,f_auto/chandravilla_qpohmm.mp4";
const HERO_POSTER = "https://res.cloudinary.com/dtymagpoi/video/upload/so_4/q_auto/f_jpg/chandravilla_qpohmm.jpg";

export default function HeroSequence() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      aria-label="3dotcreatives — Creative Production Studio"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        backgroundColor: "var(--color-void)",
      }}
    >
      {/* ── Background video ── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${HERO_POSTER})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: videoLoaded ? 0 : 1,
            transition: "opacity 1.4s ease",
          }}
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          onCanPlay={() => setVideoLoaded(true)}
          aria-label="Chandravilla brand film — hospitality production by 3dotcreatives"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: videoLoaded ? 1 : 0,
            transition: "opacity 1.4s ease",
          }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Vignette — heavy bottom for legibility */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(7,16,13,0.97) 0%, rgba(7,16,13,0.55) 38%, rgba(7,16,13,0.15) 68%, rgba(7,16,13,0.25) 100%)",
          }}
        />
      </div>

      {/* ── Content — bottom-left, extreme hierarchy ── */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 10,
          paddingBottom: "clamp(3.5rem, 8vh, 6rem)",
          paddingTop: "120px",
        }}
      >
        {/* Eyebrow — location signal */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.28)",
            marginBottom: "clamp(1.5rem, 4vh, 2.5rem)",
            opacity: entered ? 1 : 0,
            transform: entered ? "none" : "translateY(10px)",
            transition: "opacity 0.8s var(--ease-cinematic) 0.1s, transform 0.8s var(--ease-cinematic) 0.1s",
          }}
        >
          Creative Production · Rajasthan, India
        </p>

        {/* ── Main headline — the idea concept ── */}
        <h1
          aria-label="You have the idea. We make it visible."
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "var(--text-display)",
            letterSpacing: "-0.05em",
            lineHeight: 0.9,
            color: "white",
            maxWidth: "14ch",
            marginBottom: "clamp(2rem, 5vh, 3.5rem)",
          }}
        >
          <span
            style={{
              display: "block",
              opacity: entered ? 1 : 0,
              transform: entered ? "none" : "translateY(32px)",
              transition: "opacity 1.1s var(--ease-cinematic) 0.18s, transform 1.1s var(--ease-cinematic) 0.18s",
            }}
          >
            You have
          </span>
          <span
            style={{
              display: "block",
              opacity: entered ? 1 : 0,
              transform: entered ? "none" : "translateY(32px)",
              transition: "opacity 1.1s var(--ease-cinematic) 0.3s, transform 1.1s var(--ease-cinematic) 0.3s",
            }}
          >
            the idea.
          </span>
          <em
            style={{
              display: "block",
              fontStyle: "italic",
              color: "var(--color-olive-pale)",
              opacity: entered ? 1 : 0,
              transform: entered ? "none" : "translateY(32px)",
              transition: "opacity 1.1s var(--ease-cinematic) 0.44s, transform 1.1s var(--ease-cinematic) 0.44s",
            }}
          >
            We make it
          </em>
          <em
            style={{
              display: "block",
              fontStyle: "italic",
              color: "var(--color-olive-pale)",
              opacity: entered ? 1 : 0,
              transform: entered ? "none" : "translateY(32px)",
              transition: "opacity 1.1s var(--ease-cinematic) 0.54s, transform 1.1s var(--ease-cinematic) 0.54s",
            }}
          >
            visible.
          </em>
        </h1>

        {/* Single CTA row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            flexWrap: "wrap",
            opacity: entered ? 1 : 0,
            transform: entered ? "none" : "translateY(16px)",
            transition: "opacity 0.9s var(--ease-cinematic) 0.7s, transform 0.9s var(--ease-cinematic) 0.7s",
          }}
        >
          <Link
            href="/vault"
            aria-label="View all work in the vault"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              paddingInline: "1.75rem",
              paddingBlock: "0.875rem",
              borderRadius: "9999px",
              fontSize: "0.8125rem",
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: "var(--color-void)",
              backgroundColor: "var(--color-olive-pale)",
              textDecoration: "none",
              transition: "background-color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "white";
              (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-olive-pale)";
              (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
            }}
          >
            View Work ↗
          </Link>

          <Link
            href="/contact"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.35)",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
              paddingBottom: "2px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)")}
          >
            Start a project
          </Link>
        </div>
      </div>

      {/* ── Bottom chrome — minimal ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          pointerEvents: "none",
          opacity: entered ? 1 : 0,
          transition: "opacity 1s ease 1.1s",
        }}
      >
        {/* Hairline rule */}
        <div
          style={{
            position: "absolute",
            bottom: "3rem",
            left: "var(--grid-margin)",
            right: "var(--grid-margin)",
            height: "1px",
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
        />

        {/* Film credit — left */}
        <p
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "var(--grid-margin)",
            fontSize: "9px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.18)",
          }}
        >
          Chandravilla · Nathdwara · 2024
        </p>

        {/* Three-dot motif — right */}
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            right: "var(--grid-margin)",
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
