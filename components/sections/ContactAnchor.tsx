"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function ContactAnchor() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        }),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-cta-heading"
      style={{
        position: "relative",
        backgroundColor: "var(--color-void)",
        paddingBlock: "clamp(6rem, 16vw, 12rem)",
        overflow: "hidden",
      }}
    >
      {/* Subtle botanical glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 50% 50% at 20% 85%, rgba(49,59,48,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* ── The sole headline ── */}
        <h2
          id="contact-cta-heading"
          className="reveal"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "var(--text-display)",
            letterSpacing: "-0.05em",
            lineHeight: 0.9,
            color: "white",
            marginBottom: "clamp(3rem, 6vh, 4.5rem)",
          }}
        >
          Have
          <br />
          an idea?
          <br />
          <em style={{ fontStyle: "italic", color: "var(--color-olive-pale)" }}>
            Let's make
            <br />
            it real.
          </em>
        </h2>

        {/* ── Single primary CTA ── */}
        <div
          className="reveal delay-100"
          style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}
        >
          <Link
            href="/contact"
            aria-label="Start a project"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              paddingInline: "2rem",
              paddingBlock: "1rem",
              borderRadius: "9999px",
              fontSize: "0.875rem",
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
            Start a Project ↗
          </Link>

          {/* Minimal contact info inline */}
          <a
            href="mailto:hello@3dotcreatives.in"
            style={{
              fontSize: "0.8125rem",
              color: "rgba(255,255,255,0.25)",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              paddingBottom: "1px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.25)")}
          >
            hello@3dotcreatives.in
          </a>
        </div>
      </div>
    </section>
  );
}
