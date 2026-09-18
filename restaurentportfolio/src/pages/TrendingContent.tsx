import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import Reveal from '@/components/common/Reveal';
import { DataRequired } from '@/components/common/DataRequired';
import { ik, VIDEOS } from '@/lib/cdn';

export default function TrendingContent() {
  usePageMeta({
    title: 'Content That Made People Stop Scrolling · 3dotcreatives',
    description: "The visual strategy behind 3dotcreatives' most-engaged restaurant reel — what made it work.",
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
    canonical: 'https://3dotcreatives.com/work/trending-content',
  });
  const pageRef = useRevealChildren<HTMLDivElement>();

  return (
    <div ref={pageRef}>
      {/* ── HERO (video) ────────────────────────────────────── */}
      <section className="cs-hero" aria-label="Trending content case study">
        <video className="cs-hero__video" src={VIDEOS.cafeReel} poster={ik('DSC03945.JPG', { w: 1600, q: 85 })} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />

        <div className="cs-hero__overlay" aria-hidden="true" />
        <div className="cs-hero__content">
          <span className="cs-hero__eyebrow">THE CREATIVE · TRENDING</span>
          <h1 className="cs-hero__title">Content that made<br />people stop scrolling.</h1>
          <p className="cs-hero__sub">The visual strategy behind 3dotcreatives' most-engaged restaurant reel.</p>
        </div>
      </section>

      {/* ── THE CONTEXT ─────────────────────────────────────── */}
      <section className="cs-section"><div className="cs-container">
        <div className="cs-split cs-split--5-7">
          <div>
            <Reveal><span className="cs-eyebrow">THE CONTEXT</span></Reveal>
            <Reveal delay={1}><h2 className="cs-h2">One idea. Execute it properly.</h2></Reveal>
            <Reveal delay={2}><p className="cs-body">A restaurant reel designed to feel like something the viewer chose to watch — not an advertisement they scrolled past. Most restaurant content tells people to visit. This gave them a reason.</p></Reveal>
          </div>
          <Reveal isImage>
            <div className="cs-image cs-image--4-3">
              <img src={ik('17.jpg', { w: 800, q: 85 })} alt="Restaurant food close-up" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div></section>

      {/* ── THE HOOK (warm dark + full video) ──────────────── */}
      <section className="cs-section cs-section--warm"><div className="cs-container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE HOOK</span></Reveal>
          <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory cs-h2--italic">The first three seconds.</h2></Reveal>
          <Reveal delay={2}><p className="cs-body cs-body--ivory" style={{ margin: '20px auto', maxWidth: '52ch', textAlign: 'center' }}>The opening shot creates a visual reason to keep watching before the viewer has consciously decided to. Warm light, motion, close crop.</p></Reveal>
        </div>
        <Reveal isImage>
          <div className="cs-image cs-image--16-9">
            <video src="https://ik.imagekit.io/h6dbnznrl/cafe%20reel%20001.mp4" poster={ik('DSC03945.JPG', { w: 1200, q: 80 })} muted autoPlay loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </Reveal>
      </div></section>

      {/* ── VISUAL LANGUAGE ─────────────────────────────────── */}
      <section className="cs-section"><div className="cs-container">
        <Reveal><span className="cs-eyebrow">THE VISUAL LANGUAGE</span></Reveal>
        <Reveal delay={1}><h2 className="cs-h2" style={{ marginBottom: 60 }}>Three decisions that made it work.</h2></Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 60 }}>
          {[
            { title: 'Colour Grading', body: 'Warm tones calibrated to the food, not to a preset. The palette reinforces the sensory promise of the restaurant.' },
            { title: 'Composition', body: 'Close-crop. The frame is tighter than most restaurant content — which makes it feel more intimate and more editorial.' },
            { title: 'Human Presence', body: 'Present in the background, never the foreground. The space feels inhabited, not staged.' },
          ].map((item) => (
            <Reveal key={item.title}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', fontSize: '1.75rem', color: 'var(--color-text-primary)', marginBottom: 16 }}>{item.title}</h3>
              <p className="cs-body">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div></section>

      {/* ── THE RESPONSE (dark + DATA REQUIRED) ────────────── */}
      <section className="cs-section cs-section--dark"><div className="cs-container">
        <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE RESPONSE</span></Reveal>
        <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory cs-h2--italic" style={{ marginBottom: 48 }}>What happened when it was published.</h2></Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 48, marginBottom: 48 }}>
          {['View count', 'Engagement rate', 'Save count'].map(m => (
            <div key={m}>
              <span className="cs-metric__eyebrow" style={{ display: 'block', marginBottom: 8 }}>{m.toUpperCase()}</span>
              <DataRequired label={m} />
            </div>
          ))}
        </div>
        <Reveal><p className="cs-body cs-body--ivory" style={{ maxWidth: '52ch', fontSize: '0.8125rem', opacity: 0.6 }}>Verified numbers only. Platform analytics required before this section can be published.</p></Reveal>
        <Reveal isImage style={{ marginTop: 60 }}>
          <div className="cs-image cs-image--16-9">
            <video src={VIDEOS.overallReel} poster={ik('DSC03945.JPG', { w: 1200, q: 80 })} muted autoPlay loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />

          </div>
        </Reveal>
      </div></section>

      {/* ── WHAT MAKES IT WORK (wine) ───────────────────────── */}
      <section className="cs-section cs-section--wine"><div className="cs-container">
        <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE TAKEAWAY</span></Reveal>
        <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory" style={{ marginBottom: 60 }}>Specificity beats volume.</h2></Reveal>
        <div className="cs-beats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
          {[
            { num: '01', title: 'Specificity beats volume', body: 'Reach only matters when the content is worth reaching. One well-made piece consistently outperforms ten generic ones.' },
            { num: '02', title: 'Details are the strategy', body: 'The visual elements that make a restaurant worth visiting are the same ones that make content worth watching. Invest in those first.' },
          ].map(b => (
            <Reveal key={b.num}>
              <span className="cs-beat__num" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(196,149,74,0.55)', letterSpacing: '0.14em', marginBottom: 12 }}>{b.num}</span>
              <h3 className="cs-beat__title" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', fontSize: '1.5rem', color: '#F4F1EB', marginBottom: 12 }}>{b.title}</h3>
              <p className="cs-beat__body" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'rgba(244,241,235,0.55)', lineHeight: 1.72, maxWidth: '44ch' }}>{b.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={2}><Link to="/contact" className="underline-cta underline-cta--ivory" style={{ display: 'inline-block', marginTop: 48 }}>Start a restaurant project →</Link></Reveal>
      </div></section>

      {/* ── NEXT ───────────────────────────────────────────── */}
      <div className="cs-next">
        <div>
          <p className="cs-next__label">NEXT</p>
          <Link to="/work/2-lakh-one-day" className="cs-next__title" style={{ textDecoration: 'none', display: 'block' }}>₹2,00,000 in one day</Link>
          <Link to="/work/2-lakh-one-day" className="cs-next__arrow" style={{ textDecoration: 'none', display: 'inline-block', marginTop: 8 }}>→ The campaign</Link>
        </div>
      </div>
    </div>
  );
}
