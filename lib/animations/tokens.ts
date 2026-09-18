// lib/animations/tokens.ts
// Central animation constants — never hardcode timing in components

export const DURATION = {
  instant: 0.15,
  fast: 0.3,
  medium: 0.6,
  slow: 1.2,
  cinematic: 2.0,
} as const;

export const EASE = {
  cinematic: "power4.out",
  spring: "elastic.out(1, 0.5)",
  in: "power2.in",
  out: "power2.out",
  inOut: "power3.inOut",
  bounce: "bounce.out",
  linear: "none",
} as const;

export const STAGGER = {
  fast: 0.05,
  medium: 0.08,
  slow: 0.12,
} as const;

export const LENIS_CONFIG = {
  lerp: 0.08,
  duration: 1.2,
  syncTouch: true,
  touchMultiplier: 2,
  infinite: false,
} as const;
