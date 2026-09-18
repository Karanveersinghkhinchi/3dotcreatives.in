"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUniverseStore } from "@/lib/store/universe";

const NAV_LINKS = [
  { label: "Work",     href: "/vault" },
  { label: "Services", href: "/services" },
  { label: "Studio",   href: "/studio" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setSearchOpen } = useUniverseStore();

  // Hero is dark — nav appears over it, links must be light
  // After scroll → nav background appears, links become dark
  const isHomepage = pathname === "/";
  const overDark = !scrolled && isHomepage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const logoColor = overDark ? "white" : "var(--color-ink)";
  const logoDotColor = overDark ? "rgba(255,255,255,0.4)" : "var(--color-olive)";
  const linkColor = overDark ? "rgba(255,255,255,0.55)" : "var(--color-slate)";
  const linkActiveColor = overDark ? "white" : "var(--color-ink)";
  const ctaColor = overDark ? "rgba(255,255,255,0.7)" : "var(--color-olive-deep)";

  return (
    <>
      {/* ── Main Nav ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          paddingBlock: scrolled ? "0.875rem" : "1.5rem",
          borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
          backgroundColor: scrolled
            ? "rgba(235,237,223,0.94)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          transition: "padding 0.4s var(--ease-cinematic), background-color 0.5s, border-color 0.5s, backdrop-filter 0.5s",
        }}
      >
        <div className="container flex items-center justify-between">

          {/* ── Logo ── */}
          <Link
            href="/"
            aria-label="3dotcreatives — Home"
            style={{ display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.0625rem",
                letterSpacing: "-0.03em",
                color: menuOpen ? "white" : logoColor,
                transition: "color 0.4s var(--ease-cinematic)",
              }}
            >
              3dot
              <span style={{ color: menuOpen ? "rgba(255,255,255,0.35)" : logoDotColor, transition: "color 0.4s" }}>.</span>
              creatives
            </span>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname?.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    letterSpacing: "0.03em",
                    color: active ? linkActiveColor : linkColor,
                    textDecoration: "none",
                    transition: "color 0.25s",
                    borderBottom: active ? `1px solid ${linkActiveColor}` : "1px solid transparent",
                    paddingBottom: "2px",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = linkActiveColor)}
                  onMouseLeave={(e) => {
                    if (!active) e.currentTarget.style.color = linkColor;
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* ── Right Actions ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            {/* Start a Project CTA */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center"
              aria-label="Start a project"
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: ctaColor,
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.55")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
            >
              Start a Project ↗
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{ display: "flex", flexDirection: "column", gap: "5px", padding: "4px", cursor: "pointer" }}
            >
              {[0, 1, 2].map((j) => (
                <span
                  key={j}
                  style={{
                    display: "block",
                    width: "20px",
                    height: "1.5px",
                    backgroundColor: menuOpen ? "white" : logoColor,
                    transformOrigin: "center",
                    transform: menuOpen
                      ? j === 0 ? "rotate(45deg) translate(4px, 5px)"
                        : j === 1 ? "scaleX(0)"
                        : "rotate(-45deg) translate(4px, -5px)"
                      : "none",
                    opacity: menuOpen && j === 1 ? 0 : 1,
                    transition: "transform 0.35s var(--ease-cinematic), background-color 0.3s, opacity 0.25s",
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu — full screen overlay ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          backgroundColor: "var(--color-void)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "var(--grid-margin)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.4s var(--ease-cinematic)",
        }}
      >
        <nav style={{ marginBottom: "3rem" }}>
          {NAV_LINKS.map((link, i) => (
            <div key={link.href} style={{ overflow: "hidden", marginBottom: "0.25rem" }}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(2.5rem, 10vw, 5rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.0,
                  color: "white",
                  textDecoration: "none",
                  transform: menuOpen ? "translateY(0)" : "translateY(100%)",
                  transition: `transform 0.6s var(--ease-cinematic) ${i * 0.07 + 0.1}s`,
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-body)",
                    fontWeight: 400,
                    letterSpacing: "0.12em",
                    color: "var(--color-olive-mid)",
                    display: "inline-block",
                    width: "2.5rem",
                    verticalAlign: "middle",
                  }}
                >
                  0{i + 1}
                </span>
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem",
            alignItems: "center",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.5s ease 0.45s, transform 0.5s ease 0.45s",
          }}
        >
          {[
            { label: "Instagram", href: "https://instagram.com/3dotcreatives" },
            { label: "LinkedIn",  href: "https://linkedin.com/company/3dotcreatives" },
            { label: "WhatsApp",  href: "https://wa.me/917296902012" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.28)", textDecoration: "none", transition: "color 0.2s" }}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.28)")}
            >
              {social.label}
            </a>
          ))}
          <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.12)", marginLeft: "auto" }}>
            hello@3dotcreatives.in
          </span>
        </div>
      </div>
    </>
  );
}
