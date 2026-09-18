import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import Link from "next/link";

export const metadata: Metadata = generateMetadata({
  title: "Lab — Experiments & Tools | 3dotcreatives",
  description:
    "Behind-the-scenes experiments, production tests, and creative tools from the 3dotcreatives studio. How we test new techniques before bringing them to client work.",
  path: "/lab",
});

const EXPERIMENTS = [
  {
    label: "Lighting",
    title: "Shooting at 2am: Why some of our best property work happens at night",
    status: "Published soon",
  },
  {
    label: "Post-Production",
    title: "Our colour grading philosophy for Rajasthan hospitality — warm vs. accurate",
    status: "In progress",
  },
  {
    label: "Social",
    title: "The reel format that consistently outperforms everything else",
    status: "Published soon",
  },
  {
    label: "Drone",
    title: "Getting drone permits in Rajasthan — the actual process",
    status: "In progress",
  },
];

export default function LabPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>

      {/* ── Header ──────────────────────────────────────────── */}
      <section className="pt-40 pb-24" aria-labelledby="lab-heading">
        <div className="container">
          <p
            className="text-label mb-6"
            style={{ color: "var(--color-olive)", letterSpacing: "0.18em" }}
          >
            The Lab
          </p>
          <h1
            id="lab-heading"
            className="font-bold"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
              color: "var(--color-ink)",
            }}
          >
            Where we test
            <br />
            <span style={{ color: "var(--color-slate)" }}>before we ship.</span>
          </h1>
          <p
            className="text-lead mt-8"
            style={{ color: "var(--color-slate)", maxWidth: "50ch" }}
          >
            Production experiments, format tests, and behind-the-scenes thinking.
            Everything in the Lab exists because we&apos;re trying to get better at what we do.
          </p>
        </div>
      </section>

      {/* ── Experiments ──────────────────────────────────────── */}
      <section className="pb-32" aria-label="Lab experiments">
        <div className="container">
          <div className="space-y-0">
            {EXPERIMENTS.map((exp, i) => (
              <div
                key={exp.title}
                className="py-8 border-t flex items-start justify-between gap-8"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div className="flex items-start gap-6">
                  <span
                    className="font-mono text-xs font-bold flex-shrink-0 mt-1"
                    style={{ color: "var(--color-olive)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span
                      className="text-label block mb-2"
                      style={{ color: "var(--color-silver)", letterSpacing: "0.12em" }}
                    >
                      {exp.label}
                    </span>
                    <p
                      className="font-semibold"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-h4)",
                        color: "var(--color-ink)",
                        letterSpacing: "var(--tracking-snug)",
                      }}
                    >
                      {exp.title}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs flex-shrink-0 mt-1"
                  style={{ color: "var(--color-silver)" }}
                >
                  {exp.status}
                </span>
              </div>
            ))}
          </div>

          {/* BTS Section */}
          <div
            className="mt-16 p-10 rounded-2xl"
            style={{ backgroundColor: "var(--color-void)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p
              className="text-label mb-4"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.16em" }}
            >
              Behind The Scenes
            </p>
            <h2
              className="text-white font-bold mb-4"
              style={{
                fontSize: "var(--text-h3)",
                fontFamily: "var(--font-display)",
                letterSpacing: "var(--tracking-snug)",
              }}
            >
              Watch how we work.
            </h2>
            <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)", maxWidth: "44ch" }}>
              Our BTS films show the actual production process — from brief to frame.
              No staged content. Real shoots, real decisions, real results.
            </p>
            <Link href="/vault" className="btn-ghost">
              See Projects with BTS
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
