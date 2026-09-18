// lib/store/universe.ts
// Zustand global state for the 3DOTVERSE
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UniverseType =
  | "default"
  | "hospitality"
  | "fashion"
  | "jewellery"
  | "realestate"
  | "sports"
  | "food"
  | "mining"
  | "education"
  | "events"
  | "stone";

export interface UniverseConfig {
  id: UniverseType;
  label: string;
  accent: string;
  bg: string;
  tagline: string;
  emoji: string;
}

export const UNIVERSES: Record<UniverseType, UniverseConfig> = {
  default: {
    id: "default",
    label: "All",
    accent: "#3D4A2E",
    bg: "#FAFAF8",
    tagline: "We Build Attention.",
    emoji: "◉",
  },
  hospitality: {
    id: "hospitality",
    label: "Hospitality",
    accent: "#8B6F47",
    bg: "#F5EFE6",
    tagline: "Hotels don't sell rooms. They sell a feeling.",
    emoji: "🏨",
  },
  fashion: {
    id: "fashion",
    label: "Fashion",
    accent: "#C9556A",
    bg: "#FAF0F2",
    tagline: "Every frame is a statement.",
    emoji: "✦",
  },
  jewellery: {
    id: "jewellery",
    label: "Jewellery",
    accent: "#C9A84C",
    bg: "#0A0A12",
    tagline: "Luxury demands perfection in every pixel.",
    emoji: "◈",
  },
  realestate: {
    id: "realestate",
    label: "Real Estate",
    accent: "#2D4A3E",
    bg: "#EAECEA",
    tagline: "Stop selling floors. Start selling lifestyles.",
    emoji: "⬡",
  },
  sports: {
    id: "sports",
    label: "Sports",
    accent: "#C8F400",
    bg: "#080808",
    tagline: "Speed. Power. Dominance.",
    emoji: "⚡",
  },
  food: {
    id: "food",
    label: "Food & Beverage",
    accent: "#E05A2B",
    bg: "#FFF9F0",
    tagline: "Make them taste it before they taste it.",
    emoji: "◐",
  },
  mining: {
    id: "mining",
    label: "Industrial",
    accent: "#FF6B35",
    bg: "#1C2126",
    tagline: "Scale. Precision. Impact.",
    emoji: "⬟",
  },
  education: {
    id: "education",
    label: "Education",
    accent: "#2D5F3F",
    bg: "#EFF6FF",
    tagline: "Shape the minds that shape the future.",
    emoji: "◎",
  },
  events: {
    id: "events",
    label: "Events",
    accent: "#D4820A",
    bg: "#0E0B08",
    tagline: "Every event deserves a film that outlasts the night.",
    emoji: "⬡",
  },
  stone: {
    id: "stone",
    label: "Natural Stone",
    accent: "#C9A87C",
    bg: "#111010",
    tagline: "From geology to cinema.",
    emoji: "◈",
  },
};

interface UniverseStore {
  current: UniverseType;
  previous: UniverseType;
  isMuted: boolean;
  isSearchOpen: boolean;
  scrollVelocity: number;
  lastVisitedUniverse: UniverseType | null;

  setUniverse: (universe: UniverseType) => void;
  toggleMute: () => void;
  setSearchOpen: (open: boolean) => void;
  setScrollVelocity: (velocity: number) => void;
}

export const useUniverseStore = create<UniverseStore>()(
  persist(
    (set, get) => ({
      current: "default",
      previous: "default",
      isMuted: true,
      isSearchOpen: false,
      scrollVelocity: 0,
      lastVisitedUniverse: null,

      setUniverse: (universe) => {
        const prev = get().current;
        set({
          previous: prev,
          current: universe,
          lastVisitedUniverse: universe !== "default" ? universe : get().lastVisitedUniverse,
        });
        // Apply to DOM
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-universe", universe);
        }
      },

      toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setScrollVelocity: (velocity) => set({ scrollVelocity: velocity }),
    }),
    {
      name: "3dotverse-universe",
      partialize: (state) => ({
        lastVisitedUniverse: state.lastVisitedUniverse,
        isMuted: state.isMuted,
      }),
    }
  )
);
