"use client";

import { useEffect, useRef } from "react";

// BTS frame — Chandravilla production
const BTS_FRAME =
  "https://res.cloudinary.com/dtymagpoi/video/upload/so_8/q_auto/f_jpg/chandravilla_qpohmm.jpg";

export default function StudioStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        }),
      { threshold: 0.12 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="studio-statement-heading"
      style={{
        backgroundColor: "var(--color-olive-deep)",
        paddingBlock: "clamp(4rem, 10vw, 8rem)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Subtle grain on dark green */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
          backgroundSize: "256px 256px",
          opacity: 0.05,
          pointerEvents: "none",
        }}
      />

      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "clamp(2.5rem, 5vw, 4rem)",
        }}
      >
        {/* ── Statement ── */}
        <div>
          <p
            className="reveal"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
              marginBottom: "2rem",
            }}
          >
            The Studio
          </p>

          <h2
            id="studio-statement-heading"
            className="reveal delay-100"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "var(--text-h1)",
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
              color: "white",
              maxWidth: "20ch",
              marginBottom: "2.5rem",
            }}
          >
            We don't make content.
            <em
              style={{
                display: "block",
                fontStyle: "italic",
                color: "var(--color-olive-pale)",
              }}
            >
              We build cinema
            </em>
            for brands.
          </h2>

          <p
            className="reveal delay-200"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.4vw, 1.125rem)",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.5)",
              maxWidth: "54ch",
              letterSpacing: "-0.01em",
            }}
          >
            3dotcreatives is a creative production studio based in Nathdwara, Rajasthan.
            We make brand films, commercial photography, and social content for hospitality,
            fashion, food, and institutional brands across India.
          </p>

          <p
            className="reveal delay-300"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.4vw, 1.125rem)",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.35)",
              maxWidth: "54ch",
              letterSpacing: "-0.01em",
              marginTop: "1.25rem",
            }}
          >
            The difference between content and cinema is intention.
            Every frame we build has a reason to exist.
          </p>

          {/* Three dot signature */}
          <div
            className="reveal delay-400"
            aria-hidden="true"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "2.5rem",
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-olive-pale)",
                  opacity: 1 - i * 0.25,
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Credentials row ── */}
        <div
          className="reveal delay-200"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "0",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "2rem",
          }}
        >
          {[
            { n: "23+", l: "Productions" },
            { n: "8", l: "Industries" },
            { n: "2019", l: "Founded" },
            { n: "India", l: "Based" },
          ].map((stat, i) => (
            <div
              key={stat.n}
              style={{
                paddingInlineEnd: "2rem",
                paddingBlock: "0.5rem",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
                paddingInlineStart: i > 0 ? "2rem" : "0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  letterSpacing: "-0.04em",
                  color: "white",
                  lineHeight: 1,
                  marginBottom: "0.375rem",
                }}
              >
                {stat.n}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                }}
              >
                {stat.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
