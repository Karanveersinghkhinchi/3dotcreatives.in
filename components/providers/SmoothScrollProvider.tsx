"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { LENIS_CONFIG } from "@/lib/animations/tokens";
import { useUniverseStore } from "@/lib/store/universe";

declare global {
  interface Window {
    __lenis: Lenis;
  }
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const { setScrollVelocity } = useUniverseStore();

  useEffect(() => {
    const lenis = new Lenis(LENIS_CONFIG);
    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on("scroll", ({ velocity }: { velocity: number }) => {
      setScrollVelocity(Math.abs(velocity));
      document.documentElement.style.setProperty(
        "--scroll-velocity",
        String(Math.min(Math.abs(velocity), 10))
      );
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, [setScrollVelocity]);

  return <>{children}</>;
}
