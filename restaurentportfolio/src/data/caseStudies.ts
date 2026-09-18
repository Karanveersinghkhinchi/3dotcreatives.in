// ─────────────────────────────────────────────────────────────
//  CASE STUDIES DATA
//  All content from audited HTML files.
//  Unverified metrics use 'DATA REQUIRED' — never fabricated.
// ─────────────────────────────────────────────────────────────

import type { CaseStudy, Metric } from './types';
import { ik, cldImg, ogImage } from '@/lib/cdn';

// Verified metric helper
function verified(label: string, value: string, context?: string): Metric {
  return { label, value, context, verified: true };
}

// Unverified / missing data
function dataRequired(label: string, context?: string): Metric {
  return { label, value: 'DATA REQUIRED', context, verified: false };
}

// ─────────────────────────────────────────────────────────────

export const shakeplus: CaseStudy = {
  slug: 'shakeplus',
  client: 'Shake Plus',
  clientSlug: 'shakeplus',
  locations: ['Nathdwara', 'Kankroli'],
  category: 'Restaurant Brand',
  services: [
    'Food Photography',
    'Ambience Photography',
    'Festival Content',
    'Influencer Campaign',
    'Social Content System',
    'Reels & Video',
  ],
  objective:
    'Build a consistent visual identity and content system for Shake Plus across two franchise locations — making the brand feel unified, desirable, and worth sharing.',
  challenge:
    'Two locations, one brand story. Nathdwara and Kankroli needed content that felt cohesive without feeling manufactured. The visual system had to work for both the product (the shakes) and the space.',
  strategy:
    'Treat Shake Plus as one growing brand, not two isolated outlets. Unified visual language: warm light, tight crop, product as the hero. Location-specific content acknowledges the local audience without fragmenting the brand.',
  creativeDirection:
    'Warm colour grading. Close-crop food macro. Human presence in the background, never the foreground. Festival content designed to feel celebratory, not commercial.',
  hero: {
    video: 'https://ik.imagekit.io/h6dbnznrl/SHAKE%20PLUS%20001.mp4',
    image: ik('DSC03945.JPG', { w: 1600, q: 85 }),
    poster: ik('DSC03945.JPG', { w: 1600, q: 80 }),
    alt: 'Shake Plus — Nathdwara',
  },
  metrics: [
    verified(
      'Campaign Result',
      'approximately ₹2,00,000 in sales in one day',
      'Single influencer campaign, Nathdwara location'
    ),
    dataRequired('Pre-campaign baseline revenue', 'Required to calculate growth'),
    dataRequired('Reach / impressions', 'Platform analytics needed'),
    dataRequired('Engagement rate', 'Platform analytics needed'),
  ],
  campaigns: [
    {
      slug: '2-lakh-one-day',
      title: '₹2,00,000 in one day',
      tagline: 'One influencer campaign. One day. What happened next.',
      result: verified(
        'Sales in one day',
        'approximately ₹2,00,000',
        'Single influencer campaign, Nathdwara'
      ),
      standaloneUrl: '/work/2-lakh-one-day',
      media: [],
    },
  ],
  gallery: [], // Populated from shakeplusMedia in components
  videos: [],  // Populated from shakeplusMedia in components
  nextSlug: 'sakhdi',
  nextLabel: 'Sakhdi',
  seo: {
    title: 'Shake Plus — Brand Story · 3dotcreatives',
    description:
      'One brand. Two locations. How 3dotcreatives built the visual identity and content system for Shake Plus across Nathdwara and Kankroli.',
    ogImage: ogImage('DSC03945.JPG'),
  },
};

// ─────────────────────────────────────────────────────────────

export const sakhdi: CaseStudy = {
  slug: 'sakhdi',
  client: 'Sakhdi',
  clientSlug: 'sakhdi',
  locations: ['Rajasthan'],
  category: 'Restaurant',
  services: [
    'Food Photography',
    'Ambience Photography',
    'Creative Direction',
    'Space Documentation',
  ],
  objective:
    'Create a body of photography and visual documentation that captures the character of Sakhdi — the space, the craft, and the detail that makes it worth visiting.',
  challenge:
    'Communicating the sensory experience of a restaurant through a screen. The visual approach had to prioritise texture, depth and mood over bright commercial aesthetics.',
  strategy:
    'Let the space speak. Natural light, honest compositions. Food photography that emphasises craft and presentation, not artifice. A visual library that works for both social content and brand identity.',
  creativeDirection:
    'Muted, earthy palette. Depth of field over wide compositions. Emphasis on material detail: texture of surfaces, weight of pottery, colour of food against stone.',
  hero: {
    image: cldImg('shakdi_new_004', { w: 1800, q: 85 }),
    alt: 'Sakhdi — restaurant interior',
  },
  metrics: [
    // No verified business results for Sakhdi — honest approach
    dataRequired(
      'Business results',
      'No documented sales figures available for this engagement'
    ),
  ],
  campaigns: [],
  gallery: [], // Populated from sakhdiMedia
  videos: [],
  nextSlug: '2-lakh-one-day',
  nextLabel: '₹2L Campaign',
  seo: {
    title: 'Sakhdi — 3dotcreatives',
    description:
      'Photography, ambience and creative direction for Sakhdi. The space, the craft, the detail.',
    ogImage: cldImg('shakdi_new_004', { w: 1200, q: 85 }),
  },
};

// ─────────────────────────────────────────────────────────────

export const twoLakhCampaign = {
  slug: '2-lakh-one-day',
  title: '₹2,00,000 in one day',
  eyebrow: 'CASE STUDY · SHAKE PLUS · NATHDWARA',
  tagline: 'One influencer campaign. One day. What happened next.',
  sections: {
    opportunity: {
      eyebrow: 'THE OPPORTUNITY',
      heading: 'The moment that made it possible.',
      body: 'Nathdwara has a concentrated local audience with high engagement on short-form content. The brand had built a visual library worth showing — but had not yet placed it in front of the right audience through the right voice. The gap between the product quality and the brand\'s social reach was the opportunity.',
      media: ik('DSC03945.JPG', { w: 900, ar: '4-3', q: 85 }),
      mediaAlt: 'Shake Plus — the product worth showing',
    },
    influencer: {
      eyebrow: 'THE INFLUENCER',
      heading: 'One person. The right audience.',
      body: 'A micro-influencer selected for local relevance and authentic credibility — not follower count. The selection criteria: genuine Nathdwara presence, audience that overlaps with the restaurant\'s potential visitors, and a content style that matches the brand\'s warmth.',
      influencerName: dataRequired('Influencer name / handle'),
      followerCount: dataRequired('Follower count'),
      video: 'https://ik.imagekit.io/h6dbnznrl/VID_20251009_234052_925.mp4',
      videoPoster: ik('DSC07233.jpg', { w: 600, q: 80 }),
    },
    execution: {
      eyebrow: 'THE EXECUTION',
      heading: 'Content published. The audience reached.',
      steps: [
        {
          num: 'ONE VIDEO',
          body: 'Crafted to feel native to the feed, not an advertisement. The format, pacing and tone matched what the influencer\'s audience expected — but the content pointed directly at the restaurant.',
        },
        {
          num: 'ONE AUDIENCE',
          body: 'Local Nathdwara viewers who already trusted this creator. Not a mass broadcast — a targeted placement with a warm introduction.',
        },
        {
          num: 'ONE MOMENT',
          body: 'Published at the right time on the right platform. The window between content going live and the restaurant being open was the entire strategy.',
        },
      ],
    },
    result: {
      eyebrow: 'THE RESULT',
      number: '₹2,00,000',
      sublabel: 'APPROXIMATELY, IN ONE DAY',
      body: 'Approximately ₹2,00,000 in sales generated in a single day. We don\'t claim a return on ad spend. We show you what happened when the door opened.',
      noRoas: true, // Never display ROAS
      noReach: true, // Never display reach
      noImpressions: true, // Never display impressions
    },
    whatThisMeans: {
      eyebrow: 'WHAT THIS MEANS FOR YOUR RESTAURANT',
      heading: 'One well-targeted campaign can change the trajectory of a week.',
      body: 'Not through automation. Not through a mass media buy. Through the right creative, placed with the right voice, in front of the right local audience. The infrastructure for this exists. The question is whether your restaurant has the visual material to make it work.',
    },
  },
  noFabricatedMetrics: [
    'ROAS',
    'Reach',
    'Impressions',
    'Conversion rate',
    'Follower count',
    'Footfall',
    'Percentage growth',
  ],
  seo: {
    title: '₹2,00,000 in One Day — Shake Plus · 3dotcreatives',
    description:
      'One influencer campaign. One day. How a single campaign generated approximately ₹2,00,000 in sales for Shake Plus, Nathdwara.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
    canonical: 'https://3dotcreatives.com/work/2-lakh-one-day',
  },
};

// ─────────────────────────────────────────────────────────────

export const trendingContent = {
  slug: 'trending-content',
  title: 'Content That Made People Stop Scrolling',
  eyebrow: 'THE CREATIVE · TRENDING',
  tagline: 'What happens when restaurant content is made to feel native to the feed.',
  sections: {
    creative: {
      eyebrow: 'THE CREATIVE',
      heading: 'One idea. Execute it properly.',
      body: 'A restaurant reel designed to feel like something the viewer chose to watch — not an advertisement they scrolled past. The idea: make the food look the way it feels to eat it.',
    },
    hook: {
      eyebrow: 'THE HOOK',
      heading: 'The first three seconds.',
      body: 'The opening shot creates a visual reason to keep watching before the viewer has consciously decided to. Warm light, motion, close crop. No text overlay. No music drop. Just the product.',
      video: 'https://ik.imagekit.io/h6dbnznrl/cafe%20reel%20001.mp4',
      videoPoster: ik('DSC03945.JPG', { w: 1200, q: 80 }),
    },
    visualLanguage: {
      eyebrow: 'THE VISUAL LANGUAGE',
      heading: 'What makes it look different.',
      pillars: [
        {
          label: 'Colour Grading',
          body: 'Warm tones calibrated to the food, not to a preset. The grading reinforces appetite — not aesthetic.',
        },
        {
          label: 'Composition',
          body: 'Close-crop. The frame is tighter than most restaurant content. Forces the viewer\'s attention to the subject.',
        },
        {
          label: 'Human Presence',
          body: 'Present in the background, never the foreground. Creates life without making the food secondary.',
        },
      ],
    },
    distribution: {
      eyebrow: 'THE DISTRIBUTION',
      platform: 'Instagram Reels',
      method: 'Organic — no paid promotion',
      timing: dataRequired('Publish date / time'),
    },
    response: {
      eyebrow: 'THE RESPONSE',
      views: dataRequired('View count'),
      engagement: dataRequired('Engagement rate'),
      saves: dataRequired('Save count'),
      reach: dataRequired('Reach'),
      note: 'Verified numbers only. Platform analytics required.',
    },
    takeaway: {
      eyebrow: 'THE TAKEAWAY',
      body: 'Restaurant content that performs isn\'t louder than the competition. It\'s more specific. The details that make a restaurant worth visiting — light, texture, craft, warmth — are the same details that make content worth watching. The two aren\'t separate disciplines.',
    },
  },
  seo: {
    title: 'Content That Made People Stop Scrolling · 3dotcreatives',
    description:
      'The visual strategy behind 3dotcreatives\' most-engaged restaurant reel — what made it work.',
    ogImage: ik('DSC03945.JPG', { w: 1200, q: 85 }),
    canonical: 'https://3dotcreatives.com/work/trending-content',
  },
};

export const caseStudies: CaseStudy[] = [shakeplus, sakhdi];
