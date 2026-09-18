import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";

export const metadata: Metadata = generateMetadata({
  title: "Terms of Service — 3dotcreatives",
  description:
    "Terms of Service for 3dotcreatives — Creative Production & Visual Storytelling Studio based in Nathdwara, Rajasthan, India.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <main
      style={{
        backgroundColor: "var(--color-canvas)",
        paddingTop: "clamp(7rem, 14vw, 10rem)",
        paddingBottom: "clamp(5rem, 10vw, 8rem)",
      }}
    >
      <div className="container-sm">
        {/* Label */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-slate)",
            marginBottom: "1.5rem",
          }}
        >
          Legal
        </p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "var(--color-ink)",
            marginBottom: "3rem",
          }}
        >
          Terms of Service
        </h1>

        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
            lineHeight: 1.8,
            color: "var(--color-charcoal)",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          <p style={{ color: "var(--color-slate)", fontSize: "0.9rem" }}>
            Last updated: September 2026
          </p>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              1. Services
            </h2>
            <p>
              3dotcreatives provides creative production services including brand
              films, commercial photography, social media content, drone cinematography,
              and visual storytelling for brands. All services are subject to a separate
              project agreement signed between the client and 3dotcreatives.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              2. Intellectual property
            </h2>
            <p>
              All creative work produced by 3dotcreatives — including films,
              photographs, and other media — remains the intellectual property of
              3dotcreatives until full payment has been received. Upon receipt of full
              payment, the client receives a license to use the deliverables as agreed
              in the project contract. 3dotcreatives retains the right to use
              production work in its portfolio, website, and promotional materials
              unless otherwise agreed in writing.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              3. Payment terms
            </h2>
            <p>
              Payment terms are specified in each individual project agreement. Advance
              payment is typically required before production begins. Late payment may
              result in project delays. 3dotcreatives reserves the right to withhold
              final deliverables until full payment is received.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              4. Cancellations
            </h2>
            <p>
              Cancellation terms are specified in each project agreement. In general,
              advance payments are non-refundable once production has begun. Rescheduling
              is possible subject to crew availability and advance notice.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              5. Limitation of liability
            </h2>
            <p>
              3dotcreatives is not liable for indirect, incidental, or consequential
              damages arising from the use of our services or deliverables beyond the
              project value. Our liability is limited to the total amount paid for the
              specific project in question.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              6. Governing law
            </h2>
            <p>
              These terms are governed by the laws of India. Any disputes shall be
              subject to the exclusive jurisdiction of courts in Rajasthan, India.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "0.75rem",
              }}
            >
              7. Contact
            </h2>
            <p>
              For any questions about these terms, contact us at{" "}
              <a
                href="mailto:hello@3dotcreatives.in"
                style={{ color: "var(--color-olive)", textDecoration: "underline" }}
              >
                hello@3dotcreatives.in
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
