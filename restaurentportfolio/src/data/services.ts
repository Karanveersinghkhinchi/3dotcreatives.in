// ─────────────────────────────────────────────────────────────
//  SERVICES DATA — Outcome-grouped, not feature-listed
// ─────────────────────────────────────────────────────────────

import type { Service } from './types';
import { ik } from '@/lib/cdn';

export const services: Service[] = [
  {
    number: '01',
    category: 'Food',
    outcome: 'Make the food irresistible.',
    description:
      'Food that looks as good as it tastes. Close-crop photography, product films and reels that make the viewer want to taste what they\'re seeing.',
    items: ['Food Photography', 'Product Films', 'Menu Shoots', 'Trending Reels'],
    mediaUrl: ik('17.jpg', { w: 900, ar: '4-3', q: 85 }),
    mediaAlt: 'Food photography — Shake Plus',
  },
  {
    number: '02',
    category: 'Ambience',
    outcome: 'Make the space desirable.',
    description:
      'Ambience photography and lifestyle films that communicate the experience of being in the room — before the visitor has arrived.',
    items: ['Ambience Photography', 'Lifestyle Films', 'Interior Direction'],
    mediaUrl: ik('DSC03945.JPG', { w: 900, ar: '4-3', q: 85 }),
    mediaAlt: 'Ambience photography — restaurant interior',
  },
  {
    number: '03',
    category: 'Campaign',
    outcome: 'Make people talk.',
    description:
      'Campaigns and content that move from the screen to the street. Influencer partnerships selected for audience relevance, not follower count.',
    items: ['Influencer Campaigns', 'Launch Campaigns', 'Festival Content', 'Viral Strategy'],
    mediaUrl: ik('DSC07235.jpg', { w: 900, ar: '4-3', q: 85 }),
    mediaAlt: 'Campaign content',
  },
  {
    number: '04',
    category: 'Social',
    outcome: 'Keep the brand alive.',
    description:
      'A consistent content system that keeps the restaurant visible between campaigns. Social content, creative posts, brand direction.',
    items: ['Social Content', 'Creative Posts', 'Content Calendar', 'Brand Direction'],
    mediaUrl: ik('1.webp', { w: 900, ar: '4-3', q: 85 }),
    mediaAlt: 'Social content system',
  },
  {
    number: '05',
    category: 'Performance',
    outcome: 'Turn attention into visits.',
    description:
      'Paid media and performance campaigns that convert audience attention into table reservations, walk-ins and orders.',
    items: ['Paid Media', 'Performance Campaigns', 'Content Strategy'],
    mediaUrl: ik('13.jpg', { w: 900, ar: '4-3', q: 85 }),
    mediaAlt: 'Performance campaign',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Understand',
    body: 'The restaurant, its positioning, its audience and what commercial outcome the work needs to achieve.',
  },
  {
    number: '02',
    title: 'Direct',
    body: 'Creative direction, visual language, campaign concept. Everything that goes in front of a camera is decided before the shoot.',
  },
  {
    number: '03',
    title: 'Produce',
    body: 'Photography, film, reels, influencer content and social assets. Produced to the brief, not adapted after the fact.',
  },
  {
    number: '04',
    title: 'Distribute',
    body: 'Content systems, campaign execution and distribution. The right content in the right place at the right time.',
  },
  {
    number: '05',
    title: 'Review',
    body: 'Verified business signals. What worked, what didn\'t, what we do differently next time.',
  },
];
