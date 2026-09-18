"use client";

/**
 * StoneJourney — Geological Cinematic Scroll Experience
 *
 * Architecture: 500vh sticky container. GSAP ScrollTrigger pins the viewport
 * while the user scrolls through 5 chapters of geological narrative.
 *
 * Chapter 0 — THE EARTH  (0–20%)   "2 billion years of pressure"
 * Chapter 1 — THE STONE  (20–40%)  "Limestone + Heat + Time = Marble"
 * Chapter 2 — THE QUARRY (40–60%)  "We go to where it begins"
 * Chapter 3 — THE FILM   (60–80%)  "Camera meets stone"
 * Chapter 4 — THE STORY  (80–100%) "From geology to cinema"
 *
 * Each chapter: full-bleed media + large serif headline + mono metadata
 */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ── Cloudinary helpers ──────────────────────────────────────────────────────
const STONE = "https://res.cloudinary.com/hyycns4x";
const MAIN  = "https://res.cloudinary.com/dtymagpoi";

function stonePoster(id: string, sec = 5) {
  return `${STONE}/video/upload/so_${sec}/q_auto/f_jpg/${id}.jpg`;
}
function stoneVideo(id: string) {
  return `${STONE}/video/upload/q_auto,f_auto/${id}.mp4`;
}
function mainPoster(id: string, sec = 3) {
  return `${MAIN}/video/upload/so_${sec}/q_auto/f_jpg/${id}.jpg`;
}

// ── Chapter data ─────────────────────────────────────────────────────────────
const CHAPTERS = [
  {
    id: "earth",
    eyebrow: "Chapter 01 · The Earth",
    headline: "2 billion\nyears of\npressure.",
    sub: "This is not rock. This is memory.",
    meta: "LIMESTONE + HEAT + TIME = MARBLE",
    bg: "#040404",
    accent: "rgba(201,168,124,0.12)",
    poster: stonePoster("Rk_Marbel_New", 1),
    video: null,
  },
  {
    id: "stone",
    eyebrow: "Chapter 02 · The Material",
    headline: "The earth\ncreated it.\nWe reveal it.",
    sub: "Every vein is a geological event. Every slab is a story waiting for a frame.",
    meta: "MAKRANA · KISHANGARH · RAJASTHAN",
    bg: "#0a0a08",
    accent: "rgba(201,168,124,0.08)",
    poster: stonePoster("Rk_Marbel_New", 8),
    video: stoneVideo("Rk_Marbel_New"),
  },
  {
    id: "quarry",
    eyebrow: "Chapter 03 · The Source",
    headline: "We go to\nwhere it\nbegins.",
    sub: "Not the showroom. Not the catalogue. The quarry face. The blast. The block.",
    meta: "QUARRY → BLOCK YARD → FACTORY → SLAB",
    bg: "#0d0c0a",
    accent: "rgba(201,168,124,0.10)",
    poster: stonePoster("Rk_Marbel_New", 20),
    video: null,
  },
  {
    id: "camera",
    eyebrow: "Chapter 04 · The Camera",
    headline: "Cinema\nmeets\ngeology.",
    sub: "Sony FX3. Macro lens on stone veins. Drone over the quarry edge. 4K at 120fps.",
    meta: "SONY FX3 · MACRO · DRONE · 4K 120FPS",
    bg: "#080a08",
    accent: "rgba(90,120,70,0.12)",
    poster: mainPoster("chandravilla02_lv8rya", 2),
    video: null,
  },
  {
    id: "story",
    eyebrow: "Chapter 05 · The Film",
    headline: "From\ngeology\nto cinema.",
    sub: "A film that works in Kishangarh, Dubai, Milan, and New York — simultaneously.",
    meta: "3DOTCREATIVES · NATURAL STONE FILMS",
    bg: "#060808",
    accent: "rgba(90,120,70,0.15)",
    poster: stonePoster("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD", 10),
    video: stoneVideo("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD"),
  },
] as const;

// ── Reduced-motion fallback ──────────────────────────────────────────────────
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

// ── Chapter Slide ────────────────────────────────────────────────────────────
function ChapterSlide({
  chapter,
  isActive,
  entering,
}: {
  chapter: typeof CHAPTERS[number];
  isActive: boolean;
  entering: "up" | "down" | null;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      vid.currentTime = 0;
    }
  }, [isActive]);

  return (
    <div
      className="stone-chapter"
      aria-hidden={!isActive}
      style={{
        position: "absolute",
        inset: 0,
        opacity: isActive ? 1 : 0,
        transform: isActive
          ? "translateY(0)"
          : entering === "up"
          ? "translateY(-2%)"
          : "translateY(2%)",
        transition: "opacity 1.1s cubic-bezier(0.65,0,0.05,1), transform 1.4s cubic-bezier(0.65,0,0.05,1)",
        willChange: "opacity, transform",
        pointerEvents: isActive ? "auto" : "none",
      }}
    >
      {/* Background media */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: chapter.bg,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        {/* Poster */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${chapter.poster})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.45,
            transform: isActive ? "scale(1.0)" : "scale(1.05)",
            transition: "transform 1.6s cubic-bezier(0.65,0,0.05,1), opacity 1.1s ease",
          }}
        />

        {/* Video overlay */}
        {chapter.video && (
          <video
            ref={videoRef}
            src={chapter.video}
            muted
            loop
            playsInline
            preload="none"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: isActive ? 0.38 : 0,
              transition: "opacity 2s ease",
            }}
          />
        )}

        {/* Radial accent glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 80% 60% at 50% 100%, ${chapter.accent} 0%, transparent 70%)`,
          }}
        />

        {/* Dark vignette top & bottom */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(4,4,4,0.7) 0%, transparent 30%, transparent 60%, rgba(4,4,4,0.85) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "clamp(2rem, 6vw, 5rem)",
          zIndex: 2,
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.28)",
            marginBottom: "clamp(1rem, 2.5vw, 1.75rem)",
            transform: isActive ? "translateY(0)" : "translateY(12px)",
            opacity: isActive ? 1 : 0,
            transition: "transform 0.9s 0.15s cubic-bezier(0.65,0,0.05,1), opacity 0.9s 0.15s ease",
          }}
        >
          {chapter.eyebrow}
        </p>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2.75rem, 7.5vw, 7rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.93,
            color: "white",
            whiteSpace: "pre-line",
            marginBottom: "clamp(1.25rem, 3vw, 2.25rem)",
            transform: isActive ? "translateY(0)" : "translateY(20px)",
            opacity: isActive ? 1 : 0,
            transition: "transform 1.0s 0.25s cubic-bezier(0.65,0,0.05,1), opacity 1.0s 0.25s ease",
          }}
        >
          {chapter.headline}
        </h2>

        {/* Sub text */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.875rem, 1.5vw, 1.125rem)",
            fontWeight: 400,
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.42)",
            maxWidth: "48ch",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            transform: isActive ? "translateY(0)" : "translateY(16px)",
            opacity: isActive ? 1 : 0,
            transition: "transform 1.0s 0.35s cubic-bezier(0.65,0,0.05,1), opacity 1.0s 0.35s ease",
          }}
        >
          {chapter.sub}
        </p>

        {/* Meta tag */}
        <p
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "rgba(201,168,124,0.5)",
            transform: isActive ? "translateY(0)" : "translateY(10px)",
            opacity: isActive ? 1 : 0,
            transition: "transform 0.8s 0.45s cubic-bezier(0.65,0,0.05,1), opacity 0.8s 0.45s ease",
          }}
        >
          {chapter.meta}
        </p>
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function StoneJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef    = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [entering, setEntering]       = useState<"up" | "down" | null>(null);
  const reducedMotion                 = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const total = CHAPTERS.length;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: `+=${total * 100}%`,
      pin: stickyRef.current,
      pinSpacing: false,
      scrub: false,
      onUpdate: (self) => {
        const rawIndex = Math.min(
          Math.floor(self.progress * total),
          total - 1
        );
        setActiveIndex((prev) => {
          if (prev === rawIndex) return prev;
          setEntering(rawIndex > prev ? "up" : "down");
          return rawIndex;
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [reducedMotion]);

  // ── Reduced-motion: static layout ─────────────────────────────────────────
  if (reducedMotion) {
    return (
      <section
        aria-label="Geological filmmaking narrative"
        style={{
          backgroundColor: "#040404",
          paddingBlock: "clamp(4rem, 10vw, 8rem)",
        }}
      >
        <div className="container">
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(201,168,124,0.5)",
              marginBottom: "1.5rem",
            }}
          >
            The Journey · Earth → Camera → Film
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "white",
            }}
          >
            From geology
            <br />
            <em style={{ color: "var(--color-olive-pale)", fontStyle: "italic" }}>
              to cinema.
            </em>
          </h2>
        </div>
      </section>
    );
  }

  // ── Full scroll experience ─────────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      // 500vh = 5 chapters × 100vh scroll distance each
      style={{ height: `${CHAPTERS.length * 100}vh` }}
      aria-label="Geological filmmaking journey — scroll to explore"
    >
      {/* Progress dots — fixed position, visible during the journey */}
      <div
        aria-hidden="true"
        style={{
          position: "sticky",
          top: "50%",
          right: "clamp(1.25rem, 3vw, 2.5rem)",
          zIndex: 50,
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
          float: "right",
          width: 0,
          marginRight: "clamp(1.25rem, 3vw, 2.5rem)",
          pointerEvents: "none",
        }}
      >
        {CHAPTERS.map((ch, i) => (
          <span
            key={ch.id}
            style={{
              display: "block",
              width: i === activeIndex ? "6px" : "4px",
              height: i === activeIndex ? "6px" : "4px",
              borderRadius: "50%",
              backgroundColor:
                i === activeIndex
                  ? "rgba(201,168,124,0.9)"
                  : "rgba(255,255,255,0.2)",
              transition: "all 0.4s ease",
            }}
          />
        ))}
      </div>

      {/* Sticky viewport — stays pinned while container scrolls */}
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#040404",
        }}
        role="region"
        aria-live="polite"
        aria-atomic="true"
      >
        {/* Screen-reader chapter announcement */}
        <p className="sr-only">{CHAPTERS[activeIndex].eyebrow}</p>

        {/* All chapters layered, CSS controls visibility */}
        {CHAPTERS.map((chapter, i) => (
          <ChapterSlide
            key={chapter.id}
            chapter={chapter}
            isActive={i === activeIndex}
            entering={entering}
          />
        ))}

        {/* Chapter counter — bottom right */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 4vw, 3rem)",
            right: "clamp(1.5rem, 4vw, 3rem)",
            zIndex: 10,
            textAlign: "right",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.15)",
            }}
          >
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(CHAPTERS.length).padStart(2, "0")}
          </p>
        </div>

        {/* Scroll cue — only on first chapter */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 4vw, 3rem)",
            left: "clamp(2rem, 6vw, 5rem)",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            opacity: activeIndex === 0 ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        >
          <span
            style={{
              display: "block",
              width: "1px",
              height: "40px",
              background:
                "linear-gradient(to bottom, transparent, rgba(255,255,255,0.25))",
              animation: "stoneScrollPulse 2s ease-in-out infinite",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            Scroll
          </p>
        </div>

        {/* CTA — only on last chapter */}
        <div
          style={{
            position: "absolute",
            bottom: "clamp(2rem, 5vw, 4rem)",
            left: "clamp(2rem, 6vw, 5rem)",
            zIndex: 10,
            opacity: activeIndex === CHAPTERS.length - 1 ? 1 : 0,
            transform:
              activeIndex === CHAPTERS.length - 1
                ? "translateY(0)"
                : "translateY(12px)",
            transition: "opacity 0.8s 0.4s ease, transform 0.8s 0.4s cubic-bezier(0.65,0,0.05,1)",
            pointerEvents:
              activeIndex === CHAPTERS.length - 1 ? "auto" : "none",
          }}
        >
          <a
            href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%27d%20like%20to%20discuss%20a%20natural%20stone%20or%20marble%20film%20for%20my%20company."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              paddingInline: "1.75rem",
              paddingBlock: "0.875rem",
              borderRadius: "9999px",
              fontSize: "0.8125rem",
              fontWeight: 600,
              fontFamily: "var(--font-body)",
              letterSpacing: "0.04em",
              backgroundColor: "rgba(201,168,124,0.15)",
              color: "rgba(201,168,124,1)",
              border: "1px solid rgba(201,168,124,0.35)",
              textDecoration: "none",
              backdropFilter: "blur(8px)",
              transition: "background-color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(201,168,124,0.25)";
              (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(201,168,124,0.15)";
              (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
            }}
            aria-label="Build a natural stone film — WhatsApp 3dotcreatives"
          >
            Build your stone film
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes stoneScrollPulse {
          0%, 100% { opacity: 0.15; transform: scaleY(0.7); transform-origin: top; }
          50%       { opacity: 0.5;  transform: scaleY(1.0); transform-origin: top; }
        }
      `}</style>
    </div>
  );
}
