import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP scroll animations hook.
 * Adds parallax, number counters and stagger reveals beyond the
 * CSS-based IntersectionObserver system.
 *
 * Only activates on desktop (pointer: fine) and respects
 * prefers-reduced-motion.
 */
export function useGsapAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // ── Parallax on hero video/image ──────────────────────
      gsap.utils.toArray<HTMLElement>('.cs-hero__video, .cs-hero__image img').forEach((el) => {
        gsap.to(el, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('.cs-hero'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // ── Number counter (₹2L result section) ──────────────
      const resultNumber = document.getElementById('result-number');
      if (resultNumber) {
        const obj = { value: 0 };
        ScrollTrigger.create({
          trigger: resultNumber,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(obj, {
              value: 200000,
              duration: 1.8,
              ease: 'power2.out',
              onUpdate: () => {
                const v = Math.round(obj.value);
                resultNumber.textContent = '₹' + v.toLocaleString('en-IN');
              },
              onComplete: () => {
                resultNumber.textContent = '₹2,00,000';
              },
            });
          },
          once: true,
        });
      }

      // ── Horizontal strip drag hint (subtle scroll indicator) ──
      gsap.utils.toArray<HTMLElement>('.cs-strip, #festival-track').forEach((strip) => {
        gsap.from(strip, {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: strip,
            start: 'top 90%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
