import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // P0-02: Removed /studio/ — it's a trust page with real content.
        // P0-01: Removed /_next/ — no reason to block Next.js assets.
        disallow: ["/api/", "/admin/"],
      },
      {
        // Allow major AI crawlers for GEO (Generative Engine Optimization)
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "Amazonbot"],
        allow: "/",
      },
    ],
    // P0-01: www canonical — must match BASE_URL in seo.ts
    sitemap: "https://www.3dotcreatives.in/sitemap.xml",
    host: "https://www.3dotcreatives.in",
  };
}
