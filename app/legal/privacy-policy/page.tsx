import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";

export const metadata: Metadata = generateMetadata({
  title: "Privacy Policy — 3dotcreatives",
  description:
    "Privacy Policy for 3dotcreatives — Creative Production & Visual Storytelling Studio based in Nathdwara, Rajasthan, India.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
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
          Privacy Policy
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
              1. Who we are
            </h2>
            <p>
              3dotcreatives is a creative production and visual storytelling studio
              headquartered in Nathdwara, Rajasthan, India. We produce brand films,
              commercial photography, and social content for brands across India and
              internationally. Our contact email is{" "}
              <a
                href="mailto:hello@3dotcreatives.in"
                style={{ color: "var(--color-olive)", textDecoration: "underline" }}
              >
                hello@3dotcreatives.in
              </a>
              .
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
              2. What information we collect
            </h2>
            <p>
              When you contact us through our website, WhatsApp, or email, we may
              collect your name, company name, email address, phone number, and details
              about your project inquiry. We do not collect payment information through
              this website.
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
              3. How we use your information
            </h2>
            <p>
              Information you share with us is used solely to respond to your inquiry,
              discuss potential projects, and communicate with you about our services.
              We do not sell, rent, or share your personal information with third
              parties for marketing purposes.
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
              4. Cookies and analytics
            </h2>
            <p>
              This website may use cookies or anonymous analytics tools to understand
              how visitors use the site. No personally identifiable information is
              collected through analytics. You may disable cookies in your browser
              settings at any time.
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
              5. Your rights
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of
              any personal data you have shared with us. To make a request, contact us
              at{" "}
              <a
                href="mailto:hello@3dotcreatives.in"
                style={{ color: "var(--color-olive)", textDecoration: "underline" }}
              >
                hello@3dotcreatives.in
              </a>
              .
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
              6. Changes to this policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be
              posted on this page with an updated date. Continued use of our website
              after changes constitutes acceptance of the updated policy.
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
              For any privacy-related questions, write to us at{" "}
              <a
                href="mailto:hello@3dotcreatives.in"
                style={{ color: "var(--color-olive)", textDecoration: "underline" }}
              >
                hello@3dotcreatives.in
              </a>{" "}
              or reach us on WhatsApp at +91 72969 02012.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
