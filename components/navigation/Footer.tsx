"use client";

import Link from "next/link";

const NAV_COLS = [
  {
    heading: "Work",
    links: [
      { label: "All Projects", href: "/vault" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Fashion", href: "/industries/fashion" },
      { label: "Food & Beverage", href: "/industries/food" },
      { label: "Events", href: "/industries/events" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "About", href: "/studio" },
      { label: "Services", href: "/services" },
      // Journal + Lab removed until real content is published (P0-07)
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Start a Project", href: "/contact" },
      { label: "WhatsApp", href: "https://wa.me/917296902012" },
      { label: "hello@3dotcreatives.in", href: "mailto:hello@3dotcreatives.in" },
      { label: "Instagram", href: "https://instagram.com/3dotcreatives" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: "var(--color-void)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: "clamp(3.5rem, 7vw, 5rem)",
          paddingBottom: "clamp(1.5rem, 3vw, 2rem)",
        }}
      >
        {/* ── Top section: logo + nav columns ── */}
        {/* P0-08: responsive — stacks at narrow viewport via flex-wrap */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(2.5rem, 8vw, 6rem)",
            alignItems: "start",
            marginBottom: "clamp(3rem, 6vw, 4.5rem)",
          }}
        >
          {/* Left: logo + tagline — grows to fill on mobile, fixed width on desktop */}
          <div style={{ flex: "1 1 240px", minWidth: 0 }}>
            <Link
              href="/"
              aria-label="3dotcreatives — home"
              style={{ display: "inline-block", marginBottom: "1.25rem", textDecoration: "none" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.125rem",
                  letterSpacing: "-0.03em",
                  color: "white",
                }}
              >
                3dot
                <span style={{ color: "var(--color-olive-mid)" }}>.</span>
                creatives
              </span>
            </Link>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 300,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.3)",
                maxWidth: "28ch",
                marginBottom: "1.75rem",
              }}
            >
              Creative Production &amp; Visual Storytelling Studio.
              <br />
              Nathdwara, Rajasthan — Pan India.
            </p>

            {/* Three-dot motif */}
            <div
              aria-hidden="true"
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: nav columns — wraps below logo on narrow screens */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, max-content)",
              gap: "clamp(1.5rem, 4vw, 5rem)",
              flexShrink: 0,
            }}
          >
            {NAV_COLS.map((col) => (
              <div key={col.heading}>
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.2)",
                    marginBottom: "1rem",
                  }}
                >
                  {col.heading}
                </p>
                <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        target={link.href.startsWith("http") || link.href.startsWith("mailto") || link.href.startsWith("https://wa") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") || link.href.startsWith("https://wa") ? "noopener noreferrer" : undefined}
                        style={{
                          fontSize: "0.8125rem",
                          color: "rgba(255,255,255,0.35)",
                          textDecoration: "none",
                          transition: "color 0.2s",
                          display: "block",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)")
                        }
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.15)",
            }}
          >
            © {year} 3dotcreatives. All rights reserved.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <Link
              href="/legal/privacy-policy"
              style={{ fontSize: "11px", color: "rgba(255,255,255,0.15)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.15)")}
            >
              Privacy
            </Link>
            <Link
              href="/legal/terms"
              style={{ fontSize: "11px", color: "rgba(255,255,255,0.15)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.15)")}
            >
              Terms
            </Link>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.1)" }}>
              Built with obsession.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
