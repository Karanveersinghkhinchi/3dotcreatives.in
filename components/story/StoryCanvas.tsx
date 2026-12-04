"use client";

/**
 * StoryCanvas — The scroll-driven story controller.
 *
 * Architecture:
 * - A tall scroll container (~700vh) that's the "stage"
 * - A sticky inner frame (100vh) is the "viewport"
 * - GSAP ScrollTrigger tracks overall scroll progress (0→1)
 * - Each of 13 scenes is activated in sequence based on scroll position
 * - Active scene receives its local progress (0→1) for internal animations
 *
 * Performance:
 * - Only GPU-composite properties (opacity, transform) are animated
 * - Each scene is lazy-evaluated — only active ±1 scenes are visible
 * - Video elements in scenes only autoplay when their scene is active
 *
 * Skip mechanism:
 * - A persistent "Skip Story" button jumps to Section 11 (the real work)
 * - After skip, a "Back to Story" option restores position
 */

import { useEffect, useRef, useState, lazy, Suspense } from "react";
import Link from "next/link";
import ThreeDotMotif from "@/components/story/ThreeDotMotif";
import SoundToggle from "@/components/story/SoundToggle";

// Lazy-load scene components to keep initial bundle small
const Scene01_Opening  = lazy(() => import("@/components/story/scenes/Scene01_Opening"));
const Scene02_Call     = lazy(() => import("@/components/story/scenes/Scene02_Call"));
const Scene03_Expand   = lazy(() => import("@/components/story/scenes/Scene03_Expand"));
const Scene04_Problem  = lazy(() => import("@/components/story/scenes/Scene04_Problem"));
const Scene05_Observe  = lazy(() => import("@/components/story/scenes/Scene05_Observe"));
const Scene06_Clarity  = lazy(() => import("@/components/story/scenes/Scene06_Clarity"));
const Scene07_Strategy = lazy(() => import("@/components/story/scenes/Scene07_Strategy"));
const Scene08_Creation = lazy(() => import("@/components/story/scenes/Scene08_Creation"));
const Scene09_Production = lazy(() => import("@/components/story/scenes/Scene09_Production"));
const Scene10_Portal   = lazy(() => import("@/components/story/scenes/Scene10_Portal"));
const Scene11_Work     = lazy(() => import("@/components/story/scenes/Scene11_Work"));
const Scene12_Ending   = lazy(() => import("@/components/story/scenes/Scene12_Ending"));
const Scene13_CTA      = lazy(() => import("@/components/story/scenes/Scene13_CTA"));

// Each scene occupies this fraction of the total scroll (must sum to ~1.0)
const SCENE_FRACTIONS = [
  0.06, // 01 Opening
  0.07, // 02 Call
  0.06, // 03 Expand
  0.08, // 04 Problem
  0.08, // 05 Observe
  0.06, // 06 Clarity
  0.08, // 07 Strategy
  0.07, // 08 Creation
  0.07, // 09 Production
  0.06, // 10 Portal
  0.10, // 11 Work
  0.07, // 12 Ending
  0.14, // 13 CTA
];

// Build scene boundaries: [start, end] pairs as fractions of total scroll (0–1)
function buildBoundaries(fracs: number[]): [number, number][] {
  const result: [number, number][] = [];
  let cursor = 0;
  for (const f of fracs) {
    result.push([cursor, cursor + f]);
    cursor += f;
  }
  return result;
}

const SCENE_BOUNDARIES = buildBoundaries(SCENE_FRACTIONS);
const TOTAL_SCROLL_VH = 700; // Total story scroll height in viewport heights

const SCENES = [
  Scene01_Opening,
  Scene02_Call,
  Scene03_Expand,
  Scene04_Problem,
  Scene05_Observe,
  Scene06_Clarity,
  Scene07_Strategy,
  Scene08_Creation,
  Scene09_Production,
  Scene10_Portal,
  Scene11_Work,
  Scene12_Ending,
  Scene13_CTA,
];

// Scene labels for progress indicator (very subtle)
const SCENE_LABELS = [
  "The Idea",
  "The Meeting",
  "The Studio",
  "The Problem",
  "The Observation",
  "The Clarity",
  "The Strategy",
  "The Creation",
  "The Production",
  "The Threshold",
  "The Work",
  "The Next Idea",
  "The Beginning",
];

interface StoryProgressProps {
  progress: number;
  currentScene: number;
}

function StoryProgress({ progress, currentScene }: StoryProgressProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "2px",
        backgroundColor: "rgba(255,255,255,0.04)",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress * 100}%`,
          backgroundColor: "rgba(199,205,184,0.4)",
          transition: "width 0.1s linear",
        }}
      />
    </div>
  );
}

export default function StoryCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentScene, setCurrentScene] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const rafRef = useRef<number>(0);

  // Compute scene index and local progress from global progress
  function getSceneState(globalProgress: number): { scene: number; localProgress: number } {
    for (let i = 0; i < SCENE_BOUNDARIES.length; i++) {
      const [start, end] = SCENE_BOUNDARIES[i];
      if (globalProgress >= start && globalProgress < end) {
        const localProgress = (globalProgress - start) / (end - start);
        return { scene: i, localProgress };
      }
    }
    // Last scene
    return { scene: SCENE_BOUNDARIES.length - 1, localProgress: 1 };
  }

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollEl = document.documentElement;
        const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
        if (maxScroll <= 0) return;
        const rawProgress = scrollEl.scrollTop / maxScroll;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        setScrollProgress(clamped);
        const { scene } = getSceneState(clamped);
        setCurrentScene(scene);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const { scene: activeSceneIndex, localProgress } = getSceneState(scrollProgress);

  // Scene background colors — change body background with the story
  const SCENE_BACKGROUNDS = [
    "#0A0B08", "#0F1A12", "#1A1A14", "#EBEDDF",
    "#D8D4CB", "#F8F7F2", "#F8F7F2", "#EBEDDF",
    "#141510", "#141510", "#0A0B08", "#0A0B08", "#0A0B08",
  ];

  const bgColor = SCENE_BACKGROUNDS[activeSceneIndex] ?? "#0A0B08";

  const skipToWork = () => {
    // Jump to Scene 11 position
    const [workStart] = SCENE_BOUNDARIES[10]; // Scene 11 index
    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    window.scrollTo({ top: maxScroll * workStart, behavior: "smooth" });
    setSkipped(true);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <StoryProgress progress={scrollProgress} currentScene={activeSceneIndex} />

      {/* Sound toggle — persists throughout */}
      <SoundToggle />

      {/* Skip Story button — visible in early scenes, fades when at work section */}
      {activeSceneIndex < 10 && (
        <button
          onClick={skipToWork}
          aria-label="Skip story and view work directly"
          className="story-skip-btn"
          style={{
            position: "fixed",
            top: "calc(var(--sp-7) + 1rem)",
            right: "var(--grid-margin)",
            zIndex: 90,
            background: "none",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "9999px",
            paddingInline: "1rem",
            paddingBlock: "0.4rem",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            cursor: "pointer",
            transition: "all 0.3s",
            fontFamily: "var(--font-body)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.4)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.15)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)";
          }}
        >
          Skip story
        </button>
      )}

      {/* Scene label — subtle, bottom-left */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          bottom: "1.75rem",
          left: "var(--grid-margin)",
          zIndex: 80,
          pointerEvents: "none",
          opacity: 0.25,
          transition: "opacity 0.3s",
        }}
      >
        <p style={{
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: activeSceneIndex >= 4 && activeSceneIndex <= 8 ? "var(--color-ink)" : "white",
          fontFamily: "var(--font-body)",
        }}>
          {SCENE_LABELS[activeSceneIndex]}
        </p>
      </div>

      {/* ── The story scroll container ── */}
      {/*
        This outer div is TALL (700vh) — it's the scroll surface.
        The inner sticky div is 100vh — it's the "camera viewport."
        Everything visible is rendered inside the sticky div.
        The scroll distance drives the animations.
      */}
      <div
        ref={containerRef}
        aria-label="3dotcreatives story experience"
        style={{
          height: `${TOTAL_SCROLL_VH}vh`,
          position: "relative",
        }}
      >
        {/* Sticky viewport — always 100vh tall, sticks until scroll ends */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
            backgroundColor: bgColor,
            transition: "background-color 1.2s cubic-bezier(0.65,0,0.05,1)",
          }}
        >
          {/* Render all scenes, each layer on top of others */}
          {/* Only active ±1 scenes are visible, rest are opacity:0 for performance */}
          <Suspense fallback={null}>
            {SCENES.map((SceneComponent, i) => {
              const isActive = i === activeSceneIndex;
              // Render adjacent scenes (prev + current + next) to prevent pop-in
              const isVisible = Math.abs(i - activeSceneIndex) <= 1;
              const sceneLocalProgress = isActive ? localProgress : (i < activeSceneIndex ? 1 : 0);

              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: isActive ? 1 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                    transition: "opacity 0.6s cubic-bezier(0.65,0,0.05,1)",
                    visibility: isVisible ? "visible" : "hidden",
                  }}
                  aria-hidden={!isActive}
                >
                  {isVisible && (
                    <SceneComponent
                      progress={sceneLocalProgress}
                      active={isActive}
                    />
                  )}
                </div>
              );
            })}
          </Suspense>
        </div>
      </div>
    </>
  );
}
