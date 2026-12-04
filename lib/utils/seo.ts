// lib/utils/seo.ts — SEO metadata generators and JSON-LD schema builders

import type { Metadata } from "next";

// P0-01: Single canonical hostname — www is the brand URL (live site is www)
const BASE_URL = "https://www.3dotcreatives.in";
const SITE_NAME = "3dotcreatives";
const DEFAULT_TITLE =
  "3dotcreatives — Creative Production Studio | Brand Films & Commercial Photography";
const DEFAULT_DESCRIPTION =
  "Creative production studio based in Rajasthan, India. Brand films, commercial photography, drone cinematography and visual storytelling for luxury hospitality, fashion, food, jewellery, real estate and ambitious brands. Available worldwide.";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og/default.jpg`;

export function generateMetadata({
  title,
  description,
  path = "",
  ogImage,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  // P1: Prevent double brand name in page titles
  const fullTitle = title
    ? title.includes("3dotcreatives")
      ? title
      : `${title} — 3dotcreatives`
    : DEFAULT_TITLE;
  const fullDescription = description || DEFAULT_DESCRIPTION;
  const url = `${BASE_URL}${path}`;
  const image = ogImage || DEFAULT_OG_IMAGE;

  return {
    title: fullTitle,
    description: fullDescription,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [image],
      creator: "@3dotcreatives",
      site: "@3dotcreatives",
    },
    other: {
      "geo.region": "IN-RJ",
      "geo.placename": "Nathdwara, Rajasthan",
      "og:locale:alternate": "hi_IN",
    },
  };
}

// ─── JSON-LD Schemas ─────────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${BASE_URL}/#organization`,
    name: "3dotcreatives",
    alternateName: ["3 Dot Creatives", "3DOTCREATIVES"],
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    image: DEFAULT_OG_IMAGE,
    description: DEFAULT_DESCRIPTION,
    foundingDate: "2019",
    // P0: Founders correctly named — matches Studio page
    founder: [
      {
        "@type": "Person",
        name: "Karanveer Singh Khinchi",
        jobTitle: "Founder, DOP & Writer",
      },
      {
        "@type": "Person",
        name: "Pradhuman Singh",
        jobTitle: "Co-Founder, Creative Director & Photographer",
      },
      {
        "@type": "Person",
        name: "Preet Suthar",
        jobTitle: "Co-Founder & Cinematographer",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nathdwara",
      addressLocality: "Nathdwara",
      addressRegion: "Rajasthan",
      postalCode: "313301",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United States" },
      "Nathdwara",
      "Udaipur",
      "Jaipur",
      "Mumbai",
      "Dubai",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-7296902012",
        contactType: "customer service",
        // P0: Removed incorrect TollFree label — standard Indian mobile number
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      "https://instagram.com/3dotcreatives",
      "https://facebook.com/3dotcreatives",
      "https://linkedin.com/company/3dotcreatives",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative Production Services",
      // P0: Services match the actual /services page
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Film Production" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Photography" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Content & Reels" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drone Cinematography" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Creative Direction" } },
      ],
    },
  };
}

export function projectSchema(project: {
  title: string;
  client: string;
  description: string;
  slug: string;
  heroImage: string;
  year: number;
  industry: string;
  deliverables: string[];
  result: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    creator: {
      "@type": "Organization",
      name: "3dotcreatives",
      url: BASE_URL,
    },
    client: project.client,
    description: project.description,
    url: `${BASE_URL}/vault/${project.slug}`,
    image: project.heroImage,
    dateCreated: `${project.year}`,
    genre: project.industry,
    keywords: [...project.deliverables, project.industry, "3dotcreatives"],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}

/** P1: VideoObject schema for project pages with significant video assets */
export function videoObjectSchema(video: {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  embedUrl?: string;
  uploadDate: string;
  duration?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.name,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    contentUrl: video.contentUrl,
    ...(video.embedUrl ? { embedUrl: video.embedUrl } : {}),
    uploadDate: video.uploadDate,
    ...(video.duration ? { duration: video.duration } : {}),
    publisher: {
      "@type": "Organization",
      name: "3dotcreatives",
      url: BASE_URL,
    },
  };
}
