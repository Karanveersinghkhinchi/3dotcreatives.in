import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * PageLoader — Cinematic "3dotcreatives" reveal.
 * "3dot" clips up from bottom (brass) → "creatives" slides in from right (ivory)
 * Together they form the proper brand name: 3dotcreatives
 * Card scales + fades out once site loads.
 */
export default function PageLoader() {
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLSpanElement>(null);   // "3dot"
  const secondRef = useRef<HTMLSpanElement>(null);  // "creatives"

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline();

    // "3dot" clips up from bottom — brass color
    tl.fromTo(
      firstRef.current,
      { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
      { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.55, ease: 'power3.out' }
    )
    // "creatives" slides in from right
    .fromTo(
      secondRef.current,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.15'
    );

    const reveal = () => {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 0.97,
        duration: 0.45,
        ease: 'power2.inOut',
        delay: 0.2,
        onComplete: () => {
          setLoaded(true);
          document.body.style.overflow = '';
        },
      });
    };

    const onLoad = () => setTimeout(reveal, 200);

    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    const fallback = setTimeout(reveal, 3000);

    return () => {
      clearTimeout(fallback);
      window.removeEventListener('load', onLoad);
      tl.kill();
    };
  }, []);

  if (loaded) return null;

  return (
    <div
      ref={containerRef}
      id="page-loader"
      aria-hidden="true"
    >
      {/* Brand name: 3dotcreatives — no separators, no dots between */}
      <div className="loader-brand-name">
        {/* "3dot" in brass */}
        <span ref={firstRef} className="loader-brand-part1">
          3dot
        </span>
        {/* "creatives" in ivory */}
        <span ref={secondRef} className="loader-brand-part2">
          creatives
        </span>
      </div>

      {/* Location tag */}
      <span className="loader-location">
        NATHDWARA, RAJASTHAN
      </span>
    </div>
  );
}

export function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const pct = scrollHeight > clientHeight
        ? (scrollTop / (scrollHeight - clientHeight)) * 100
        : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div id="scroll-progress" aria-hidden="true" />;
}
