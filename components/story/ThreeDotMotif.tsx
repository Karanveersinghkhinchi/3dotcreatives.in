"use client";

/**
 * ThreeDotMotif — The · · · narrative signature of 3dotcreatives.
 *
 * Used across all story scenes as:
 * - intro device (three dots appear one by one)
 * - logo formation (dots become wordmark)
 * - loading state
 * - navigation anchors
 * - closing motif
 *
 * Props:
 *   size      — dot diameter in px
 *   gap       — gap between dots in px
 *   color     — dot fill color (default: currentColor)
 *   animate   — sequential pulse animation
 *   delay     — stagger delay between dots (ms)
 *   opacity   — base opacity (0–1)
 */

import { useEffect, useRef } from "react";

interface ThreeDotMotifProps {
  size?: number;
  gap?: number;
  color?: string;
  animate?: "pulse" | "appear" | "none";
  delay?: number;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ThreeDotMotif({
  size = 5,
  gap = 6,
  color = "currentColor",
  animate = "none",
  delay = 200,
  opacity = 1,
  className = "",
  style = {},
}: ThreeDotMotifProps) {
  const dotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (animate === "appear") {
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        dot.style.opacity = "0";
        dot.style.transform = "scale(0.2)";
        const timeout = setTimeout(() => {
          if (!dot) return;
          dot.style.transition = "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)";
          dot.style.opacity = String(opacity);
          dot.style.transform = "scale(1)";
        }, i * delay);
        return () => clearTimeout(timeout);
      });
    }
  }, [animate, delay, opacity]);

  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${gap}px`,
        ...style,
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          ref={(el) => { dotsRef.current[i] = el; }}
          style={{
            display: "block",
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: "50%",
            backgroundColor: color,
            opacity: animate === "appear" ? 0 : opacity,
            ...(animate === "pulse"
              ? {
                  animation: `dotPulse 1.6s ease-in-out ${i * 0.2}s infinite`,
                }
              : {}),
          }}
        />
      ))}
    </span>
  );
}
