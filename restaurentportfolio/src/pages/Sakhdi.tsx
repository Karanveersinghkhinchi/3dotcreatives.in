import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import Reveal from '@/components/common/Reveal';
import { ik, VIDEOS } from '@/lib/cdn';

/**
 * Sakhdi — Restaurant near Shreenathji temple, Rajasthan.
 * No static images available — built entirely from 4 real Cloudinary videos.
 * Tone: warm, family-friendly, spiritual location, neighbourhood pride.
 */
export default function Sakhdi() {
  usePageMeta({
    title: 'Sakhdi — Visual Work · 3dotcreatives',
    description:
      'Visual content for Sakhdi — a restaurant near Shreenathji temple, Rajasthan. Atmosphere reels, social content and family moments.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });

  const pageRef = useRevealChildren<HTMLDivElement>();

  return (
    <div ref={pageRef} className="page-sakhdi">

      {/* ══════════════════════════════════════════════════
          HERO — Video 1: main atmosphere reel, full bleed
      ══════════════════════════════════════════════════ */}
      <section className="cs-hero" aria-label="Sakhdi restaurant — visual work">
        <video
          className="cs-hero__video"
          src={VIDEOS.sakhdiReel1}
          autoPlay muted loop playsInline preload="auto"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
          }}
        />
        <div className="cs-hero__overlay" aria-hidden="true" />
        <div className="cs-hero__content">
          <span className="cs-hero__eyebrow">SAKHDI · NEAR SHREENATHJI TEMPLE · RAJASTHAN</span>
          <h1 className="cs-hero__title">
            A restaurant where the<br />
            <em>place itself</em> is the feeling.
          </h1>
          <p className="cs-hero__sub">
            Visual content for a restaurant set in one of Rajasthan's most sacred neighbourhoods.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          THE RESTAURANT — Context + Video 2
      ══════════════════════════════════════════════════ */}
      <section className="cs-section" aria-label="About Sakhdi">
        <div className="cs-container">
          <div className="cs-split cs-split--5-7">
            <div>
              <Reveal><span className="cs-eyebrow">THE RESTAURANT</span></Reveal>
              <Reveal delay={1}>
                <h2 className="cs-h2">Right next to Shreenathji.</h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="cs-body">
                  Sakhdi sits near one of Rajasthan's most visited temples. Their guests aren't just
                  diners — they're families, pilgrims and visitors who want a meal that feels as
                  warm as the place around them.
                </p>
                <p className="cs-body" style={{ marginTop: 16 }}>
                  Our brief: create content that captures the warmth, the food and the people —
                  content that makes someone say "let's eat there when we visit."
                </p>
              </Reveal>
            </div>

            {/* Video 2 — second reel, 9:16 natural */}
            <Reveal isImage>
              <div className="cs-image cs-image--9-16" style={{ maxWidth: 360, margin: '0 auto' }}>
                <video
                  src={VIDEOS.sakhdiReel2}
                  autoPlay muted loop playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          THE ATMOSPHERE — Dark section + Video 3
      ══════════════════════════════════════════════════ */}
      <section className="cs-section cs-section--dark" aria-label="Sakhdi atmosphere">
        <div className="cs-container">
          <div className="cs-split cs-split--7-5">

            {/* Video 3 — full-height atmosphere */}
            <Reveal isImage>
              <div className="cs-image cs-image--9-16" style={{ maxWidth: 400, margin: '0 auto' }}>
                <video
                  src={VIDEOS.sakhdiReel3}
                  autoPlay muted loop playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </Reveal>

            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE ATMOSPHERE</span></Reveal>
              <Reveal delay={1}>
                <h2 className="cs-h2 cs-h2--ivory cs-h2--italic">
                  Warm space.<br />Real people.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="cs-body cs-body--ivory">
                  Restaurant content often focuses only on the food. For Sakhdi, the space and the
                  people inside it are just as much the story. This reel captures that — the
                  texture of an evening meal, not just a menu item.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          THE FAMILY MOMENT — Full-screen cinematic
          Video 4: kids/family — rotate to portrait, shown beautifully
      ══════════════════════════════════════════════════ */}
      <section
        className="cs-section cs-section--warm"
        aria-label="Family moment at Sakhdi"
      >
        <div className="cs-container">
          <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE MOMENT</span></Reveal>
          <Reveal delay={1}>
            <h2 className="cs-h2 cs-h2--ivory" style={{ marginBottom: 48 }}>
              The real reason people come back.
            </h2>
          </Reveal>

          {/* Kids video — displayed in a styled portrait frame */}
          <Reveal isImage>
            <div
              style={{
                position: 'relative',
                maxWidth: 480,
                margin: '0 auto',
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 32px 80px rgba(0,0,0,0.45)',
              }}
            >
              {/* 90° rotation preserved with a wrapper that respects aspect ratio */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '9/16',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#0E0C0A',
                }}
              >
                <video
                  src={VIDEOS.sakhdiKids}
                  autoPlay muted loop playsInline
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    /* The video was shot at 90° — rotate so it displays correctly */
                    transform: 'rotate(90deg) scale(1.78)',
                    transformOrigin: 'center center',
                  }}
                />
              </div>

              {/* Overlay label */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: 20,
                  right: 20,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 7,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(244,241,235,0.55)',
                    background: 'rgba(17,16,9,0.6)',
                    padding: '4px 10px',
                    borderRadius: 2,
                  }}
                >
                  SAKHDI — FAMILY MOMENT
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <p
              className="cs-body cs-body--ivory"
              style={{ marginTop: 40, textAlign: 'center', margin: '40px auto 0', maxWidth: '48ch' }}
            >
              Children at the table. Families together. This is the moment that makes a restaurant
              worth visiting — and worth remembering. We capture it because it's real.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          ALL 4 REELS — Side by side showcase
      ══════════════════════════════════════════════════ */}
      <section className="cs-section" aria-label="All Sakhdi reels">
        <div className="cs-container">
          <Reveal><span className="cs-eyebrow">ALL THE WORK</span></Reveal>
          <Reveal delay={1}>
            <h2 className="cs-h2" style={{ marginBottom: 48 }}>
              Four reels.<br /><em>One restaurant story.</em>
            </h2>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 10,
            }}
          >
            {[
              { src: VIDEOS.sakhdiReel1, label: 'ATMOSPHERE 01' },
              { src: VIDEOS.sakhdiReel2, label: 'ATMOSPHERE 02' },
              { src: VIDEOS.sakhdiReel3, label: 'RESTAURANT REEL' },
              { src: VIDEOS.sakhdiKids, label: 'FAMILY MOMENT', rotate: true },
            ].map((item, i) => (
              <Reveal key={i} isImage delay={(i + 1) as 1 | 2 | 3 | 4}>

                <div className="cs-image cs-image--9-16" style={{ position: 'relative', overflow: 'hidden' }}>
                  <video
                    src={item.src}
                    autoPlay muted loop playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      ...(item.rotate
                        ? { transform: 'rotate(90deg) scale(1.78)', transformOrigin: 'center center' }
                        : {}),
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 7,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(244,241,235,0.5)',
                      background: 'rgba(17,16,9,0.55)',
                      padding: '3px 8px',
                      borderRadius: 2,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CLOSING CTA — Wine section
      ══════════════════════════════════════════════════ */}
      <section className="cs-section cs-section--wine" aria-label="Start a project">
        <div className="cs-container cs-container--narrow" style={{ textAlign: 'center' }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">YOUR RESTAURANT</span></Reveal>
          <Reveal delay={1}>
            <h2 className="cs-h2 cs-h2--ivory">
              Your restaurant has a story.<br />
              Let's make it visible.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p
              className="cs-body cs-body--ivory"
              style={{ textAlign: 'center', margin: '24px auto', maxWidth: '46ch' }}
            >
              Sakhdi didn't need fabricated content — it just needed to be seen properly. If you
              have a restaurant with character, we'll show it.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <Link
              to="/contact"
              className="underline-cta underline-cta--ivory"
              style={{ display: 'inline-block', marginTop: 16 }}
            >
              Start your restaurant project →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          NEXT CASE STUDY
      ══════════════════════════════════════════════════ */}
      <div className="cs-next">
        <div>
          <p className="cs-next__label">NEXT CASE STUDY</p>
          <Link
            to="/work/2-lakh-one-day"
            className="cs-next__title"
            style={{ textDecoration: 'none', display: 'block' }}
          >
            ₹2,00,000 in one day
          </Link>
          <Link
            to="/work/2-lakh-one-day"
            className="cs-next__arrow"
            style={{ textDecoration: 'none', display: 'inline-block', marginTop: 8 }}
          >
            → The ShakePlus influencer campaign
          </Link>
        </div>
        <div style={{ width: 200, height: 112, overflow: 'hidden', borderRadius: 2 }}>
          <video
            src={VIDEOS.sakhdiReel1}
            autoPlay muted loop playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

    </div>
  );
}
