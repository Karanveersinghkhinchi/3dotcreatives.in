import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data/projects";

// P0-01: www canonical — must match BASE_URL in lib/utils/seo.ts
const BASE_URL = "https://www.3dotcreatives.in";

// P0-41: Real lastModified dates instead of always-fresh now().
// Static pages: use their actual last significant content update date.
// Projects: ideally use project.updatedAt — using year as a proxy for now.
const SITE_LAUNCH = "2024-01-01";
const CONTENT_UPDATE = "2025-09-01"; // last major content update

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/vault`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/industries`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: SITE_LAUNCH,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/studio`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8, // P0-02: /studio is now unblocked and included at proper priority
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: SITE_LAUNCH,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/locations/dubai`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/locations/usa`,
      lastModified: CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // P0-07: Journal and Lab removed from sitemap until real content exists.
    // They remain accessible at their URLs but not indexed/crawled.
  ];

  const industryPages: MetadataRoute.Sitemap = [
    "hospitality",
    "fashion",
    "jewellery",
    "realestate",
    "sports",
    "food",
    "events",
    "education",
    "stone",
  ].map((id) => ({
    url: `${BASE_URL}/industries/${id}`,
    lastModified: CONTENT_UPDATE,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectPages: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${BASE_URL}/vault/${p.slug}`,
    // Use project year as proxy for creation date until updatedAt field exists
    lastModified: `${p.year}-06-01`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticPages, ...industryPages, ...projectPages];
}
