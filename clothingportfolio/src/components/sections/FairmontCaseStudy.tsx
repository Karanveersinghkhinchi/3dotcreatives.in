"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { hospitalityProjects, siteConfig } from "@/lib/data";

const fairmont = hospitalityProjects[0];

/* ── Gallery image component ── */
function GalleryImg({
  src,
  alt,
  aspect = "3/2",
  priority = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: aspect,
        overflow: "hidden",
        background: "#e8e4dd",
      }}
      className="img-hover-container"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        style={{
          objectFit: "cover",
          objectPosition,
          transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        priority={priority}
      />
    </motion.div>
  );
}

/* ── Section label ── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "clamp(2rem, 4vw, 3.5rem)",
      }}
    >
      <span
        style={{
          display: "block",
          width: "24px",
          height: "1px",
          background: "var(--accent)",
          flexShrink: 0,
        }}
      />
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.65rem",
          fontWeight: 500,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "var(--accent)",
        }}
      >
        {children}
      </p>
    </div>
  );
}

export default function FairmontCaseStudy() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const imgs = fairmont.galleryImages;

  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hi 3DOTCREATIVES, I saw the Fairmont Udaipur project and want to discuss a similar hospitality editorial for my property."
  )}`;

  return (
    <section
      style={{
        background: "var(--bg-primary)",
        paddingTop: "clamp(5rem, 10vw, 9rem)",
        paddingBottom: "clamp(5rem, 10vw, 9rem)",
        overflow: "hidden",
      }}
    >
      {/* ── Header ── */}
      <div className="container" ref={headerRef}>
        <motion.p
          className="text-eyebrow-accent"
          initial={{ opacity: 0, y: 12 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "1.2rem" }}
        >
          Hospitality Editorial · Udaipur, Rajasthan
        </motion.p>

        <motion.h2
          className="heading-xl"
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: "660px", marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          {fairmont.name}
          <br />
          <em style={{ fontWeight: 300, opacity: 0.45 }}>{fairmont.tagline}</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.92rem, 1.1vw, 1.05rem)",
            lineHeight: 1.9,
            color: "var(--text-secondary)",
            maxWidth: "560px",
            marginBottom: "clamp(4rem, 8vw, 6rem)",
          }}
        >
          {fairmont.description}
        </motion.p>
      </div>

      {/* ── Drone heroes — full-bleed pair ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.62fr 1fr",
          gap: "2px",
          marginBottom: "2px",
        }}
        className="fairmont-hero-grid"
      >
        {/* Primary hero — landscape panoramic */}
        <GalleryImg
          src={fairmont.heroImage}
          alt="Fairmont Udaipur — Aerial view over Lake Pichola"
          aspect="16/10"
          priority
          objectPosition="center 40%"
        />
        {/* Secondary hero — tighter aerial */}
        <GalleryImg
          src={fairmont.secondaryHero}
          alt="Fairmont Udaipur — Drone approach over the peninsula"
          aspect="16/10"
          priority
          objectPosition="center 45%"
        />
      </div>

      {/* ── Drone credit bar ── */}
      <div
        style={{
          background: "var(--film-black)",
          padding: "0.85rem var(--container-padding)",
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          marginBottom: "clamp(4rem, 8vw, 7rem)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(248,247,244,0.25)",
          }}
        >
          Aerial Direction · 3DOTCREATIVES
        </span>
        <span
          style={{
            width: "1px",
            height: "10px",
            background: "rgba(248,247,244,0.12)",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(248,247,244,0.25)",
          }}
        >
          Lake Pichola, Udaipur · 2026
        </span>
      </div>

      {/* ── Section 1 — Arrival & Architecture (3 col) ── */}
      <div className="container" style={{ marginBottom: "clamp(5rem, 10vw, 8rem)" }}>
        <SectionLabel>Arrival & Architecture</SectionLabel>
        <div className="fairmont-arrival-grid">
          {imgs.slice(0, 3).map((src, i) => (
            <GalleryImg
              key={src}
              src={src}
              alt={`Fairmont Udaipur — Arrival & Architecture ${i + 1}`}
              aspect={i === 0 ? "3/4" : "3/4"}
              objectPosition="center"
            />
          ))}
        </div>
      </div>

      {/* ── Section 2 — Exterior & Landscape — asymmetric ── */}
      <div
        style={{
          marginBottom: "clamp(5rem, 10vw, 8rem)",
          overflow: "hidden",
        }}
      >
        <div className="container" style={{ marginBottom: "clamp(2rem, 4vw, 3.5rem)" }}>
          <SectionLabel>Exterior & Landscape</SectionLabel>
        </div>
        {/* Wide feature shot */}
        <div style={{ marginBottom: "2px" }}>
          <GalleryImg
            src={imgs[3]}
            alt="Fairmont Udaipur — Exterior landscape"
            aspect="21/9"
            objectPosition="center 55%"
          />
        </div>
        {/* Two secondary below */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2px",
          }}
          className="fairmont-ext-grid"
        >
          <GalleryImg
            src={imgs[4]}
            alt="Fairmont Udaipur — Garden elevation"
            aspect="4/3"
            objectPosition="center"
          />
          <GalleryImg
            src={imgs[5]}
            alt="Fairmont Udaipur — Lakeside view"
            aspect="4/3"
            objectPosition="center"
          />
        </div>
      </div>

      {/* ── Quote — editorial centrepiece ── */}
      <div
        className="container"
        style={{ marginBottom: "clamp(5rem, 10vw, 8rem)" }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            textAlign: "center",
            padding: "clamp(3rem, 6vw, 5rem) 0",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(0.75rem, 1vw, 0.85rem)",
              fontStyle: "normal",
              fontWeight: 400,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "2rem",
            }}
          >
            {fairmont.category}
          </p>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              fontWeight: 300,
              fontStyle: "italic",
              lineHeight: 1.25,
              color: "var(--text-primary)",
              marginBottom: "2.5rem",
            }}
          >
            &ldquo;{fairmont.quote}&rdquo;
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.68rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            — {fairmont.quoteAuthor}
          </p>
        </div>
      </div>

      {/* ── Section 3 — Interior & Spaces ── */}
      <div className="container" style={{ marginBottom: "clamp(5rem, 10vw, 8rem)" }}>
        <SectionLabel>Interior & Spaces</SectionLabel>
        <div className="fairmont-interior-grid">
          {/* Large portrait left */}
          <GalleryImg
            src={imgs[6]}
            alt="Fairmont Udaipur — Interior lobby"
            aspect="2/3"
            objectPosition="center"
          />
          {/* Right — three stacked */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            <GalleryImg
              src={imgs[7]}
              alt="Fairmont Udaipur — Suite interior"
              aspect="3/2"
              objectPosition="center"
            />
            <GalleryImg
              src={imgs[8]}
              alt="Fairmont Udaipur — Dining space"
              aspect="3/2"
              objectPosition="center"
            />
            <GalleryImg
              src={imgs[9]}
              alt="Fairmont Udaipur — Poolside space"
              aspect="3/2"
              objectPosition="center"
            />
          </div>
        </div>
      </div>

      {/* ── Section 4 — Detail & Lifestyle ── */}
      <div className="container" style={{ marginBottom: "clamp(5rem, 10vw, 8rem)" }}>
        <SectionLabel>Detail & Lifestyle</SectionLabel>
        <div className="fairmont-detail-grid">
          {imgs.slice(10, 13).map((src, i) => (
            <GalleryImg
              key={src}
              src={src}
              alt={`Fairmont Udaipur — Detail ${i + 1}`}
              aspect="4/5"
              objectPosition={i === 1 ? "center 30%" : "center"}
            />
          ))}
        </div>
      </div>

      {/* ── Closing — full-bleed ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "21/9",
          overflow: "hidden",
          marginBottom: "clamp(5rem, 8vw, 7rem)",
        }}
        className="fairmont-closing"
      >
        <Image
          src={imgs[13]}
          alt="Fairmont Udaipur — Closing editorial"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 50%" }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(8,8,8,0.72) 0%, rgba(8,8,8,0.15) 50%, transparent 75%)",
            zIndex: 1,
          }}
        />
        {/* Text overlay */}
        <div
          style={{
            position: "absolute",
            bottom: "clamp(2rem, 5vw, 4.5rem)",
            left: "var(--container-padding)",
            right: "var(--container-padding)",
            zIndex: 2,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "var(--text-light)",
              lineHeight: 1.1,
              maxWidth: "480px",
            }}
          >
            A palace that earns every frame.
          </p>
          <Link href="/work" className="btn-ghost">
            View All Projects
          </Link>
        </div>
      </div>

      {/* ── Project details + CTA ── */}
      <div className="container">
        <div className="fairmont-meta-grid">
          {/* Left — deliverables */}
          <div>
            <p className="text-eyebrow-accent" style={{ marginBottom: "1.5rem" }}>
              Deliverables
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {fairmont.deliverables.map((d) => (
                <li
                  key={d}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      width: "3px",
                      height: "3px",
                      borderRadius: "50%",
                      background: "var(--accent)",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {d}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — outcome + CTA */}
          <div>
            <p className="text-eyebrow-accent" style={{ marginBottom: "1.5rem" }}>
              Outcome
            </p>
            <p
              className="text-body"
              style={{
                fontSize: "clamp(0.92rem, 1.1vw, 1.05rem)",
                lineHeight: 1.9,
                marginBottom: "3rem",
              }}
            >
              {fairmont.outcome}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Discuss a Similar Project
              </a>
              <Link href="/work" className="btn-secondary">
                View All Work
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Drone hero grid */
        .fairmont-hero-grid {
          display: grid;
          grid-template-columns: 1.62fr 1fr;
          gap: 2px;
        }
        /* Arrival 3-col */
        .fairmont-arrival-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        /* Interior — large portrait + right stack */
        .fairmont-interior-grid {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 0.75rem;
          align-items: start;
        }
        /* Detail 3-col */
        .fairmont-detail-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        /* Meta grid */
        .fairmont-meta-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: clamp(3rem, 6vw, 8rem);
          align-items: start;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .fairmont-hero-grid {
            grid-template-columns: 1fr !important;
          }
          .fairmont-arrival-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .fairmont-arrival-grid > div:first-child {
            grid-column: 1 / -1;
          }
          .fairmont-ext-grid {
            grid-template-columns: 1fr !important;
          }
          .fairmont-interior-grid {
            grid-template-columns: 1fr !important;
          }
          .fairmont-detail-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .fairmont-meta-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .fairmont-closing {
            aspect-ratio: 4/3 !important;
          }
        }

        @media (max-width: 480px) {
          .fairmont-arrival-grid {
            grid-template-columns: 1fr !important;
          }
          .fairmont-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
