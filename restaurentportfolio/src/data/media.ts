// ─────────────────────────────────────────────────────────────
//  MEDIA DATA — All confirmed real assets
//  Every URL traced to the audited source files.
//  category + location tags enable filtering without rebuilds.
// ─────────────────────────────────────────────────────────────

import type { MediaAsset, MediaCategory, Location } from './types';
import { ik, cldImg } from '@/lib/cdn';

// ── SHAKEPLUS ─────────────────────────────────────────────────

export const shakeplusMedia: MediaAsset[] = [
  // Food strip (7 images from audit)
  {
    id: 'sp-food-03',
    type: 'image',
    src: ik('03.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus food photography',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
    featured: false,
  },
  {
    id: 'sp-food-04',
    type: 'image',
    src: ik('04.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus product shot',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-food-05',
    type: 'image',
    src: ik('05.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus signature item',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-food-09',
    type: 'image',
    src: ik('09.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus menu photography',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
    featured: true,
  },
  {
    id: 'sp-food-13',
    type: 'image',
    src: ik('13.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus food detail',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-food-17',
    type: 'image',
    src: ik('17.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus close-up shot',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-food-20',
    type: 'image',
    src: ik('20.jpg', { w: 800, q: 85 }),
    alt: 'Shake Plus product photography',
    category: 'food',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  // Ambience
  {
    id: 'sp-amb-01',
    type: 'image',
    src: ik('DSC03945.JPG', { w: 1600, q: 85 }),
    alt: 'Shake Plus Nathdwara interior',
    category: 'ambience',
    aspectRatio: 'landscape',
    location: 'nathdwara',
    client: 'shakeplus',
    featured: true,
  },
  {
    id: 'sp-amb-02',
    type: 'image',
    src: ik('DSC07235.jpg', { w: 1600, q: 85 }),
    alt: 'Shake Plus Kankroli space',
    category: 'ambience',
    aspectRatio: 'landscape',
    location: 'kankroli',
    client: 'shakeplus',
  },
  {
    id: 'sp-amb-03',
    type: 'image',
    src: ik('DSC07233.jpg', { w: 1200, q: 85 }),
    alt: 'Shake Plus Kankroli ambience',
    category: 'ambience',
    aspectRatio: 'landscape',
    location: 'kankroli',
    client: 'shakeplus',
  },
  // Social / Creative Posts
  {
    id: 'sp-social-01',
    type: 'image',
    src: ik('1.webp', { w: 600, q: 85 }),
    alt: 'Shake Plus social creative',
    category: 'creativePost',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-social-08',
    type: 'image',
    src: ik('8.webp', { w: 600, q: 85 }),
    alt: 'Shake Plus Instagram post',
    category: 'creativePost',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-social-10',
    type: 'image',
    src: ik('10.webp', { w: 600, q: 85 }),
    alt: 'Shake Plus social content',
    category: 'creativePost',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-social-11',
    type: 'image',
    src: ik('11.webp', { w: 600, q: 85 }),
    alt: 'Shake Plus creative post',
    category: 'creativePost',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  // Festival
  {
    id: 'sp-festival-inday',
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Orange%20Illustrated%20Happy%20Independence%20Day%20Instagram%20Post%20(1)_a6b1b70c-7ab8-4ec4-86a7-cdb2cdfef9be-0000.png?tr=f-webp,w-600,q-85',
    alt: 'Independence Day festival creative',
    category: 'festival',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-festival-rakhi',
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Celebrate%20Rakhi_Vibrant%20Colorful%20Instagram%20Post-0000.png?tr=f-webp,w-600,q-85',
    alt: 'Raksha Bandhan festival creative',
    category: 'festival',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-festival-cheers',
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Cheers_Modern%20Fancy%20New%20Year%20Instagram%20Post-0000.png?tr=f-webp,w-600,q-85',
    alt: 'New Year festival creative',
    category: 'festival',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-festival-shiva',
    type: 'image',
    src: 'https://ik.imagekit.io/h6dbnznrl/Shiva%20_%20the%20beginning%20_Vibrant%20Colorful%20Instagram%20Post-0000.png?tr=f-webp,w-600,q-85',
    alt: 'Mahashivratri festival creative',
    category: 'festival',
    aspectRatio: 'square',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  // Videos
  {
    id: 'sp-video-hero',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/SHAKE%20PLUS%20001.mp4',
    poster: ik('DSC03945.JPG', { w: 1600, q: 80 }),
    alt: 'Shake Plus brand film',
    category: 'video',
    aspectRatio: 'landscape',
    location: 'nathdwara',
    client: 'shakeplus',
    featured: true,
  },
  {
    id: 'sp-video-campaign',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/VID_20251009_234052_925.mp4',
    poster: ik('DSC07233.jpg', { w: 600, q: 80 }),
    alt: 'Shake Plus influencer campaign video — ₹2,00,000 result',
    category: 'campaign',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
    featured: true,
  },
  {
    id: 'sp-video-people',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/VID_20251001_042627_987.mp4',
    poster: ik('DSC07235.jpg', { w: 600, q: 80 }),
    alt: 'Shake Plus team and people',
    category: 'video',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-video-kankroli',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/kankroli%20reel.%20002mp4.mp4',
    poster: ik('DSC07235.jpg', { w: 600, q: 80 }),
    alt: 'Shake Plus Kankroli reel',
    category: 'video',
    aspectRatio: 'portrait',
    location: 'kankroli',
    client: 'shakeplus',
  },
  {
    id: 'sp-video-cafe-reel',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/cafe%20reel%20001.mp4',
    poster: ik('DSC07233.jpg', { w: 600, q: 80 }),
    alt: 'Restaurant reel — trending content',
    category: 'video',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-video-overall',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/over%20all%20002.mp4',
    poster: ik('DSC03945.JPG', { w: 800, q: 80 }),
    alt: 'Shake Plus content system overview',
    category: 'video',
    aspectRatio: 'landscape',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  // Festival videos
  {
    id: 'sp-video-festival-diwali',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/VID_20251019_201337_279.mp4',
    poster: ik('DSC03945.JPG', { w: 600, q: 80 }),
    alt: 'Festival video content',
    category: 'festival',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
  {
    id: 'sp-video-festival-2',
    type: 'video',
    src: 'https://ik.imagekit.io/h6dbnznrl/Happy_20250809_005117_0001.mp4',
    poster: ik('DSC03945.JPG', { w: 600, q: 80 }),
    alt: 'Festival celebration video',
    category: 'festival',
    aspectRatio: 'portrait',
    location: 'nathdwara',
    client: 'shakeplus',
  },
];

// ── SAKHDI ────────────────────────────────────────────────────

export const sakhdiMedia: MediaAsset[] = [
  {
    id: 'sk-amb-hero',
    type: 'image',
    src: cldImg('shakdi_new_004', { w: 1800, q: 85 }),
    alt: 'Sakhdi restaurant — signature space',
    category: 'ambience',
    aspectRatio: 'landscape',
    client: 'sakhdi',
    featured: true,
  },
  {
    id: 'sk-amb-01',
    type: 'image',
    src: cldImg('sakhdi01', { w: 1000, q: 85 }),
    alt: 'Sakhdi interior — left',
    category: 'ambience',
    aspectRatio: 'landscape',
    client: 'sakhdi',
  },
  {
    id: 'sk-amb-02',
    type: 'image',
    src: cldImg('sakhdi02', { w: 700, q: 85 }),
    alt: 'Sakhdi space detail',
    category: 'ambience',
    aspectRatio: 'portrait',
    client: 'sakhdi',
  },
  {
    id: 'sk-craft-03',
    type: 'image',
    src: cldImg('sakhdi03', { w: 800, q: 85 }),
    alt: 'Sakhdi craft detail',
    category: 'food',
    aspectRatio: 'portrait',
    client: 'sakhdi',
    featured: true,
  },
  {
    id: 'sk-plate-04',
    type: 'image',
    src: cldImg('sakhdi04', { w: 700, q: 85 }),
    alt: 'Sakhdi plate portrait',
    category: 'food',
    aspectRatio: 'portrait',
    client: 'sakhdi',
  },
  {
    id: 'sk-plate-05',
    type: 'image',
    src: cldImg('sakhdi05', { w: 900, q: 85 }),
    alt: 'Sakhdi dish landscape',
    category: 'food',
    aspectRatio: 'landscape',
    client: 'sakhdi',
  },
  {
    id: 'sk-detail-06',
    type: 'image',
    src: cldImg('sakhdi06', { w: 1800, q: 85 }),
    alt: 'Sakhdi panoramic detail',
    category: 'ambience',
    aspectRatio: 'landscape',
    client: 'sakhdi',
  },
];

// ── ALL MEDIA (combined) ───────────────────────────────────────

export const allMedia: MediaAsset[] = [...shakeplusMedia, ...sakhdiMedia];

// ── FILTER HELPERS ─────────────────────────────────────────────

export function getMediaByClient(client: MediaAsset['client']): MediaAsset[] {
  return allMedia.filter(m => m.client === client);
}

export function getMediaByCategory(
  media: MediaAsset[],
  category: MediaCategory | 'all'
): MediaAsset[] {
  if (category === 'all') return media;
  return media.filter(m => m.category === category);
}

export function getMediaByLocation(
  media: MediaAsset[],
  location: Location
): MediaAsset[] {
  return media.filter(m => m.location === location);
}

export type { MediaCategory, Location } from './types';
