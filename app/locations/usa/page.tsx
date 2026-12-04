import { generateMetadata } from "@/lib/utils/seo";

export const metadata = generateMetadata({
  title: "Brand Film Production for US Brands — 3dotcreatives",
  description: "Cinematic brand films and commercial photography for US brands. Produced in India at world-class quality. Sony FX3 cinema standard. Available for US projects.",
  path: "/locations/usa",
});

export default function USALocationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "3dotcreatives",
    "image": "https://www.3dotcreatives.in/og/default.jpg",
    "description": "Cinematic brand films and commercial photography for US brands. Produced in India at world-class quality. Sony FX3 cinema standard. Available for US projects.",
    "areaServed": ["United States", "USA", "North America"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        {/* Hero */}
        <section style={{ height: "100svh", background: "var(--color-void)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "var(--grid-margin)" }}>
          <h1 style={{ fontFamily: "var(--font-display)", color: "white", fontSize: "clamp(32px,5vw,72px)", fontStyle: "italic", marginBottom: "var(--sp-4)", lineHeight: 1.1 }}>
            Cinematic brand films for America's most ambitious brands.
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255, 255, 255, 0.55)", fontSize: "clamp(15px,1.5vw,20px)", marginBottom: "var(--sp-6)", maxWidth: "600px" }}>
            Produced in India. Delivered to the world.
          </p>
          <div style={{ display: "flex", gap: "var(--sp-4)", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="https://wa.me/917340045580" style={{ background: "white", color: "var(--color-void)", padding: "var(--sp-3) var(--sp-6)", borderRadius: "var(--r-full)", textDecoration: "none", fontFamily: "var(--font-body)", fontWeight: "var(--weight-medium)" }}>WhatsApp Us</a>
            <a href="mailto:hello@3dotcreatives.in" style={{ background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.3)", padding: "var(--sp-3) var(--sp-6)", borderRadius: "var(--r-full)", textDecoration: "none", fontFamily: "var(--font-body)", fontWeight: "var(--weight-medium)" }}>Email Us</a>
          </div>
        </section>

        {/* Stats strip */}
        <section style={{ background: "var(--color-canvas)", padding: "var(--sp-6) var(--grid-margin)", borderBottom: "1px solid var(--color-border)" }}>
          <ul style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--sp-4)", listStyle: "none", padding: 0, margin: 0, fontFamily: "var(--font-body)", color: "var(--color-ink)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>
            <li>22+ Brands across GCC</li>
            <li>Sony FX3 Cinema</li>
            <li>Nathdwara → USA</li>
            <li>Available Year-Round</li>
          </ul>
        </section>

        {/* Why us */}
        <section style={{ background: "var(--color-canvas)", padding: "var(--sp-9) var(--grid-margin)", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "var(--sp-6)", alignItems: "start" }}>
          <h2 style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "var(--tracking-wider)", color: "var(--color-text-muted)", margin: 0 }}>Why us</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-5)", fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", color: "var(--color-ink)", lineHeight: 1.3 }}>
            <p style={{ margin: 0 }}>Why international production gives US brands better ROI. We provide cinema-grade output at a fraction of the local cost, directly out of India.</p>
            <p style={{ margin: 0 }}>Having worked across multiple industries from luxury hospitality to high-end real estate, we know how to tailor the visual language for your sector.</p>
            <p style={{ margin: 0 }}>We bring cinema-grade quality to every project. Using top-tier equipment like the Sony FX3, your brand films will look ready for the big screen.</p>
          </div>
        </section>

        {/* Services */}
        <section style={{ background: "var(--color-surface)", padding: "var(--sp-9) var(--grid-margin)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--sp-4)" }}>
            {[{ title: "Brand Films", desc: "Cinematic narratives that define your brand.", price: "$1,800" }, { title: "Commercial Photography", desc: "High-end imagery for campaigns and lookbooks.", price: "$600" }, { title: "Drone Cinematography", desc: "Breathtaking aerial perspectives.", price: "$400" }, { title: "Social Content", desc: "Engaging short-form video for modern platforms.", price: "$500" }].map((service, i) => (
              <div key={i} style={{ background: "var(--color-canvas)", padding: "var(--sp-6)", borderRadius: "var(--r-md)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h4)", margin: "0 0 var(--sp-2) 0", color: "var(--color-ink)" }}>{service.title}</h3>
                <p style={{ fontFamily: "var(--font-body)", color: "var(--color-text-muted)", margin: "0 0 var(--sp-6) 0", fontSize: "var(--text-sm)" }}>{service.desc}</p>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-xs)", color: "var(--color-ink)", fontWeight: "var(--weight-semi)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>From {service.price}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Industries */}
        <section style={{ background: "var(--color-canvas)", padding: "var(--sp-6) var(--grid-margin)", textAlign: "center" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--sp-2)" }}>
            {["Hospitality", "Luxury Retail", "Fashion", "F&B", "Real Estate", "Events"].map((industry, i) => (
              <span key={i} style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", padding: "var(--sp-2) var(--sp-4)", border: "1px solid var(--color-border)", borderRadius: "var(--r-full)", color: "var(--color-ink)" }}>{industry}</span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "var(--color-olive-deep)", padding: "var(--sp-10) var(--grid-margin)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", color: "var(--color-canvas)", margin: "0 0 var(--sp-6) 0" }}>Let's make something for your US audience.</h2>
          <div style={{ display: "flex", gap: "var(--sp-4)", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="https://wa.me/917340045580" style={{ background: "var(--color-canvas)", color: "var(--color-olive-deep)", padding: "var(--sp-3) var(--sp-6)", borderRadius: "var(--r-full)", textDecoration: "none", fontFamily: "var(--font-body)", fontWeight: "var(--weight-medium)" }}>Start a project</a>
          </div>
        </section>

        {/* Hidden SEO */}
        <p style={{ position: "absolute", left: "-9999px" }}>
          New York, Los Angeles, Miami, Chicago, brand film production USA, luxury brand video America.
        </p>
      </main>
    </>
  );
}
