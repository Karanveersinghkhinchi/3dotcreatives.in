import { useRef, useEffect, type ReactNode, type CSSProperties } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: 1 | 2 | 3 | 4;
  isImage?: boolean;
  threshold?: number;
}

export default function Reveal({
  children,
  className = '',
  style,
  delay,
  isImage = false,
  threshold = 0.1,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const revealClass = isImage ? 'reveal-image' : 'reveal';
  const delayClass = delay ? `reveal-delay-${delay}` : '';

  return (
    <div
      ref={ref}
      className={`${revealClass} ${delayClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
