"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUniverseStore } from "@/lib/store/universe";
import { PROJECTS } from "@/lib/data/projects";
import Link from "next/link";

const ALL_SEARCH_ITEMS = [
  // Projects
  ...PROJECTS.map((p) => ({
    type: "project" as const,
    title: p.title,
    subtitle: `${p.industry} · ${p.client}`,
    href: `/vault/${p.slug}`,
    tags: [p.industry, p.client, ...p.formats, p.camera, p.location],
  })),
  // Industries
  { type: "industry" as const, title: "Hospitality World", subtitle: "Hotels, Resorts, Retreats", href: "/industries/hospitality", tags: ["hotel", "resort", "hospitality", "palace", "rajasthan"] },
  { type: "industry" as const, title: "Natural Stone & Marble", subtitle: "Quarry, Factory, Slab Films", href: "/industries/stone", tags: ["marble", "stone", "granite", "quarry", "rk marble", "prem marble"] },
  { type: "industry" as const, title: "Fashion World", subtitle: "Editorial, Campaign, Lookbook", href: "/industries/fashion", tags: ["fashion", "editorial", "lookbook"] },
  { type: "industry" as const, title: "Food & Beverage", subtitle: "Restaurant, Product, Lifestyle", href: "/industries/food", tags: ["food", "restaurant", "beverage", "sakhdi"] },
  { type: "industry" as const, title: "Sports World", subtitle: "Athletics, Energy, Motion", href: "/industries/sports", tags: ["sports", "athletics", "shakeplus"] },
  { type: "industry" as const, title: "Jewellery World", subtitle: "Macro, Product, Luxury", href: "/industries/jewellery", tags: ["jewellery", "jewelry", "product", "macro"] },
  // Services
  { type: "service" as const, title: "Brand Films", subtitle: "Cinematic storytelling for brands", href: "/services", tags: ["film", "video", "brand"] },
  { type: "service" as const, title: "Commercial Photography", subtitle: "Product, lifestyle, editorial", href: "/services", tags: ["photography", "commercial"] },
  { type: "service" as const, title: "Drone Cinematography", subtitle: "Aerial, establishing shots", href: "/services", tags: ["drone", "aerial"] },
  { type: "service" as const, title: "Social Content & Reels", subtitle: "Platform-native content", href: "/services", tags: ["reels", "social", "instagram"] },
  { type: "service" as const, title: "Stone & Marble Films", subtitle: "Quarry to slab — complete film production", href: "/industries/stone", tags: ["stone", "marble", "quarry", "factory"] },
  // Pages
  { type: "page" as const, title: "About the Studio", subtitle: "Karanveer, team, beliefs, process", href: "/studio", tags: ["about", "team", "studio", "karanveer", "founder"] },
  { type: "page" as const, title: "The Vault", subtitle: "All productions, all industries", href: "/vault", tags: ["vault", "portfolio", "all work"] },
  { type: "page" as const, title: "Contact / War Room", subtitle: "Start a project with us", href: "/contact", tags: ["contact", "book", "call", "start"] },
];

const TYPE_LABELS: Record<string, string> = {
  project: "Project",
  industry: "Industry",
  service: "Service",
  page: "Page",
};

const TYPE_COLORS: Record<string, string> = {
  project: "var(--color-olive)",
  industry: "var(--uni-accent, var(--color-olive))",
  service: "#C9A87C",
  page: "var(--color-slate)",
};

export default function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useUniverseStore();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const results =
    query.length > 1
      ? ALL_SEARCH_ITEMS.filter((item) => {
          const q = query.toLowerCase();
          return (
            item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.tags.some((t) => t.toLowerCase().includes(q))
          );
        }).slice(0, 8)
      : ALL_SEARCH_ITEMS.slice(0, 7);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  // ── Global keyboard shortcuts ───────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setSearchOpen]);

  // ── Focus input when opened ─────────────────────────────────────────────────
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      setQuery("");
      setActiveIndex(-1);
    }
  }, [isSearchOpen]);

  // ── Keyboard navigation inside the overlay ─────────────────────────────────
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (results.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = prev < results.length - 1 ? prev + 1 : 0;
          // Scroll the active item into view
          const el = listRef.current?.children[next] as HTMLElement | undefined;
          el?.scrollIntoView({ block: "nearest" });
          return next;
        });
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = prev > 0 ? prev - 1 : results.length - 1;
          const el = listRef.current?.children[next] as HTMLElement | undefined;
          el?.scrollIntoView({ block: "nearest" });
          return next;
        });
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0 && results[activeIndex]) {
          router.push(results[activeIndex].href);
          setSearchOpen(false);
        } else if (results[0]) {
          // If nothing is highlighted, go to first result
          router.push(results[0].href);
          setSearchOpen(false);
        }
      }
    },
    [results, activeIndex, router, setSearchOpen]
  );

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search 3dotcreatives"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
        onClick={() => setSearchOpen(false)}
        aria-hidden="true"
      />

      {/* Search Panel */}
      <div
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "#FAFAF8",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        {/* Input Row */}
        <div
          className="flex items-center gap-3 px-5 py-4 border-b"
          style={{ borderColor: "rgba(0,0,0,0.07)" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            style={{ color: "#9B9FA8", flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Search projects, industries, services… try "marble" or "hotel"'
            className="flex-1 text-base outline-none bg-transparent"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-ink)",
            }}
            aria-label="Search the 3DOTVERSE"
            aria-autocomplete="list"
            aria-controls="search-results"
            aria-activedescendant={
              activeIndex >= 0 ? `search-result-${activeIndex}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
          />

          <div className="flex items-center gap-2 flex-shrink-0">
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-xs px-2 py-1 rounded"
                style={{
                  backgroundColor: "rgba(0,0,0,0.06)",
                  color: "#9B9FA8",
                  fontFamily: "var(--font-mono)",
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
            <kbd
              className="hidden md:block text-xs px-2 py-1 rounded font-mono"
              style={{ backgroundColor: "rgba(0,0,0,0.06)", color: "#9B9FA8" }}
            >
              ESC
            </kbd>
          </div>
        </div>

        {/* Results */}
        <div
          id="search-results"
          className="py-2 overflow-y-auto"
          style={{ maxHeight: "min(420px, 50vh)" }}
          role="listbox"
          aria-label="Search results"
        >
          {/* No results */}
          {query.length > 1 && results.length === 0 && (
            <div className="px-5 py-8 text-center">
              <p className="text-sm" style={{ color: "#9B9FA8" }}>
                No results for <strong style={{ color: "var(--color-ink)" }}>"{query}"</strong>
              </p>
              <p className="text-xs mt-1" style={{ color: "#C0C3CA" }}>
                We haven't conquered this niche yet. Be the first.
              </p>
            </div>
          )}

          {/* Section header when browsing */}
          {!query && results.length > 0 && (
            <p
              className="px-5 py-2 text-xs font-semibold tracking-widest uppercase"
              style={{ color: "#C0C3CA" }}
            >
              Start exploring
            </p>
          )}

          {/* Results list */}
          {results.length > 0 && (
            <div ref={listRef} role="group">
              {results.map((item, i) => (
                <Link
                  key={`${item.type}-${i}`}
                  id={`search-result-${i}`}
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className="flex items-center gap-3 px-5 py-3 transition-colors"
                  style={{
                    backgroundColor:
                      activeIndex === i ? "rgba(0,0,0,0.04)" : "transparent",
                  }}
                  role="option"
                  aria-selected={activeIndex === i}
                >
                  {/* Type badge */}
                  <span
                    className="flex-shrink-0 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full"
                    style={{
                      color: TYPE_COLORS[item.type],
                      background: `${TYPE_COLORS[item.type]}18`,
                    }}
                  >
                    {TYPE_LABELS[item.type]}
                  </span>

                  {/* Title + subtitle */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs truncate" style={{ color: "#9B9FA8" }}>
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Arrow */}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    style={{
                      flexShrink: 0,
                      color: activeIndex === i ? "var(--color-olive)" : "#D0D3DA",
                      transition: "color 0.15s",
                    }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div
          className="border-t px-5 py-3 flex items-center gap-4 text-xs"
          style={{ borderColor: "rgba(0,0,0,0.06)", color: "#C0C3CA" }}
        >
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>ESC close</span>
          <span className="ml-auto">⌘K open</span>
        </div>
      </div>
    </div>
  );
}
