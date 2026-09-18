import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { useRevealChildren } from '@/lib/useReveal';
import { useGsapAnimations } from '@/lib/useGsapAnimations';
import VideoPlayer from '@/components/media/VideoPlayer';
import Reveal from '@/components/common/Reveal';
import { ik, ik2, VIDEOS } from '@/lib/cdn';

const FOOD_STRIP_IDS = ['03.jpg','04.jpg','05.jpg','09.jpg','13.jpg','17.jpg','20.jpg'];

export default function ShakePlus() {
  usePageMeta({
    title: 'Shake Plus — Brand Story · 3dotcreatives',
    description: 'One brand. Two locations. How 3dotcreatives built the visual identity and content system for Shake Plus across Nathdwara and Kankroli.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });

  const pageRef = useRevealChildren<HTMLDivElement>();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useGsapAnimations();

  useEffect(() => {
    const v = heroVideoRef.current;
    if (v) { v.play().catch(() => {}); }
  }, []);

  // Strip drag
  useEffect(() => {
    const s = stripRef.current;
    if (!s) return;
    let down = false, startX = 0, sl = 0;
    const onDown = (e: MouseEvent) => { down = true; startX = e.pageX - s.offsetLeft; sl = s.scrollLeft; s.style.cursor = 'grabbing'; };
    const onUp = () => { down = false; s.style.cursor = 'grab'; };
    const onMove = (e: MouseEvent) => { if (!down) return; e.preventDefault(); s.scrollLeft = sl - (e.pageX - s.offsetLeft - startX) * 1.4; };
    s.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mousemove', onMove);
    return () => { s.removeEventListener('mousedown', onDown); document.removeEventListener('mouseup', onUp); document.removeEventListener('mousemove', onMove); };
  }, []);

  return (
    <div ref={pageRef}>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="cs-hero" aria-label="Shake Plus hero">
        <video ref={heroVideoRef} className="cs-hero__video" muted playsInline loop autoPlay
          src={VIDEOS.shakePlusHero}
          poster={ik('DSC03945.JPG', { w: 1600, q: 80 })}
          aria-hidden="true" />
        <div className="cs-hero__overlay" aria-hidden="true" />
        <div className="cs-hero__content">
          <div style={{ maxWidth: 1360, margin: '0 auto' }}>
            <span className="cs-hero__eyebrow">CASE STUDY · SHAKE PLUS · NATHDWARA + KANKROLI</span>
            <h1 className="cs-hero__title">One brand.<br />Two locations.<br />One visual <em>language</em>.</h1>
            <p className="cs-hero__sub">Food photography, campaign films, social content and influencer strategy — built for a café with two locations and one strong identity.</p>
          </div>
        </div>
      </section>

      {/* ── FOOD STRIP ────────────────────────────────────────── */}
      <section style={{ background: '#161412', padding: '80px 0' }}>
        <div style={{ maxWidth: 1360, margin: '0 auto 40px', padding: '0 80px' }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--brass">FOOD PHOTOGRAPHY</span></Reveal>
          <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">The food, up close.</h2></Reveal>
        </div>
        <div ref={stripRef} className="cs-strip">
          {FOOD_STRIP_IDS.map((id) => (
            <div key={id} className="cs-strip__item">
              <img src={ik2(id, { q: 85 })} alt={`Shake Plus food — ${id}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ── AMBIENCE SPLIT ───────────────────────────────────── */}
      <section className="cs-section cs-section--warm">
        <div className="cs-container">
          <div className="cs-split cs-split--7-5" style={{ alignItems: 'center' }}>
            <Reveal isImage>
              <div className="cs-image cs-image--4-3">
                <img src={ik('DSC03945.JPG', { w: 900, q: 85 })} alt="Shake Plus ambience — café interior" loading="lazy" />
              </div>
            </Reveal>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE SPACE</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">Making the room<br />feel like a <em>destination</em>.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">Ambience photography and lifestyle films that communicate the experience of being in the room — before the visitor has arrived. Every frame is a reason to visit.</p></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERALL REEL ────────────────────────────────────── */}
      <section className="cs-section cs-section--dark">
        <div className="cs-container">
          <div className="cs-split cs-split--5-7" style={{ alignItems: 'center' }}>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--brass">BRAND REEL</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">Everything in<br />one <em>frame</em>.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">An overall brand reel that captures the full Shake Plus experience — food, space, energy and people — in under sixty seconds.</p></Reveal>
            </div>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.overallReel} poster={ik('DSC03945.JPG', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── INFLUENCER CAMPAIGN ─────────────────────────────── */}
      <section className="cs-section cs-section--wine">
        <div className="cs-container">
          <div className="cs-split cs-split--5-7" style={{ alignItems: 'center' }}>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">THE ₹2,00,000 CAMPAIGN</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">One video.<br />One influencer.<br /><em>One day.</em></h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">A single micro-influencer campaign generated approximately ₹2,00,000 in sales in one day. We don't claim a return on ad spend — we show what happened when the door opened.</p></Reveal>
              <Reveal delay={3}><div style={{ marginTop: 32 }}><Link to="/work/2-lakh-one-day" className="underline-cta underline-cta--ivory">Read the full campaign →</Link></div></Reveal>
            </div>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.influencerCampaign} poster={ik('DSC07233.jpg', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PRODUCT VIDEO ───────────────────────────────────── */}
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-split cs-split--6-6" style={{ alignItems: 'center' }}>
            <div>
              <Reveal><span className="cs-eyebrow">PRODUCT FILMS</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2">The product, in motion.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body">Close-crop product films that make the viewer want to taste what they're seeing. Crafted for Instagram Reels and Stories.</p></Reveal>
            </div>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.productVideo} poster={ik('17.jpg', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CAFÉ REEL ───────────────────────────────────────── */}
      <section className="cs-section cs-section--dark">
        <div className="cs-container">
          <div className="cs-split cs-split--7-5" style={{ alignItems: 'center' }}>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.cafeReel} poster={ik('DSC03945.JPG', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--brass">CAFÉ REEL</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">The <em>atmosphere</em>,<br />captured.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">Nathdwara's café culture — warm lighting, movement, the rhythm of a busy space — made watchable and shareable.</p></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── BEVERAGES ───────────────────────────────────────── */}
      <section className="cs-section cs-section--warm">
        <div className="cs-container">
          <div className="cs-split cs-split--5-7" style={{ alignItems: 'center' }}>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--ivory">BEVERAGES</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">What Shake Plus<br />is <em>famous for</em>.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">The drinks that made people come back. Product films that make every sip look irresistible — close-crop, warm tones, genuine appetite appeal.</p></Reveal>
            </div>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.beverages} poster={ik('17.jpg', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SPECIAL PORTRAIT VIDEO (90° rotated) ────────────── */}
      <section className="cs-section cs-section--dark">
        <div className="cs-container" style={{ textAlign: 'center' }}>
          <Reveal><span className="cs-eyebrow cs-eyebrow--brass">SPECIAL</span></Reveal>
          <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory" style={{ marginBottom: 48 }}>A moment worth <em>framing</em>.</h2></Reveal>
          <Reveal isImage>
            {/* This video was shot landscape but displays as portrait — rotate 90° */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', maxHeight: '80vh' }}>
              <div style={{ position: 'relative', width: 'min(360px, 90vw)' }}>
                <div style={{
                  position: 'relative',
                  paddingBottom: '177.78%', /* 16:9 flipped = 9:16 */
                  overflow: 'hidden',
                }}>
                  <video
                    src={VIDEOS.specialPortrait}
                    muted
                    autoPlay
                    loop
                    playsInline
                    style={{
                      position: 'absolute',
                      /* Rotate the landscape video to appear as portrait */
                      top: '50%',
                      left: '50%',
                      width: '177.78%', /* swap height to become width */
                      height: '56.25%', /* swap width to become height */
                      transform: 'translate(-50%, -50%) rotate(90deg)',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── KANKROLI ────────────────────────────────────────── */}
      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-split cs-split--6-6" style={{ alignItems: 'center' }}>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.kankroliReel} poster={ik('DSC07235.jpg', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
            <div>
              <Reveal><span className="cs-eyebrow">LOCATION TWO</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2">Kankroli — the second<br /><em>chapter</em>.</h2></Reveal>
              <Reveal delay={2}><p className="cs-body">When Shake Plus expanded to Kankroli, the visual system expanded with it. Same brand, new audience, consistent quality.</p></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOD VIDEO ──────────────────────────────────────── */}
      <section className="cs-section cs-section--dark">
        <div className="cs-container">
          <div className="cs-split cs-split--7-5" style={{ alignItems: 'center' }}>
            <Reveal isImage>
              <VideoPlayer src={VIDEOS.foodVideo} poster={ik('17.jpg', { w: 700, q: 80 })} aspectRatio="9-16" />
            </Reveal>
            <div>
              <Reveal><span className="cs-eyebrow cs-eyebrow--brass">FOOD FILMS</span></Reveal>
              <Reveal delay={1}><h2 className="cs-h2 cs-h2--ivory">Close-up.<br /><em>Irresistible.</em></h2></Reveal>
              <Reveal delay={2}><p className="cs-body cs-body--ivory">Food films that move from the screen straight to the stomach. Shot to make the viewer order before they've finished watching.</p></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEXT ────────────────────────────────────────────── */}
      <nav className="cs-next" aria-label="Next case study">
        <div><span className="cs-next__label">NEXT</span><Link to="/work/sakhdi" className="cs-next__title cs-next__title--link">Sakhdi</Link></div>
        <Link to="/work/sakhdi" className="cs-next__arrow" aria-label="Go to Sakhdi case study">→</Link>
      </nav>
    </div>
  );
}
