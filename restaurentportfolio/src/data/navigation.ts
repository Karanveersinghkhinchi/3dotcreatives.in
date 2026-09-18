// ─────────────────────────────────────────────────────────────
//  NAVIGATION + METADATA
// ─────────────────────────────────────────────────────────────

export const navLinks = [
  { label: 'Work', href: '/work/restaurant' },
  { label: 'Growth Stories', href: '/work/shakeplus' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = [
  {
    heading: 'Work',
    links: [
      { label: 'Restaurant & Hospitality', href: '/work/restaurant' },
      { label: 'Shake Plus', href: '/work/shakeplus' },
      { label: 'Sakhdi', href: '/work/sakhdi' },
      { label: '₹2L Campaign', href: '/work/2-lakh-one-day' },
      { label: 'Trending Content', href: '/work/trending-content' },
    ],
  },
  {
    heading: 'Studio',
    links: [
      { label: 'Capabilities', href: '/capabilities' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const contact = {
  whatsapp: '+91 72969 02012',
  whatsappHref: 'https://wa.me/917296902012',
  instagram: '@3dotcreatives',
  instagramHref: 'https://www.instagram.com/3dotcreatives',
  location: 'Nathdwara, Rajasthan',
  responseTime: 'Within 48 hours',
};

export const whatsappCTA = (context: string = '') => {
  const msg = encodeURIComponent(
    `Hi 3dotcreatives! I'd like to discuss a restaurant project.${context ? '\n\n' + context : ''}`
  );
  return `${contact.whatsappHref}?text=${msg}`;
};

// Page-level SEO metadata
export const pageMeta: Record<string, { title: string; description: string; ogImage: string }> = {
  home: {
    title: '3dotcreatives — Hospitality Creative Studio · Nathdwara, Rajasthan',
    description:
      'Visual content and marketing systems for restaurants, cafés and hospitality brands. Based in Nathdwara, Rajasthan.',
    ogImage: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-1200,q-85',
  },
  restaurant: {
    title: 'Restaurant & Hospitality — 3dotcreatives',
    description:
      'Visual content and marketing systems for restaurants, cafés and hospitality brands in Rajasthan.',
    ogImage: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-1200,q-85',
  },
  capabilities: {
    title: 'Capabilities — 3dotcreatives · Hospitality Creative Studio',
    description:
      'Restaurant photography, food films, influencer campaigns, social content systems, and growth strategy for hospitality businesses.',
    ogImage: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-1200,q-85',
  },
  about: {
    title: 'About — 3dotcreatives · Hospitality Creative Studio',
    description:
      'A creative studio built inside restaurants. Based in Nathdwara, Rajasthan.',
    ogImage: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-1200,q-85',
  },
  contact: {
    title: 'Start a Project — 3dotcreatives',
    description:
      'Tell us about your restaurant. Based in Nathdwara, Rajasthan — working with hospitality brands across India.',
    ogImage: 'https://ik.imagekit.io/h6dbnznrl/DSC03945.JPG?tr=f-webp,w-1200,q-85',
  },
};
