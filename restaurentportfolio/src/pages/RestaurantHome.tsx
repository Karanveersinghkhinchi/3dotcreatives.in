import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import VideoPlayer from '@/components/media/VideoPlayer';
import Reveal from '@/components/common/Reveal';
import ClientLogos from '@/components/editorial/ClientLogos';

import AnnotatedHero from '@/components/hero/AnnotatedHero';
import { ik, cldImg } from '@/lib/cdn';

export default function RestaurantHome() {
  usePageMeta({
    title: 'Restaurant & Hospitality — 3dotcreatives',
    description: 'Visual content and marketing systems for restaurants, cafés and hospitality brands in Rajasthan.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });

  const pageRef = useRevealChildren<HTMLDivElement>();

  return (
    <div ref={pageRef}>
      <AnnotatedHero
        eyebrow="RESTAURANT · HOSPITALITY"
        headlineParts={[
          { text: 'Restaurants that look as ' },
          { text: 'good', italic: true },
          { text: ' as they taste.' },
        ]}
        cta={{ label: 'Explore the work →', href: '/work/shakeplus' }}
        ctaSecondary={{ label: 'Start a restaurant project →', href: '/contact' }}
        media={{
          type: 'video',
          src: 'https://ik.imagekit.io/h6dbnznrl/SHAKE%20PLUS%20001.mp4',
          poster: ik('DSC03945.JPG', { w: 1600, q: 80 }),
          alt: 'Shake Plus restaurant film',
        }}
      />

      <ClientLogos variant="light" label="WORKING WITH" />


      {/* ── Selected Work ─────────────────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto' }}>
          <Reveal><span className="eyebrow">SELECTED WORK</span></Reveal>
          <Reveal delay={1}><h2 className="display-title" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 60 }}>Two clients. One standard.</h2></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              { name: 'Shake Plus', loc: 'Nathdwara · Kankroli', href: '/work/shakeplus', src: ik('DSC03945.JPG', { w: 1600, q: 85 }) },
              { name: 'Sakhdi', loc: 'Rajasthan', href: '/work/sakhdi', src: cldImg('shakdi_new_004', { w: 1400, q: 85 }) },
            ].map((p) => (
              <Reveal key={p.name} isImage>
                <Link to={p.href} style={{ display: 'block', position: 'relative', overflow: 'hidden', height: '60vh' }}>
                  <img src={p.src} alt={p.name} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
                    onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')} />
                  <div style={{ position: 'absolute', bottom: 40, left: 40 }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(244,241,235,0.50)', marginBottom: 8 }}>{p.loc}</span>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#F4F1EB', lineHeight: 1 }}>{p.name}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ₹2L Proof ────────────────────────────────────── */}
      <section style={{ background: '#161412', padding: '160px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal><span className="eyebrow eyebrow--brass">THE PROOF</span></Reveal>
          <Reveal delay={1}><span className="display-title display-title--brass" style={{ display: 'block', fontSize: 'clamp(6rem,12vw,10rem)', lineHeight: 0.9, letterSpacing: '-0.04em' }}>₹2,00,000</span></Reveal>
          <Reveal delay={2}><span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(244,241,235,0.28)', marginTop: 12, marginBottom: 40 }}>APPROXIMATELY IN ONE DAY</span></Reveal>
          <div style={{ width: 40, height: 1, background: '#C4954A', margin: '0 auto 40px' }} />
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.72, color: 'rgba(244,241,235,0.55)', marginBottom: 32 }}>One influencer campaign. One verified result. We don't claim more than we can prove.</p></Reveal>
          <Reveal delay={3}><Link to="/work/2-lakh-one-day" className="underline-cta underline-cta--ivory">See how it happened →</Link></Reveal>
        </div>
      </section>

      {/* ── Content System Preview ───────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto' }}>
          <Reveal><span className="eyebrow">THE CONTENT SYSTEM</span></Reveal>
          <Reveal delay={1}><h2 className="display-title" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 48 }}>Six categories, one visual system.</h2></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 48 }}>
            {[
              { src: ik('20.jpg', { w: 400, ar: '4-3', q: 85 }), label: 'Food Photography' },
              { src: ik('DSC03945.JPG', { w: 400, ar: '4-3', q: 85 }), label: 'Ambience' },
              { src: ik('1.webp', { w: 400, ar: '4-3', q: 85 }), label: 'Social Content' },
              { src: ik('17.jpg', { w: 400, ar: '4-3', q: 85 }), label: 'Service' },
            ].map((c) => (
              <Reveal key={c.label} isImage>
                <div>
                  <img src={c.src} alt={c.label} loading="lazy" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
                  <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginTop: 8 }}>{c.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Link to="/capabilities" className="underline-cta">See all capabilities →</Link>
        </div>
      </section>

      <ClientLogos variant="dark" label="CLIENTS" />


      {/* ── Final CTA ─────────────────────────────────────── */}
      <section style={{ background: '#4E1F28', padding: '160px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal><h2 className="display-title display-title--ivory" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 20 }}>Your restaurant already<br />has a story.</h2></Reveal>
          <Reveal delay={1}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'rgba(244,241,235,0.55)', marginBottom: 40 }}>We document it, distribute it, and make sure the right people see it.</p></Reveal>
          <Reveal delay={2}><Link to="/contact" className="underline-cta underline-cta--ivory">Start a restaurant project →</Link></Reveal>
        </div>
      </section>
    </div>
  );
}
