import Link from "next/link";
import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import { UNIVERSES, type UniverseType } from "@/lib/store/universe";

export const metadata: Metadata = generateMetadata({
  title: "Industry Worlds",
  description:
    "3dotcreatives works across hospitality, fashion, jewellery, real estate, sports, and food & beverage. Each industry has specialists, not generalists.",
  path: "/industries",
});

const INDUSTRIES = [
  {
    id: "hospitality" as UniverseType,
    title: "Hospitality",
    description: "Hotels, Resorts, Boutique Properties",
    hero: "Hotels don't sell rooms. They sell a feeling before a guest ever arrives.",
    services: ["Hotel Photography", "Brand Films", "Drone Establishing Shots", "F&B Content", "Reels"],
    clients: ["Chandravilla", "Lords Hotels", "Shri Radhe Boutique"],
    priority: 1,
  },
  {
    id: "fashion" as UniverseType,
    title: "Fashion",
    description: "Editorial, Campaign, Lookbook",
    hero: "Every frame is a statement. Every collection deserves a film.",
    services: ["Editorial Photography", "Lookbooks", "Campaign Films", "Instagram Content"],
    clients: ["KALJO"],
    priority: 1,
  },
  {
    id: "jewellery" as UniverseType,
    title: "Jewellery",
    description: "Macro, Product, Luxury",
    hero: "Luxury demands perfection in every pixel. One wrong shadow destroys a season.",
    services: ["Macro Photography", "Product Campaigns", "Brand Films", "Catalogue Shoots"],
    clients: [],
    priority: 1,
  },
  {
    id: "realestate" as UniverseType,
    title: "Real Estate & Architecture",
    description: "Properties, Interiors, Architecture",
    hero: "Stop selling square footage. Start selling the life people will live.",
    services: ["Property Photography", "Interior Photography", "Drone", "Brand Films"],
    clients: ["Srijanam Interiors", "Kamal Chawk"],
    priority: 2,
  },
  {
    id: "sports" as UniverseType,
    title: "Sports & Fitness",
    description: "Athletes, Brands, Events",
    hero: "Speed. Power. Dominance. Captured in a single frame.",
    services: ["Sports Photography", "Brand Films", "Event Coverage", "Product Campaigns"],
    clients: ["ShakePlus"],
    priority: 2,
  },
  {
    id: "food" as UniverseType,
    title: "Food & Beverage",
    description: "Restaurants, Products, Lifestyle",
    hero: "Make them taste it before they taste it.",
    services: ["Food Photography", "Restaurant Films", "Product Photography", "Social Content"],
    clients: [],
    priority: 2,
  },
];

export default function IndustriesPage() {
  return (
    <main>
      {/* Header */}
      <section
        className="pt-40 pb-20 bg-[var(--color-canvas)]"
        aria-labelledby="industries-page-heading"
      >
        <div className="container">
          <p
            className="text-label text-[var(--color-silver)] mb-4"
            style={{ letterSpacing: "0.16em" }}
          >
            Industry Worlds
          </p>
          <h1
            id="industries-page-heading"
            className="font-bold"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
            }}
          >
            We don't work in
            <br />
            <span style={{ color: "var(--color-slate)" }}>every industry.</span>
            <br />
            We dominate the ones we know.
          </h1>
          <p
            className="text-lead mt-6"
            style={{ color: "var(--color-slate)", maxWidth: "44ch" }}
          >
            A hotel GM shouldn't feel like they're talking to a generalist. Here,
            your industry is its own world — with its own language, proof, and strategy.
          </p>
        </div>
      </section>

      {/* Industry Cards */}
      <section
        className="pb-32 bg-[var(--color-canvas)]"
        aria-label="Industry world list"
      >
        <div className="container">
          <div className="grid gap-6">
            {INDUSTRIES.map((industry, i) => {
              const universe = UNIVERSES[industry.id];
              return (
                <Link
                  key={industry.id}
                  href={`/industries/${industry.id}`}
                  className="group relative overflow-hidden rounded-3xl border transition-all duration-500 hover:shadow-xl"
                  style={{
                    borderColor: "var(--color-ghost)",
                    backgroundColor: universe.bg,
                  }}
                  aria-label={`Enter ${industry.title} World`}
                >
                  <div className="grid sm:grid-cols-3 gap-0">
                    {/* Left: Number + category */}
                    <div
                      className="flex items-center gap-6 p-8 sm:p-10 sm:border-r"
                      style={{ borderColor: "rgba(0,0,0,0.06)" }}
                    >
                      <span
                        className="font-mono text-4xl font-bold opacity-20"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p
                          className="text-xs font-semibold tracking-widest uppercase mb-1"
                          style={{ color: universe.accent, letterSpacing: "0.12em" }}
                        >
                          {industry.description}
                        </p>
                        <h2
                          className="font-bold"
                          style={{
                            fontSize: "var(--text-h3)",
                            fontFamily: "var(--font-display)",
                            letterSpacing: "var(--tracking-snug)",
                          }}
                        >
                          {industry.title}
                        </h2>
                      </div>
                    </div>

                    {/* Center: Hero statement */}
                    <div className="p-8 sm:p-10 flex items-center">
                      <p
                        className="font-medium leading-snug"
                        style={{
                          fontSize: "var(--text-h4)",
                          fontFamily: "var(--font-display)",
                          color: "var(--color-slate)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        &ldquo;{industry.hero}&rdquo;
                      </p>
                    </div>

                    {/* Right: Services + CTA */}
                    <div className="p-8 sm:p-10 flex flex-col justify-between">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {industry.services.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="text-xs px-3 py-1 rounded-full"
                            style={{
                              backgroundColor: `${universe.accent}15`,
                              color: universe.accent,
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-xs" style={{ color: "var(--color-silver)" }}>
                          {industry.clients.length > 0
                            ? `Clients: ${industry.clients.join(", ")}`
                            : "Building portfolio"}
                        </p>
                        <div
                          className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-300"
                          style={{ color: universe.accent }}
                        >
                          Enter world
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                    style={{ backgroundColor: universe.accent }}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
