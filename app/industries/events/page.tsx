import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import { HoverVideo } from "@/components/ui/HoverVideo";

export const metadata: Metadata = generateMetadata({
  title: "Event Films & Coverage | 3dotcreatives",
  description:
    "Cinematic event coverage, aftermovies, corporate films, and event photography across Rajasthan. Boost Culture, Kota events — by 3dotcreatives.",
  path: "/industries/events",
});

const CLD = "https://res.cloudinary.com/dtymagpoi";
const AMBER = "#D4820A";

const PROJECTS = [
  {
    title: "Boost Culture",
    type: "Full Event Coverage Film",
    location: "Rajasthan",
    heroVideo: `${CLD}/video/upload/q_auto,f_auto/boostculture_dlzj5d.mp4`,
    poster: `${CLD}/video/upload/so_2/q_auto/f_jpg/boostculture_dlzj5d.jpg`,
    extras: [{ id: "Bts_lqn8r6", label: "BTS — Production Crew" }],
    deliverables: ["Full Event Film", "Social Highlight Reel", "BTS Content"],
    result: "Film delivered in 72 hours — used for next event promo campaign",
    wa: "https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20event%20coverage%20film%20like%20Boost%20Culture.",
  },
  {
    title: "Kota Event Coverage",
    type: "Large Format Event Film + Aerial",
    location: "Kota, Rajasthan",
    heroVideo: `${CLD}/video/upload/q_auto,f_auto/kota_003_zmqo1q.mp4`,
    poster: `${CLD}/video/upload/so_2/q_auto/f_jpg/kota_003_zmqo1q.jpg`,
    extras: [{ id: "kota_t_002_kkeyh8", label: "Event Cut 02" }],
    deliverables: ["Event Coverage Film", "Aerial Drone Shots", "Social Cuts"],
    result: "Complete large-format event documentation with cinematic production value",
    wa: "https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20large%20format%20event%20coverage.",
  },
  {
    title: "Corporate Event Film",
    type: "Corporate & Institutional Film",
    location: "Rajasthan",
    heroVideo: `${CLD}/video/upload/q_auto,f_auto/T_002_qudxo9.mp4`,
    poster: `${CLD}/video/upload/so_2/q_auto/f_jpg/T_002_qudxo9.jpg`,
    extras: [],
    deliverables: ["Corporate Event Film", "Highlight Reel"],
    result: "Premium corporate documentation for institutional communications",
    wa: "https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20a%20corporate%20event%20film.",
  },
];

const SERVICES = [
  { n: "01", t: "Aftermovies", d: "Cinematic aftermovies for concerts, festivals, sports events, and brand activations." },
  { n: "02", t: "Corporate Event Films", d: "Award ceremonies, product launches, AGMs, and institutional events covered with production discipline." },
  { n: "03", t: "Wedding & Social Films", d: "Premium wedding and social event cinematography — cinematic, not just coverage." },
  { n: "04", t: "Drone Aerials", d: "Licensed drone operations for event aerial coverage across Rajasthan and India." },
  { n: "05", t: "BTS Content", d: "Behind-the-scenes content from events — crew, moments, atmosphere — for your social presence." },
  { n: "06", t: "Same-Day Highlight Reels", d: "Highlight reels delivered same day or within 24 hours for live social amplification." },
];

export default function EventsIndustryPage() {
  return (
    <main style={{ backgroundColor: "var(--color-void)" }}>

      {/* ── Hero ── */}
      <section className="pt-40 pb-24" aria-labelledby="events-heading">
        <div className="container">
          <p className="text-label mb-6" style={{ color: AMBER }}>Events</p>
          <h1
            id="events-heading"
            className="font-bold mb-8 text-white"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
            }}
          >
            Every event deserves
            <br />
            <span style={{ color: AMBER, fontStyle: "italic" }}>a film that outlasts the night.</span>
          </h1>
          <p className="text-lead" style={{ color: "rgba(255,255,255,0.45)", maxWidth: "52ch" }}>
            We cover events the way a film crew covers a movie set — pre-planned shots, multi-camera execution,
            cinematic edit. Not documentation. Cinema.
          </p>
        </div>
      </section>

      {/* ── Projects ── */}
      {PROJECTS.map((project, idx) => (
        <section
          key={project.title}
          className="py-20"
          style={{
            backgroundColor: idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="container">
            <div className="mb-8">
              <p className="text-label mb-2" style={{ color: AMBER }}>{project.type}</p>
              <h2
                className="font-bold text-white mb-1"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
              >
                {project.title}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.875rem" }}>{project.location}</p>
            </div>

            {/* Hero video */}
            <div className="relative overflow-hidden rounded-2xl mb-6" style={{ aspectRatio: "16/9", backgroundColor: "#0a0a0a" }}>
              <video
                src={project.heroVideo}
                poster={project.poster}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Extras — hover to play */}
            {project.extras.length > 0 && (
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                {project.extras.map((e) => (
                  <HoverVideo
                    key={e.id}
                    src={`${CLD}/video/upload/q_auto,f_auto/${e.id}.mp4`}
                    poster={`${CLD}/video/upload/so_2/q_auto/f_jpg/${e.id}.jpg`}
                    aspect="16:9"
                    label={e.label}
                    className="w-48"
                  />
                ))}
              </div>
            )}

            {/* Deliverables + Result */}
            <div className="flex flex-col sm:flex-row gap-8 mb-6">
              <div>
                <p className="text-label mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Deliverables</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {project.deliverables.map((d) => (
                    <span
                      key={d}
                      className="text-xs px-2 py-1 rounded-full border"
                      style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-label mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Result</p>
                <p style={{ color: "rgba(255,255,255,0.5)", fontStyle: "italic", fontSize: "0.9375rem" }}>{project.result}</p>
              </div>
            </div>

            <a
              href={project.wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
              style={{ backgroundColor: AMBER }}
            >
              Book Similar Coverage
            </a>
          </div>
        </section>
      ))}

      {/* ── Services ── */}
      <section className="py-24" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container">
          <h2
            className="font-bold text-white mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
          >
            What we cover
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2rem" }}>
            {SERVICES.map((s) => (
              <div key={s.n} style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem" }}>
                <p className="text-label mb-3" style={{ color: AMBER }}>{s.n}</p>
                <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "white" }}>
                  {s.t}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.35)", lineHeight: 1.6, fontSize: "0.9375rem" }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-32 text-center"
        style={{ backgroundColor: "rgba(212,130,10,0.04)", borderTop: "1px solid rgba(212,130,10,0.12)" }}
      >
        <div className="container">
          <p className="text-label mb-6" style={{ color: "rgba(255,255,255,0.25)" }}>Events</p>
          <h2
            className="font-bold text-white mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontFamily: "var(--font-display)", letterSpacing: "-0.04em", lineHeight: 0.95 }}
          >
            Your next event
            <br />
            <span style={{ color: AMBER, fontStyle: "italic" }}>deserves a film crew.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", maxWidth: "36ch", margin: "0 auto 2.5rem", lineHeight: 1.6 }}>
            Tell us the date, the format, the scale.
            We&apos;ll plan the shot list before we arrive.
          </p>
          <a
            href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20event%20coverage%20and%20a%20film."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{ backgroundColor: AMBER }}
          >
            Plan Your Event Coverage
          </a>
        </div>
      </section>
    </main>
  );
}
