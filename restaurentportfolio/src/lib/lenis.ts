import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

/**
 * Initializes Lenis smooth scroll and wires it to GSAP ScrollTrigger.
 * Call once at the app root level.
 * Returns a cleanup function.
 */
export function initSmoothScroll(): () => void {
  // Skip on touch devices — native scroll feels better
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};
  // Skip if reduced motion is preferred
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 2,
  });

  lenisInstance = lenis;

  // Wire Lenis to GSAP ticker
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Keep ScrollTrigger in sync
  lenis.on('scroll', ScrollTrigger.update);

  return () => {
    lenis.destroy();
    lenisInstance = null;
    gsap.ticker.remove(() => {});
  };
}

export function getLenis() {
  return lenisInstance;
}
