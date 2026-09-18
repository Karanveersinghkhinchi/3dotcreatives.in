import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/_next/", "/studio/"],
      },
      {
        // Allow major AI crawlers for GEO
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "Amazonbot"],
        allow: "/",
      },
    ],
    sitemap: "https://3dotcreatives.in/sitemap.xml",
    host: "https://3dotcreatives.in",
  };
}
