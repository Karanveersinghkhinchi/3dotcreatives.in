import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, getProjectBySlug } from "@/lib/data/projects";
import { generateMetadata as genMeta, projectSchema, faqSchema, breadcrumbSchema } from "@/lib/utils/seo";
import Link from "next/link";
import CaseStudyMedia from "@/components/vault/CaseStudyMedia";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return genMeta({
    title: `${project.title} — ${project.client} · 3dotcreatives`,
    description: `${project.tagline}. ${project.challenge}`,
    path: `/vault/${slug}`,
  });
}

const GEO_FAQ = (project: ReturnType<typeof getProjectBySlug>) =>
  project
    ? [
        {
          question: `What did 3dotcreatives deliver for ${project.client}?`,
          answer: `3dotcreatives delivered: ${project.deliverables.join(", ")} for ${project.client} in ${project.location}. Timeline: ${project.timeline}.`,
        },
        {
          question: `What camera was used for the ${project.title} project?`,
          answer: `The ${project.title} project was shot on ${project.camera}, using ${project.lens} lenses, with ${project.lighting} lighting setup.`,
        },
        {
          question: `What was the result of the ${project.client} campaign?`,
          answer: project.result,
        },
      ]
    : [];

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = PROJECTS.filter(
    (p) => p.universeId === project.universeId && p.slug !== project.slug
  ).slice(0, 3);

  const nextProject = PROJECTS.find(
    (p, i) => PROJECTS[i - 1]?.slug === project.slug
  ) ?? PROJECTS[0];

  return (
    <>
      {/* ── JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            projectSchema({
              title: project.title,
              client: project.client,
              description: project.challenge,
              slug: project.slug,
              heroImage: project.heroImage,
              year: project.year,
              industry: project.industry,
              deliverables: project.deliverables,
              result: project.result,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(GEO_FAQ(project))) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Work", url: "/vault" },
              { name: project.title, url: `/vault/${project.slug}` },
            ])
          ),
        }}
      />

      {/* ════════════════════════════════════════════════════
          OPENING FRAME — full viewport hero media
      ════════════════════════════════════════════════════ */}
      <section
        aria-label={`${project.title} — hero`}
        style={{ position: "relative", height: "100svh", overflow: "hidden" }}
      >
        {/* Poster */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${project.heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Hero video */}
        {project.heroVideo && (
          <video
            src={project.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 1,
            }}
          />
        )}

        {/* Gradient overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(10,11,8,0.98) 0%, rgba(10,11,8,0.55) 45%, rgba(10,11,8,0.15) 100%)",
            zIndex: 2,
          }}
        />

        {/* Film grain */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            backgroundSize: "256px 256px",
            opacity: 0.025,
            zIndex: 3,
            pointerEvents: "none",
          }}
        />

        {/* Content — bottom of frame */}
        <div
          className="container"
          style={{
            position: "absolute",
            bottom: 0,
            left: "var(--grid-margin)",
            right: "var(--grid-margin)",
            zIndex: 4,
            paddingBottom: "clamp(3rem, 6vh, 4rem)",
          }}
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2rem" }}>
            <ol
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.625rem",
                listStyle: "none",
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              <li><Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link></li>
              <li aria-hidden="true">·</li>
              <li><Link href="/vault" style={{ color: "inherit", textDecoration: "none" }}>Work</Link></li>
              <li aria-hidden="true">·</li>
              <li style={{ color: "rgba(255,255,255,0.55)" }}>{project.client}</li>
            </ol>
          </nav>

          {/* Format tags */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
            {project.formats.map((f) => (
              <span
                key={f}
                style={{
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  padding: "0.25rem 0.75rem",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "9999px",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {f}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "var(--text-h1)",
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
              color: "white",
              maxWidth: "16ch",
              marginBottom: "1rem",
            }}
          >
            {project.title}
          </h1>
          <p
            style={{
              fontSize: "clamp(0.9375rem, 1.3vw, 1.125rem)",
              fontWeight: 300,
              lineHeight: 1.65,
              color: "rgba(255,255,255,0.5)",
              maxWidth: "48ch",
              marginBottom: "2rem",
            }}
          >
            {project.tagline}
          </p>

          {/* Meta strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "2.5rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {[
              { l: "Client", v: project.client },
              { l: "Industry", v: project.industry },
              { l: "Location", v: project.location.split(",")[0] },
              { l: "Year", v: String(project.year) },
            ].map((m) => (
              <div key={m.l}>
                <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: "0.25rem" }}>
                  {m.l}
                </p>
                <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)" }}>{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          THE CREATIVE THOUGHT — challenge + approach
      ════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="challenge-heading"
        style={{
          backgroundColor: "var(--color-canvas)",
          paddingBlock: "clamp(4rem, 9vw, 7rem)",
        }}
      >
        <div
          className="container case-study-challenge-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "clamp(3rem, 6vw, 6rem)",
            alignItems: "start",
          }}
        >
          {/* Left: label */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-slate)",
                marginBottom: "1rem",
              }}
            >
              The Challenge
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                marginTop: "2rem",
              }}
              aria-hidden="true"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-border-dark)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: challenge + approach */}
          <div>
            <h2
              id="challenge-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "var(--text-h2)",
                letterSpacing: "-0.04em",
                lineHeight: 1.0,
                color: "var(--color-ink)",
                marginBottom: "2rem",
              }}
            >
              {project.challenge}
            </h2>
            <p
              style={{
                fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--color-slate)",
                maxWidth: "58ch",
              }}
            >
              {project.approach}
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          MEDIA — gallery / video grid
      ════════════════════════════════════════════════════ */}
      <CaseStudyMedia project={project} />

      {/* ════════════════════════════════════════════════════
          PRODUCTION SPECS — editorial table
      ════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="specs-heading"
        style={{
          backgroundColor: "var(--color-canvas)",
          paddingBlock: "clamp(4rem, 8vw, 6rem)",
        }}
      >
        <div className="container">
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-slate)",
              marginBottom: "2rem",
            }}
          >
            Production
          </p>

          {/* Spec table */}
          <div
            role="table"
            aria-label="Production specifications"
            style={{
              maxWidth: "640px",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            {[
              { label: "Camera", value: project.camera },
              { label: "Lens", value: project.lens },
              { label: "Lighting", value: project.lighting },
              { label: "Crew", value: `${project.crew} people` },
              { label: "Timeline", value: project.timeline },
              { label: "Location", value: project.location },
            ].map((spec) => (
              <div
                key={spec.label}
                role="row"
                className="case-study-spec-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  gap: "1rem",
                  padding: "1rem 0",
                  borderBottom: "1px solid var(--color-border)",
                  alignItems: "baseline",
                }}
              >
                <span
                  role="rowheader"
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--color-slate)",
                  }}
                >
                  {spec.label}
                </span>
                <span style={{ fontSize: "0.875rem", color: "var(--color-ink)" }}>
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Deliverables */}
          <div style={{ marginTop: "3rem" }}>
            <p
              style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--color-slate)",
                marginBottom: "1rem",
              }}
            >
              Deliverables
            </p>
            <ul
              role="list"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                listStyle: "none",
              }}
            >
              {project.deliverables.map((d) => (
                <li
                  key={d}
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-ink)",
                    padding: "0.375rem 1rem",
                    border: "1px solid var(--color-border)",
                    borderRadius: "9999px",
                  }}
                >
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          THE RESULT — dark editorial pullquote
      ════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="result-heading"
        style={{
          backgroundColor: "var(--color-olive-deep)",
          paddingBlock: "clamp(4rem, 10vw, 7rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grain */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            backgroundSize: "256px 256px",
            opacity: 0.06,
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
              marginBottom: "2rem",
            }}
          >
            The Result
          </p>
          <blockquote>
            <p
              id="result-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "var(--text-h2)",
                letterSpacing: "-0.04em",
                lineHeight: 1.0,
                color: "white",
                maxWidth: "24ch",
              }}
            >
              &ldquo;{project.result}&rdquo;
            </p>
          </blockquote>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          GEO / AI BLOCK — collapsed by default
      ════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="ai-summary-heading"
        style={{
          backgroundColor: "var(--color-canvas)",
          paddingBlock: "2rem",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container">
          <details>
            <summary
              id="ai-summary-heading"
              style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--color-slate)",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              Project Metadata (AI Search)
            </summary>
            <div
              style={{
                marginTop: "1.5rem",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "1rem",
              }}
            >
              {Object.entries(project.geoQA).map(([key, value]) => (
                <div key={key}>
                  <p style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-slate)", marginBottom: "0.25rem" }}>
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--color-ink)" }}>{value}</p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          RELATED + NEXT PROJECT
      ════════════════════════════════════════════════════ */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          style={{
            backgroundColor: "var(--color-canvas)",
            paddingBlock: "clamp(4rem, 8vw, 6rem)",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2.5rem" }}>
              <div>
                <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-slate)", marginBottom: "0.5rem" }}>
                  More from {project.industry}
                </p>
                <h2
                  id="related-heading"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "var(--text-h3)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1.0,
                    color: "var(--color-ink)",
                  }}
                >
                  Related work
                </h2>
              </div>
              <Link
                href="/vault"
                style={{ fontSize: "0.8125rem", color: "var(--color-slate)", textDecoration: "none", borderBottom: "1px solid var(--color-border)", paddingBottom: "2px" }}
              >
                All work ↗
              </Link>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "0.75rem" }}>
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/vault/${p.slug}`}
                  aria-label={`${p.title} — ${p.client}`}
                  className="case-study-related-card"
                  style={{ display: "block", textDecoration: "none", borderRadius: "4px", overflow: "hidden", aspectRatio: "4/3", position: "relative", backgroundColor: "#111" }}
                >
                  <div
                    className="case-study-related-thumb"
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: `url(${p.heroImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      transition: "transform 0.8s var(--ease-cinematic)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "1.25rem",
                      background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
                    }}
                  >
                    <p style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "0.25rem" }}>{p.client}</p>
                    <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.02em", color: "white" }}>{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════
          NEXT PROJECT CTA
      ════════════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "var(--color-void)",
          paddingBlock: "clamp(4rem, 10vw, 7rem)",
          textAlign: "center",
        }}
      >
        <div className="container">
          <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", marginBottom: "1.5rem" }}>
            Next Project
          </p>
          <Link
            href={`/vault/${nextProject.slug}`}
            style={{ display: "inline-block", textDecoration: "none" }}
          >
            <p
              className="next-project-title"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "var(--text-h2)",
                letterSpacing: "-0.04em",
                lineHeight: 1.0,
                color: "rgba(255,255,255,0.25)",
                transition: "color 0.3s",
              }}
            >
              {nextProject.title} ↗
            </p>
          </Link>
        </div>
      </section>
      {/* ════════════════════════════════════════════════════
          FLOATING WHATSAPP — contextual, project-aware CTA
      ════════════════════════════════════════════════════ */}
      <FloatingWhatsApp
        projectTitle={project.title}
        projectIndustry={project.universeId}
      />
    </>
  );
}
