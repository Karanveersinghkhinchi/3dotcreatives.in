import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import Link from "next/link";
import { PROJECTS } from "@/lib/data/projects";
import StoneJourney from "@/components/sections/StoneJourney";

export const metadata: Metadata = generateMetadata({
  title: "Marble & Natural Stone Films — 3dotcreatives | Rajasthan",
  description:
    "3dotcreatives creates cinematic films for marble, granite and natural stone companies in Rajasthan and across India. Quarry films, factory films, material films, international-standard production.",
  path: "/industries/stone",
});

const STONE_FILMS = PROJECTS.filter((p) => p.universeId === "stone");

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Research",
    body: "We study the material, the company, the buyer, and the market before we arrive on set. Every shot decision starts here.",
  },
  {
    num: "02",
    title: "Source",
    body: "We go to the quarry. We go to the mines. We film where the material begins — not where it ends up in a showroom.",
  },
  {
    num: "03",
    title: "Story",
    body: "We find the narrative inside the material. Not 'here is our factory.' But: 'this is how earth becomes architecture.'",
  },
  {
    num: "04",
    title: "Production",
    body: "Quarry. Block yard. Factory. Slab. Polish. Macro. Drone. Every stage of transformation gets filmed with intent.",
  },
  {
    num: "05",
    title: "Film",
    body: "The final film works for: website hero, trade fair loop, LinkedIn, sales presentation, international buyer meetings.",
  },
];

const DELIVERABLES = [
  "Main brand / process film",
  "Quarry / mines documentary",
  "Factory process sequence",
  "Material macro photography",
  "Slab detail reels",
  "Drone aerial footage",
  "Social media cuts (9:16 + 1:1)",
  "Trade fair loop",
  "Sales presentation clips",
  "BTS production content",
];

export default function StonePage() {
  return (
    <main style={{ backgroundColor: "var(--color-void)" }}>

      {/* ── GEOLOGICAL JOURNEY ───────────────────────────────── */}
      {/* 500vh scroll experience: Earth → Stone → Quarry → Camera → Film */}
      <StoneJourney />

      {/* ── Films ───────────────────────────────────────────── */}
      <section
        id="films"
        className="py-24 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
        aria-labelledby="films-heading"
      >
        <div className="container">
          <p
            className="text-label mb-4"
            style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.18em" }}
          >
            Films
          </p>
          <h2
            id="films-heading"
            className="text-white font-bold mb-16"
            style={{
              fontSize: "var(--text-h2)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
            }}
          >
            Real productions. Real stone.
          </h2>

          <div className="grid lg:grid-cols-2 gap-6">
            {STONE_FILMS.map((film, i) => (
              <Link
                key={film.id}
                href={`/vault/${film.slug}`}
                className="group relative block overflow-hidden rounded-2xl"
                style={{ aspectRatio: "16/9", backgroundColor: "#111" }}
                aria-label={`${film.title} — ${film.client}`}
              >
                {/* Video poster background */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{
                    backgroundImage: `url(${film.heroImage})`,
                    backgroundColor: "#1a1a1a",
                  }}
                  aria-hidden="true"
                />

                {/* Gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)",
                  }}
                  aria-hidden="true"
                />

                {/* Film number */}
                <div className="absolute top-5 left-5">
                  <span
                    className="font-mono text-xs"
                    style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Play indicator */}
                <div
                  className="absolute top-5 right-5 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:bg-white/10"
                  style={{ borderColor: "rgba(255,255,255,0.2)" }}
                  aria-hidden="true"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white" opacity="0.6">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs mb-2 font-mono" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.14em" }}>
                    {film.client.toUpperCase()} · {film.location.split(",")[0].toUpperCase()} · {film.year}
                  </p>
                  <h3
                    className="text-white font-bold mb-2"
                    style={{
                      fontSize: "var(--text-h3)",
                      fontFamily: "var(--font-display)",
                      letterSpacing: "var(--tracking-snug)",
                      lineHeight: 1.1,
                    }}
                  >
                    {film.title}
                  </h3>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {film.tagline}
                  </p>

                  {/* Format tags */}
                  <div className="flex gap-2 mt-4">
                    {film.formats.map((f) => (
                      <span
                        key={f}
                        className="text-xs px-3 py-1 rounded-full border"
                        style={{
                          borderColor: "rgba(255,255,255,0.12)",
                          color: "rgba(255,255,255,0.4)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ──────────────────────────────────────── */}
      <section
        className="py-24 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "rgba(255,255,255,0.02)" }}
        aria-label="Our filmmaking philosophy for stone"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p
                className="text-label mb-6"
                style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.18em" }}
              >
                Philosophy
              </p>
              <h2
                className="text-white font-bold mb-6"
                style={{
                  fontSize: "var(--text-h2)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.0,
                }}
              >
                Source-first
                <br />
                <em style={{ color: "var(--color-olive-pale)", fontStyle: "italic" }}>
                  filmmaking.
                </em>
              </h2>
              <p className="text-lead mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>
                We don't walk into a showroom and photograph slabs. We go to where the material begins.
                The quarry. The mines. The factory floor. We film the geological truth.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>
                An international buyer doesn't want to see polished marble against a white background.
                They already know what polished marble looks like. They want to understand:
                where it comes from, how it's extracted, who extracts it, why the quality is consistent,
                and how it will look inside their project. Our films answer all of those questions — through cinema.
              </p>
            </div>

            {/* Quote */}
            <blockquote
              className="p-8 rounded-2xl border"
              style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.03)" }}
            >
              <p
                className="text-white font-bold mb-4"
                style={{
                  fontSize: "clamp(22px, 3vw, 36px)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "var(--tracking-snug)",
                  lineHeight: 1.2,
                }}
              >
                &ldquo;The machine does not create the beauty.
                <br />
                <em style={{ color: "var(--color-olive-pale)" }}>
                  It reveals what was already there.
                </em>
                &rdquo;
              </p>
              <cite className="text-sm not-italic" style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>
                3DOTCREATIVES · STONE FILMMAKING PHILOSOPHY
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── Process ─────────────────────────────────────────── */}
      <section
        className="py-24 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
        aria-labelledby="process-heading"
      >
        <div className="container">
          <p
            className="text-label mb-4"
            style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.18em" }}
          >
            How We Work
          </p>
          <h2
            id="process-heading"
            className="text-white font-bold mb-16"
            style={{
              fontSize: "var(--text-h2)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
            }}
          >
            Earth → Camera → Market
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-8"
                style={{ backgroundColor: "var(--color-void)" }}
              >
                <span
                  className="font-mono text-xs font-bold block mb-6"
                  style={{ color: "var(--color-olive-pale)", letterSpacing: "0.14em" }}
                >
                  {step.num}
                </span>
                <h3
                  className="text-white font-bold mb-4"
                  style={{
                    fontSize: "var(--text-h4)",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "var(--tracking-snug)",
                  }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── One Shoot → Many Assets ─────────────────────────── */}
      <section
        className="py-24 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)", backgroundColor: "rgba(255,255,255,0.02)" }}
        aria-labelledby="assets-heading"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-label mb-4" style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.18em" }}>
                One Production
              </p>
              <h2
                id="assets-heading"
                className="text-white font-bold mb-6"
                style={{
                  fontSize: "var(--text-h2)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "var(--tracking-tight)",
                  lineHeight: 1.0,
                }}
              >
                One shoot.
                <br />
                <em style={{ color: "var(--color-olive-pale)", fontStyle: "italic" }}>
                  Many assets.
                </em>
              </h2>
              <p className="text-lead" style={{ color: "rgba(255,255,255,0.4)" }}>
                We don't just deliver one film. We engineer a complete visual system
                from a single production. Your quarry to your client's inbox.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-3" aria-label="Deliverables from a single stone production">
              {DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: "var(--color-olive-pale)" }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── International ───────────────────────────────────── */}
      <section
        className="py-24 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
        aria-label="International positioning"
      >
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-label mb-6" style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.18em" }}>
              India · Global
            </p>
            <h2
              className="text-white font-bold mb-6"
              style={{
                fontSize: "var(--text-h2)",
                fontFamily: "var(--font-display)",
                letterSpacing: "var(--tracking-tight)",
                lineHeight: 1.0,
              }}
            >
              India-based production.
              <br />
              <em style={{ color: "var(--color-olive-pale)", fontStyle: "italic" }}>
                International visual standard.
              </em>
            </h2>
            <p className="text-lead mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
              Rajasthan is the marble capital of India. We are here. We know the quarries,
              the factories, the founders, the logistics. Being here is not a limitation.
              It is the competitive advantage.
            </p>
            <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.3)", maxWidth: "50ch" }}>
              Our films are built to work in Italy, UAE, Saudi Arabia, Germany, and the USA.
              The language is English. The production standard is international. The understanding
              of the material is local. That combination is rare.
            </p>
            <a
              href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20a%20marble%20or%20natural%20stone%20film%20for%20international%20buyers."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              aria-label="Start a marble film project on WhatsApp"
            >
              Start a Stone Film Project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
