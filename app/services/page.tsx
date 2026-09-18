import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import Link from "next/link";

export const metadata: Metadata = generateMetadata({
  title: "Services — Creative Capabilities | 3dotcreatives",
  description:
    "Brand films, commercial photography, social content, drone cinematography and website design. 3dotcreatives, creative production studio — Nathdwara, Rajasthan.",
  path: "/services",
});

const CAPABILITIES = [
  {
    n: "01",
    title: "Brand Films",
    line: "Stories that sell without feeling like ads.",
    formats: ["Hotel films", "Restaurant films", "Product commercials", "Event films"],
    wa: "Hi%203dotcreatives%2C%20I'd%20like%20to%20discuss%20a%20brand%20film.",
  },
  {
    n: "02",
    title: "Commercial Photography",
    line: "Images built to make people stop scrolling.",
    formats: ["Hospitality", "Food", "Fashion editorial", "Architecture"],
    wa: "Hi%203dotcreatives%2C%20I'm%20interested%20in%20commercial%20photography.",
  },
  {
    n: "03",
    title: "Social Content & Reels",
    line: "Platform-native. Designed for how people watch.",
    formats: ["Instagram Reels", "YouTube Shorts", "BTS content", "Lifestyle"],
    wa: "Hi%203dotcreatives%2C%20I%20need%20social%20media%20content.",
  },
  {
    n: "04",
    title: "Drone Cinematography",
    line: "Licensed operations. Establishing shots at scale.",
    formats: ["Property aerials", "Event aerials", "Landscape", "Construction"],
    wa: "Hi%203dotcreatives%2C%20I'm%20interested%20in%20drone%20cinematography.",
  },
  {
    n: "05",
    title: "Website Design",
    line: "Custom-built. Conversion-focused. Not a template.",
    formats: ["Hotel websites", "Restaurant sites", "Brand portfolios", "Landing pages"],
    wa: "Hi%203dotcreatives%2C%20I%20need%20a%20website%20designed%20and%20built.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": CAPABILITIES.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.line,
    provider: { "@type": "Organization", name: "3dotcreatives", url: "https://3dotcreatives.in" },
    areaServed: "India",
    url: "https://3dotcreatives.in/services",
  })),
};

export default function ServicesPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* ── Page header ── */}
      <section
        aria-labelledby="services-heading"
        style={{
          paddingTop: "clamp(7rem, 14vw, 10rem)",
          paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container">
          <p style={{
            fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "var(--color-slate)", marginBottom: "1.5rem",
          }}>
            Capabilities
          </p>
          <h1
            id="services-heading"
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "var(--text-h1)", letterSpacing: "-0.05em",
              lineHeight: 0.93, color: "var(--color-ink)",
            }}
          >
            What we build.
            <br />
            <em style={{ fontStyle: "italic", color: "var(--color-slate)" }}>
              How we do it.
            </em>
          </h1>
        </div>
      </section>

      {/* ── Capabilities — editorial rows ── */}
      <section aria-label="Our capabilities">
        {CAPABILITIES.map((cap) => (
          <article
            key={cap.n}
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div
              className="container services-cap-row"
              style={{
                display: "grid",
                gridTemplateColumns: "4rem 1fr auto",
                gap: "clamp(2rem, 5vw, 5rem)",
                paddingBlock: "clamp(2rem, 4vw, 3.5rem)",
                alignItems: "center",
              }}
            >
              {/* Number — faint */}
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-display)", fontWeight: 700,
                  fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                  letterSpacing: "-0.05em", lineHeight: 1,
                  color: "var(--color-ghost)", display: "block",
                }}
              >
                {cap.n}
              </span>

              {/* Title + one-line + inline format tags */}
              <div>
                <h2 style={{
                  fontFamily: "var(--font-display)", fontWeight: 700,
                  fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
                  letterSpacing: "-0.04em", lineHeight: 1,
                  color: "var(--color-ink)", marginBottom: "0.5rem",
                }}>
                  {cap.title}
                </h2>
                <p style={{
                  fontSize: "0.875rem", color: "var(--color-slate)",
                  marginBottom: "0.875rem", lineHeight: 1.5,
                }}>
                  {cap.line}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
                  {cap.formats.map((f) => (
                    <span
                      key={f}
                      style={{
                        fontSize: "10px", fontWeight: 500, letterSpacing: "0.08em",
                        color: "var(--color-slate)",
                        borderBottom: "1px solid var(--color-border)",
                        paddingBottom: "1px",
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA — right column, CSS hover via class */}
              <a
                href={`https://wa.me/917296902012?text=${cap.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${cap.title}`}
                className="services-cap-cta services-enquire-btn"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  paddingInline: "1.25rem", paddingBlock: "0.625rem",
                  borderRadius: "9999px", fontSize: "0.8125rem", fontWeight: 600,
                  color: "var(--color-ink)", textDecoration: "none",
                  border: "1px solid var(--color-border-dark)",
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s, color 0.2s, border-color 0.2s",
                }}
              >
                Enquire →
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* ── CTA bottom ── */}
      <section
        aria-labelledby="services-cta-heading"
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
            id="services-cta-heading"
            style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "var(--text-h2)", letterSpacing: "-0.05em",
              lineHeight: 0.95, color: "white",
            }}
          >
            Not sure what
            <br />
            you need?
            <br />
            <em style={{ fontStyle: "italic", color: "var(--color-olive-pale)" }}>
              Start a conversation.
            </em>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
            <Link
              href="/contact"
              className="services-start-btn"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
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
              Or see the work first
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
