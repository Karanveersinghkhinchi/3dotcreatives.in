import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { generateMetadata } from "@/lib/utils/seo";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = generateMetadata({
  title: "Contact",
  description:
    "Start a project with 3dotcreatives. Brand films, photography, and creative direction for hospitality, fashion and food brands across India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* Scoped styles: hover effect + mobile grid collapse */}
      <style>{`
        .contact-link:hover { color: white !important; }
        @media (max-width: 767px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>

      <section
        style={{
          minHeight: "100svh",
          backgroundColor: "var(--color-void)",
          paddingTop: "120px",
          paddingBottom: "6rem",
        }}
      >
        <div className="container">
          <div
            className="contact-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6rem",
              alignItems: "start",
            }}
          >
            {/* ── LEFT: editorial copy + contact details ───────── */}
            <div>
              {/* Eyebrow */}
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: "1.5rem",
                }}
              >
                Start a Project
              </p>

              {/* Headline */}
              <h1
                id="contact-heading"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-h1)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: "var(--tracking-tight)",
                  color: "white",
                  marginBottom: "1.75rem",
                }}
              >
                Let&apos;s make
                <br />
                something
                <br />
                worth
                <br />
                <em style={{ color: "var(--color-olive-pale)", fontStyle: "italic" }}>
                  seeing.
                </em>
              </h1>

              {/* Sub-text */}
              <p
                style={{
                  fontSize: "var(--text-lead)",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.55,
                  maxWidth: "40ch",
                  marginBottom: "3rem",
                }}
              >
                We create brand films, photography, and visual direction for
                brands that want to be remembered.
              </p>

              {/* Contact details — plain text links, no icon cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {/* Email */}
                <div>
                  <p style={eyebrowSmall}>Email</p>
                  <a
                    href="mailto:hello@3dotcreatives.in"
                    className="contact-link"
                    style={linkStyle}
                  >
                    hello@3dotcreatives.in
                  </a>
                </div>

                {/* Phone */}
                <div>
                  <p style={eyebrowSmall}>Phone</p>
                  <a
                    href="tel:+917296902012"
                    className="contact-link"
                    style={linkStyle}
                  >
                    +91 72969 02012
                  </a>
                </div>

                {/* Location */}
                <div>
                  <p style={eyebrowSmall}>Location</p>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", maxWidth: "none" }}>
                    Nathdwara, Rajasthan — Pan India
                  </p>
                </div>

                {/* Instagram */}
                <div>
                  <p style={eyebrowSmall}>Instagram</p>
                  <a
                    href="https://instagram.com/3dotcreatives"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                    style={linkStyle}
                  >
                    @3dotcreatives
                  </a>
                </div>
              </div>
            </div>

            {/* ── RIGHT: contact form ──────────────────────────── */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Shared micro-styles (serialisable, no event handlers) ── */
const eyebrowSmall: CSSProperties = {
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.25)",
  marginBottom: "0.25rem",
};

const linkStyle: CSSProperties = {
  color: "rgba(255,255,255,0.7)",
  fontSize: "15px",
  textDecoration: "none",
  transition: "color 0.2s",
};
