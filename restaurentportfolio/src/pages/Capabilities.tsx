import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import VideoPlayer from '@/components/media/VideoPlayer';
import Reveal from '@/components/common/Reveal';
import { ik } from '@/lib/cdn';
import { services, processSteps } from '@/data/services';
import { contact } from '@/data/navigation';

export default function Capabilities() {
  usePageMeta({
    title: 'Capabilities — 3dotcreatives · Hospitality Creative Studio',
    description: 'Restaurant photography, food films, influencer campaigns, social content systems, and growth strategy for hospitality businesses.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });
  const pageRef = useRevealChildren<HTMLDivElement>();

  const darkRows = new Set([1, 3]); // 0-indexed

  return (
    <div ref={pageRef}>
      {/* ── HERO ────────────────────────────────────────────── */}
      <section style={{ background: '#F4F1EB', display: 'grid', gridTemplateColumns: '5fr 7fr', minHeight: '80vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'calc(64px + 120px) 80px 80px' }}>
          <Reveal><span className="eyebrow">CAPABILITIES</span></Reveal>
          <Reveal delay={1}><h1 className="display-title" style={{ fontSize: 'clamp(2.5rem,4.5vw,4.25rem)', marginBottom: 24 }}>What we do,<br />grouped by what<br />you actually need.</h1></Reveal>
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: '#7A6E62', lineHeight: 1.72, maxWidth: '44ch' }}>Five service areas. All oriented around one objective: making your restaurant look worth visiting.</p></Reveal>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={ik('DSC03945.JPG', { w: 1200, q: 85 })} alt="Restaurant photography" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </section>

      {/* ── SERVICE ROWS ────────────────────────────────────── */}
      {services.map((svc, i) => {
        const isDark = darkRows.has(i);
        return (
          <section key={svc.number} style={{ background: isDark ? '#161412' : '#F9F6F0', padding: '120px 80px', position: 'relative', overflow: 'hidden' }}>
            {/* Decorative number */}
            <span aria-hidden="true" style={{ position: 'absolute', top: 40, right: 80, fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '12rem', lineHeight: 1, color: isDark ? 'rgba(196,149,74,0.06)' : 'rgba(26,23,20,0.04)', pointerEvents: 'none', userSelect: 'none' }}>{svc.number}</span>
            <div style={{ maxWidth: 1360, margin: '0 auto', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 80, alignItems: 'center' }}>
              <div>
                <Reveal><span className={`cs-eyebrow ${isDark ? 'cs-eyebrow--brass' : ''}`}>{svc.number} / {svc.category.toUpperCase()}</span></Reveal>
                <Reveal delay={1}><h2 className={`cs-h2 ${isDark ? 'cs-h2--ivory' : ''}`}>{svc.outcome}</h2></Reveal>
                <Reveal delay={2}><p className={`cs-body ${isDark ? 'cs-body--ivory' : ''}`}>{svc.description}</p></Reveal>
                <Reveal delay={3}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                    {svc.items.map(item => (
                      <span key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase', color: isDark ? 'rgba(244,241,235,0.50)' : '#7A6E62', border: `1px solid ${isDark ? 'rgba(244,241,235,0.15)' : 'rgba(26,23,20,0.15)'}`, padding: '6px 12px' }}>{item}</span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal isImage>
                <div className="cs-image cs-image--4-3">
                  <img src={svc.mediaUrl} alt={svc.mediaAlt} loading="lazy" />
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* ── PROCESS ─────────────────────────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto' }}>
          <Reveal><span className="eyebrow">THE PROCESS</span></Reveal>
          <Reveal delay={1}><h2 className="display-title" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 64 }}>How a project works.</h2></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 40 }}>
            {processSteps.map(step => (
              <Reveal key={step.number}>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, color: '#C4954A', letterSpacing: '0.14em', marginBottom: 12 }}>{step.number}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', fontSize: '1.5rem', color: 'var(--color-text-primary)', marginBottom: 12 }}>{step.title}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#7A6E62', lineHeight: 1.72 }}>{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROOF ───────────────────────────────────────────── */}
      <section style={{ background: '#161412', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <Reveal><span className="cs-eyebrow cs-eyebrow--brass">THE PROOF</span></Reveal>
            <Reveal delay={1}><span className="cs-metric__number" style={{ display: 'block', fontSize: 'clamp(5rem,10vw,9rem)', marginBottom: 8 }}>₹2,00,000</span></Reveal>
            <Reveal delay={2}><span className="cs-metric__sublabel" style={{ display: 'block', marginBottom: 40 }}>APPROXIMATELY IN ONE DAY</span></Reveal>
            <div className="cs-metric__rule" />
            <Reveal delay={2}><p className="cs-body cs-body--ivory" style={{ marginBottom: 32 }}>One influencer campaign. The strongest proof of what a well-executed campaign can do for a restaurant.</p></Reveal>
            <Reveal delay={3}><Link to="/work/2-lakh-one-day" className="underline-cta underline-cta--ivory">Read the campaign story →</Link></Reveal>
          </div>
          <div>
            <VideoPlayer src="https://ik.imagekit.io/h6dbnznrl/VID_20251009_234052_925.mp4" poster={ik('DSC07233.jpg', { w: 400, q: 80 })} aspectRatio="9-16" className="reveal-image" />
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section style={{ background: '#4E1F28', padding: '160px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal><span className="eyebrow eyebrow--ivory">START A PROJECT</span></Reveal>
          <Reveal delay={1}><h2 className="display-title display-title--ivory" style={{ fontSize: 'clamp(2.5rem,4.5vw,4rem)', marginBottom: 20 }}>Your restaurant deserves<br />to be seen properly.</h2></Reveal>
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'rgba(244,241,235,0.55)', marginBottom: 40 }}>Tell us what you're working on. We'll tell you whether we can help.</p></Reveal>
          <Reveal delay={3}>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary" style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '16px 28px', border: '1px solid rgba(196,149,74,0.60)', color: '#C4954A', textDecoration: 'none', display: 'inline-block' }}>Start a Project</Link>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp Us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
