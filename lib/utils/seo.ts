// lib/utils/seo.ts
// SEO metadata generators and JSON-LD schema builders

import type { Metadata } from "next";

const BASE_URL = "https://3dotcreatives.in";
const SITE_NAME = "3dotcreatives";
const DEFAULT_TITLE = "3dotcreatives — We Don't Shoot Content. We Build Attention.";
const DEFAULT_DESCRIPTION =
  "India's premier creative production studio. Cinematic brand films, commercial photography, drone, and content for luxury hospitality, fashion, jewellery, and premium brands.";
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
  const fullTitle = title ? `${title} — 3dotcreatives` : DEFAULT_TITLE;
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
      // GEO — AI Search Optimization signals
      "geo.region": "IN-RJ",
      "geo.placename": "Nathdwara, Rajasthan",
      "og:locale:alternate": "hi_IN",
    },
  };
}

// ─── JSON-LD Schemas ────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${BASE_URL}/#organization`,
    name: "3dotcreatives",
    alternateName: ["3 Dot Creatives", "3DOTVERSE"],
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    image: DEFAULT_OG_IMAGE,
    description: DEFAULT_DESCRIPTION,
    foundingDate: "2019",
    founder: {
      "@type": "Person",
      name: "Founder, 3dotcreatives",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nathdwara",
      addressLocality: "Nathdwara",
      addressRegion: "Rajasthan",
      postalCode: "313301",
      addressCountry: "IN",
    },
    areaServed: [
      "Nathdwara",
      "Udaipur",
      "Rajsamand",
      "Jaipur",
      "Ahmedabad",
      "Surat",
      "India",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-7296902012",
        contactType: "customer service",
        contactOption: "TollFree",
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
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Film Production" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Photography" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drone Cinematography" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Content Production" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Product Photography" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & Identity" } },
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

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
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
