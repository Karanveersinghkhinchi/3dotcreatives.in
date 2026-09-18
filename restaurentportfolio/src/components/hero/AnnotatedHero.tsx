import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AnnotationPoint {
  id: string;        // e.g. '[01]'
  label: string;     // short caption
  position: {
    angle: number;   // degrees (0=top, 90=right, 180=bottom, 270=left)
    radius?: number; // % of oval radius offset for label placement
  };
}

interface AnnotatedHeroProps {
  eyebrow?: string;
  headlineParts: { text: string; italic?: boolean }[]; // splits headline for italic accent
  cta: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  annotations?: AnnotationPoint[];
  media: {
    type: 'video' | 'image';
    src: string;
    poster?: string;
    alt: string;
  };
}

const DEFAULT_ANNOTATIONS: AnnotationPoint[] = [
  { id: '[01]', label: 'Food & Product', position: { angle: 315 } },
  { id: '[02]', label: 'Ambience', position: { angle: 45 } },
  { id: '[03]', label: 'Campaigns', position: { angle: 135 } },
  { id: '[04]', label: 'Content Systems', position: { angle: 225 } },
];

/**
 * AnnotatedHero — the signature editorial component.
 * Left: SVG hairline oval/circle with numbered annotation points + display headline + CTA
 * Right: Full-bleed video or image
 *
 * SVG oval draws itself with stroke-dashoffset animation.
 * Annotation points fade in staggered after the oval draws.
 */
export default function AnnotatedHero({
  eyebrow = 'RESTAURANT · HOSPITALITY',
  headlineParts,
  cta,
  ctaSecondary,
  annotations = DEFAULT_ANNOTATIONS,
  media,
}: AnnotatedHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ovalRef = useRef<SVGEllipseElement>(null);
  const annotationsRef = useRef<HTMLDivElement>(null);

  // Oval dimensions
  const rx = 240;
  const ry = 200;
  const cx = 280;
  const cy = 260;
  const circumference = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);

  // Trigger animations when hero is visible
  useEffect(() => {
    const oval = ovalRef.current;
    if (!oval) return;
    oval.style.strokeDasharray = `${circumference}`;
    oval.style.strokeDashoffset = `${circumference}`;

    const timer = setTimeout(() => {
      oval.style.transition = `stroke-dashoffset 1.4s cubic-bezier(0.45,0,0.55,1)`;
      oval.style.strokeDashoffset = '0';

      // After oval draws, show annotations
      setTimeout(() => {
        const points = annotationsRef.current?.querySelectorAll('.annotation-point');
        points?.forEach((pt, i) => {
          setTimeout(() => {
            (pt as HTMLElement).style.opacity = '1';
            (pt as HTMLElement).style.transform = 'scale(1)';
          }, i * 150);
        });
      }, 900);
    }, 600);

    return () => clearTimeout(timer);
  }, [circumference]);

  // Calculate annotation positions on oval
  const getAnnotationPosition = (angle: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    const x = cx + rx * Math.cos(rad);
    const y = cy + ry * Math.sin(rad);
    return { x, y };
  };

  return (
    <section
      ref={sectionRef}
      className="annotated-hero"
      aria-label="Hero section"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '100dvh',
        background: '#F4F1EB',
        overflow: 'hidden',
      }}
    >
      {/* ── LEFT: Text + Oval ────────────────────────── */}
      <div
        className="annotated-hero__left"
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'clamp(80px, 8vw, 120px) clamp(40px, 5vw, 80px)',
          zIndex: 1,
        }}
      >
        {/* SVG Oval with annotations */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 560 520"
            style={{ width: '100%', maxWidth: 560, opacity: 0.8 }}
            aria-hidden="true"
          >
            {/* Hairline oval */}
            <ellipse
              ref={ovalRef}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="none"
              stroke="#C4954A"
              strokeWidth="0.8"
            />

            {/* Annotation tick marks */}
            {annotations.map((ann) => {
              const { x, y } = getAnnotationPosition(ann.position.angle);
              return (
                <circle
                  key={ann.id}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#C4954A"
                  opacity="0.6"
                />
              );
            })}
          </svg>

          {/* Annotation labels (HTML overlay for better typography) */}
          <div
            ref={annotationsRef}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {annotations.map((ann) => {
              const { x, y } = getAnnotationPosition(ann.position.angle);
              // Convert SVG coords to %, centering around 560x520 viewBox
              const pctX = (x / 560) * 100;
              const pctY = (y / 520) * 100;

              // Determine text-align based on position
              const isRight = ann.position.angle > 45 && ann.position.angle < 225;
              const isBottom = ann.position.angle > 90 && ann.position.angle < 270;

              return (
                <div
                  key={ann.id}
                  className="annotation-point"
                  style={{
                    position: 'absolute',
                    left: `${pctX}%`,
                    top: `${pctY}%`,
                    transform: 'scale(0.8)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                    textAlign: isRight ? 'left' : 'right',
                    pointerEvents: 'none',
                  }}
                >
                  <span style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '8px',
                    letterSpacing: '0.12em',
                    color: 'rgba(196,149,74,0.8)',
                    marginBottom: '2px',
                  }}>
                    {ann.id}
                  </span>
                  <span style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '8px',
                    letterSpacing: '0.1em',
                    color: 'rgba(26,23,20,0.45)',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}>
                    {ann.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          {eyebrow && (
            <span
              className="eyebrow"
              style={{
                opacity: 0,
                animation: 'fadeUp 0.6s ease 0.3s forwards',
              }}
            >
              {eyebrow}
            </span>
          )}

          <h1
            className="display-title"
            style={{
              fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)',
              marginBottom: '32px',
              opacity: 0,
              animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.5s forwards',
            }}
          >
            {headlineParts.map((part, i) =>
              part.italic ? (
                <em key={i} style={{ fontStyle: 'italic', display: 'inline' }}>{part.text}</em>
              ) : (
                <span key={i}>{part.text}</span>
              )
            )}
          </h1>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              opacity: 0,
              animation: 'fadeUp 0.6s ease 0.8s forwards',
            }}
          >
            <Link to={cta.href} className="underline-cta">
              {cta.label}
            </Link>
            {ctaSecondary && (
              <Link to={ctaSecondary.href} className="underline-cta" style={{ opacity: 0.55 }}>
                {ctaSecondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ── RIGHT: Full-bleed Media ───────────────────── */}
      <div
        className="annotated-hero__right"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '100dvh' }}
      >
        {media.type === 'video' ? (
          <video
            src={media.src}
            poster={media.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={media.alt}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 35%',
            }}
          />
        ) : (
          <img
            src={media.src}
            alt={media.alt}
            loading="eager"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 35%',
            }}
          />
        )}
        {/* Subtle gradient overlay on right edge */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(244,241,235,0.12) 0%, transparent 20%)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 1024px) {
          .annotated-hero {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .annotated-hero__right {
            min-height: 60vw !important;
            min-height: 50dvh !important;
          }
          .annotated-hero__left {
            min-height: auto !important;
          }
        }
        @media (max-width: 767px) {
          .annotated-hero__right {
            min-height: 70vw !important;
          }
        }
      `}</style>
    </section>
  );
}
