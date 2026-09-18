"use client";

import { useEffect, useRef, useState } from "react";

// ── Custom Cursor ────────────────────────────────────────────────────────────
// Desktop only. Hidden on touch devices.
// States:
//   default   → small 6px charcoal dot
//   hovering link/button → ring expands, no label
//   hovering media/project → ring expands, "VIEW" label appears
//   hovering video → "PLAY" label appears
// ────────────────────────────────────────────────────────────────────────────

type CursorState = "default" | "link" | "media" | "video";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const mouseX = useRef(-200);
  const mouseY = useRef(-200);
  const dotX = useRef(-200);
  const dotY = useRef(-200);
  const ringX = useRef(-200);
  const ringY = useRef(-200);
  const rafId = useRef<number | undefined>(undefined);

  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Show cursor once mouse enters window
    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    const onMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

    // State detection
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("video, [data-cursor='video']")) {
        setCursorState("video");
      } else if (target.closest("[data-cursor='media'], .vault-card, [href*='/vault/']")) {
        setCursorState("media");
      } else if (target.closest("a, button, [role='button'], [tabindex]")) {
        setCursorState("link");
      } else {
        setCursorState("default");
      }
    };

    // RAF loop — dot follows instantly, ring lerps behind
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      // Dot: immediate
      dotX.current = mouseX.current;
      dotY.current = mouseY.current;
      dot.style.transform = `translate(${dotX.current}px, ${dotY.current}px) translate(-50%, -50%)`;

      // Ring: smooth lag
      ringX.current = lerp(ringX.current, mouseX.current, 0.10);
      ringY.current = lerp(ringY.current, mouseY.current, 0.10);
      ring.style.transform = `translate(${ringX.current}px, ${ringY.current}px) translate(-50%, -50%)`;

      rafId.current = requestAnimationFrame(animate);
    };

    // Keyboard nav: hide cursor
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Tab") setIsVisible(false);
    };
    const onMouseMove = () => setIsVisible(true);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("keydown", onKeydown);
    document.addEventListener("mousemove", onMouseMove);

    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("keydown", onKeydown);
      document.removeEventListener("mousemove", onMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Cursor size and label based on state
  const isExpanded = cursorState !== "default";
  const label = cursorState === "video" ? "PLAY" : cursorState === "media" ? "VIEW" : null;

  return (
    <>
      {/* Dot — instant follow */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9999,
          pointerEvents: "none",
          width: isExpanded ? "0px" : "6px",
          height: isExpanded ? "0px" : "6px",
          borderRadius: "50%",
          backgroundColor: "var(--color-ink)",
          opacity: isVisible ? 1 : 0,
          transition: "width 0.25s var(--ease-cinematic), height 0.25s var(--ease-cinematic), opacity 0.3s ease, background-color 0.3s ease",
          willChange: "transform",
        }}
      />

      {/* Ring — smooth lag, expands on interaction */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9998,
          pointerEvents: "none",
          width: isExpanded ? "52px" : "32px",
          height: isExpanded ? "52px" : "32px",
          borderRadius: "50%",
          border: `1px solid ${isExpanded ? "var(--color-olive-deep)" : "rgba(20, 21, 16, 0.35)"}`,
          backgroundColor: isExpanded ? "var(--color-olive-pale)" : "transparent",
          opacity: isVisible ? 1 : 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "width 0.4s var(--ease-cinematic), height 0.4s var(--ease-cinematic), background-color 0.4s var(--ease-cinematic), border-color 0.4s, opacity 0.3s ease",
          willChange: "transform",
        }}
      >
        {/* Label inside ring */}
        {label && (
          <span
            ref={labelRef}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "8px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "var(--color-void)",
              textTransform: "uppercase",
              userSelect: "none",
              lineHeight: 1,
            }}
          >
            {label}
          </span>
        )}
      </div>
    </>
  );
}
