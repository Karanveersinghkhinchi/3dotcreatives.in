import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import Reveal from '@/components/common/Reveal';
import { ik } from '@/lib/cdn';
import { contact } from '@/data/navigation';

export default function About() {
  usePageMeta({
    title: 'About — 3dotcreatives · Hospitality Creative Studio',
    description: 'A creative studio built inside restaurants. Based in Nathdwara, Rajasthan.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });
  const pageRef = useRevealChildren<HTMLDivElement>();

  return (
    <div ref={pageRef}>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ background: '#F4F1EB', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: 'calc(64px + 80px) 80px 80px', gap: 80 }}>
        <div>
          <Reveal><span className="eyebrow eyebrow--brass">ABOUT</span></Reveal>
          <Reveal delay={1}><h1 className="display-title" style={{ fontSize: 'clamp(2.5rem,4.5vw,4.25rem)', marginBottom: 24 }}>A creative studio built <em>inside</em> restaurants.</h1></Reveal>
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', color: '#7A6E62', lineHeight: 1.72, maxWidth: '52ch' }}>We make visual content that restaurants use to attract the audience they deserve. Based in Nathdwara. Working across Rajasthan.</p></Reveal>
        </div>
        <Reveal isImage>
          <div className="cs-image cs-image--4-3">
            <img src={ik('DSC03945.JPG', { w: 900, q: 85 })} alt="3dotcreatives at work" />
          </div>
        </Reveal>
      </section>

      {/* ── THE STUDIO ──────────────────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 80 }}>
          <div>
            <Reveal><span className="eyebrow">THE STUDIO</span></Reveal>
            <Reveal delay={1}><h2 className="display-title" style={{ fontSize: 'clamp(2rem,3.5vw,3rem)', marginBottom: 24 }}>We understand restaurants because we spend time in them.</h2></Reveal>
            <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: '#7A6E62', lineHeight: 1.72, maxWidth: '52ch' }}>Every shoot starts with understanding the restaurant — the positioning, the audience, the product, the ambition. The creative work follows from that understanding, not the other way around.</p></Reveal>
          </div>
          <div>
            <Reveal delay={1}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: '#7A6E62', lineHeight: 1.72, maxWidth: '52ch', marginTop: 80 }}>We are not a photography service. We are a creative system — food photography, ambience films, influencer campaigns, social content and performance marketing — built around one objective: helping a restaurant attract and convert the audience it deserves.</p></Reveal>
          </div>
        </div>
      </section>

      {/* ── WHAT WE BELIEVE (dark) ───────────────────────── */}
      <section style={{ background: '#1A1512', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto' }}>
          <Reveal><span className="eyebrow eyebrow--brass">WHAT WE BELIEVE</span></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 60, marginTop: 60 }}>
            {[
              { title: 'Real beats claimed.', body: "We don't claim results we can't document. The work in this portfolio is the only evidence of capability we need." },
              { title: 'Restraint is a luxury signal.', body: "The best restaurant brands know what to leave out. We apply the same logic to every piece of content we produce." },
              { title: 'Restaurants are lived experiences.', body: "The gap between a great restaurant and an empty one is often perception, not quality. Visual content is the bridge." },
            ].map(b => (
              <Reveal key={b.title}>
                <div style={{ borderTop: '1px solid rgba(244,241,235,0.10)', paddingTop: 32 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', fontSize: '1.75rem', color: '#F4F1EB', marginBottom: 16 }}>{b.title}</h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'rgba(244,241,235,0.55)', lineHeight: 1.72 }}>{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS ─────────────────────────────────────── */}
      <section style={{ background: '#F9F6F0', padding: '120px 80px' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto' }}>
          <Reveal><span className="eyebrow">SELECTED CLIENTS</span></Reveal>
          <div style={{ marginTop: 48 }}>
            {[
              { name: 'Shake Plus', loc: 'Nathdwara · Kankroli, Rajasthan', href: '/work/shakeplus' },
              { name: 'Sakhdi', loc: 'Rajasthan', href: '/work/sakhdi' },
            ].map((c, i) => (
              <Reveal key={c.name}>
                <Link to={c.href} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '40px 0', borderBottom: '1px solid var(--color-border-subtle)', textDecoration: 'none' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', fontSize: 'clamp(2rem,4vw,3.5rem)', color: 'var(--color-text-primary)' }}>{c.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)' }}>{c.loc}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── BASED IN ─────────────────────────────────────── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 480 }}>
        <div style={{ background: '#1A1512', padding: '120px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Reveal><span className="eyebrow eyebrow--ivory">BASED IN</span></Reveal>
          <Reveal delay={1}><h2 className="display-title display-title--ivory" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 24 }}>Nathdwara, Rajasthan.</h2></Reveal>
          <Reveal delay={2}><p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'rgba(244,241,235,0.55)', lineHeight: 1.72, maxWidth: '44ch', marginBottom: 32 }}>We are on the ground in Rajasthan — which means no brief is too small, no location is too remote, and no shoot requires a flight.</p></Reveal>
          <Reveal delay={3}><Link to="/contact" className="underline-cta underline-cta--ivory">Start a conversation →</Link></Reveal>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={ik('DSC07235.jpg', { w: 900, q: 85 })} alt="Nathdwara" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </section>

      {/* ── CTA (wine) ───────────────────────────────────── */}
      <section style={{ background: '#4E1F28', padding: '140px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal><h2 className="display-title display-title--ivory" style={{ fontSize: 'clamp(2.25rem,4vw,3.5rem)', marginBottom: 40 }}>Ready to make your restaurant <em>worth visiting</em> — on screen?</h2></Reveal>
          <Reveal delay={1}>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/work/restaurant" style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '16px 28px', border: '1px solid rgba(244,241,235,0.40)', color: '#F4F1EB', textDecoration: 'none' }}>See the Work</Link>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Chat on WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
