import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { generateMetadata as buildMeta, faqSchema, breadcrumbSchema } from "@/lib/utils/seo";
import { getProjectsByUniverse } from "@/lib/data/projects";
import { UNIVERSES, type UniverseType } from "@/lib/store/universe";

type Props = { params: Promise<{ industry: string }> };

const INDUSTRY_DATA: Record<string, {
  title: string;
  heroStatement: string;
  subStatement: string;
  whySpecialist: string;
  deliverables: { title: string; desc: string }[];
  faq: { question: string; answer: string }[];
  seoTitle: string;
  seoDesc: string;
  ctaLabel: string;
  whatsappText: string;
}> = {
  hospitality: {
    title: "Hospitality",
    heroStatement: "Hotels don't sell rooms. They sell a feeling before a guest ever arrives.",
    subStatement: "We engineer that feeling. Frame by frame.",
    whySpecialist:
      "A generalist photographer doesn't understand golden-hour drone timing for a resort's infinity pool. They don't know how F&B photography affects direct booking conversions. They don't speak the language of a boutique property trying to escape OTA dependency. We do.",
    deliverables: [
      { title: "Property Photography", desc: "Rooms, suites, lobby, pool, spa — every touchpoint that drives booking decisions." },
      { title: "Brand Films", desc: "3–5 minute cinematic stories that sell the experience, not just the location." },
      { title: "F&B Photography", desc: "Restaurant and bar content that drives outlet revenue independently." },
      { title: "Drone Establishing Shots", desc: "Aerial perspectives that communicate scale, setting, and premium positioning." },
      { title: "Instagram / Reel Content", desc: "Vertical format, platform-native content built for booking-intent audiences." },
    ],
    faq: [
      {
        question: "How much does hotel photography cost in India?",
        answer: "Professional hotel photography in India typically ranges from ₹50,000 to ₹5,00,000+ depending on the property size, number of days, deliverables required (photography only vs. photography + film + drone), and the production quality tier. 3dotcreatives offers packages starting from ₹1L for boutique properties.",
      },
      {
        question: "What's the difference between hotel photography and a hotel brand film?",
        answer: "Hotel photography delivers static images for your website, OTAs, brochures, and print. A hotel brand film is a 2–5 minute cinematic story that captures the feeling of staying at your property — it's designed for YouTube, Instagram, and your homepage. Both serve different buyer psychology stages.",
      },
      {
        question: "Can a brand film actually increase direct hotel bookings?",
        answer: "Yes. Guests increasingly research properties on YouTube and Instagram before booking. A high-quality brand film reduces OTA dependency by giving guests a direct emotional connection to your property before they make a decision. Our hospitality clients have seen measurable increases in direct inquiry rates after brand film launches.",
      },
      {
        question: "How long does a hotel production take?",
        answer: "A standard hotel photography + brand film production at 3dotcreatives typically takes 4–8 days on-property, depending on size and complexity. Post-production takes 2–4 weeks. We plan around your occupancy to minimize guest disruption.",
      },
    ],
    seoTitle: "Hotel & Resort Photography and Brand Films — 3dotcreatives",
    seoDesc: "Premium hotel photography, resort brand films, and hospitality content production. Serving luxury properties across Rajasthan, Udaipur, Jaipur, and pan India.",
    ctaLabel: "Plan a hotel shoot",
    whatsappText: "Hi 3dotcreatives, I need hotel photography and a brand film for my property. I'd like to discuss a production plan.",
  },
  fashion: {
    title: "Fashion",
    heroStatement: "Every collection has a story. Most brands never tell it.",
    subStatement: "We build the campaign before you build the collection.",
    whySpecialist:
      "Fashion photography is not just technical skill. It is understanding the brand's language, the collection's emotion, and the platform's native format simultaneously. We don't shoot fashion as a service. We approach it as co-creators.",
    deliverables: [
      { title: "Editorial Photography", desc: "Magazine-quality imagery for lookbooks, website, and press kits." },
      { title: "Campaign Films", desc: "30-second to 3-minute collection films built for Instagram, YouTube, and retail screens." },
      { title: "Social Reels", desc: "Vertical format content engineered for discovery, engagement, and saves." },
      { title: "E-commerce Photography", desc: "Clean, conversion-optimized product photography for your store." },
      { title: "BTS Content", desc: "Behind-the-scenes content that humanizes the brand and builds community." },
    ],
    faq: [
      {
        question: "What is fashion editorial photography?",
        answer: "Fashion editorial photography tells a narrative story through clothing, styling, lighting, and location — like a magazine spread, not a product catalogue. It's used for brand campaigns, press coverage, and social media content that builds brand identity rather than just selling a product.",
      },
      {
        question: "How does 3dotcreatives approach fashion photography?",
        answer: "We begin with the collection's emotional story — what does this collection say about the person wearing it? Then we build the shoot plan around that story: location, lighting style, model direction, and post-production grade. Every frame has a purpose.",
      },
    ],
    seoTitle: "Fashion Photography & Brand Films — 3dotcreatives",
    seoDesc: "Editorial fashion photography and brand film production for fashion labels in India. Lookbooks, campaigns, reels, and e-commerce content.",
    ctaLabel: "Book a fashion shoot",
    whatsappText: "Hi 3dotcreatives, I'm looking to book a fashion editorial shoot for my upcoming collection. Can we discuss dates and concepts?",
  },
  jewellery: {
    title: "Jewellery",
    heroStatement: "Luxury demands perfection in every pixel.",
    subStatement: "One wrong shadow destroys a season.",
    whySpecialist:
      "Jewellery photography requires specialized macro techniques, precise light painting, and deep understanding of how gemstone facets interact with light. The difference between average and exceptional is visible in the final image — and it directly affects perceived brand value.",
    deliverables: [
      { title: "Macro Product Photography", desc: "Ultra-close detail shots revealing gemstone quality and craftsmanship." },
      { title: "Campaign Photography", desc: "Lifestyle and editorial imagery for seasonal collections." },
      { title: "Brand Films", desc: "Cinematic short films for YouTube and website hero sections." },
      { title: "Catalogue Shoots", desc: "High-volume, consistent product photography for catalogues and e-commerce." },
      { title: "Social Content", desc: "Platform-optimized content for Instagram and Pinterest discovery." },
    ],
    faq: [
      {
        question: "What equipment is used for jewellery photography?",
        answer: "Professional jewellery photography at 3dotcreatives uses macro lenses (100mm+), specialized light tents or snoot setups, color-accurate studio strobes, and high-resolution cameras (Sony A7RV). Post-production involves precise retouching to enhance metal and gemstone appearance while remaining true to the actual product.",
      },
      {
        question: "How is jewellery photography priced in India?",
        answer: "Jewellery photography pricing depends on the number of SKUs, required backgrounds, and post-production complexity. Simple product photography starts at ₹500–₹2000 per piece. Campaign and editorial photography is priced as a day-rate production.",
      },
    ],
    seoTitle: "Jewellery & Luxury Product Photography — 3dotcreatives",
    seoDesc: "Professional jewellery photography, macro product photography, and luxury brand content production in Rajasthan, India.",
    ctaLabel: "Book a jewellery shoot",
    whatsappText: "Hi 3dotcreatives, I need macro jewellery photography for my collection. I'd like to discuss a shoot.",
  },
  realestate: {
    title: "Real Estate & Architecture",
    heroStatement: "Stop selling square footage. Start selling the life.",
    subStatement: "High-net-worth buyers buy emotions, not floor plans.",
    whySpecialist:
      "Real estate photography requires architectural understanding — correct perspective, proper exposure for interior + exterior simultaneously, and post-production that preserves the actual colors of materials. We also understand that the goal is not beautiful photography. The goal is faster, higher-value sales.",
    deliverables: [
      { title: "Interior Photography", desc: "Rooms, spaces, and details photographed to maximize perceived value." },
      { title: "Exterior & Architectural", desc: "Building exteriors, facades, and landscape photographed with precision." },
      { title: "Drone Aerial", desc: "Location context, neighborhood, and site establishing shots." },
      { title: "Brand Films", desc: "Property films for premium listings, developer branding, and launches." },
      { title: "Portfolio Photography", desc: "Long-term portfolio photography for architecture and interior design firms." },
    ],
    faq: [
      {
        question: "How does real estate photography affect property sales?",
        answer: "Properties with professional photography sell faster and at higher prices. Studies show professionally photographed properties receive up to 118% more online views and sell 32% faster. For luxury properties, professional photography is not optional — it is the minimum expected by high-net-worth buyers.",
      },
    ],
    seoTitle: "Real Estate & Interior Architecture Photography — 3dotcreatives",
    seoDesc: "Property photography, interior architecture photography, and real estate brand films in Rajasthan, India.",
    ctaLabel: "Plan a property shoot",
    whatsappText: "Hi 3dotcreatives, I need property photography and possibly a brand film for my real estate project. Can we discuss?",
  },
  sports: {
    title: "Sports & Fitness",
    heroStatement: "Speed. Power. Dominance. Captured in a single frame.",
    subStatement: "Sports brands don't sell equipment. They sell the feeling of winning.",
    whySpecialist:
      "Sports photography and film requires specialized technical skills — high-speed capture, motion blur control, and the ability to direct athletes to express authentic peak performance. We also understand the platform: sports content lives on Instagram, YouTube, and broadcast — each requiring different production approaches.",
    deliverables: [
      { title: "Sports Photography", desc: "Athletes in motion, peak performance, authentic emotion." },
      { title: "Brand Campaigns", desc: "Campaign-level production for sports and fitness brands." },
      { title: "Product Photography", desc: "Equipment, apparel, and supplement photography." },
      { title: "Commercial Films", desc: "30–60 second commercials for broadcast and social media." },
    ],
    faq: [
      {
        question: "What camera equipment is used for sports photography?",
        answer: "Sports photography at 3dotcreatives uses high-speed cameras (Sony FX3 for video, Sony A9 III for stills) capable of 120fps burst rates, specialized sports lenses (70-200mm GM), and high-speed studio strobes for freeze-frame action shots.",
      },
    ],
    seoTitle: "Sports Photography & Brand Films — 3dotcreatives",
    seoDesc: "Sports photography, athlete brand campaigns, and fitness content production in India. High-speed photography and commercial films.",
    ctaLabel: "Book a sports shoot",
    whatsappText: "Hi 3dotcreatives, I'm looking to book a sports photography and brand film shoot for my brand. Let's discuss.",
  },
  food: {
    title: "Food & Beverage",
    heroStatement: "Make them taste it before they taste it.",
    subStatement: "Great food photography creates desire before the first visit.",
    whySpecialist:
      "Food photography is a highly specialized craft. Lighting temperature, steam control, styling, and timing are all critical. A bad food photograph destroys the perception of quality before a customer even walks through the door.",
    deliverables: [
      { title: "Restaurant Photography", desc: "Dishes, ambiance, and detail shots for menus and social media." },
      { title: "Product Photography", desc: "Packaged food and beverage product photography for retail and e-commerce." },
      { title: "Brand Films", desc: "Restaurant atmosphere films and beverage brand commercials." },
      { title: "Social Content", desc: "Consistent, high-quality Instagram content for restaurant brands." },
    ],
    faq: [
      {
        question: "How is food photography different from general product photography?",
        answer: "Food photography requires specialized knowledge of food styling, heat management (keeping food fresh during a shoot), specialized lighting to enhance texture and color, and often a dedicated food stylist. 3dotcreatives has experience shooting across restaurant categories — from fine dining to casual dining.",
      },
    ],
    seoTitle: "Food Photography & Restaurant Brand Films — 3dotcreatives",
    seoDesc: "Professional food photography and restaurant brand content production in Rajasthan, India.",
    ctaLabel: "Book a food shoot",
    whatsappText: "Hi 3dotcreatives, I need food photography and social content for my restaurant. I'd love to discuss a shoot package.",
  },
};

const VALID_INDUSTRIES = Object.keys(INDUSTRY_DATA);

export async function generateStaticParams() {
  return VALID_INDUSTRIES.map((industry) => ({ industry }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const data = INDUSTRY_DATA[industry];
  if (!data) return {};
  return buildMeta({
    title: data.seoTitle,
    description: data.seoDesc,
    path: `/industries/${industry}`,
  });
}

export default async function IndustryWorldPage({ params }: Props) {
  const { industry } = await params;
  const data = INDUSTRY_DATA[industry];
  if (!data) notFound();

  const universe = UNIVERSES[industry as UniverseType] || UNIVERSES.default;
  const projects = getProjectsByUniverse(industry);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(data.faq)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Industries", url: "/industries" },
              { name: data.title, url: `/industries/${industry}` },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section
        className="pt-40 pb-24 relative overflow-hidden"
        style={{ backgroundColor: universe.bg }}
        aria-labelledby={`industry-${industry}-heading`}
        data-universe={industry}
      >
        {/* Accent blob */}
        <div
          className="absolute -right-40 -top-40 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ backgroundColor: universe.accent }}
          aria-hidden="true"
        />

        <div className="container relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm" style={{ color: "var(--color-silver)" }}>
              <li><Link href="/" className="hover:opacity-60 transition-opacity">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/industries" className="hover:opacity-60 transition-opacity">Industries</Link></li>
              <li aria-hidden="true">/</li>
              <li style={{ color: universe.accent }}>{data.title}</li>
            </ol>
          </nav>

          <p
            className="text-label mb-4"
            style={{ color: universe.accent, letterSpacing: "0.14em" }}
          >
            {data.title} World
          </p>
          <h1
            id={`industry-${industry}-heading`}
            className="font-bold"
            style={{
              fontSize: "var(--text-h1)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
              maxWidth: "18ch",
            }}
          >
            {data.heroStatement}
          </h1>
          <p
            className="text-lead mt-4"
            style={{ color: "var(--color-slate)", maxWidth: "40ch" }}
          >
            {data.subStatement}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`https://wa.me/917296902012?text=${encodeURIComponent(data.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: universe.accent }}
            >
              {data.ctaLabel}
            </a>
            {projects.length > 0 && (
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm border transition-all duration-300"
                style={{
                  borderColor: `${universe.accent}40`,
                  color: universe.accent,
                }}
              >
                See our work
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Why Specialist */}
      <section className="py-20 bg-[var(--color-canvas)]" aria-labelledby="why-specialist-heading">
        <div className="container-sm">
          <p className="text-label text-[var(--color-silver)] mb-4" style={{ letterSpacing: "0.14em" }}>
            Why a specialist matters
          </p>
          <p
            id="why-specialist-heading"
            className="font-medium leading-relaxed"
            style={{ fontSize: "var(--text-lead)", color: "var(--color-slate)" }}
          >
            {data.whySpecialist}
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 bg-[var(--color-mist)]" aria-labelledby="deliverables-heading">
        <div className="container">
          <p className="text-label text-[var(--color-silver)] mb-4" style={{ letterSpacing: "0.14em" }}>
            What we deliver
          </p>
          <h2
            id="deliverables-heading"
            className="font-bold mb-12"
            style={{
              fontSize: "var(--text-h3)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-snug)",
            }}
          >
            Built for {data.title.toLowerCase()}.
            <br />
            <span style={{ color: "var(--color-slate)" }}>Not adapted from something else.</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.deliverables.map((d, i) => (
              <div
                key={d.title}
                className="p-6 rounded-2xl border"
                style={{
                  borderColor: "var(--color-ghost)",
                  backgroundColor: "var(--color-canvas)",
                }}
              >
                <span
                  className="text-xs font-mono font-bold mb-3 block"
                  style={{ color: universe.accent }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="font-semibold mb-2"
                  style={{
                    fontSize: "var(--text-h4)",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "var(--tracking-snug)",
                  }}
                >
                  {d.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-slate)" }}>
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects for this industry */}
      {projects.length > 0 && (
        <section id="work" className="py-20 bg-[var(--color-canvas)]" aria-labelledby="work-heading">
          <div className="container">
            <h2
              id="work-heading"
              className="font-bold mb-10"
              style={{
                fontSize: "var(--text-h3)",
                fontFamily: "var(--font-display)",
                letterSpacing: "var(--tracking-snug)",
              }}
            >
              Our {data.title} Work
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/vault/${p.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-[#111]"
                  style={{ aspectRatio: "4/3" }}
                  aria-label={`${p.title} — ${p.client}`}
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105 flex items-end"
                    style={{ backgroundImage: `url(${p.heroImage})` }}
                  >
                    <div
                      className="w-full p-5"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)" }}
                    >
                      <p className="text-white/50 text-xs mb-1">{p.client} · {p.timeline}</p>
                      <p className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-display)" }}>{p.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ (GEO optimized) */}
      <section className="py-20 bg-[var(--color-mist)]" aria-labelledby="faq-heading">
        <div className="container-sm">
          <p className="text-label text-[var(--color-silver)] mb-4" style={{ letterSpacing: "0.14em" }}>
            Frequently Asked
          </p>
          <h2
            id="faq-heading"
            className="font-bold mb-12"
            style={{
              fontSize: "var(--text-h3)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-snug)",
            }}
          >
            Questions we get from
            <br />
            {data.title.toLowerCase()} brands.
          </h2>

          <div className="space-y-6">
            {data.faq.map((f) => (
              <details
                key={f.question}
                className="group border-b pb-6"
                style={{ borderColor: "var(--color-ghost)" }}
              >
                <summary className="cursor-pointer flex items-start justify-between gap-4 list-none">
                  <h3
                    className="font-semibold"
                    style={{
                      fontSize: "var(--text-h4)",
                      fontFamily: "var(--font-display)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {f.question}
                  </h3>
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-sm transition-transform group-open:rotate-45"
                    style={{ borderColor: "var(--color-ghost)" }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--color-slate)" }}>
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 text-center"
        style={{ backgroundColor: universe.bg }}
        aria-label="Contact CTA"
      >
        <div className="container">
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: "var(--text-h2)",
              fontFamily: "var(--font-display)",
              letterSpacing: "var(--tracking-tight)",
              lineHeight: 1.0,
            }}
          >
            Ready to build your
            <br />
            {data.title.toLowerCase()} visual identity?
          </h2>
          <p className="text-lead mb-8" style={{ color: "var(--color-slate)" }}>
            Let's talk. No pressure. Just strategy.
          </p>
          <a
            href={`https://wa.me/917296902012?text=${encodeURIComponent(data.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{
              backgroundColor: universe.accent,
              boxShadow: `0 0 40px ${universe.accent}30`,
            }}
          >
            {data.ctaLabel} →
          </a>
        </div>
      </section>
    </>
  );
}
