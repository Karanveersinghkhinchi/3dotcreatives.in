import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

interface StickyMobileCTAProps {
  text: string;
  href: string;
  isExternal?: boolean;
}

/**
 * Mobile-only sticky bottom CTA bar.
 * Hidden on desktop (>= 768px).
 * Hides itself when a contact form is visible on the page.
 */
export default function StickyMobileCTA({ text, href, isExternal = false }: StickyMobileCTAProps) {
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const contactForm = document.getElementById('contact-form') || document.getElementById('start-project-form');
    if (!contactForm) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const cta = ctaRef.current;
        if (!cta) return;
        cta.style.opacity = entry.isIntersecting ? '0' : '1';
        cta.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
      },
      { threshold: 0.3 }
    );

    observer.observe(contactForm);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ctaRef}
      role="complementary"
      aria-label="Call to action"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 150,
        background: 'var(--color-accent-brass)',
        padding: '16px 24px calc(16px + env(safe-area-inset-bottom))',
        transition: 'opacity 0.3s ease',
      }}
      className="sticky-mobile-cta"
    >
      <style>{`
        @media (min-width: 768px) { .sticky-mobile-cta { display: none !important; } }
      `}</style>
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '0.875rem',
            color: '#fff',
            textDecoration: 'none',
          }}
        >
          {text}
          <span aria-hidden="true">→</span>
        </a>
      ) : (
        <Link
          to={href}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '0.875rem',
            color: '#fff',
            textDecoration: 'none',
          }}
        >
          {text}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

/**
 * Desktop-only custom cursor.
 * Lerp-follows mouse. Expands on interactive elements.
 * Hidden on touch devices and screens <= 1024px.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.innerWidth <= 1024) return;

    const cursor = cursorRef.current;
    if (!cursor) return;
    cursor.style.display = 'block';

    let mouseX = -100, mouseY = -100;
    let curX = -100, curY = -100;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    document.addEventListener('mousemove', onMove);

    const tick = () => {
      curX += (mouseX - curX) * 0.12;
      curY += (mouseY - curY) * 0.12;
      cursor.style.left = `${curX}px`;
      cursor.style.top = `${curY}px`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const hoverTargets = 'a, button, [role="button"], .insta-frame, .card';

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest(hoverTargets)) {
        cursor.classList.add('hovering');
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element).closest(hoverTargets)) {
        cursor.classList.remove('hovering');
      }
    };

    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return <div id="cursor" ref={cursorRef} style={{ display: 'none' }} aria-hidden="true" />;
}
