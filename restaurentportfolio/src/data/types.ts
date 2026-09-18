// ─────────────────────────────────────────────────────────────
//  3DOTCREATIVES — Shared Type Definitions
//  All data flows through these types. No fabrication.
// ─────────────────────────────────────────────────────────────

export type MediaCategory =
  | 'food'
  | 'ambience'
  | 'creativePost'
  | 'festival'
  | 'campaign'
  | 'video';

export type AspectRatio = 'portrait' | 'landscape' | 'square';

export type ClientSlug = 'shakeplus' | 'sakhdi';

export type Location = 'nathdwara' | 'kankroli';

export interface MediaAsset {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  category: MediaCategory;
  aspectRatio: AspectRatio;
  location?: Location;
  client: ClientSlug;
  featured?: boolean;
  width?: number;
  height?: number;
}

// Metric: verified = true means it's real data; false = DATA REQUIRED
export interface Metric {
  label: string;
  value: string; // Use 'DATA REQUIRED' string when unverified
  context?: string;
  verified: boolean;
}

export interface Campaign {
  slug: string;
  title: string;
  tagline: string;
  result: Metric;
  standaloneUrl: string;
  media: MediaAsset[];
}

export interface CaseStudy {
  slug: string;
  client: string;
  clientSlug: ClientSlug;
  locations: string[];
  category: string;
  services: string[];
  objective: string;
  challenge: string;
  strategy: string;
  creativeDirection: string;
  hero: {
    video?: string;
    image: string;
    poster?: string;
    alt: string;
  };
  metrics: Metric[];
  campaigns: Campaign[];
  gallery: MediaAsset[];
  videos: MediaAsset[];
  nextSlug: string;
  nextLabel: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export interface Service {
  number: string;
  category: string;
  outcome: string;
  description: string;
  items: string[];
  mediaUrl: string;
  mediaAlt: string;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}
