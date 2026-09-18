"use client";

/**
 * StoryCharacter — Human illustrated characters for 3dotcreatives story.
 *
 * CHARACTER BIBLE
 * ──────────────────────────────────────────────────────────────
 * CHARACTER 01 — KARANVEER (The Visionary)
 *   Age: Late 20s. Lean, slightly tall.
 *   Hair: Dark, medium-length, swept back naturally.
 *   Face: Angular jaw, thoughtful eyes, light stubble.
 *   Clothes: Olive overshirt, plain dark trousers, sneakers.
 *   Pose: Hand near chin, body turned — always observing.
 *   Color: Warm olive / cream.
 *
 * CHARACTER 02 — PRADHUMAN (The Builder)
 *   Age: Mid 20s. Compact, grounded presence.
 *   Hair: Short, dark, slightly textured.
 *   Face: Rounder face, calm eyes, clean-shaven.
 *   Clothes: Plain fitted t-shirt, dark trousers, minimal sneakers.
 *   Pose: Focused forward lean, hands on laptop or table.
 *   Color: Charcoal / deep neutral.
 *
 * CHARACTER 03 — PREET (The Creative)
 *   Age: Mid-late 20s. Medium build, expressive energy.
 *   Hair: Dark, looser, slightly unkempt — creative restlessness.
 *   Face: Expressive eyes, warm expression, slight smile.
 *   Clothes: Layered — jacket over tee, one sleeve rolled.
 *   Pose: In motion — arm gesture, holding camera or marker.
 *   Color: Deep green / charcoal accent.
 * ──────────────────────────────────────────────────────────────
 *
 * SVG art direction principles:
 * - Human proportions (head:body ≈ 1:5.5)
 * - Visible facial features: eyes, brow, nose bridge, mouth
 * - Distinct hairstyles that are immediately different
 * - Clothing with realistic folds, layers, texture hints
 * - Natural, asymmetric poses — not mirror-symmetrical
 * - Subtle skin tone variation (warm brown, medium, warm ochre)
 * - Shadow/highlight on face using gradient fills
 */

import React from "react";

interface StoryCharacterProps {
  variant: "visionary" | "builder" | "creative";
  scale?: number;
  style?: React.CSSProperties;
  className?: string;
  pose?: "default" | "thinking" | "working" | "presenting";
}

// ─── KARANVEER — The Visionary ─────────────────────────────────────────────
function CharacterVisionary({ scale = 1, style = {}, className = "" }: Omit<StoryCharacterProps, "variant">) {
  const w = 160 * scale;
  const h = 340 * scale;
  return (
    <svg
      viewBox="0 0 160 340"
      width={w}
      height={h}
      fill="none"
      aria-label="Karanveer — The Visionary, co-founder of 3dotcreatives"
      role="img"
      className={className}
      style={style}
    >
      <defs>
        {/* Skin tone — warm brown */}
        <linearGradient id="skin-k" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C68B5E" />
          <stop offset="100%" stopColor="#A8703F" />
        </linearGradient>
        {/* Face shadow side */}
        <linearGradient id="face-shadow-k" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A5A30" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#8A5A30" stopOpacity="0" />
        </linearGradient>
        {/* Hair — dark with subtle highlight */}
        <linearGradient id="hair-k" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2118" />
          <stop offset="100%" stopColor="#1A140E" />
        </linearGradient>
        {/* Olive overshirt */}
        <linearGradient id="shirt-k" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B7A50" />
          <stop offset="100%" stopColor="#505C3A" />
        </linearGradient>
        {/* Dark trousers */}
        <linearGradient id="trousers-k" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2C2C2C" />
          <stop offset="100%" stopColor="#1A1A1A" />
        </linearGradient>
      </defs>

      {/* ── LEGS / TROUSERS ── */}
      {/* Left leg — slight natural stance, weight forward */}
      <path d="M62 218 L58 320 L72 320 L73 218Z" fill="url(#trousers-k)" />
      {/* Right leg — slightly behind */}
      <path d="M82 218 L84 316 L98 316 L96 218Z" fill="url(#trousers-k)" />
      {/* Trouser crease lines */}
      <line x1="65" y1="225" x2="64" y2="310" stroke="#111" strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="91" y1="225" x2="92" y2="306" stroke="#111" strokeWidth="0.5" strokeOpacity="0.3" />
      {/* Sneakers */}
      <ellipse cx="64" cy="322" rx="12" ry="5" fill="#E8E0D0" />
      <ellipse cx="92" cy="318" rx="11" ry="4.5" fill="#D8D0C0" />
      <rect x="53" y="318" width="24" height="6" rx="3" fill="#E8E0D0" />
      <rect x="82" y="314" width="22" height="6" rx="3" fill="#D8D0C0" />

      {/* ── TORSO — Olive overshirt (open, layered) ── */}
      {/* Inner layer — dark t-shirt underneath */}
      <path d="M65 128 L68 218 L94 218 L96 128Z" fill="#1E2418" />
      {/* Overshirt — left side */}
      <path d="M42 130 L55 220 L80 218 L75 128 L62 125Z" fill="url(#shirt-k)" />
      {/* Overshirt — right side */}
      <path d="M118 130 L105 220 L82 218 L85 128 L98 125Z" fill="#5C6B44" />
      {/* Overshirt collar lapels */}
      <path d="M75 128 L80 148 L80 220" stroke="#4A5832" strokeWidth="1" fill="none" strokeOpacity="0.6" />
      {/* Chest pocket — left */}
      <rect x="54" y="148" width="14" height="10" rx="1.5" fill="#4A5832" />
      {/* Shirt fold/shadow */}
      <path d="M68 160 Q65 185 68 210" stroke="#3A4828" strokeWidth="1.5" fill="none" strokeOpacity="0.4" />

      {/* ── LEFT ARM — slightly raised, hand near face/chin (thinking pose) ── */}
      {/* Upper arm */}
      <path d="M42 130 L26 170 L34 175 L50 138Z" fill="#5C6B44" />
      {/* Forearm — raised, angled toward face */}
      <path d="M26 170 L18 138 L26 133 L34 165Z" fill="url(#skin-k)" />
      {/* Hand near chin — left hand, thinking */}
      <g transform="translate(14, 126) rotate(-15)">
        {/* Palm */}
        <ellipse cx="8" cy="8" rx="7" ry="8" fill="url(#skin-k)" />
        {/* Fingers (curled, thinking gesture) */}
        <rect x="2" y="2" width="4" height="8" rx="2" fill="#C08050" transform="rotate(-10 4 6)" />
        <rect x="6" y="1" width="4" height="9" rx="2" fill="#C08050" />
        <rect x="10" y="2" width="4" height="8" rx="2" fill="#C08050" transform="rotate(8 12 6)" />
        {/* Thumb */}
        <ellipse cx="1" cy="9" rx="2.5" ry="4" fill="#C08050" transform="rotate(-30 1 9)" />
      </g>

      {/* ── RIGHT ARM — hanging naturally, slightly back ── */}
      <path d="M118 130 L132 175 L124 178 L110 135Z" fill="#5C6B44" />
      <path d="M132 175 L136 222 L126 223 L122 176Z" fill="url(#skin-k)" />
      {/* Right hand */}
      <g transform="translate(123, 220)">
        <ellipse cx="6" cy="8" rx="6" ry="7" fill="url(#skin-k)" />
        <rect x="1" y="3" width="3.5" height="7" rx="1.5" fill="#B8703A" />
        <rect x="5" y="2" width="3.5" height="8" rx="1.5" fill="#B8703A" />
        <rect x="9" y="3" width="3.5" height="7" rx="1.5" fill="#B8703A" />
      </g>

      {/* ── NECK ── */}
      <rect x="71" y="105" width="18" height="26" rx="4" fill="url(#skin-k)" />
      {/* Adam's apple subtle hint */}
      <ellipse cx="80" cy="120" rx="3" ry="2" fill="#B8703A" fillOpacity="0.3" />

      {/* ── HEAD — Angular jaw, thoughtful expression ── */}
      {/* Head shape — slightly angular, not perfectly round */}
      <path d="M54 85 Q52 62 62 50 Q72 38 80 36 Q90 36 98 44 Q108 54 107 78 Q108 98 104 108 Q98 120 90 124 Q82 128 73 125 Q62 120 58 108 Q54 98 54 85Z" fill="url(#skin-k)" />
      {/* Face shadow — left side (light from right) */}
      <path d="M54 85 Q52 62 62 50 Q68 44 72 42 L70 124 Q60 120 57 108 Z" fill="url(#face-shadow-k)" />

      {/* ── HAIR — dark, medium length, swept back ── */}
      {/* Main hair mass */}
      <path d="M56 80 Q54 60 62 48 Q70 36 80 34 Q92 34 100 44 Q110 56 108 72 L104 70 Q108 55 100 46 Q92 38 80 36 Q70 36 62 46 Q56 56 58 78Z" fill="url(#hair-k)" />
      {/* Hair volume on top — swept back */}
      <path d="M62 48 Q70 36 80 34 Q92 34 100 44 Q96 42 88 40 Q80 38 72 40 Q64 44 62 48Z" fill="#1A140E" />
      {/* Hair side — right */}
      <path d="M104 70 Q110 56 100 44 Q104 55 106 70Z" fill="#1A140E" />
      {/* Hair strand detail */}
      <path d="M68 40 Q76 36 86 38 Q80 36 72 38Z" stroke="#3A2C1A" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
      {/* Light stubble on jaw */}
      <path d="M60 106 Q65 118 73 124 Q82 128 90 124 Q98 120 104 108" stroke="#8A5030" strokeWidth="1.2" fill="none" strokeOpacity="0.2" strokeDasharray="1.5 2.5" />

      {/* ── FACE FEATURES ── */}
      {/* Eyes — thoughtful, slightly narrowed */}
      {/* Left eye */}
      <ellipse cx="70" cy="79" rx="7" ry="5" fill="white" />
      <ellipse cx="71" cy="80" rx="4" ry="4" fill="#3A2510" />
      <ellipse cx="72" cy="79" rx="1.5" ry="1.5" fill="#111" />
      <circle cx="73" cy="78" r="1" fill="white" fillOpacity="0.8" />
      {/* Left eyelid — slightly narrowed (thoughtful) */}
      <path d="M63 77 Q70 74 77 77" stroke="#4A2E18" strokeWidth="1.2" fill="none" />
      <path d="M63 82 Q70 85 77 82" stroke="#4A2E18" strokeWidth="0.8" fill="none" strokeOpacity="0.6" />
      {/* Left eyebrow — slightly raised inner corner */}
      <path d="M62 70 Q68 67 77 69" stroke="#1A140E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Right eye */}
      <ellipse cx="93" cy="79" rx="7" ry="5" fill="white" />
      <ellipse cx="93" cy="80" rx="4" ry="4" fill="#3A2510" />
      <ellipse cx="94" cy="79" rx="1.5" ry="1.5" fill="#111" />
      <circle cx="95" cy="78" r="1" fill="white" fillOpacity="0.8" />
      {/* Right eyelid */}
      <path d="M86 77 Q92 74 100 77" stroke="#4A2E18" strokeWidth="1.2" fill="none" />
      <path d="M86 82 Q92 85 100 82" stroke="#4A2E18" strokeWidth="0.8" fill="none" strokeOpacity="0.6" />
      {/* Right eyebrow */}
      <path d="M85 70 Q92 67 101 69" stroke="#1A140E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Nose — bridge + nostrils */}
      <path d="M80 82 L79 96" stroke="#A0602A" strokeWidth="1" fill="none" strokeOpacity="0.5" />
      <ellipse cx="76" cy="98" rx="3" ry="2" fill="#A0602A" fillOpacity="0.3" />
      <ellipse cx="84" cy="98" rx="3" ry="2" fill="#A0602A" fillOpacity="0.3" />

      {/* Mouth — slightly set, thoughtful expression */}
      <path d="M72 108 Q80 112 88 108" stroke="#8A4A2A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Upper lip */}
      <path d="M73 107 Q76 105 80 106 Q84 105 87 107" stroke="#7A3E22" strokeWidth="1" fill="none" strokeOpacity="0.6" />

      {/* Light stubble texture */}
      <rect x="60" y="105" width="40" height="16" rx="8" fill="#7A4020" fillOpacity="0.08" />
    </svg>
  );
}

// ─── PRADHUMAN — The Builder ──────────────────────────────────────────────
function CharacterBuilder({ scale = 1, style = {}, className = "" }: Omit<StoryCharacterProps, "variant">) {
  const w = 160 * scale;
  const h = 340 * scale;
  return (
    <svg
      viewBox="0 0 160 340"
      width={w}
      height={h}
      fill="none"
      aria-label="Pradhuman — The Builder, co-founder of 3dotcreatives"
      role="img"
      className={className}
      style={style}
    >
      <defs>
        {/* Skin — medium warm tone */}
        <linearGradient id="skin-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4956A" />
          <stop offset="100%" stopColor="#B87848" />
        </linearGradient>
        {/* Hair — dark, short */}
        <linearGradient id="hair-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#201810" />
          <stop offset="100%" stopColor="#140E08" />
        </linearGradient>
        {/* Plain grey t-shirt */}
        <linearGradient id="shirt-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A3A3A" />
          <stop offset="100%" stopColor="#282828" />
        </linearGradient>
        {/* Dark trousers */}
        <linearGradient id="trousers-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#252520" />
          <stop offset="100%" stopColor="#181815" />
        </linearGradient>
      </defs>

      {/* ── LEGS — slightly wider stance, grounded ── */}
      <path d="M60 220 L56 318 L72 318 L73 220Z" fill="url(#trousers-p)" />
      <path d="M86 220 L87 318 L103 318 L100 220Z" fill="url(#trousers-p)" />
      {/* Sneakers — clean, minimal */}
      <rect x="53" y="314" width="24" height="7" rx="3.5" fill="#C8C8C8" />
      <rect x="84" y="314" width="24" height="7" rx="3.5" fill="#B8B8B8" />
      <ellipse cx="65" cy="321" rx="12" ry="4" fill="#D0D0D0" />
      <ellipse cx="96" cy="321" rx="12" ry="4" fill="#C0C0C0" />

      {/* ── TORSO — plain fitted t-shirt, grounded posture ── */}
      <path d="M46 132 L52 220 L108 220 L114 132 Q80 122 46 132Z" fill="url(#shirt-p)" />
      {/* T-shirt fabric crease */}
      <path d="M70 145 Q68 180 72 215" stroke="#222" strokeWidth="1" fill="none" strokeOpacity="0.3" />
      <path d="M90 145 Q92 180 88 215" stroke="#222" strokeWidth="1" fill="none" strokeOpacity="0.3" />
      {/* Neckline */}
      <path d="M68 132 Q80 138 92 132" stroke="#222" strokeWidth="1.5" fill="none" strokeOpacity="0.5" />

      {/* ── ARMS — both forward/down — hands near laptop/table ── */}
      {/* Left upper arm */}
      <path d="M46 132 L30 168 L40 174 L52 140Z" fill="url(#shirt-p)" />
      {/* Left forearm */}
      <path d="M30 168 L24 215 L36 217 L42 170Z" fill="url(#skin-p)" />
      {/* Left hand */}
      <g transform="translate(22, 214)">
        <ellipse cx="7" cy="7" rx="7" ry="6" fill="url(#skin-p)" />
        <rect x="1" y="2" width="3.5" height="7" rx="1.5" fill="#C07848" />
        <rect x="5" y="1" width="3.5" height="8" rx="1.5" fill="#C07848" />
        <rect x="9" y="2" width="3.5" height="7" rx="1.5" fill="#C07848" />
        <rect x="13" y="3" width="3" height="6" rx="1.5" fill="#C07848" />
      </g>

      {/* Right upper arm */}
      <path d="M114 132 L130 168 L120 174 L108 140Z" fill="url(#shirt-p)" />
      {/* Right forearm */}
      <path d="M130 168 L136 215 L124 217 L118 170Z" fill="url(#skin-p)" />
      {/* Right hand */}
      <g transform="translate(122, 214)">
        <ellipse cx="7" cy="7" rx="7" ry="6" fill="url(#skin-p)" />
        <rect x="1" y="2" width="3.5" height="7" rx="1.5" fill="#C07848" />
        <rect x="5" y="1" width="3.5" height="8" rx="1.5" fill="#C07848" />
        <rect x="9" y="2" width="3.5" height="7" rx="1.5" fill="#C07848" />
        <rect x="13" y="3" width="3" height="6" rx="1.5" fill="#C07848" />
      </g>

      {/* ── NECK — shorter, more compact ── */}
      <rect x="72" y="108" width="16" height="26" rx="4" fill="url(#skin-p)" />

      {/* ── HEAD — rounder face, calm eyes, clean shaven ── */}
      <path d="M55 88 Q54 64 62 52 Q70 40 80 38 Q92 38 100 48 Q110 60 109 82 Q110 104 105 114 Q99 126 88 130 Q80 132 72 128 Q62 122 58 110 Q54 100 55 88Z" fill="url(#skin-p)" />

      {/* ── HAIR — short, dark, textured ── */}
      {/* Main cap */}
      <path d="M56 85 Q55 64 62 52 Q70 40 80 38 Q92 38 100 48 Q110 60 108 78 L104 76 Q107 62 100 50 Q90 40 80 40 Q68 40 62 52 Q56 64 58 82Z" fill="url(#hair-p)" />
      {/* Hairline — natural, slightly irregular */}
      <path d="M60 82 Q64 74 72 70 Q80 68 88 70 Q96 74 100 82" stroke="#201810" strokeWidth="2" fill="#201810" fillOpacity="0.3" />
      {/* Short hair texture marks */}
      <path d="M66 68 Q72 64 80 63" stroke="#2A2010" strokeWidth="1" fill="none" strokeOpacity="0.5" />
      <path d="M80 62 Q88 63 94 67" stroke="#2A2010" strokeWidth="1" fill="none" strokeOpacity="0.5" />

      {/* ── FACE — calm, focused expression ── */}
      {/* Left eye — calm, steady */}
      <ellipse cx="70" cy="86" rx="7.5" ry="5.5" fill="white" />
      <ellipse cx="70" cy="87" rx="4.5" ry="4.5" fill="#2C1A08" />
      <ellipse cx="71" cy="86" rx="2" ry="2" fill="#111" />
      <circle cx="72" cy="85" r="1.2" fill="white" fillOpacity="0.9" />
      {/* Eyelids */}
      <path d="M62 84 Q70 81 78 84" stroke="#5A3618" strokeWidth="1.2" fill="none" />
      <path d="M62 90 Q70 93 78 90" stroke="#5A3618" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
      {/* Left brow — level, calm */}
      <path d="M62 76 Q69 73 79 75" stroke="#201810" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Right eye */}
      <ellipse cx="93" cy="86" rx="7.5" ry="5.5" fill="white" />
      <ellipse cx="93" cy="87" rx="4.5" ry="4.5" fill="#2C1A08" />
      <ellipse cx="94" cy="86" rx="2" ry="2" fill="#111" />
      <circle cx="95" cy="85" r="1.2" fill="white" fillOpacity="0.9" />
      <path d="M85 84 Q93 81 101 84" stroke="#5A3618" strokeWidth="1.2" fill="none" />
      <path d="M85 90 Q93 93 101 90" stroke="#5A3618" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
      {/* Right brow */}
      <path d="M84 76 Q91 73 101 75" stroke="#201810" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Nose — broad, defined */}
      <path d="M80 90 L79 104" stroke="#A06030" strokeWidth="1.2" fill="none" strokeOpacity="0.5" />
      <ellipse cx="76" cy="106" rx="3.5" ry="2.5" fill="#A06030" fillOpacity="0.25" />
      <ellipse cx="84" cy="106" rx="3.5" ry="2.5" fill="#A06030" fillOpacity="0.25" />
      <path d="M74 106 Q80 110 86 106" stroke="#904820" strokeWidth="0.8" fill="none" strokeOpacity="0.4" />

      {/* Mouth — natural, slight closed focus */}
      <path d="M71 116 Q80 120 89 116" stroke="#904820" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M72 115 Q76 113 80 114 Q84 113 88 115" stroke="#804018" strokeWidth="1" fill="none" strokeOpacity="0.5" />
    </svg>
  );
}

// ─── PREET — The Creative ──────────────────────────────────────────────────
function CharacterCreative({ scale = 1, style = {}, className = "" }: Omit<StoryCharacterProps, "variant">) {
  const w = 160 * scale;
  const h = 340 * scale;
  return (
    <svg
      viewBox="0 0 160 340"
      width={w}
      height={h}
      fill="none"
      aria-label="Preet — The Creative, co-founder of 3dotcreatives"
      role="img"
      className={className}
      style={style}
    >
      <defs>
        {/* Skin — warmer, slightly lighter ochre */}
        <linearGradient id="skin-pr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8845A" />
          <stop offset="100%" stopColor="#A86640" />
        </linearGradient>
        {/* Hair — dark, loose, slightly wavy */}
        <linearGradient id="hair-pr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#241C10" />
          <stop offset="100%" stopColor="#160E06" />
        </linearGradient>
        {/* Dark jacket over lighter tee */}
        <linearGradient id="jacket-pr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A3028" />
          <stop offset="100%" stopColor="#1C2218" />
        </linearGradient>
        {/* Olive/green tee underneath */}
        <linearGradient id="tee-pr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#48583C" />
          <stop offset="100%" stopColor="#364228" />
        </linearGradient>
        {/* Dark trousers */}
        <linearGradient id="trousers-pr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E2820" />
          <stop offset="100%" stopColor="#1C1810" />
        </linearGradient>
      </defs>

      {/* ── LEGS — slight open dynamic stance ── */}
      {/* Left leg — slightly forward */}
      <path d="M58 218 L52 316 L68 316 L70 218Z" fill="url(#trousers-pr)" />
      {/* Right leg — slightly back/open */}
      <path d="M88 218 L92 316 L108 314 L104 218Z" fill="url(#trousers-pr)" />
      {/* Sneakers */}
      <rect x="49" y="312" width="24" height="7" rx="3.5" fill="#E0E0E0" />
      <rect x="88" y="310" width="24" height="7" rx="3.5" fill="#D0D0D0" />
      <ellipse cx="61" cy="319" rx="13" ry="4.5" fill="#ECECEC" />
      <ellipse cx="100" cy="317" rx="12" ry="4" fill="#DCDCDC" />

      {/* ── TORSO — jacket over tee, creative layered look ── */}
      {/* Green tee beneath, visible at center */}
      <path d="M65 130 L70 218 L96 218 L100 130 Q80 122 65 130Z" fill="url(#tee-pr)" />
      {/* Dark jacket — open front, left side */}
      <path d="M40 132 L44 220 L70 218 L66 130 L52 126Z" fill="url(#jacket-pr)" />
      {/* Dark jacket — right side */}
      <path d="M120 132 L116 220 L90 218 L94 130 L108 126Z" fill="#222A1E" />
      {/* Jacket collar/lapel */}
      <path d="M65 130 L70 156" stroke="#1A2018" strokeWidth="2" fill="none" />
      <path d="M94 130 L90 156" stroke="#1A2018" strokeWidth="2" fill="none" />
      {/* LEFT SLEEVE — rolled up to elbow (expressive, creative) */}
      <path d="M40 132 L26 175 L36 180 L52 138Z" fill="url(#jacket-pr)" />
      {/* Rolled cuff visible */}
      <path d="M30 168 L38 172 L36 180 L28 176Z" fill="#3A4035" />
      {/* Forearm — skin visible (sleeve rolled) */}
      <path d="M30 168 L24 218 L36 220 L42 172Z" fill="url(#skin-pr)" />
      {/* LEFT HAND — raised with marker/pen (drawing gesture) */}
      <g transform="translate(16, 188) rotate(-30)">
        <ellipse cx="7" cy="9" rx="7" ry="8" fill="url(#skin-pr)" />
        <rect x="1" y="3" width="3.5" height="9" rx="2" fill="#B07040" />
        <rect x="5" y="2" width="3.5" height="10" rx="2" fill="#B07040" />
        <rect x="9" y="3" width="3.5" height="9" rx="2" fill="#B07040" />
        {/* Marker in hand */}
        <rect x="6" y="-8" width="3" height="18" rx="1.5" fill="#2A3028" />
        <rect x="6.5" y="-10" width="2" height="4" rx="1" fill="#48583C" />
      </g>

      {/* Right arm — gesturing outward */}
      <path d="M120 132 L136 170 L126 175 L110 138Z" fill="#222A1E" />
      <path d="M136 170 L142 208 L132 210 L126 172Z" fill="url(#skin-pr)" />
      {/* Right hand — open gesture */}
      <g transform="translate(130, 206) rotate(15)">
        <ellipse cx="7" cy="7" rx="7" ry="6" fill="url(#skin-pr)" />
        <rect x="1" y="1" width="3.5" height="8" rx="1.8" fill="#A86640" transform="rotate(-8 3 5)" />
        <rect x="5" y="0" width="3.5" height="9" rx="1.8" fill="#A86640" />
        <rect x="9" y="1" width="3.5" height="8" rx="1.8" fill="#A86640" transform="rotate(8 11 5)" />
        <rect x="13" y="3" width="3" height="6" rx="1.5" fill="#A86640" transform="rotate(15 15 6)" />
      </g>

      {/* ── NECK ── */}
      <rect x="72" y="107" width="16" height="25" rx="4" fill="url(#skin-pr)" />

      {/* ── HEAD — expressive, warm expression, looser features ── */}
      <path d="M54 84 Q53 60 62 49 Q70 38 80 36 Q92 36 101 46 Q112 58 110 82 Q111 104 106 115 Q99 128 88 132 Q80 134 71 130 Q60 124 56 112 Q52 100 54 84Z" fill="url(#skin-pr)" />

      {/* ── HAIR — loose, dark, slightly unkempt — creative energy ── */}
      {/* Main volume — fuller, looser */}
      <path d="M54 84 Q52 60 62 48 Q70 36 80 34 Q92 34 102 46 Q114 60 112 80 L108 78 Q112 62 102 48 Q90 36 80 36 Q68 36 62 48 Q54 62 56 82Z" fill="url(#hair-pr)" />
      {/* Looser side — some hair past ear on right */}
      <path d="M108 78 Q114 60 102 46 Q110 62 112 82 Q114 92 110 100 L108 98Z" fill="#1E1608" />
      {/* Hair strand going over forehead — creative unkempt detail */}
      <path d="M64 52 Q70 44 80 42 Q76 40 68 46 Q62 52 62 58Z" fill="#1A1008" />
      <path d="M72 46 Q78 40 88 42" stroke="#2A1C0A" strokeWidth="1.5" fill="none" strokeOpacity="0.7" />
      {/* Bit of hair falling forward */}
      <path d="M70 48 Q66 56 65 64" stroke="#1E1608" strokeWidth="3" fill="none" strokeOpacity="0.5" strokeLinecap="round" />
      <path d="M78 42 Q76 52 76 60" stroke="#1E1608" strokeWidth="2" fill="none" strokeOpacity="0.4" strokeLinecap="round" />

      {/* ── FACE — expressive, warm, slight smile ── */}
      {/* LEFT EYE — slightly more open, expressive */}
      <ellipse cx="70" cy="82" rx="8" ry="6" fill="white" />
      <ellipse cx="70" cy="83" rx="5" ry="5" fill="#2A1810" />
      <ellipse cx="71" cy="82" rx="2.2" ry="2.2" fill="#0E0A06" />
      <circle cx="72" cy="81" r="1.3" fill="white" fillOpacity="0.9" />
      {/* Eyelid — more open */}
      <path d="M62 80 Q70 76 78 80" stroke="#5A3018" strokeWidth="1.3" fill="none" />
      <path d="M62 87 Q70 90 78 87" stroke="#5A3018" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
      {/* LEFT BROW — slightly raised (expressive) */}
      <path d="M61 72 Q68 68 79 70" stroke="#1A1008" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* RIGHT EYE */}
      <ellipse cx="93" cy="82" rx="8" ry="6" fill="white" />
      <ellipse cx="93" cy="83" rx="5" ry="5" fill="#2A1810" />
      <ellipse cx="94" cy="82" rx="2.2" ry="2.2" fill="#0E0A06" />
      <circle cx="95" cy="81" r="1.3" fill="white" fillOpacity="0.9" />
      <path d="M85 80 Q93 76 101 80" stroke="#5A3018" strokeWidth="1.3" fill="none" />
      <path d="M85 87 Q93 90 101 87" stroke="#5A3018" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
      {/* RIGHT BROW — natural arch */}
      <path d="M84 72 Q91 68 102 71" stroke="#1A1008" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Nose — natural */}
      <path d="M80 86 L79 100" stroke="#985030" strokeWidth="1.2" fill="none" strokeOpacity="0.5" />
      <ellipse cx="76" cy="102" rx="3.5" ry="2" fill="#985030" fillOpacity="0.22" />
      <ellipse cx="84" cy="102" rx="3.5" ry="2" fill="#985030" fillOpacity="0.22" />
      <path d="M74 102 Q80 106 86 102" stroke="#884820" strokeWidth="0.8" fill="none" strokeOpacity="0.4" />

      {/* MOUTH — slight warm smile (The Creative's signature) */}
      <path d="M71 113 Q80 119 89 113" stroke="#8A3E1A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Upper lip definition */}
      <path d="M73 112 Q77 109 80 110 Q83 109 87 112" stroke="#7A3418" strokeWidth="1.1" fill="none" strokeOpacity="0.6" />
      {/* Smile lines — subtle */}
      <path d="M69 110 Q68 115 70 118" stroke="#A06030" strokeWidth="0.8" fill="none" strokeOpacity="0.25" />
      <path d="M91 110 Q92 115 90 118" stroke="#A06030" strokeWidth="0.8" fill="none" strokeOpacity="0.25" />
    </svg>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────
export default function StoryCharacter({
  variant,
  scale = 1,
  style = {},
  className = "",
}: StoryCharacterProps) {
  if (variant === "visionary") {
    return <CharacterVisionary scale={scale} style={style} className={className} />;
  }
  if (variant === "builder") {
    return <CharacterBuilder scale={scale} style={style} className={className} />;
  }
  return <CharacterCreative scale={scale} style={style} className={className} />;
}
