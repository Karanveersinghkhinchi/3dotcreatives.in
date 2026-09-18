import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import Link from "next/link";

export const metadata: Metadata = generateMetadata({
  title: "Studio — About 3dotcreatives | Karanveer Singh Khinchi",
  description:
    "3dotcreatives is a creative production studio based in Nathdwara, Rajasthan. Founded by Karanveer Singh Khinchi. Brand films, commercial photography, and visual storytelling for brands across India.",
  path: "/studio",
});

const TEAM = [
  { name: "Karanveer Singh Khinchi", role: "Founder · DOP · Writer" },
  { name: "Pradhuman Singh",          role: "Creative Director · Photographer" },
  { name: "Preet Suthar",             role: "Cinematographer" },
  { name: "Hiyan Chauhan",            role: "Cinematographer" },
  { name: "Dev",                      role: "Drone Pilot · Photographer" },
];

const BELIEFS = [
  { n: "01", title: "Business first. Beauty second." },
  { n: "02", title: "Deep verticals. Not everything." },
  { n: "03", title: "Intention outperforms budget. Always." },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karanveer Singh Khinchi",
  url: "https://3dotcreatives.in/studio",
  jobTitle: "Founder, Director of Photography & Writer",
  worksFor: {
    "@type": "Organization",
    name: "3dotcreatives",
    url: "https://3dotcreatives.in",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nathdwara",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
  },
};

export default function StudioPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* ── Hero — full-bleed image + minimal header ── */}
      <section
        aria-labelledby="studio-heading"
        style={{ position: "relative" }}
      >
        {/* Full-bleed BTS image */}
        <div
          style={{
            position: "relative",
            height: "clamp(340px, 55vw, 680px)",
            overflow: "hidden",
            backgroundColor: "#07100d",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://res.cloudinary.com/dtymagpoi/video/upload/so_2/q_auto/f_jpg/chandravilla02_lv8rya.jpg"
            alt="3dotcreatives — on location, Rajasthan"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(7,16,13,0.6) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Overlapping header — sits on the image bottom */}
        <div
          className="container"
          style={{
            paddingTop: "clamp(7rem, 14vw, 10rem)",
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            paddingBottom: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          <p style={{
            fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)", marginBottom: "1.25rem",
          }}>
            The Studio
          </p>
          <h1
            id="studio-heading"
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "var(--text-h1)", letterSpacing: "-0.05em",
              lineHeight: 0.92, color: "white", maxWidth: "14ch",
            }}
          >
            We turn ideas
            <br />
            <em style={{ fontStyle: "italic", color: "var(--color-olive-pale)" }}>
              into images.
            </em>
          </h1>
        </div>
      </section>

      {/* ── Studio identity — editorial paragraph ── */}
      <section
        style={{
          borderBottom: "1px solid var(--color-border)",
          paddingBlock: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        <div
          className="container studio-identity-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(3rem, 8vw, 8rem)",
            alignItems: "start",
          }}
        >
          {/* Left: founding statement */}
          <div>
            <p style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "clamp(1.375rem, 2.5vw, 2rem)",
              letterSpacing: "-0.04em", lineHeight: 1.15,
              color: "var(--color-ink)",
            }}>
              Founded in 2019 in Nathdwara, Rajasthan.
              Built on the belief that every business deserves
              cinema-grade visual storytelling.
            </p>
          </div>
          {/* Right: quick facts */}
          <div style={{ paddingTop: "0.25rem" }}>
            {[
              ["Based", "Nathdwara, Rajasthan — Pan India"],
              ["Founded", "2019"],
              ["Productions", "100+"],
              ["Industries", "8"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingBlock: "0.875rem",
                  borderTop: "1px solid var(--color-border)",
                }}
              >
                <span style={{
                  fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em",
                  textTransform: "uppercase", color: "var(--color-slate)",
                }}>
                  {label}
                </span>
                <span style={{
                  fontSize: "0.875rem", fontWeight: 500, color: "var(--color-ink)",
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team — numbered rows, name + role only ── */}
      <section
        aria-labelledby="team-heading"
        style={{
          borderBottom: "1px solid var(--color-border)",
          paddingBottom: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        <div
          className="container"
          style={{ paddingTop: "clamp(4rem, 8vw, 6rem)", paddingBottom: "2.5rem" }}
        >
          <p
            id="team-heading"
            style={{
              fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
              letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-slate)",
            }}
          >
            The Team
          </p>
        </div>

        <div role="list" aria-label="Team members">
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              role="listitem"
              style={{
                display: "grid",
                gridTemplateColumns: "3rem 1fr auto",
                alignItems: "center",
                gap: "2rem",
                paddingBlock: "1.25rem",
                paddingInline: "var(--grid-margin)",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
                  letterSpacing: "0.14em", color: "var(--color-slate)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p style={{
                fontFamily: "var(--font-display)", fontWeight: 700,
                fontSize: "clamp(1rem, 2vw, 1.5rem)",
                letterSpacing: "-0.03em", lineHeight: 1, color: "var(--color-ink)",
              }}>
                {member.name}
              </p>
              <p style={{
                fontSize: "0.8125rem", color: "var(--color-slate)",
                textAlign: "right", letterSpacing: "-0.01em",
              }}>
                {member.role}
              </p>
            </div>
          ))}
          <div
            aria-hidden="true"
            style={{ borderTop: "1px solid var(--color-border)", marginInline: "var(--grid-margin)" }}
          />
        </div>
      </section>

      {/* ── Beliefs — three lines, no paragraphs ── */}
      <section
        aria-labelledby="beliefs-heading"
        style={{
          borderBottom: "1px solid var(--color-border)",
          paddingBottom: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        <div
          className="container"
          style={{ paddingTop: "clamp(4rem, 8vw, 6rem)", paddingBottom: "2.5rem" }}
        >
          <p
            id="beliefs-heading"
            style={{
              fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
              letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-slate)",
            }}
          >
            What We Believe
          </p>
        </div>
        <div role="list">
          {BELIEFS.map((b) => (
            <div
              key={b.n}
              role="listitem"
              style={{
                display: "grid",
                gridTemplateColumns: "3rem 1fr",
                gap: "2rem",
                alignItems: "center",
                paddingBlock: "1.75rem",
                paddingInline: "var(--grid-margin)",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
                  letterSpacing: "0.14em", color: "var(--color-slate)",
                }}
              >
                {b.n}
              </span>
              <p style={{
                fontFamily: "var(--font-display)", fontWeight: 700,
                fontSize: "clamp(1.125rem, 2.2vw, 1.625rem)",
                letterSpacing: "-0.03em", lineHeight: 1.15, color: "var(--color-ink)",
              }}>
                {b.title}
              </p>
            </div>
          ))}
          <div
            aria-hidden="true"
            style={{ borderTop: "1px solid var(--color-border)", marginInline: "var(--grid-margin)" }}
          />
        </div>
      </section>

      {/* ── CTA — simple ── */}
      <section
        aria-labelledby="studio-cta-heading"
        style={{
          backgroundColor: "var(--color-void)",
          paddingBlock: "clamp(5rem, 12vw, 8rem)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", flexWrap: "wrap", gap: "3rem",
          }}
        >
          <h2
            id="studio-cta-heading"
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "var(--text-h2)", letterSpacing: "-0.05em",
              lineHeight: 0.95, color: "white",
            }}
          >
            Seen enough?
            <br />
            <em style={{ fontStyle: "italic", color: "var(--color-olive-pale)" }}>
              Let's make something.
            </em>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Link
              href="/contact"
              className="studio-cta-primary"
              style={{
                display: "inline-flex", alignItems: "center",
                paddingInline: "2rem", paddingBlock: "1rem",
                borderRadius: "9999px", fontSize: "0.875rem", fontWeight: 600,
                backgroundColor: "var(--color-olive-pale)", color: "var(--color-void)",
                textDecoration: "none", transition: "background-color 0.3s",
              }}
            >
              Start a Project ↗
            </Link>
            <Link
              href="/vault"
              style={{
                fontSize: "0.8125rem", color: "rgba(255,255,255,0.25)",
                textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.08)",
                paddingBottom: "1px",
              }}
            >
              View all work
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
