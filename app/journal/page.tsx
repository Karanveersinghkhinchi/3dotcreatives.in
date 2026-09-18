import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import Link from "next/link";

export const metadata: Metadata = generateMetadata({
  title: "Journal — Creative Insights | 3dotcreatives",
  description:
    "Production notes, creative insights, and industry thinking from the 3dotcreatives studio in Rajasthan. How we approach brand films, hospitality photography, and visual storytelling.",
  path: "/journal",
});

// Placeholder articles — to be replaced with CMS content
const COMING_SOON_TOPICS = [
  "How we shot the Chandravilla brand film in 6 days",
  "Why luxury hotels lose money on bad photography",
  "The difference between content and content that works",
  "Shooting food for social media vs. menus vs. press",
  "Why we only work in 6 industries",
  "The economics of a drone permit in Rajasthan",
];

export default function JournalPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>

      {/* ── Header ──────────────────────────────────────────── */}
      <section className="pt-40 pb-24" aria-labelledby="journal-heading">
        <div className="container">
          <p
            className="text-label mb-6"
            style={{ color: "var(--color-olive)", letterSpacing: "0.18em" }}
          >
            Journal
          </p>
          <h1
            id="journal-heading"
            className="font-bold"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
              color: "var(--color-ink)",
            }}
          >
            Production notes.
            <br />
            <span style={{ color: "var(--color-slate)" }}>Creative thinking.</span>
          </h1>
          <p
            className="text-lead mt-8"
            style={{ color: "var(--color-slate)", maxWidth: "48ch" }}
          >
            How we think about visual storytelling, production craft, and
            building brands that people actually pay attention to.
          </p>
        </div>
      </section>

      {/* ── Coming Soon ──────────────────────────────────────── */}
      <section className="pb-32 border-t" style={{ borderColor: "var(--color-border)" }} aria-label="Upcoming articles">
        <div className="container pt-16">
          <p
            className="text-label mb-10"
            style={{ color: "var(--color-silver)", letterSpacing: "0.14em" }}
          >
            Coming Soon
          </p>

          <div className="space-y-0">
            {COMING_SOON_TOPICS.map((topic, i) => (
              <div
                key={topic}
                className="py-6 border-b flex items-center justify-between gap-6 opacity-60"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div className="flex items-center gap-6">
                  <span
                    className="font-mono text-xs flex-shrink-0"
                    style={{ color: "var(--color-silver)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="font-medium"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--text-h4)",
                      color: "var(--color-ink)",
                      letterSpacing: "var(--tracking-snug)",
                    }}
                  >
                    {topic}
                  </p>
                </div>
                <span
                  className="text-xs flex-shrink-0"
                  style={{ color: "var(--color-silver)", letterSpacing: "0.08em" }}
                >
                  Soon
                </span>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl text-center" style={{ backgroundColor: "var(--color-mist)", border: "1px solid var(--color-border)" }}>
            <p
              className="font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h4)", color: "var(--color-ink)" }}
            >
              Be notified when we publish.
            </p>
            <p className="text-sm mb-6" style={{ color: "var(--color-slate)" }}>
              No newsletter spam. Just the pieces worth reading.
            </p>
            <a
              href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%27d%20like%20to%20be%20notified%20when%20you%20publish%20to%20your%20journal."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              aria-label="Subscribe via WhatsApp for journal updates"
            >
              Notify me via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
