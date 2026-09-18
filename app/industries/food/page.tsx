import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import { HoverVideo } from "@/components/ui/HoverVideo";

export const metadata: Metadata = generateMetadata({
  title: "Food & Restaurant Photography & Films | 3dotcreatives",
  description:
    "Food photography, restaurant films, beverage brand content and menu visuals for restaurants and food brands across Rajasthan. Sakhdi, Shake Plus — by 3dotcreatives.",
  path: "/industries/food",
});

const CLD = "https://res.cloudinary.com/dtymagpoi";

const CLIENTS = [
  {
    name: "Sakhdi Restaurant",
    tagline: "8 food films. One year of content. Zero stock imagery.",
    heroVideo: `${CLD}/video/upload/q_auto,f_auto/Sakhdi01_thcvqj.mp4`,
    poster: `${CLD}/video/upload/so_2/q_auto/f_jpg/Sakhdi01_thcvqj.jpg`,
    films: [
      { id: "Sakhdi02_cocwo2", label: "Dish Film 02" },
      { id: "Sakhdi03_nffcea", label: "Dish Film 03" },
      { id: "Sakhdi05_l6ymgg", label: "Dish Film 05" },
      { id: "Sakhdi06_nw5cxa", label: "Dish Film 06" },
      { id: "shakdi_007_jjc5u6", label: "Dish Film 07" },
      { id: "shakdi_new_004_izmreb", label: "Dish Film 08" },
      { id: "shakdi_new_8_jmygid", label: "Dish Film 09" },
    ],
    result: "8-film content library — complete social media presence for the year",
    wa: "https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20food%20photography%20and%20restaurant%20films%20like%20Sakhdi.",
    dark: false,
  },
  {
    name: "Shake Plus",
    tagline: "5 product films. National-quality content for an independent brand.",
    heroVideo: `${CLD}/video/upload/q_auto,f_auto/shakeplus01_jr9zpk.mp4`,
    poster: `${CLD}/video/upload/so_2/q_auto/f_jpg/shakeplus01_jr9zpk.jpg`,
    films: [
      { id: "shakeplus02_ftzvoa", label: "Product Film 02" },
      { id: "shakeplus03_dsxjou", label: "Product Film 03" },
      { id: "shakeplus04_l069aa", label: "Product Film 04" },
      { id: "shakeplus05_tilrcq", label: "Product Film 05" },
    ],
    result: "5 product films — beverage brand identity built from scratch",
    wa: "https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20beverage%20product%20films%20like%20Shake%20Plus.",
    dark: true,
  },
];

const SERVICES = [
  { n: "01", t: "Food Films", d: "Dish films, chef stories, kitchen process videos — made for Instagram, YouTube, and website." },
  { n: "02", t: "Restaurant Photography", d: "Menu photography, ambience stills, plating shots. Built for Google, Zomato, and your own website." },
  { n: "03", t: "Beverage Brand Films", d: "Product films for drinks brands — slow pours, condensation detail, high-energy cuts." },
  { n: "04", t: "Reels & Social Content", d: "Platform-native short content that earns scroll stops. Not repurposed — designed for social." },
  { n: "05", t: "Menu Visual Systems", d: "A complete visual language for your menu, packaging, and digital presence." },
  { n: "06", t: "Opening / Launch Films", d: "Restaurant opening films that generate hype before the doors open." },
];

export default function FoodIndustryPage() {
  return (
    <main style={{ backgroundColor: "var(--color-canvas)" }}>

      {/* ── Hero ── */}
      <section className="pt-40 pb-24" aria-labelledby="food-heading">
        <div className="container">
          <p className="text-label mb-6" style={{ color: "var(--color-electric)" }}>
            Food &amp; Beverage
          </p>
          <h1
            id="food-heading"
            className="font-bold mb-8"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
              color: "var(--color-ink)",
            }}
          >
            Make them taste it
            <br />
            <span style={{ color: "var(--color-slate)" }}>before they taste it.</span>
          </h1>
          <p className="text-lead" style={{ color: "var(--color-slate)", maxWidth: "52ch" }}>
            Restaurant films, food photography, and beverage brand content that makes people hungry before they read the menu.
            Every frame is lit, styled, and shot to convert a scroll into a reservation.
          </p>
        </div>
      </section>

      {/* ── Client case studies ── */}
      {CLIENTS.map((client) => (
        <section
          key={client.name}
          className="py-24"
          style={{ backgroundColor: client.dark ? "var(--color-void)" : "var(--color-canvas)" }}
        >
          <div className="container">
            <div className="mb-10">
              <h2
                className="font-bold mb-2"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "-0.03em",
                  color: client.dark ? "white" : "var(--color-ink)",
                }}
              >
                {client.name}
              </h2>
              <p style={{ color: client.dark ? "rgba(255,255,255,0.4)" : "var(--color-slate)", fontSize: "1rem" }}>
                {client.tagline}
              </p>
            </div>

            {/* Hero video — autoplay */}
            <div
              className="relative overflow-hidden rounded-2xl mb-6"
              style={{ aspectRatio: "16/9", backgroundColor: "#111" }}
            >
              <video
                src={client.heroVideo}
                poster={client.poster}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Film grid — hover to play (client component) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {client.films.map((film) => (
                <HoverVideo
                  key={film.id}
                  src={`${CLD}/video/upload/q_auto,f_auto/${film.id}.mp4`}
                  poster={`${CLD}/video/upload/so_2/q_auto/f_jpg/${film.id}.jpg`}
                  aspect="9:16"
                  label={film.label}
                />
              ))}
            </div>

            {/* Result + CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <p
                className="font-medium"
                style={{
                  color: client.dark ? "rgba(255,255,255,0.35)" : "var(--color-slate)",
                  fontStyle: "italic",
                  fontSize: "0.9375rem",
                }}
              >
                Result: {client.result}
              </p>
              <a
                href={client.wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--color-electric)", whiteSpace: "nowrap" }}
              >
                Start a Similar Project
              </a>
            </div>
          </div>
        </section>
      ))}

      {/* ── Services ── */}
      <section className="py-24" style={{ backgroundColor: "var(--color-canvas)" }}>
        <div className="container">
          <h2
            className="font-bold mb-16"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
            }}
          >
            What we build for food brands
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
            {SERVICES.map((s) => (
              <div key={s.n} style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1.5rem" }}>
                <p className="text-label mb-3" style={{ color: "var(--color-electric)" }}>{s.n}</p>
                <h3
                  className="font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--color-ink)" }}
                >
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
          <p className="text-label mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>
            Food &amp; Beverage
          </p>
          <h2
            className="font-bold text-white mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            Your food looks better
            <br />
            <span style={{ color: "var(--color-electric)", fontStyle: "italic" }}>than this.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", maxWidth: "38ch", margin: "0 auto 2.5rem", lineHeight: 1.6 }}>
            One production day. A year&apos;s worth of content.
            Let&apos;s build your visual identity.
          </p>
          <a
            href="https://wa.me/917296902012?text=Hi%203dotcreatives%2C%20I%20need%20food%20photography%20and%20restaurant%20films."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{ backgroundColor: "var(--color-electric)" }}
          >
            Book a Food Production Day
          </a>
        </div>
      </section>
    </main>
  );
}
