import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import VideoPlayer from '@/components/media/VideoPlayer';
import Reveal from '@/components/common/Reveal';
import { DataRequired } from '@/components/common/DataRequired';
import { ik, VIDEOS } from '@/lib/cdn';

export default function TwoLakhCampaign() {
  usePageMeta({
    title: '₹2,00,000 in One Day — Shake Plus · 3dotcreatives',
    description: 'One influencer campaign. One day. How a single campaign generated approximately ₹2,00,000 in sales for Shake Plus, Nathdwara.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
    canonical: 'https://3dotcreatives.com/work/2-lakh-one-day',
  });
  const pageRef = useRevealChildren<HTMLDivElement>();

  return (
    <div ref={pageRef}>
      {/* ── HERO — Number-only, no video ──────────────────── */}
      <section className="cs-hero" style={{ background: '#161412', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="₹2,00,000 case study">
        <div style={{ textAlign: 'center', padding: '160px 80px' }}>
          <span className="cs-eyebrow cs-eyebrow--brass" style={{ display: 'block', marginBottom: 32 }}>CASE STUDY · SHAKE PLUS · NATHDWARA</span>
          <span className="cs-hero__number" style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(5rem,12vw,11rem)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#C4954A', marginBottom: 20 }}>₹2,00,000</span>
          <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(244,241,235,0.28)', marginBottom: 28 }}>APPROXIMATELY, IN ONE DAY</span>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'rgba(244,241,235,0.50)' }}>One influencer campaign. One day. What happened next.</p>
        </div>
      </section>

      {/* ── THE OPPORTUNITY ────────────────────────────────── */}
      <section className="cs-section"><div className="cs-container">
        <div className="cs-split cs-split--5-7">
          <div>
            <Reveal><span className="cs-eyebrow">THE OPPORTUNITY</span></Reveal>
            <Reveal delay={1}><h2 className="cs-h2">The moment that made it possible.</h2></Reveal>
            <Reveal delay={2}><p className="cs-body">Nathdwara has a concentrated local audience with high engagement on short-form content. The brand had built a visual library worth showing — but had not yet placed it in front of the right audience through the right voice.</p></Reveal>
          </div>
          <Reveal isImage>
            <div className="cs-image cs-image--4-3">
              <img src={ik('DSC03945.JPG', { w: 900, q: 85 })} srcSet={`${ik('DSC03945.JPG',{w:600,q:85})} 600w, ${ik('DSC03945.JPG',{w:900,q:85})} 900w`} sizes="(max-width:767px) 100vw, 50vw" alt="Shake Plus restaurant" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div></section>

      {/* ── THE INFLUENCER ─────────────────────────────────── */}
      <section className="cs-section cs-section--warm"><div className="cs-container">
        <div className="cs-split cs-split--7-5">
          <Reveal isImage>
            <div className="cs-image cs-image--9-16" style={{ maxWidth: 380, margin: '0 auto' }}>
              <VideoPlayer src={VIDEOS.influencerCampaign} poster={ik('DSC07233.jpg', { w: 400, q: 80 })} aspectRatio="9-16" />

            </div>
          </Reveal>
          <div>
            <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE INFLUENCER</span></Reveal>
            <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory cs-h2--italic">One person. The right audience.</h2></Reveal>
            <Reveal delay={2}><p className="cs-body cs-body--ivory">A micro-influencer selected for local relevance and authentic credibility — not follower count. The selection criteria: genuine Nathdwara presence, audience that overlaps with the restaurant's potential visitors.</p></Reveal>
            <Reveal delay={3}><DataRequired label="Influencer name / handle" className="data-req" /></Reveal>
          </div>
        </div>
      </div></section>

      {/* ── THE EXECUTION ──────────────────────────────────── */}
      <section className="cs-section"><div className="cs-container cs-container--narrow">
        <Reveal><span className="cs-eyebrow">THE EXECUTION</span></Reveal>
        <Reveal delay={1}><h2 className="cs-h2" style={{ marginBottom: 60 }}>Content published. The audience reached.</h2></Reveal>
        <div className="cs-timeline">
          {[
            { num: '01', title: 'ONE VIDEO', body: 'Crafted to feel native to the feed, not an advertisement. The viewer chose to watch it.' },
            { num: '02', title: 'ONE AUDIENCE', body: 'Local Nathdwara viewers who already trusted this creator — not a mass broadcast.' },
            { num: '03', title: 'ONE MOMENT', body: 'Published at the right time on the right platform, when the audience was most receptive.' },
          ].map(item => (
            <Reveal key={item.num}>
              <div className="cs-timeline__item">
                <span className="cs-timeline__num">{item.num}</span>
                <div>
                  <h3 className="cs-timeline__title">{item.title}</h3>
                  <p className="cs-timeline__body">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div></section>

      {/* ── THE RESULT (monumental) ────────────────────────── */}
      <section className="cs-section cs-section--dark" style={{ padding: '200px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--brass">THE RESULT</span></Reveal>
          <Reveal delay={1}>
            <span className="cs-metric__number" style={{ fontSize: 'clamp(5rem,14vw,12rem)', display: 'block', textAlign: 'center', margin: '24px 0 16px' }}>₹2,00,000</span>
          </Reveal>
          <Reveal delay={2}>
            <span className="cs-metric__sublabel" style={{ display: 'block', textAlign: 'center', marginBottom: 40 }}>APPROXIMATELY, IN ONE DAY</span>
          </Reveal>
          <div className="cs-metric__rule" style={{ margin: '0 auto 40px' }} />
          <Reveal delay={2}>
            <p className="cs-body cs-body--ivory" style={{ textAlign: 'center', maxWidth: '52ch', margin: '0 auto 40px' }}>
              Approximately ₹2,00,000 in sales generated in a single day. We don't claim a return on ad spend. We show you what happened when the door opened.
            </p>
          </Reveal>
          <Reveal delay={3}><Link to="/work/shakeplus" className="underline-cta underline-cta--ivory">See the full brand story →</Link></Reveal>
        </div>
      </section>

      {/* ── WHAT THIS MEANS (wine) ─────────────────────────── */}
      <section className="cs-section cs-section--wine">
        <div className="cs-container cs-container--narrow" style={{ textAlign: 'center' }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">WHAT THIS MEANS FOR YOUR RESTAURANT</span></Reveal>
          <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">One well-targeted campaign can change the trajectory of a week.</h2></Reveal>
          <Reveal delay={2}><p className="cs-body cs-body--ivory" style={{ textAlign: 'center', margin: '24px auto', maxWidth: '52ch' }}>Not through automation. Not through a mass media buy. Through the right creative, placed with the right voice, in front of the right local audience. The infrastructure for this exists — the question is whether your restaurant has the visual material to make it work.</p></Reveal>
          <Reveal delay={3}><Link to="/contact" className="underline-cta underline-cta--ivory" style={{ display: 'inline-block', marginTop: 16 }}>Start a restaurant project →</Link></Reveal>
        </div>
      </section>

      {/* ── NEXT ───────────────────────────────────────────── */}
      <div className="cs-next">
        <div>
          <p className="cs-next__label">NEXT</p>
          <Link to="/work/trending-content" className="cs-next__title" style={{ textDecoration: 'none', display: 'block' }}>Trending Content</Link>
          <Link to="/work/trending-content" className="cs-next__arrow" style={{ textDecoration: 'none', display: 'inline-block', marginTop: 8 }}>→ The creative</Link>
        </div>
      </div>
    </div>
  );
}
