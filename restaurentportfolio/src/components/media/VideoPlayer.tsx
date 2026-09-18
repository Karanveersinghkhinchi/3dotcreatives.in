import { useVideoLazy, useVideoHero } from '@/lib/useVideoLazy';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  alt?: string;
  className?: string;
  aspectRatio?: '16-9' | '9-16' | '4-3' | '3-4' | '1-1' | 'cinema';
  isHero?: boolean;
  autoplay?: boolean;
  controls?: boolean;
  loop?: boolean;
}

/**
 * Smart video player:
 * - Hero mode: loads immediately, no lazy loading
 * - Default: lazy loads when 400px from viewport, pauses on exit
 * - Error state: poster image shown if video fails
 * - Respects prefers-reduced-motion (poster shown, no autoplay)
 */
export default function VideoPlayer({
  src,
  poster,
  alt = 'Video',
  className = '',
  aspectRatio,
  isHero = false,
  autoplay = true,
  controls = false,
  loop = true,
}: VideoPlayerProps) {
  const lazyRef = useVideoLazy(src, { autoplay });
  const heroRef = useVideoHero();
  const ref = isHero ? heroRef : lazyRef;

  const aspectClass = aspectRatio ? `cs-image--${aspectRatio}` : '';

  return (
    <div className={`cs-image ${aspectClass} ${className}`}>
      <video
        ref={ref as React.RefObject<HTMLVideoElement>}
        src={isHero ? src : undefined}
        data-src={isHero ? undefined : src}
        poster={poster}
        muted
        playsInline
        loop={loop}
        controls={controls}
        preload={isHero ? 'auto' : 'none'}
        aria-label={alt}
        onError={(e) => {
          // Show poster on error
          const video = e.currentTarget;
          if (poster) {
            const img = document.createElement('img');
            img.src = poster;
            img.alt = alt;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
            video.parentNode?.replaceChild(img, video);
          }
        }}
      />
    </div>
  );
}

/**
 * Bare video element (no wrapper div) for inline use
 */
export function VideoInline({
  src,
  poster,
  className = '',
  isHero = false,
  loop = true,
}: Omit<VideoPlayerProps, 'aspectRatio' | 'controls'>) {
  const lazyRef = useVideoLazy(src);
  const heroRef = useVideoHero();
  const ref = (isHero ? heroRef : lazyRef) as React.RefObject<HTMLVideoElement>;

  return (
    <video
      ref={ref}
      src={isHero ? src : undefined}
      data-src={isHero ? undefined : src}
      poster={poster}
      className={className}
      muted
      playsInline
      autoPlay={isHero}
      loop={loop}
      preload={isHero ? 'auto' : 'none'}
    />
  );
}
