"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

const PROCESS_STEPS = [
  {
    number: "01",
    label: "Brief",
    title: "We understand your business first.",
    description:
      "Not your aesthetic. Not your mood board. Your business. The problem you're solving. The client you're chasing. The competitor you're beating.",
  },
  {
    number: "02",
    label: "Build",
    title: "We engineer every frame with intention.",
    description:
      "Every lighting decision, every camera angle, every edit choice is made in service of your business objective. Not because it looks good. Because it works.",
  },
  {
    number: "03",
    label: "Beyond",
    title: "We deliver an asset, not a file.",
    description:
      "Organized. Formatted. Ready for every platform. With metadata, guidelines, and a usage strategy. A single production becomes your marketing engine.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { threshold: 0.12 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32"
      style={{ backgroundColor: "var(--color-canvas)" }}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text */}
          <div>
            <p className="text-label text-[var(--color-silver)] mb-4 reveal" style={{ letterSpacing: "0.16em" }}>
              How We Work
            </p>
            <h2
              id="process-heading"
              className="font-bold reveal delay-100"
              style={{
                fontSize: "var(--text-h2)",
                fontFamily: "var(--font-display)",
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.0,
              }}
            >
              Three steps.
              <br />
              <span className="text-[var(--color-slate)]">Zero shortcuts.</span>
            </h2>

            <div className="mt-12 space-y-10">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.number}
                  className="flex gap-6 reveal"
                  style={{ transitionDelay: `${(i + 2) * 100}ms` }}
                >
                  <div className="flex-shrink-0">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: "var(--uni-accent)" }}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold tracking-widest uppercase mb-2"
                      style={{ color: "var(--color-silver)" }}
                    >
                      {step.label}
                    </p>
                    <h3
                      className="font-semibold mb-2"
                      style={{
                        fontSize: "var(--text-h4)",
                        fontFamily: "var(--font-display)",
                        letterSpacing: "var(--tracking-snug)",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--color-slate)" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 reveal delay-500">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all duration-300"
                style={{ color: "var(--uni-accent)" }}
              >
                About the studio
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative reveal delay-200">
            <div
              className="aspect-[4/5] rounded-3xl overflow-hidden relative"
              style={{ backgroundColor: "#1a1a1a" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url(https://res.cloudinary.com/dtymagpoi/video/upload/so_2/q_auto/f_jpg/chandravilla02_lv8rya.jpg)",
                  backgroundPosition: "center",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
                }}
                aria-hidden="true"
              />
              <div className="absolute bottom-8 left-8 right-8">
                <p
                  className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Behind The Scenes
                </p>
                <p
                  className="text-white font-bold"
                  style={{ fontSize: "clamp(18px, 2vw, 24px)", fontFamily: "var(--font-display)" }}
                >
                  Chandravilla Campaign
                </p>
                <p className="text-white/50 text-sm mt-1">6-day production, Nathdwara</p>
              </div>
            </div>

            {/* Stats overlay */}
            <div
              className="absolute -bottom-6 -right-6 sm:-right-8 bg-white rounded-2xl p-5 shadow-xl"
              style={{ boxShadow: "var(--shadow-lg)" }}
              aria-label="Production stats: 5+ years, 100+ projects"
            >
              <div className="flex gap-6">
                <div className="text-center">
                  <p
                    className="font-bold"
                    style={{
                      fontSize: "2rem",
                      fontFamily: "var(--font-display)",
                      color: "var(--color-ink)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    5+
                  </p>
                  <p className="text-xs text-[var(--color-silver)] mt-0.5">Years</p>
                </div>
                <div className="w-px bg-[var(--color-ghost)]" aria-hidden="true" />
                <div className="text-center">
                  <p
                    className="font-bold"
                    style={{
                      fontSize: "2rem",
                      fontFamily: "var(--font-display)",
                      color: "var(--color-ink)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    100+
                  </p>
                  <p className="text-xs text-[var(--color-silver)] mt-0.5">Projects</p>
                </div>
                <div className="w-px bg-[var(--color-ghost)]" aria-hidden="true" />
                <div className="text-center">
                  <p
                    className="font-bold"
                    style={{
                      fontSize: "2rem",
                      fontFamily: "var(--font-display)",
                      color: "var(--color-ink)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    ∞
                  </p>
                  <p className="text-xs text-[var(--color-silver)] mt-0.5">Frames</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
