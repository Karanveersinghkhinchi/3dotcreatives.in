import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import { HoverVideo } from "@/components/ui/HoverVideo";

export const metadata: Metadata = generateMetadata({
  title: "School & Institutional Films | 3dotcreatives",
  description:
    "Campus films, institutional brand films, sports day coverage, student story reels and event films for K-12 schools and colleges across India. By 3dotcreatives, Rajasthan.",
  path: "/industries/education",
});

const CLD_EDU = "https://res.cloudinary.com/uereox6s";
const EDU_ACCENT = "#2D5F3F";

const FEATURED = {
  id: "Sss_Final",
  title: "A Day at Campus",
  subtitle: "K-12 Residential School · Nathdwara, Rajasthan",
  description: "A cinematic day-in-the-life institutional film. From morning assembly to sports fields to classrooms — a complete portrait of campus life.",
  challenge: "A well-established institution with genuine campus strengths, but no content that made parents feel the experience — only text-heavy brochures.",
  approach: "Go inside. Film real moments. Let students and teachers be themselves. No scripted interviews. Pure documentary observation.",
  deliverables: ["Signature Campus Film", "Sports Day Film", "Student Story Reels", "Republic Day Film", "Social Content Library"],
  result: "14 films across 6 categories — a complete content library for admissions and brand building",
};

const FILM_LIBRARY = [
  { id: "smart_001",   label: "Campus Identity Film",    cat: "Campus Film",     aspect: "16:9" as const },
  { id: "final_11",   label: "Institutional Brand Story",cat: "Campus Film",     aspect: "16:9" as const },
  { id: "final_08",   label: "Campus Discovery Film",    cat: "Brand Film",      aspect: "16:9" as const },
  { id: "final_04",   label: "Culture & Community",      cat: "Campus Film",     aspect: "9:16" as const },
  { id: "final_09",   label: "Student Life Stories",     cat: "Reel",            aspect: "9:16" as const },
  { id: "final_06",   label: "Academic Excellence",      cat: "Campus Film",     aspect: "16:9" as const },
  { id: "final_05",   label: "Campus Moments Series",    cat: "Reel",            aspect: "9:16" as const },
  { id: "smart_002",  label: "Sports Day Highlights",    cat: "Sports Film",     aspect: "16:9" as const },
  { id: "final_10",   label: "Athletic Championships",   cat: "Sports Film",     aspect: "16:9" as const },
  { id: "ss_016",     label: "Campus Sports Stories",    cat: "Sports Reel",     aspect: "9:16" as const },
  { id: "ss_014",     label: "Human Moments on Campus",  cat: "Social Reel",     aspect: "9:16" as const },
  { id: "Sequence_01",label: "Leadership & Vision",      cat: "Leadership Film", aspect: "16:9" as const },
  { id: "430",        label: "Republic Day Film",        cat: "Event Film",      aspect: "16:9" as const },
];

const SERVICES = [
  { n: "01", t: "Campus Identity Films", d: "Brand films that tell parents and students what it feels like to be part of this institution." },
  { n: "02", t: "Admissions Films", d: "Films designed to convert prospective parent interest into admissions inquiries." },
  { n: "03", t: "Sports Day Films", d: "Full-day sports event coverage — energy, discipline, community — filmed like a sports broadcast." },
  { n: "04", t: "Annual Function Aftermovies", d: "Cinematic aftermovies capturing the full arc of your annual event — from rehearsal to standing ovation." },
  { n: "05", t: "Student Story Reels", d: "Authentic student voice reels for social media — unscripted, real, deeply watchable." },
  { n: "06", t: "Leadership Films", d: "Principal, director, and faculty films that establish institutional authority and trust." },
];

export default function EducationIndustryPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>

      {/* ── Hero ── */}
      <section className="pt-40 pb-24" aria-labelledby="edu-heading">
        <div className="container">
          <p className="text-label mb-6" style={{ color: EDU_ACCENT }}>Education</p>
          <h1
            id="edu-heading"
            className="font-bold mb-8"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
              color: "var(--color-ink)",
            }}
          >
            Make parents feel
            <br />
            <span style={{ color: "var(--color-slate)" }}>what words cannot say.</span>
          </h1>
          <p className="text-lead" style={{ color: "var(--color-slate)", maxWidth: "52ch" }}>
            Institutional films, campus documentaries, sports day coverage, and student story reels
            for K-12 schools, colleges, and coaching institutes across India.
          </p>
        </div>
      </section>

      {/* ── Signature Case Study ── */}
      <section className="py-16" style={{ backgroundColor: "var(--color-void)" }}>
        <div className="container">
          <p className="text-label mb-4" style={{ color: EDU_ACCENT }}>Signature Work</p>
          <h2
            className="font-bold text-white mb-2"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
          >
            {FEATURED.title}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", marginBottom: "2rem", fontSize: "0.875rem" }}>
            {FEATURED.subtitle}
          </p>

          {/* Hero film — autoplay */}
          <div className="relative overflow-hidden rounded-2xl mb-12" style={{ aspectRatio: "16/9", backgroundColor: "#0a0a0a" }}>
            <video
              src={`${CLD_EDU}/video/upload/q_auto,f_auto/${FEATURED.id}.mp4`}
              poster={`${CLD_EDU}/video/upload/so_1/q_auto/f_jpg/${FEATURED.id}.jpg`}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Case study details */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "3rem", marginBottom: "2rem" }}>
            {[
              { label: "Challenge", body: FEATURED.challenge },
              { label: "Approach", body: FEATURED.approach },
              { label: "Result", body: FEATURED.result },
            ].map((block) => (
              <div key={block.label}>
                <p className="text-label mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>{block.label}</p>
                <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, fontSize: "0.9375rem" }}>{block.body}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {FEATURED.deliverables.map((d) => (
              <span
                key={d}
                className="text-xs px-3 py-1.5 rounded-full border"
                style={{ borderColor: "rgba(59,130,246,0.3)", color: "rgba(59,130,246,0.8)" }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Film Library — hover to play ── */}
      <section className="py-24">
        <div className="container">
          <h2
            className="font-bold mb-4"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em", color: "var(--color-ink)" }}
          >
            Film library — 13 productions
          </h2>
          <p style={{ color: "var(--color-slate)", marginBottom: "3rem", fontSize: "0.9375rem" }}>
            Hover to preview. Every format an institution needs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.625rem" }}>
            {FILM_LIBRARY.map((film) => (
              <HoverVideo
                key={film.id}
                src={`${CLD_EDU}/video/upload/q_auto,f_auto/${film.id}.mp4`}
                poster={`${CLD_EDU}/video/upload/so_1/q_auto/f_jpg/${film.id}.jpg`}
                aspect={film.aspect}
                label={`${film.cat} — ${film.label}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24" style={{ backgroundColor: "var(--color-canvas)", borderTop: "1px solid var(--color-border)" }}>
        <div className="container">
          <h2
            className="font-bold mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em", color: "var(--color-ink)" }}
          >
            What we build for institutions
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2rem" }}>
            {SERVICES.map((s) => (
              <div key={s.n} style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1.5rem" }}>
                <p className="text-label mb-3" style={{ color: EDU_ACCENT }}>{s.n}</p>
                <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--color-ink)" }}>
                  {s.t}
                </h3>
                <p style={{ color: "var(--color-slate)", lineHeight: 1.6, fontSize: "0.9375rem" }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 text-center" style={{ backgroundColor: "var(--color-void)" }}>
        <div className="container">
          <p className="text-label mb-6" style={{ color: "rgba(255,255,255,0.25)" }}>Education</p>
          <h2
            className="font-bold text-white mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.04em", lineHeight: 0.95 }}
          >
            Your school has a story.
            <br />
            <span style={{ color: EDU_ACCENT, fontStyle: "italic" }}>Let us film it.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", maxWidth: "38ch", margin: "0 auto 2.5rem", lineHeight: 1.6 }}>
            One production day. A film that works for admissions, social media, and parent
            communications for years.
          </p>
          <a
            href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20a%20campus%20film%20for%20our%20school."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{ backgroundColor: EDU_ACCENT }}
          >
            Book a Campus Film Day
          </a>
        </div>
      </section>
    </main>
  );
}
