import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { ik, ik2, VIDEOS } from '@/lib/cdn';
import { services, processSteps } from '@/data/services';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Utilities ───────────────────────────────────────────────

/** Wrap each word in a <span> for stagger animation */
function splitWords(text: string) {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      className="split-word"
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
    >
      <span
        className="split-word__inner"
        style={{
          display: 'inline-block',
          transform: 'translateY(110%)',
          transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
        }}
      >
        {word}&nbsp;
      </span>
    </span>
  ));
}

/** Scramble number animation */
function useNumberScramble(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  const start = useCallback(() => {
    if (started.current || !ref.current) return;
    started.current = true;
    const el = ref.current;
    const startTime = performance.now();
    const chars = '0123456789';

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.round(target * eased);

      const targetStr = target.toLocaleString('en-IN');
      const currentStr = current.toLocaleString('en-IN');

      el.textContent = '₹' + targetStr
        .split('')
        .map((ch, i) => {
          if (ch === ',' || ch === '.') return ch;
          if (i < currentStr.length && currentStr[i] !== ',') return currentStr[i] ?? ch;
          return progress > 0.85 ? ch : chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = '₹' + target.toLocaleString('en-IN');
    };

    requestAnimationFrame(frame);
  }, [target, duration]);

  return { ref, start };
}

/** Magnetic button hook */
function useMagnet(strength = 0.3) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      gsap.to(el, { x, y, duration: 0.3, ease: 'power2.out' });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return ref as React.RefObject<any>;
}

// ─── Hero words ref for animation ────────────────────────────
const HERO_LINE1 = 'Your restaurant is better';
const HERO_LINE2 = 'than its Instagram.';

// ─── Work cards data ─────────────────────────────────────────
const WORK_CARDS = [
  {
    num: '01',
    title: 'Shake Plus',
    loc: 'Nathdwara, Rajasthan',
    desc: 'Food photography · Reels · ₹2L influencer campaign',
    href: '/work/shakeplus',
    media: VIDEOS.shakePlusHero,
    type: 'video',
    poster: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-800,q-80',
  },
  {
    num: '02',
    title: 'Sakhdi',
    loc: 'Near Shreenathji Temple, Rajasthan',
    desc: 'Atmosphere reels · Family moments · Restaurant social content',
    href: '/work/sakhdi',
    media: VIDEOS.sakhdiReel1,
    type: 'video',
    poster: '',
  },
  {
    num: '03',
    title: 'Shake Plus',
    loc: 'Kankroli',
    desc: 'Location two · Full visual system · Campaign rollout',
    href: '/work/shakeplus',
    media: VIDEOS.kankroliReel,
    type: 'video',
    poster: 'https://ik.imagekit.io/h6dbnznrl/DSC07235.jpg?tr=f-webp,w-800,q-80',
  },
];

// ─── Video gallery data ─────────────────────────────────────
// Mix of ShakePlus + Sakhdi videos — shows full client range
const VIDEO_GRID = [
  { src: VIDEOS.overallReel,        poster: ik('DSC03945.JPG', { w: 600, q: 80 }), label: 'BRAND REEL',        aspect: '16/9', brand: 'SHAKE PLUS' },
  { src: VIDEOS.sakhdiReel1,        poster: '',                                     label: 'ATMOSPHERE',        aspect: '9/16', brand: 'SAKHDI' },
  { src: VIDEOS.influencerCampaign, poster: ik('DSC03945.JPG', { w: 400, q: 80 }), label: 'CAMPAIGN',          aspect: '9/16', brand: 'SHAKE PLUS' },
  { src: VIDEOS.sakhdiReel3,        poster: '',                                     label: 'RESTAURANT REEL',   aspect: '9/16', brand: 'SAKHDI' },
  { src: VIDEOS.beverages,          poster: '',                                     label: 'BEVERAGES',         aspect: '9/16', brand: 'SHAKE PLUS' },
  { src: VIDEOS.foodVideo,          poster: ik('DSC03945.JPG', { w: 600, q: 80 }), label: 'FOOD FILM',         aspect: '16/9', brand: 'SHAKE PLUS' },
];

// ─── Services panel data ──────────────────────────────────────
const SERVICE_PANELS = [
  {
    num: '01',
    title: 'Food Photography',
    copy: 'Photography that makes people pull their phone out to order.',
    tags: 'Dishes · Menu Items · Seasonal Specials · Product Close-ups',
    img: ik2('09.jpg', { w: 900, q: 85 }),
    cta: '/work/shakeplus',
  },
  {
    num: '02',
    title: 'Video & Reels',
    copy: 'Reels that stop the scroll. Films that make them walk in.',
    tags: 'Instagram Reels · Brand Films · Product Videos · Atmosphere',
    img: VIDEOS.overallReel,
    isVideo: true,
    cta: '/work/trending-content',
  },
  {
    num: '03',
    title: 'Influencer Campaigns',
    copy: 'The campaign that made ₹2,00,000 in one day.',
    tags: 'Micro-Influencers · Local Creators · Campaign Design · Distribution',
    img: ik('DSC07233.jpg', { w: 900, q: 85 }),
    cta: '/work/2-lakh-one-day',
  },
  {
    num: '04',
    title: 'Brand Identity',
    copy: 'A consistent visual language that makes your brand unmistakable.',
    tags: 'Color Systems · Typography · Social Templates · Brand Guidelines',
    img: ik('DSC03945.JPG', { w: 900, q: 85 }),
    cta: '/work/sakhdi',
  },
  {
    num: '05',
    title: 'Social Content Systems',
    copy: `A month's worth of content that never looks like it was rushed.`,

    tags: 'Monthly Planning · Batch Shoots · Content Calendar · Stories',
    img: ik2('20.jpg', { w: 900, q: 85 }),
    cta: '/capabilities',
  },
];

// ─── Festival strip — all confirmed working URLs ───────────────
const FESTIVAL_ITEMS = [
  {
    type: 'video',
    src: VIDEOS.diwali,
    label: 'Diwali',
  },
  {
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Orange%20Illustrated%20India%20Independence%20Day%20Instagram%20Post_20250815_022148_0000.png?updatedAt=1786345187814',
    label: 'Independence Day',
  },
  {
    type: 'video',
    src: VIDEOS.beverages,
    label: 'Beverages',
  },
  {
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Celebrate%20Rakhi_20250807_001023_0000.png?updatedAt=1786345182346',
    label: 'Rakhi',
  },
  {
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Happy_20250816_001904_0000.png?updatedAt=1786345180911',
    label: 'Janmashtami',
  },
  {
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Shiva%20_%20the%20beginning%20and%20the%20end_20260215_004933_0000.png?updatedAt=1786345182419',
    label: 'Mahashivratri',
  },
];

// ─── Component ────────────────────────────────────────────────
export default function Home() {
  usePageMeta({
    title: '3dotcreatives — Hospitality Creative Studio · Nathdwara, Rajasthan',
    description: 'Visual content and marketing systems for restaurants and cafés. The studio behind a ₹2,00,000 single-day campaign. Based in Nathdwara, Rajasthan.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
  });

  // Refs
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const heroRuleRef = useRef<HTMLDivElement>(null);
  const heroProofRef = useRef<HTMLDivElement>(null);
  const heroCTARef = useRef<HTMLDivElement>(null);
  const resultSectionRef = useRef<HTMLElement>(null);
  const servicesPinRef = useRef<HTMLDivElement>(null);
  const festivalRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  // State
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);
  const [formData, setFormData] = useState({ restaurant: '', location: '', instagram: '', challenge: '' });
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  // ₹2L scramble
  const { ref: resultRef, start: startScramble } = useNumberScramble(200000, 1800);

  // Magnetic buttons
  const ctaBtn1 = useMagnet(0.35);
  const ctaBtn2 = useMagnet(0.35);
  const submitBtnRef = useMagnet(0.25);

  // ── HERO: video autoplay
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.src = VIDEOS.shakePlusHero;
    v.load();
    v.play().catch(() => {});
    v.addEventListener('canplay', () => setHeroLoaded(true), { once: true });
  }, []);

  // ── HERO: text entrance (after hero loads)
  useEffect(() => {
    if (!heroLoaded) return;

    // Reveal word spans
    const words = heroTitleRef.current?.querySelectorAll<HTMLSpanElement>('.split-word__inner');
    if (words) {
      words.forEach((w) => { w.style.transform = 'translateY(0)'; });
    }

    // Rule draws in
    if (heroRuleRef.current) {
      gsap.fromTo(heroRuleRef.current, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.6, delay: 0.4, ease: 'power3.out' });
    }

    // Proof fades up
    if (heroProofRef.current) {
      gsap.fromTo(heroProofRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.6, ease: 'power3.out' });
    }

    // CTAs
    if (heroCTARef.current) {
      gsap.fromTo(heroCTARef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.9, ease: 'power3.out' });
    }
  }, [heroLoaded]);

  // ── GSAP scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero video parallax
      if (heroVideoRef.current) {
        gsap.to(heroVideoRef.current, {
          yPercent: 25,
          ease: 'none',
          scrollTrigger: { trigger: '.home-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }

      // ₹2L section: number scramble trigger
      if (resultSectionRef.current) {
        ScrollTrigger.create({
          trigger: resultSectionRef.current,
          start: 'top 70%',
          once: true,
          onEnter: startScramble,
        });
      }

      // Statement words stagger
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll<HTMLSpanElement>('.stmt-word');
        gsap.fromTo(words,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            stagger: 0.06,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: statementRef.current, start: 'top 65%', once: true },
          }
        );
        // Blur out on exit
        gsap.to(statementRef.current, {
          filter: 'blur(8px)',
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'bottom 60%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      }

      // Services horizontal scroll (desktop only)
      const panelsWrap = document.querySelector<HTMLElement>('.services-track');
      const panels = gsap.utils.toArray<HTMLElement>('.services-panel');
      if (panelsWrap && panels.length > 1 && window.innerWidth > 900) {
        gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: '.services-h-section',
            pin: true,
            scrub: 0.8,
            end: () => `+=${window.innerWidth * (panels.length - 1)}`,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [startScramble]);

  // ── Festival strip drag
  useEffect(() => {
    const track = festivalRef.current;
    if (!track) return;
    let isDown = false, startX = 0, sl = 0, velX = 0, lastX = 0, rafId = 0;

    const momentum = () => {
      if (Math.abs(velX) < 0.5) return;
      track.scrollLeft -= velX;
      velX *= 0.92;
      rafId = requestAnimationFrame(momentum);
    };

    const down = (e: MouseEvent) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      sl = track.scrollLeft;
      lastX = e.pageX;
      cancelAnimationFrame(rafId);
      track.style.cursor = 'grabbing';
    };
    const up = () => {
      isDown = false;
      track.style.cursor = 'grab';
      rafId = requestAnimationFrame(momentum);
    };
    const move = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      velX = lastX - e.pageX;
      lastX = e.pageX;
      track.scrollLeft = sl - (e.pageX - track.offsetLeft - startX) * 1.4;
    };

    track.addEventListener('mousedown', down);
    document.addEventListener('mouseup', up);
    document.addEventListener('mousemove', move);
    return () => {
      track.removeEventListener('mousedown', down);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // ── Form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.restaurant || !formData.location) return;
    setFormState('sending');
    const msg = [
      `Hi 3dotcreatives!`,
      `Restaurant: ${formData.restaurant}`,
      `Location: ${formData.location}`,
      formData.instagram && `Instagram: ${formData.instagram}`,
      formData.challenge && `\nChallenge:\n${formData.challenge}`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/917296902012?text=${encodeURIComponent(msg)}`, '_blank');
    setFormState('sent');
    setTimeout(() => setFormState('idle'), 4000);
  };

  return (
    <div id="home-page">

      {/* ══════════════════════════════════════════════════
          01 · HERO — Split: Video left, Proof right
      ══════════════════════════════════════════════════ */}
      <section className="home-hero" aria-label="Hero">
        {/* Left: full video */}
        <div className="home-hero__video-col">
          <video
            ref={heroVideoRef}
            muted playsInline loop preload="auto"
            poster={ik('DSC03945.JPG', { w: 1200, q: 80 })}
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(22,20,18,0.15)' }} aria-hidden="true" />
        </div>

        {/* Right: text + proof */}
        <div className="home-hero__text-col">
          <div className="home-hero__text-inner">
            <span className="home-hero__eyebrow">VISUAL STUDIO FOR RESTAURANTS</span>

            <h1 ref={heroTitleRef} className="home-hero__title">
              {splitWords(HERO_LINE1)}
              <br />
              <em>{splitWords(HERO_LINE2)}</em>
            </h1>

            <p className="home-hero__sub">We fix that.</p>

            {/* Brass rule */}
            <div ref={heroRuleRef} className="home-hero__rule" style={{ transformOrigin: 'left' }} />

            {/* ₹2L proof */}
            <div ref={heroProofRef} className="home-hero__proof" style={{ opacity: 0 }}>
              <span className="home-hero__proof-number">₹2,00,000</span>
              <span className="home-hero__proof-label">Generated. One day. One campaign.</span>
            </div>

            {/* CTAs */}
            <div ref={heroCTARef} className="home-hero__ctas" style={{ opacity: 0 }}>
              <Link ref={ctaBtn1} to="/work/restaurant" className="cta-pill cta-pill--brass">
                Explore the work →
              </Link>
              <Link ref={ctaBtn2} to="/contact" className="cta-pill cta-pill--ghost">
                Start a project
              </Link>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="home-hero__scroll-hint" aria-hidden="true">
            <div className="home-hero__scroll-line" />
            <span>SCROLL</span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          02 · MARQUEE LOGOS
      ══════════════════════════════════════════════════ */}
      <section className="home-marquee" aria-label="Current clients">
        <span className="home-marquee__label">CURRENTLY WORKING WITH</span>
        <div className="home-marquee__track-wrap">
          <div className="home-marquee__track">
            {[...Array(4)].map((_, group) =>
              [
                { src: '/logos/shakeplus.jpg', name: 'Shake Plus', circle: true },
                { src: '/logos/sakhdi.jpg', name: 'Sakhdi', circle: false },
              ].map((logo) => (
                <div key={`${group}-${logo.name}`} className="home-marquee__item">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    height={64}
                    style={{
                      height: 64,
                      width: 'auto',
                      objectFit: 'contain',
                      borderRadius: logo.circle ? '50%' : 4,
                      display: 'block',
                      filter: 'brightness(0.9)',
                    }}
                  />
                  <span className="home-marquee__divider" aria-hidden="true">·</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          03 · ₹2L CINEMATIC PROOF
      ══════════════════════════════════════════════════ */}
      <section ref={resultSectionRef} className="home-proof" aria-label="₹2,00,000 campaign result">
        {/* Ghost video behind */}
        <video
          src={VIDEOS.influencerCampaign}
          muted autoPlay loop playsInline
          aria-hidden="true"
          className="home-proof__ghost-video"
        />
        <div className="home-proof__overlay" aria-hidden="true" />

        <div className="home-proof__inner">
          <span className="home-proof__eyebrow">THE RESULT</span>
          <span ref={resultRef} className="home-proof__number" aria-label="₹2,00,000">
            ₹__,__,___
          </span>
          <span className="home-proof__sublabel">APPROXIMATELY, IN ONE DAY</span>
          <div className="home-proof__rule" />
          <p className="home-proof__copy">
            One micro-influencer. Right audience. Right moment.<br />
            We don't run ads. We engineer the right moment.
          </p>
          <Link to="/work/2-lakh-one-day" className="home-proof__link">
            Read the full campaign →
          </Link>
        </div>

        {/* Split below the number: Video + 3 bullets */}
        <div className="home-proof__split">
          <div className="home-proof__split-video">
            <video
              src={VIDEOS.influencerCampaign}
              muted autoPlay loop playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div className="home-proof__split-text">
            {[
              { label: 'THE MOMENT', copy: 'One micro-influencer. Right audience. Right day.' },
              { label: 'THE RESULT', copy: '₹2,00,000 in one day. Approximately.' },
              { label: 'THE CONCLUSION', copy: "We don't run ads. We engineer the right moment." },
            ].map((b) => (
              <div key={b.label} className="home-proof__bullet">
                <span className="home-proof__bullet-label">{b.label}</span>
                <p className="home-proof__bullet-copy">{b.copy}</p>
              </div>
            ))}
            <Link to="/work/2-lakh-one-day" className="underline-cta underline-cta--ivory" style={{ marginTop: 32 }}>
              Full campaign story →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          04 · WORK — STACKING CARDS
      ══════════════════════════════════════════════════ */}
      <section className="home-work" aria-label="Selected work">
        <div className="home-work__header">
          <span className="eyebrow">SELECTED WORK</span>
          <h2 className="home-work__title">Two brands.<br /><em>One studio.</em></h2>
        </div>

        <div className="home-work__stack">
          {WORK_CARDS.map((card, i) => (
            <div
              key={card.num}
              className="home-work__card"
              style={{ zIndex: i + 1, '--card-index': i } as React.CSSProperties}
            >
              <Link to={card.href} className="home-work__card-inner">
                {/* Media */}
                <div className="home-work__card-media">
                  {card.type === 'video' ? (
                    <video
                      src={card.media}
                      poster={card.poster}
                      muted autoPlay loop playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img
                      src={card.media}
                      alt={card.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                  <div className="home-work__card-overlay" aria-hidden="true" />
                </div>

                {/* Text */}
                <div className="home-work__card-text">
                  <span className="home-work__card-num">{card.num}</span>
                  <h3 className="home-work__card-title">{card.title}</h3>
                  <span className="home-work__card-loc">{card.loc}</span>
                  <p className="home-work__card-desc">{card.desc}</p>
                  <span className="home-work__card-cta">View project →</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          05 · VIDEO GALLERY — Ambient hover-play
      ══════════════════════════════════════════════════ */}
      <section className="home-gallery" aria-label="Video gallery">
        <div className="home-gallery__header">
          <span className="eyebrow eyebrow--dim">THE WORK SPEAKS</span>
          <h2 className="home-gallery__title">Six categories.<br /><em>One visual language.</em></h2>
        </div>

        <div className="home-gallery__grid">
          {VIDEO_GRID.map((item, i) => (
            <div
              key={i}
              className={`home-gallery__item home-gallery__item--${item.aspect === '16/9' ? 'wide' : 'tall'}`}
              onMouseEnter={() => setHoveredVideo(i)}
              onMouseLeave={() => setHoveredVideo(null)}
            >
              <video
                src={item.src}
                poster={item.poster}
                muted
                loop
                playsInline
                ref={(el) => {
                  if (!el) return;
                  if (hoveredVideo === i) el.play().catch(() => {});
                  else { el.pause(); el.currentTime = 0; }
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
              />
              <div className="home-gallery__item-label">
                <span>
                  {(item as any).brand && (
                    <span style={{ opacity: 0.45, marginRight: 6, fontSize: 7 }}>
                      {(item as any).brand} ·&nbsp;
                    </span>
                  )}
                  {item.label}
                </span>
                <span className="home-gallery__item-play" aria-hidden="true">▶</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          06 · STATEMENT — Full-screen manifesto
      ══════════════════════════════════════════════════ */}
      <section className="home-statement" aria-label="Studio philosophy">
        {/* Texture: food photos at 3% opacity */}
        <div className="home-statement__texture" aria-hidden="true">
          <img src={ik('DSC03945.JPG', { w: 1600, q: 30 })} alt="" loading="lazy" />
        </div>

        <div ref={statementRef} className="home-statement__inner">
          {['Photography', 'is', 'the', 'design.', 'The', 'UI', 'is', 'the', 'frame.'].map((word, i) => (
            <span
              key={i}
              className="stmt-word"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300,
                fontStyle: word === 'Photography' || word === 'frame.' ? 'italic' : 'normal',
                display: 'inline-block',
                opacity: 0,
                marginRight: word === 'design.' ? '0.3em' : '0.2em',
              }}
            >
              {word}
            </span>
          ))}
          <div className="home-statement__byline">— 3DOTCREATIVES PHILOSOPHY</div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          07 · SERVICES — Horizontal scroll panels
      ══════════════════════════════════════════════════ */}
      <section className="services-h-section" aria-label="Services">
        <div className="services-track">
          {SERVICE_PANELS.map((panel) => (
            <div key={panel.num} className="services-panel">
              {/* Left: text */}
              <div className="services-panel__text">
                <span className="services-panel__num">{panel.num}</span>
                <h3 className="services-panel__title">{panel.title}</h3>
                <p className="services-panel__copy">{panel.copy}</p>
                <div className="services-panel__rule" />
                <span className="services-panel__tags">{panel.tags}</span>
                <Link to={panel.cta} className="underline-cta underline-cta--ivory" style={{ marginTop: 32, display: 'inline-block' }}>
                  See the work →
                </Link>
              </div>

              {/* Right: media */}
              <div className="services-panel__media">
                {panel.isVideo ? (
                  <video src={panel.img} muted autoPlay loop playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                ) : (
                  <img src={panel.img} alt={panel.title} loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: show as vertical stack */}
        <div className="services-mobile-stack">
          {SERVICE_PANELS.map((panel) => (
            <div key={panel.num} className="services-mobile-item">
              <div className="services-mobile-item__media">
                {panel.isVideo ? (
                  <video src={panel.img} muted autoPlay loop playsInline
                    style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }} />
                ) : (
                  <img src={panel.img} alt={panel.title} loading="lazy"
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
                )}
              </div>
              <div style={{ padding: '24px 0' }}>
                <span className="eyebrow" style={{ marginBottom: 8 }}>{panel.num} — {panel.title}</span>
                <p style={{ fontFamily: 'var(--font-sans)', color: '#7A6E62', fontSize: '0.9375rem', lineHeight: 1.72, marginBottom: 12 }}>{panel.copy}</p>
                <Link to={panel.cta} className="underline-cta">See the work →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          08 · FESTIVAL STRIP
      ══════════════════════════════════════════════════ */}
      <section className="home-festival" aria-label="Festival and seasonal content">
        <div className="home-festival__header">
          <span className="eyebrow eyebrow--ivory">FESTIVAL CONTENT</span>
          <h2 className="home-festival__title">Every occasion<br />is an <em>opportunity</em>.</h2>
          <span className="home-festival__drag-hint" aria-hidden="true">
            ← DRAG →
          </span>
        </div>

        <div ref={festivalRef} className="home-festival__strip">
          {FESTIVAL_ITEMS.map((item, i) => (
            <div
              key={i}
              className="home-festival__item"
              style={{ '--tilt': `${i % 2 === 0 ? 1 : -1}deg` } as React.CSSProperties}
            >
              {item.type === 'video' ? (
                <video
                  src={item.src}
                  muted autoPlay loop playsInline
                  style={{ height: '100%', width: 'auto', objectFit: 'cover', display: 'block', minWidth: 200 }}
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  style={{ height: '100%', width: 'auto', objectFit: 'cover', display: 'block', minWidth: 200 }}
                />
              )}
              <span className="home-festival__item-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          09 · PROCESS
      ══════════════════════════════════════════════════ */}
      <section className="home-process" aria-label="Our process">
        <div className="home-process__container">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2 className="home-process__title">Five stages.<br /><em>One outcome.</em></h2>
          <div className="home-process__grid">
            {processSteps.map((step) => (
              <div key={step.number} className="home-process__step">
                <span className="home-process__step-num">{step.number}</span>
                <div className="home-process__step-line" />
                <h3 className="home-process__step-title">{step.title}</h3>
                <p className="home-process__step-body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          10 · CONTACT — Two column
      ══════════════════════════════════════════════════ */}
      <section className="home-contact" aria-label="Start a project">
        {/* Left: Form */}
        <div className="home-contact__form-col">
          <span className="eyebrow eyebrow--ivory" style={{ marginBottom: 16 }}>START A PROJECT</span>
          <h2 className="home-contact__title">Your restaurant already<br />has a story. Let's make<br />people <em>notice</em> it.</h2>

          <form id="start-project-form" onSubmit={handleSubmit} className="home-contact__form">
            <div className="home-contact__row">
              <div className="home-contact__field">
                <input
                  id="f-restaurant" name="restaurant" type="text" required
                  className="home-contact__input"
                  placeholder="Restaurant name *"
                  value={formData.restaurant}
                  onChange={e => setFormData(p => ({ ...p, restaurant: e.target.value }))}
                />
              </div>
              <div className="home-contact__field">
                <input
                  id="f-location" name="location" type="text" required
                  className="home-contact__input"
                  placeholder="City / location *"
                  value={formData.location}
                  onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                />
              </div>
            </div>

            <input
              id="f-instagram" name="instagram" type="text"
              className="home-contact__input"
              placeholder="Instagram or website"
              value={formData.instagram}
              onChange={e => setFormData(p => ({ ...p, instagram: e.target.value }))}
            />



            <textarea
              id="f-challenge" name="challenge"
              className="home-contact__input home-contact__textarea"
              placeholder="Your biggest challenge right now…"
              rows={3}
              value={formData.challenge}
              onChange={e => setFormData(p => ({ ...p, challenge: e.target.value }))}
            />

            <button
              ref={submitBtnRef}
              id="form-submit" type="submit"
              className={`home-contact__submit ${formState !== 'idle' ? 'sending' : ''}`}
              disabled={formState !== 'idle'}
            >
              {formState === 'sent' ? '✓ SENT — WHATSAPP OPENING…' : formState === 'sending' ? 'OPENING WHATSAPP…' : 'START A PROJECT →'}
            </button>

            <a href="https://wa.me/917296902012" target="_blank" rel="noopener noreferrer"
              className="home-contact__wa-link">
              Or just message us directly on WhatsApp →
            </a>
          </form>
        </div>

        {/* Right: Trust */}
        <div className="home-contact__trust-col">
          {/* Quote card */}
          <div className="home-contact__quote">
            <span className="home-contact__quote-mark">"</span>
            <p className="home-contact__quote-text">
              The content they produced for us genuinely changed how people perceived Shake Plus. We saw the difference in the first week.
            </p>
            <div className="home-contact__quote-author">
              <img
                src={ik('DSC03945.JPG', { w: 80, q: 85 })}
                alt="Shake Plus"
                style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
              />
              <div>
                <span className="home-contact__quote-name">Shake Plus</span>
                <span className="home-contact__quote-role">Nathdwara, Rajasthan</span>
              </div>
            </div>
          </div>

          {/* Trust signals */}
          <div className="home-contact__trust-signals">
            {[
              { icon: '⚡', text: 'Responds within 2 hours' },
              { icon: '📍', text: 'Based in Nathdwara, serve clients across India' },
              { icon: '✓', text: 'Real metrics — no fabricated results' },
            ].map((t) => (
              <div key={t.text} className="home-contact__trust-item">
                <span>{t.icon}</span>
                <span>{t.text}</span>
              </div>
            ))}
          </div>

          {/* Contact details */}
          <div className="home-contact__details">
            <a href="https://wa.me/917296902012" target="_blank" rel="noopener noreferrer" className="home-contact__detail-link">
              WhatsApp: +91 72969 02012
            </a>
            <a href="https://instagram.com/3dotcreatives" target="_blank" rel="noopener noreferrer" className="home-contact__detail-link">
              Instagram: @3dotcreatives
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
