// ─────────────────────────────────────────────────────────────
//  CDN URL Builders — ImageKit + Cloudinary
//  All media goes through these helpers. Never hardcode transforms.
// ─────────────────────────────────────────────────────────────

const IK_BASE = 'https://ik.imagekit.io/h6dbnznrl';
const IK_BASE2 = 'https://ik.imagekit.io/uu5ybpenz';
const CLD_BASE = 'https://res.cloudinary.com/dtymagpoi';
const CLD2_BASE = 'https://res.cloudinary.com/dm2cselvt';


// ImageKit image with transforms
export function ik(
  file: string,
  opts: {
    w?: number;
    h?: number;
    ar?: string;   // e.g. '4-3', '9-16', '16-9'
    q?: number;
    f?: string;    // format: 'webp', 'avif'
  } = {}
): string {
  const params: string[] = ['f-webp'];
  if (opts.f) params[0] = `f-${opts.f}`;
  if (opts.w) params.push(`w-${opts.w}`);
  if (opts.h) params.push(`h-${opts.h}`);
  if (opts.ar) params.push(`ar-${opts.ar}`);
  if (opts.q) params.push(`q-${opts.q}`);
  const tr = params.join(',');
  // Handle files with query strings already
  const base = file.startsWith('http') ? file.split('?')[0] : `${IK_BASE}/${file}`;
  return `${base}?tr=${tr}`;
}

// ImageKit from secondary bucket (uu5ybpenz — Sakhdi images)
export function ik2(
  file: string,
  opts: { w?: number; ar?: string; q?: number } = {}
): string {
  const params: string[] = ['f-webp'];
  if (opts.w) params.push(`w-${opts.w}`);
  if (opts.ar) params.push(`ar-${opts.ar}`);
  if (opts.q) params.push(`q-${opts.q}`);
  return `${IK_BASE2}/${file}?tr=${params.join(',')}`;
}

// ImageKit video URL (no transforms for video — just direct URL)
export function ikVideo(file: string): string {
  return `${IK_BASE}/${encodeURIComponent(file)}`;
}

// Cloudinary image
export function cldImg(
  publicId: string,
  opts: { w?: number; q?: number; ar?: string } = {}
): string {
  const transforms: string[] = ['f_webp'];
  if (opts.q !== undefined) transforms.push(`q_${opts.q}`);
  if (opts.w) transforms.push(`w_${opts.w}`);
  if (opts.ar) transforms.push(`ar_${opts.ar.replace('-', ':').replace('_', ':')}`);
  return `${CLD_BASE}/image/upload/${transforms.join(',')}/${publicId}`;
}

// Cloudinary video
export function cldVideo(publicId: string): string {
  return `${CLD_BASE}/video/upload/${publicId}`;
}

// OG image (1200x630 for social sharing)
export function ogImage(file: string): string {
  return ik(file, { w: 1200, q: 85 });
}

// Srcset string for responsive images
export function ikSrcset(file: string, widths: number[], ar?: string): string {
  return widths
    .map(w => `${ik(file, { w, ar, q: 85 })} ${w}w`)
    .join(', ');
}

export function cldSrcset(publicId: string, widths: number[]): string {
  return widths
    .map(w => `${cldImg(publicId, { w, q: 85 })} ${w}w`)
    .join(', ');
}

// ImageKit base URLs for direct reference
export const IK = IK_BASE;
export const IK2 = IK_BASE2;
export const CLD = CLD_BASE;

// ── dm2cselvt Cloudinary (new cloud — confirmed working) ──────
export function cld2Video(publicId: string): string {
  return `${CLD2_BASE}/video/upload/${publicId}`;
}

// All confirmed video public IDs — dm2cselvt cloud
export const VIDEOS = {
  // ShakePlus
  shakePlusHero:      cld2Video('SHAKE_PLUS_001_kbbp5w'),              // coffee / café hero
  influencerCampaign: cld2Video('VID_20251009_234052_925_1_gn19ul'),   // ₹2L campaign
  overallReel:        cld2Video('over_all_002_fpkwzv'),                // overall brand reel
  productVideo:       cld2Video('VID_20251001_042627_987_p3ei8x'),     // product/kitchen
  cafeReel:           cld2Video('cafe_reel_001_cx9gst'),               // café reel
  kankroliReel:       cld2Video('kankroli_reel._002mp4_uui6br'),       // Kankroli location
  specialPortrait:    cld2Video('VID_20260429_224016_023_bhhibd'),     // rotate 90° for portrait
  beverages:          cld2Video('SHAKE_bsw1nd'),                       // beverages
  diwali:             cld2Video('VID_20251019_201337_279_eruhh8'),     // Diwali festival
  foodVideo:          cld2Video('shake_001_xlptdf'),                   // food

  // Sakhdi — Shreenathji temple area restaurant
  sakhdiReel1:        cld2Video('Sakhdi05_ypdkfi'),                    // main atmosphere reel
  sakhdiReel2:        cld2Video('shakdi_007_e9x28l'),                  // second reel
  sakhdiReel3:        cld2Video('Sakhdi02_hibxau'),                    // third reel
  sakhdiKids:         cld2Video('shakdi_new_8_b1ethx'),                // family/kids moment — show beautifully
} as const;
