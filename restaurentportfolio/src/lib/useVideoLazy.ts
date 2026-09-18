import { useEffect, useRef } from 'react';

interface UseVideoLazyOptions {
  rootMargin?: string;
  autoplay?: boolean;
  pauseOnExit?: boolean;
}

/**
 * Lazy-loads a video when it approaches the viewport.
 * Mirrors the existing initVideoLoader() behavior from main.js.
 */
export function useVideoLazy(
  src: string,
  options: UseVideoLazyOptions = {}
): React.RefObject<HTMLVideoElement | null> {
  const {
    rootMargin = '400px 0px',
    autoplay = true,
    pauseOnExit = true,
  } = options;

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            // Load if not already loaded
            if (!v.src || v.src === window.location.href) {
              v.src = src;
              v.load();
              if (autoplay) {
                v.addEventListener(
                  'canplay',
                  () => {
                    v.play().catch(() => {/* autoplay blocked — poster shown */});
                  },
                  { once: true }
                );
              }
            } else if (autoplay) {
              v.play().catch(() => {});
            }
          } else if (pauseOnExit && !v.paused) {
            v.pause();
          }
        });
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src, rootMargin, autoplay, pauseOnExit]);

  return videoRef;
}

/**
 * For hero videos — load immediately (no lazy loading).
 */
export function useVideoHero(): React.RefObject<HTMLVideoElement | null> {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.load();
    video.play().catch(() => {});
  }, []);

  return videoRef;
}
