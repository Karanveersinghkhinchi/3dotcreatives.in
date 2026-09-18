"use client";

/**
 * SoundToggle — Optional ambient audio controller.
 * Muted by default. Activates only on user interaction.
 *
 * Plays a subtle ambient track (when provided).
 * Shows elegant toggle: )) or ×)
 */

import { useState, useRef, useEffect } from "react";

interface SoundToggleProps {
  audioSrc?: string;
}

export default function SoundToggle({ audioSrc }: SoundToggleProps) {
  const [muted, setMuted] = useState(true);
  const [interacted, setInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioSrc) return;
    audioRef.current = new Audio(audioSrc);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.18;
    return () => {
      audioRef.current?.pause();
    };
  }, [audioSrc]);

  const toggle = () => {
    if (!audioSrc) return;
    setInteracted(true);
    setMuted((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.pause();
      } else {
        audioRef.current?.play().catch(() => {});
      }
      return next;
    });
  };

  // Don't render if no audio
  if (!audioSrc) return null;

  return (
    <button
      onClick={toggle}
      aria-label={muted ? "Enable ambient sound" : "Mute ambient sound"}
      title={muted ? "Sound off" : "Sound on"}
      style={{
        position: "fixed",
        bottom: "1.75rem",
        right: "var(--grid-margin)",
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        gap: "0.375rem",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "0.5rem",
        opacity: interacted ? (muted ? 0.3 : 0.7) : 0.25,
        transition: "opacity 0.3s",
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.8")}
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.opacity = interacted ? (muted ? "0.3" : "0.7") : "0.25")
      }
    >
      {/* Sound wave icon — simple SVG */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        {muted ? (
          <>
            <line x1="1" y1="1" x2="23" y2="23" />
            <path d="M9 4.27v15.46L5 16H1V8h4l4-3.73zM15 9.07A5 5 0 0 1 15 15" />
          </>
        ) : (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </>
        )}
      </svg>
      <span
        style={{
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
          fontFamily: "var(--font-body)",
        }}
      >
        {muted ? "Sound off" : "Sound on"}
      </span>
    </button>
  );
}
