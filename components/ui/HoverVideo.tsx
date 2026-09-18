"use client";

import { useEffect, useRef } from "react";

interface VideoItem {
  id: string;
  label?: string;
  src: string;
  poster: string;
  aspect?: "16:9" | "9:16";
}

export function HoverVideo({
  src,
  poster,
  aspect = "9:16",
  label,
  className = "",
}: {
  src: string;
  poster: string;
  aspect?: "16:9" | "9:16";
  label?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ aspectRatio: aspect === "9:16" ? "9/16" : "16/9", backgroundColor: "#111" }}
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
        tabIndex={-1}
      />
      {label && (
        <div
          className="absolute inset-0 flex flex-col justify-end p-3"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
          aria-hidden="true"
        >
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.7rem", fontWeight: 500 }}>
            {label}
          </p>
        </div>
      )}
    </div>
  );
}

export function HoverVideoGrid({
  items,
  columns = 4,
  aspect = "9:16",
  labelColor,
}: {
  items: VideoItem[];
  columns?: number;
  aspect?: "16:9" | "9:16";
  labelColor?: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(${aspect === "9:16" ? "140px" : "220px"}, 1fr))`,
        gap: "0.5rem",
      }}
    >
      {items.map((item) => (
        <HoverVideo
          key={item.id}
          src={item.src}
          poster={item.poster}
          aspect={item.aspect || aspect}
          label={item.label}
        />
      ))}
    </div>
  );
}
