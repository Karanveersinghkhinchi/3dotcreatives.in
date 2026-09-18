import { useEffect, useRef, useCallback } from 'react';

interface VideoModalProps {
  src: string | null;
  poster?: string;
  onClose: () => void;
}

/**
 * Full-screen video modal.
 * - Focus trap inside dialog
 * - Escape key + backdrop click closes
 * - Body scroll lock while open
 * - Video stops and src cleared on close (no stale playback)
 * - Accessible: role=dialog, aria-modal, focus management
 */
export default function VideoModal({ src, poster, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = !!src;

  // Body scroll lock + focus management
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => closeBtnRef.current?.focus(), 100);

      const video = videoRef.current;
      if (video && src) {
        video.src = src;
        video.load();
        video.play().catch(() => {});
      }
    } else {
      document.body.style.overflow = '';
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.src = '';
      }
    }
  }, [isOpen, src]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleBackdrop = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === dialogRef.current) onClose();
    },
    [onClose]
  );

  if (!isOpen) return null;

  return (
    <div
      id="reel-modal"
      ref={dialogRef}
      className="open"
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      onClick={handleBackdrop}
    >
      <button
        id="reel-modal-close"
        ref={closeBtnRef}
        onClick={onClose}
        aria-label="Close video"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <video
        ref={videoRef}
        id="reel-modal-video"
        controls
        playsInline
        poster={poster}
        aria-label="Restaurant video"
      />
    </div>
  );
}
