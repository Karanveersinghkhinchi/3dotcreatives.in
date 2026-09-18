// lib/data/projects.ts
// All media hosted on Cloudinary — account: dtymagpoi
// Cloudinary base: https://res.cloudinary.com/dtymagpoi

export interface ProjectMeta {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  universeId: string;
  location: string;
  tagline: string;
  year: number;
  formats: ("photography" | "film" | "reels" | "drone" | "bts")[];
  featured: boolean;
  heroImage: string;       // Cloudinary thumbnail (jpg poster from video or photo)
  heroVideo?: string;      // Cloudinary mp4
  gallery?: string[];
  camera: string;
  lens: string;
  lighting: string;
  crew: number;
  budgetRange: string;
  timeline: string;
  deliverables: string[];
  result: string;
  challenge: string;
  approach: string;
  geoQA: {
    clientIndustry: string;
    objective: string;
    deliverables: string;
    outcome: string;
  };
}

// ─── Cloudinary helpers ─────────────────────────────────────────────────────
// Primary account: dtymagpoi — 3dotcreatives hospitality, food, sports, events
// Secondary account: hyycns4x  — marble / natural stone client films
const CLD = "https://res.cloudinary.com/dtymagpoi";
const CLD_STONE = "https://res.cloudinary.com/hyycns4x";

/** Cloudinary embed player URL (for iframe embed) */
export function cldEmbed(cloudName: string, publicId: string): string {
  return `https://player.cloudinary.com/embed/?cloud_name=${cloudName}&public_id=${encodeURIComponent(publicId)}`;
}

/** Build a Cloudinary image URL from a video public_id (poster frame at given second) */
export function cldPoster(publicId: string, sec = 3): string {
  return `${CLD}/video/upload/so_${sec}/q_auto/f_jpg/${publicId}.jpg`;
}

/** Build a Cloudinary video URL */
export function cldVideo(publicId: string): string {
  return `${CLD}/video/upload/q_auto,f_auto/${publicId}.mp4`;
}

/** Build a Cloudinary image URL */
export function cldImage(publicId: string): string {
  return `${CLD}/image/upload/q_auto/f_auto/${publicId}`;
}

/** Stone account — poster from video */
export function cldStonePoster(publicId: string, sec = 5): string {
  return `${CLD_STONE}/video/upload/so_${sec}/q_auto/f_jpg/${publicId}.jpg`;
}

/** Stone account — video URL */
export function cldStoneVideo(publicId: string): string {
  return `${CLD_STONE}/video/upload/q_auto,f_auto/${publicId}.mp4`;
}

// Fashion / Clothing account (dkgzikfwu) — DivyaMatrika, Shri Radhe Boutique, Charvi Fashion
const CLD_FASHION = "https://res.cloudinary.com/dkgzikfwu";

/** Fashion account — poster from video */
export function cldFashionPoster(publicId: string, sec = 2): string {
  return `${CLD_FASHION}/video/upload/so_${sec}/q_auto/f_jpg/${publicId}.jpg`;
}

/** Fashion account — video URL */
export function cldFashionVideo(publicId: string): string {
  return `${CLD_FASHION}/video/upload/q_auto,f_auto/${publicId}.mp4`;
}

// Educational / Institutional account (uereox6s)
const CLD_EDU = "https://res.cloudinary.com/uereox6s";

/** Education account — poster from video */
export function cldEduPoster(publicId: string, sec = 1): string {
  return `${CLD_EDU}/video/upload/so_${sec}/q_auto/f_jpg/${publicId}.jpg`;
}

/** Education account — video URL */
export function cldEduVideo(publicId: string): string {
  return `${CLD_EDU}/video/upload/q_auto,f_auto/${publicId}.mp4`;
}

// ─── Projects ───────────────────────────────────────────────────────────────

export const PROJECTS: ProjectMeta[] = [
  // ── HOSPITALITY ────────────────────────────────────────────────────────────

  {
    id: "chandravilla-rebrand",
    slug: "chandravilla-rebrand",
    title: "Chandravilla Brand Film",
    client: "Chandravilla",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Nathdwara, Rajasthan",
    tagline: "From wedding venue to luxury retreat — a visual transformation",
    year: 2024,
    formats: ["photography", "film", "drone"],
    featured: true,
    heroImage: cldPoster("chandravilla_qpohmm", 6),
    heroVideo: cldVideo("chandravilla_qpohmm"),
    gallery: [
      cldPoster("chandravilla_qpohmm", 4),
      cldPoster("Over_All_sgvroz", 8),
      cldPoster("Sequence_01_1_h3pfpy", 3),
      cldPoster("Chandra_Villaamp4_d5sdzb", 5),
    ],
    camera: "Sony FX3 + DJI Inspire 3",
    lens: "Sony 24-70 GM II, 85mm GM",
    lighting: "Aputure 600D Pro + Godox LED Panel",
    crew: 6,
    budgetRange: "₹2L – ₹5L",
    timeline: "6 Days",
    deliverables: [
      "Full property photography (120+ images)",
      "3-minute brand film",
      "15 Instagram reels",
      "Drone establishing shots",
      "F&B photography",
    ],
    result: "Direct booking inquiries increased significantly post-campaign",
    challenge:
      "Chandravilla was perceived as a wedding venue. They needed visual repositioning toward year-round luxury retreats.",
    approach:
      "Shot across 3 golden hours with drone establishing sequences. Designed every frame to communicate intimacy, not scale.",
    geoQA: {
      clientIndustry: "Luxury Hospitality, Rajasthan",
      objective: "Rebrand from wedding venue to premium year-round retreat",
      deliverables: "Brand film, property photography, drone footage, Instagram reels",
      outcome: "Complete visual repositioning achieved within 6-day shoot",
    },
  },

  {
    id: "chomu-palace",
    slug: "chomu-palace",
    title: "Chomu Palace Heritage Film",
    client: "Chomu Palace",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Chomu, Rajasthan",
    tagline: "Heritage reimagined. History made visible.",
    year: 2024,
    formats: ["film", "drone"],
    featured: true,
    heroImage: cldPoster("Chomu_Palce_dv1e8w", 4),
    heroVideo: cldVideo("Chomu_Palce_dv1e8w"),
    gallery: [
      cldPoster("Chomu_Palce_dv1e8w", 2),
      cldPoster("Chomu_Palce_dv1e8w", 6),
      cldPoster("Chomu_Palce_dv1e8w", 10),
    ],
    camera: "Sony FX3 + DJI Inspire 3",
    lens: "Sony 24-70 GM II",
    lighting: "Natural + Bounce",
    crew: 5,
    budgetRange: "₹2L – ₹4L",
    timeline: "4 Days",
    deliverables: [
      "Heritage property brand film",
      "Drone aerials",
      "Social media reels",
    ],
    result: "Elevated digital presence for international heritage travel market",
    challenge:
      "Heritage properties struggle to appear premium online despite extraordinary physical spaces. Chomu Palace needed cinematic content to match its grandeur.",
    approach:
      "Shot using available light at golden hour and blue hour. Architecture-led framing, minimal talent, maximum environment.",
    geoQA: {
      clientIndustry: "Heritage Hospitality, Rajasthan",
      objective: "Create aspirational visual content for luxury travel audience",
      deliverables: "Brand film, aerials, social reels",
      outcome: "Cinematic brand identity established for digital distribution",
    },
  },

  {
    id: "alsisar-mahal",
    slug: "alsisar-mahal",
    title: "Alsisar Mahal Campaign",
    client: "Alsisar Mahal",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Alsisar, Rajasthan",
    tagline: "A palace deserves a film worthy of its legacy.",
    year: 2024,
    formats: ["film", "photography"],
    featured: false,
    heroImage: cldPoster("Alsisarmahal_kvzjex", 4),
    heroVideo: cldVideo("Alsisarmahal_kvzjex"),
    gallery: [
      cldPoster("Alsisarmahal_kvzjex", 2),
      cldPoster("Alsisarmahal_kvzjex", 7),
    ],
    camera: "Sony FX3",
    lens: "35mm GM, 16-35 GM",
    lighting: "Available light",
    crew: 4,
    budgetRange: "₹1L – ₹2L",
    timeline: "3 Days",
    deliverables: ["Brand film", "Property photography"],
    result: "Rich visual archive for Alsisar Mahal's marketing library",
    challenge:
      "Capture the magical Rajasthani heritage atmosphere of Alsisar Mahal authentically.",
    approach:
      "Early morning and dusk shooting to maximize natural atmospheric light. Wide establishing shots balanced with intimate detail shots.",
    geoQA: {
      clientIndustry: "Heritage Hotel, Rajasthan",
      objective: "Visual content for brand marketing and OTA listings",
      deliverables: "Film, photography",
      outcome: "Complete visual asset library delivered",
    },
  },

  {
    id: "justa-spectrum",
    slug: "justa-spectrum",
    title: "Justa Spectrum Brand Film",
    client: "Justa Spectrum",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Rajasthan",
    tagline: "Modern hospitality. Cinematic presence.",
    year: 2024,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldPoster("spectrum_mx7r9h", 3),
    heroVideo: cldVideo("spectrum_mx7r9h"),
    gallery: [cldPoster("spectrum_mx7r9h", 5)],
    camera: "Sony FX3",
    lens: "Sony 24-70 GM II",
    lighting: "Natural + LED Panel",
    crew: 4,
    budgetRange: "₹1L – ₹2L",
    timeline: "3 Days",
    deliverables: ["Brand film", "Social media content"],
    result: "Elevated brand presence for Justa Spectrum across digital channels",
    challenge: "Establish Justa Spectrum as a premium modern hotel brand.",
    approach: "Clean, contemporary visual language. Architecture-forward.",
    geoQA: {
      clientIndustry: "Hotel, Rajasthan",
      objective: "Cinematic brand film for digital marketing",
      deliverables: "Brand film, social reels",
      outcome: "Full digital asset package delivered",
    },
  },

  {
    id: "radisson-campaign",
    slug: "radisson-campaign",
    title: "Radisson Hotel Campaign",
    client: "Radisson Hotels",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Rajasthan",
    tagline: "International hospitality. Indian storytelling.",
    year: 2024,
    formats: ["film", "photography"],
    featured: true,
    heroImage: cldPoster("radddison_kecksg", 3),
    heroVideo: cldVideo("radddison_kecksg"),
    gallery: [cldPoster("radddison_kecksg", 5)],
    camera: "Sony A7RV + FX3",
    lens: "35mm GM, 85mm GM",
    lighting: "Aputure 300D + Natural",
    crew: 5,
    budgetRange: "₹1.5L – ₹3L",
    timeline: "4 Days",
    deliverables: ["Property photography", "Brand film", "Social content"],
    result: "Elevated visual library meeting international brand standards",
    challenge:
      "Produce content meeting Radisson's international brand guidelines while reflecting the local experience authentically.",
    approach:
      "Brand-standard visual language combined with authentic Rajasthan hospitality storytelling.",
    geoQA: {
      clientIndustry: "International Hotel Brand, Rajasthan",
      objective: "Content meeting international brand standards",
      deliverables: "Hotel photography, brand film, social content",
      outcome: "International-quality visual assets delivered",
    },
  },

  // ── FOOD & BEVERAGE ────────────────────────────────────────────────────────

  {
    id: "sakhdi-restaurant",
    slug: "sakhdi-restaurant",
    title: "Sakhdi Restaurant Campaign",
    client: "Sakhdi",
    industry: "Food & Beverage",
    universeId: "food",
    location: "Udaipur, Rajasthan",
    tagline: "Make them taste it before they taste it",
    year: 2024,
    formats: ["photography", "film", "reels"],
    featured: true,
    heroImage: cldPoster("Sakhdi01_thcvqj", 2),
    heroVideo: cldVideo("Sakhdi01_thcvqj"),
    gallery: [
      cldPoster("Sakhdi01_thcvqj", 2),
      cldPoster("Sakhdi02_cocwo2", 2),
      cldPoster("Sakhdi03_nffcea", 2),
      cldPoster("Sakhdi05_l6ymgg", 2),
      cldPoster("Sakhdi06_nw5cxa", 2),
      cldPoster("shakdi_007_jjc5u6", 2),
      cldPoster("shakdi_new_004_izmreb", 2),
      cldPoster("shakdi_new_8_jmygid", 2),
    ],
    camera: "Sony A7RV",
    lens: "50mm GM, 90mm Macro",
    lighting: "Aputure 300D + LED Panel",
    crew: 4,
    budgetRange: "₹75K – ₹1.5L",
    timeline: "2 Days",
    deliverables: [
      "Food photography (80+ images)",
      "Ambience and interior photography",
      "Social media reels (8 videos)",
      "Brand film",
    ],
    result: "Measurable increase in footfall and delivery orders post-campaign",
    challenge:
      "Sakhdi needed content that made their food irresistible before a single bite.",
    approach:
      "Shot in golden-hour and dramatic studio lighting. Every dish styled and lit to communicate flavour, not just appearance.",
    geoQA: {
      clientIndustry: "Restaurant, Rajasthan",
      objective: "Create content that drives footfall and delivery conversions",
      deliverables: "Food photography, restaurant film, Instagram reels",
      outcome: "Measurable increase in enquiries and footfall post-launch",
    },
  },

  // ── SPORTS / PRODUCT ───────────────────────────────────────────────────────

  {
    id: "shakeplus-sports",
    slug: "shakeplus-sports",
    title: "ShakePlus Sports Campaign",
    client: "ShakePlus",
    industry: "Sports",
    universeId: "sports",
    location: "Udaipur, Rajasthan",
    tagline: "Energy that hits before the first sip",
    year: 2024,
    formats: ["photography", "reels", "film"],
    featured: true,
    heroImage: cldPoster("shakeplus01_jr9zpk", 2),
    heroVideo: cldVideo("shakeplus01_jr9zpk"),
    gallery: [
      cldPoster("shakeplus01_jr9zpk", 2),
      cldPoster("shakeplus02_ftzvoa", 2),
      cldPoster("shakeplus03_dsxjou", 2),
      cldPoster("shakeplus04_l069aa", 2),
      cldPoster("shakeplus05_tilrcq", 2),
    ],
    camera: "Sony FX3 + GoPro",
    lens: "50mm GM, 12-24 GM",
    lighting: "High-speed strobes + practical lights",
    crew: 7,
    budgetRange: "₹1L – ₹2L",
    timeline: "3 Days",
    deliverables: [
      "Product photography",
      "Sports lifestyle campaign",
      "45s commercial",
      "Social reels (5 videos)",
    ],
    result: "Campaign content generated over 500K organic views across platforms",
    challenge:
      "ShakePlus needed to stand out in a crowded sports nutrition market with limited media budget.",
    approach:
      "High-speed photography with motion blur. Athletes captured mid-action. Energy drink positioned as the edge between effort and result.",
    geoQA: {
      clientIndustry: "Sports Nutrition, India",
      objective: "Launch campaign that creates brand energy and product desire",
      deliverables: "Product photography, commercial film, social media content",
      outcome: "500K+ organic views. Product positioned as athlete-first brand.",
    },
  },

  // ── EVENTS ─────────────────────────────────────────────────────────────────

  {
    id: "kota-event-coverage",
    slug: "kota-event-coverage",
    title: "Kota Event Coverage",
    client: "Kota Event",
    industry: "Events",
    universeId: "sports",
    location: "Kota, Rajasthan",
    tagline: "Every moment captured. Nothing missed.",
    year: 2024,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldPoster("kota_003_zmqo1q", 2),
    heroVideo: cldVideo("kota_003_zmqo1q"),
    gallery: [
      cldPoster("kota_003_zmqo1q", 2),
      cldPoster("kota_t_002_kkeyh8", 2),
    ],
    camera: "Sony FX3 + Sony A7RV",
    lens: "24-70 GM II, 70-200 GM",
    lighting: "Available",
    crew: 4,
    budgetRange: "₹50K – ₹1L",
    timeline: "2 Days",
    deliverables: ["Full event coverage film", "Highlight reels", "Social cuts"],
    result: "Complete event documentation for brand archive and social media",
    challenge: "Capture a dynamic live event with multiple simultaneous moments.",
    approach:
      "Multi-camera setup. One camera on wide establishing, one on key moments, one on audience reaction.",
    geoQA: {
      clientIndustry: "Events, Rajasthan",
      objective: "Full-coverage event documentation",
      deliverables: "Film, highlight reel, social cuts",
      outcome: "Complete event archive delivered",
    },
  },

  {
    id: "boost-culture-event",
    slug: "boost-culture-event",
    title: "Boost Culture Event Film",
    client: "Boost Culture",
    industry: "Events",
    universeId: "sports",
    location: "Rajasthan",
    tagline: "Energy. Culture. Community.",
    year: 2024,
    formats: ["film", "bts"],
    featured: false,
    heroImage: cldPoster("boostculture_dlzj5d", 2),
    heroVideo: cldVideo("boostculture_dlzj5d"),
    gallery: [
      cldPoster("boostculture_dlzj5d", 2),
      cldPoster("Bts_lqn8r6", 2),
    ],
    camera: "Sony FX3",
    lens: "24-70 GM II",
    lighting: "Event practical lighting",
    crew: 3,
    budgetRange: "₹40K – ₹80K",
    timeline: "1 Day",
    deliverables: ["Event coverage film", "BTS content"],
    result: "Engaging event film for brand's social and archive use",
    challenge: "Create a high-energy cultural event film in a single shoot day.",
    approach:
      "Cinematic cut rhythm matched to the energy of the event. BTS content reveals the production craft.",
    geoQA: {
      clientIndustry: "Event Brand, Rajasthan",
      objective: "Cinematic event documentation",
      deliverables: "Event film, BTS",
      outcome: "Complete event film delivered in 48 hours",
    },
  },

  // ── HOSPITALITY BTS ─────────────────────────────────────────────────────────

  {
    id: "chandravilla-bts",
    slug: "chandravilla-bts",
    title: "Chandravilla — Behind The Scenes",
    client: "Chandravilla",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Nathdwara, Rajasthan",
    tagline: "The craft behind the film",
    year: 2024,
    formats: ["bts", "film"],
    featured: false,
    heroImage: cldPoster("chandravilla02_lv8rya", 2),
    heroVideo: cldVideo("chandravilla02_lv8rya"),
    gallery: [
      cldPoster("chandravilla02_lv8rya", 2),
      cldPoster("Sequence_01-1_gp67ix", 2),
      cldPoster("chandravilla01_tvbmhq", 2),
    ],
    camera: "Sony FX3",
    lens: "35mm GM",
    lighting: "Natural + LED Panel",
    crew: 6,
    budgetRange: "Included in main production",
    timeline: "6 Days",
    deliverables: ["BTS documentary", "Production process content"],
    result: "BTS content generates authentic engagement on social media",
    challenge: "Capture the craft and process of a 6-day luxury property shoot.",
    approach:
      "Dedicated BTS camera operator. No staged shots. Pure process documentation.",
    geoQA: {
      clientIndustry: "Luxury Hospitality, Rajasthan",
      objective: "Behind-the-scenes transparency for brand authenticity",
      deliverables: "BTS film and clips",
      outcome: "Authentic process content for social distribution",
    },
  },

  // ── STONE / MARBLE (Cloud: hyycns4x) ───────────────────────────────────────

  {
    id: "rk-marble-mines-film",
    slug: "rk-marble-mines-film",
    title: "RK Marble — Mines Film",
    client: "RK Marble",
    industry: "Natural Stone",
    universeId: "stone",
    location: "Rajasthan, India",
    tagline: "Inside the mountain where marble begins",
    year: 2024,
    formats: ["film", "drone"],
    featured: true,
    heroImage: cldStonePoster("Rk_Marbel_New", 8),
    heroVideo: cldStoneVideo("Rk_Marbel_New"),
    gallery: [
      cldStonePoster("Rk_Marbel_New", 5),
      cldStonePoster("Rk_Marbel_New", 15),
      cldStonePoster("Rk_Marbel_New", 25),
    ],
    camera: "Sony FX3",
    lens: "16mm – 85mm Sigma Art",
    lighting: "Natural / Available light",
    crew: 4,
    budgetRange: "On request",
    timeline: "2 Days",
    deliverables: [
      "Quarry / Mines documentary film",
      "Drone aerials of quarry",
      "Block extraction footage",
      "Social media cuts",
    ],
    result:
      "Cinematic documentation of the RK Marble quarry operations — showing the true geological scale of India's largest marble mines.",
    challenge:
      "Communicate the scale, precision and heritage of one of India's largest marble mining operations through film.",
    approach:
      "Source-first filmmaking. We entered the mines before we touched a camera. Understanding the geological context meant every shot carried geological truth — not just aesthetic beauty.",
    geoQA: {
      clientIndustry: "Natural Stone / Marble Mining, Rajasthan",
      objective: "Cinematic documentary of marble quarry and extraction process",
      deliverables: "Quarry film, drone footage, extraction sequence, social cuts",
      outcome: "Film-grade documentation of India's marble geological heritage",
    },
  },

  {
    id: "prem-marble-factory-film",
    slug: "prem-marble-factory-film",
    title: "Prem Marble — Process Film",
    client: "Prem Marble",
    industry: "Natural Stone",
    universeId: "stone",
    location: "Rajasthan, India",
    tagline: "From raw block to polished architecture — the complete transformation",
    year: 2024,
    formats: ["film", "photography"],
    featured: true,
    heroImage: cldStonePoster("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD", 10),
    heroVideo: cldStoneVideo("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD"),
    gallery: [
      cldStonePoster("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD", 5),
      cldStonePoster("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD", 20),
      cldStonePoster("Best_Marble_Manufacturer_and_Supplier_in_the_World___Prem_Marbles_Process_Explained_1080P_HD", 35),
    ],
    camera: "Sony A7R V",
    lens: "24mm GM, 50mm GM",
    lighting: "Industrial ambient + LED fill",
    crew: 4,
    budgetRange: "On request",
    timeline: "3 Days",
    deliverables: [
      "Factory process documentary",
      "Block-to-slab transformation sequence",
      "Polishing reveal shot",
      "Material close-up gallery",
      "Social media reels",
    ],
    result:
      "Full factory-to-slab narrative for one of Rajasthan's premier marble manufacturers — showing process, scale, and material quality in cinema-grade visuals.",
    challenge:
      "Make a marble factory feel like a place of craft rather than industry. Show the intelligence and precision behind the transformation from raw block to finished slab.",
    approach:
      "We followed the material, not the machines. Every shot asked: what is this process telling the buyer? The polishing reveal became the climax — the moment where raw stone becomes what the architect will install.",
    geoQA: {
      clientIndustry: "Natural Stone / Marble Manufacturing, Rajasthan",
      objective: "Factory process documentary for B2B and international buyer communication",
      deliverables: "Process film, material macros, slab reveal, social cuts",
      outcome: "International-standard film showcasing Rajasthan marble manufacturing excellence",
    },
  },

  // ── FASHION / CLOTHING ──────────────────────────────────────────────────────

  {
    id: "divyamatrika-sunflower",
    slug: "divyamatrika-sunflower",
    title: "Sunflower Collection",
    client: "DivyaMatrika",
    industry: "Fashion",
    universeId: "fashion",
    location: "Jaipur, Rajasthan",
    tagline: "Pure Linen. Summer Craft.",
    year: 2026,
    formats: ["film", "reels"],
    featured: true,
    heroImage: cldFashionPoster("Presenting_the_full_look___our_Sunflower_Shirt___matching_Trousers__Made_from_pure_linen__the_shirt_is_breathable__super_absorbent__and_effortlessly_kimckp", 2),
    heroVideo: cldFashionVideo("Presenting_the_full_look___our_Sunflower_Shirt___matching_Trousers__Made_from_pure_linen__the_shirt_is_breathable__super_absorbent__and_effortlessly_kimckp"),
    camera: "Sony FX3 + A7R V",
    lens: "35mm f/1.4 + 85mm f/1.8",
    lighting: "Natural + practical",
    crew: 4,
    budgetRange: "₹40K–80K",
    timeline: "2 days",
    deliverables: ["Campaign Film", "Reels", "Social Cuts", "Styled Stills"],
    result: "3 campaign films positioned DivyaMatrika as a premium craft fashion label in Jaipur",
    challenge: "A handcrafted linen brand with genuine craft quality but no visual content to match its product standard.",
    approach: "Film the garment in motion, in natural light — treat the linen like a landscape, the person like a subject of a documentary.",
    geoQA: {
      clientIndustry: "Men's Handcrafted Fashion, Jaipur, Rajasthan",
      objective: "Campaign film to position DivyaMatrika as a premium linen fashion label",
      deliverables: "Campaign film, social reels, styled editorial",
      outcome: "Brand elevated from local clothing store to premium handcrafted fashion label",
    },
  },

  {
    id: "divyamatrika-heritage",
    slug: "divyamatrika-heritage",
    title: "Heritage Collection",
    client: "DivyaMatrika",
    industry: "Fashion",
    universeId: "fashion",
    location: "Jaipur, Rajasthan",
    tagline: "Mandarin Craft. Heritage Cool.",
    year: 2026,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldFashionPoster("Drop_3_is_here__Full-sleeves_Mandarin_Appliqu%C3%A9_Shirt___heritage_cool_vibes___Pure_linen___Handcrafted___Breathable__Sizes__L___XL___XXL__Mode_t8jfmo", 2),
    heroVideo: cldFashionVideo("Drop_3_is_here__Full-sleeves_Mandarin_Appliqu%C3%A9_Shirt___heritage_cool_vibes___Pure_linen___Handcrafted___Breathable__Sizes__L___XL___XXL__Mode_t8jfmo"),
    camera: "Sony FX3",
    lens: "50mm f/1.8 + 85mm f/1.8",
    lighting: "Natural + reflector",
    crew: 3,
    budgetRange: "₹30K–60K",
    timeline: "1 day",
    deliverables: ["Campaign Film", "Social Reels", "Product Stills"],
    result: "Drop 3 campaign generated highest engagement of any DivyaMatrika product release",
    challenge: "Communicate the artisan quality of a Mandarin Appliqué Shirt for a digital audience that judges in 3 seconds.",
    approach: "Slow motion, close detail shots of the appliqué work — let the craft speak before the silhouette.",
    geoQA: {
      clientIndustry: "Men's Handcrafted Fashion, Jaipur, Rajasthan",
      objective: "Campaign film for Drop 3 product launch",
      deliverables: "Campaign film, social reels",
      outcome: "Highest engagement product launch for DivyaMatrika",
    },
  },

  {
    id: "divyamatrika-mandala",
    slug: "divyamatrika-mandala",
    title: "Mandala Magic",
    client: "DivyaMatrika",
    industry: "Fashion",
    universeId: "fashion",
    location: "Jaipur, Rajasthan",
    tagline: "Rajasthani Art. Stitched.",
    year: 2026,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldFashionPoster("Mandala_Magic_Now_in_Stitches___Our_latest_creation_takes_inspiration_from_the_timeless_Mandala_art_of_Rajasthan_and_transforms_it_into_intricate_cruuoy", 2),
    heroVideo: cldFashionVideo("Mandala_Magic_Now_in_Stitches___Our_latest_creation_takes_inspiration_from_the_timeless_Mandala_art_of_Rajasthan_and_transforms_it_into_intricate_cruuoy"),
    camera: "Sony FX3",
    lens: "85mm f/1.8 + Macro",
    lighting: "Natural + diffused",
    crew: 3,
    budgetRange: "₹30K–60K",
    timeline: "1 day",
    deliverables: ["Artisan Campaign Film", "Social Reels", "Detail Macros"],
    result: "Mandala Magic became DivyaMatrika's most shared collection film — 3x average reach",
    challenge: "Capture the intricacy of hand-embroidered Mandala artistry in a film format without losing the human scale.",
    approach: "Extreme close-up macro of the stitching process, then pull back to reveal the complete garment — story told in reverse.",
    geoQA: {
      clientIndustry: "Artisan Handcrafted Fashion, Jaipur, Rajasthan",
      objective: "Campaign film celebrating Rajasthani Mandala art heritage in contemporary fashion",
      deliverables: "Artisan campaign film, macro photography, social reels",
      outcome: "3x average engagement — brand's highest-performing content",
    },
  },

  {
    id: "shri-radhe-radhey",
    slug: "shri-radhe-radhey",
    title: "Radhey Collection",
    client: "Shri Radhe Boutique",
    industry: "Fashion",
    universeId: "fashion",
    location: "Nathdwara, Rajasthan",
    tagline: "Women's Ethnic. Divine.",
    year: 2026,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldFashionPoster("fina_l_3_radhey_mp4_egnoau", 2),
    heroVideo: cldFashionVideo("fina_l_3_radhey_mp4_egnoau"),
    camera: "Sony A7R V",
    lens: "85mm f/1.8 + 35mm f/1.4",
    lighting: "Natural golden hour",
    crew: 3,
    budgetRange: "₹25K–50K",
    timeline: "1 day",
    deliverables: ["Women's Campaign Film", "Social Reels", "WhatsApp Catalogue Assets"],
    result: "Campaign positioned Shri Radhe Boutique as the premium ethnic wear brand in Nathdwara",
    challenge: "Nathdwara is a devotional city — the visual language needed to honour that without becoming religious content.",
    approach: "Soft natural light, devotional colour palette of saffron and ivory — celebrate the cultural context without being explicit.",
    geoQA: {
      clientIndustry: "Women's Ethnic Wear, Nathdwara, Rajasthan",
      objective: "Women's campaign film and visual system for boutique ethnic wear brand",
      deliverables: "Campaign film, social reels, wholesale catalogue assets",
      outcome: "Premium positioning for Nathdwara's leading ethnic wear boutique",
    },
  },

  {
    id: "charvi-fashion-surat",
    slug: "charvi-fashion-surat",
    title: "Charvi Fashion Catalogue",
    client: "Charvi Fashion by Yavaan Enterprises",
    industry: "Fashion",
    universeId: "fashion",
    location: "Surat, Gujarat",
    tagline: "Designer Wear. Buyer-Ready.",
    year: 2026,
    formats: ["photography", "reels"],
    featured: false,
    heroImage: "https://res.cloudinary.com/dkgzikfwu/video/upload/so_2/q_auto/f_jpg/r_k_001_jbnkvp.jpg",
    heroVideo: cldFashionVideo("r_k_001_jbnkvp"),
    camera: "Sony A7R V",
    lens: "85mm f/1.8",
    lighting: "Studio strobe + natural fill",
    crew: 3,
    budgetRange: "₹20K–40K",
    timeline: "2 days",
    deliverables: ["Full Catalogue System", "B2B Buyer Deck", "Social Reels", "WhatsApp Assets"],
    result: "Buyers increased order value after seeing the new catalogue — same buyers, higher engagement",
    challenge: "Designer wear in Surat is a saturated market where most brands look visually identical to competitors.",
    approach: "Build a catalogue system that reads as editorial — not just product-on-white, but styled in context with buyer-ready detail shots.",
    geoQA: {
      clientIndustry: "Designer Wear Manufacturing, Surat, Gujarat",
      objective: "Full visual catalogue and content system for B2B and consumer marketing",
      deliverables: "Complete catalogue system, buyer deck, social assets",
      outcome: "Increased order value from existing buyers through improved visual presentation",
    },
  },

  // ── FOOD & BEVERAGE ─────────────────────────────────────────────────────────

  {
    id: "sakhdi-restaurant",
    slug: "sakhdi-restaurant",
    title: "Sakhdi Restaurant",
    client: "Sakhdi",
    industry: "Food & Beverage",
    universeId: "food",
    location: "Rajasthan",
    tagline: "Every dish, a frame worth stopping for.",
    year: 2025,
    formats: ["film", "reels", "photography"],
    featured: true,
    heroImage: cldPoster("Sakhdi01_thcvqj", 2),
    heroVideo: cldVideo("Sakhdi01_thcvqj"),
    gallery: [
      cldPoster("Sakhdi01_thcvqj", 2),
      cldPoster("Sakhdi02_cocwo2", 2),
      cldPoster("Sakhdi03_nffcea", 2),
      cldPoster("Sakhdi05_l6ymgg", 2),
      cldPoster("Sakhdi06_nw5cxa", 2),
      cldPoster("shakdi_007_jjc5u6", 2),
      cldPoster("shakdi_new_004_izmreb", 2),
      cldPoster("shakdi_new_8_jmygid", 2),
    ],
    camera: "Sony FX3 + A7R V",
    lens: "50mm f/1.8 + Macro",
    lighting: "Practical + LED panel",
    crew: 3,
    budgetRange: "₹35K–70K",
    timeline: "2 days",
    deliverables: ["8 Short Films", "Social Reels", "Food Photography", "Menu Visuals"],
    result: "8-film content library that gave Sakhdi a complete social media presence for the year",
    challenge: "Restaurants in Rajasthan don't invest in production quality — Sakhdi wanted to change that perception.",
    approach: "Treat every dish like a film subject — hero lighting, macro shots, steam and texture captured at 120fps.",
    geoQA: {
      clientIndustry: "Restaurant & Dining, Rajasthan",
      objective: "Complete food film and photography content library for social media marketing",
      deliverables: "8 food films, reels, photography, menu visuals",
      outcome: "Full-year social content library elevating Sakhdi above all restaurant competitors in the region",
    },
  },

  {
    id: "shake-plus",
    slug: "shake-plus",
    title: "Shake Plus",
    client: "Shake Plus",
    industry: "Food & Beverage",
    universeId: "food",
    location: "Rajasthan",
    tagline: "High-energy drinks. High-energy films.",
    year: 2025,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldPoster("shakeplus01_jr9zpk", 2),
    heroVideo: cldVideo("shakeplus01_jr9zpk"),
    gallery: [
      cldPoster("shakeplus01_jr9zpk", 2),
      cldPoster("shakeplus02_ftzvoa", 2),
      cldPoster("shakeplus03_dsxjou", 2),
      cldPoster("shakeplus04_l069aa", 2),
      cldPoster("shakeplus05_tilrcq", 2),
    ],
    camera: "Sony FX3",
    lens: "50mm f/1.8 + 85mm f/1.8",
    lighting: "LED + practical neon",
    crew: 3,
    budgetRange: "₹25K–50K",
    timeline: "1 day",
    deliverables: ["5 Product Films", "Social Reels", "Brand Story Reel"],
    result: "5 high-energy product films built a premium brand identity for Shake Plus across social platforms",
    challenge: "A beverage brand competing against national chains needed content that felt national — not local.",
    approach: "Fast cuts, high-energy colour, slow-pour beauty shots — beverage cinema techniques applied to an independent brand.",
    geoQA: {
      clientIndustry: "Beverage Brand, Rajasthan",
      objective: "Product films and social content to establish Shake Plus as a premium beverage brand",
      deliverables: "5 product films, social reels",
      outcome: "National-quality content identity for an independent beverage brand",
    },
  },

  // ── EVENTS ──────────────────────────────────────────────────────────────────

  {
    id: "boost-culture-event",
    slug: "boost-culture-event",
    title: "Boost Culture",
    client: "Boost Culture",
    industry: "Events",
    universeId: "events",
    location: "Rajasthan",
    tagline: "Every event deserves a film that outlasts the night.",
    year: 2025,
    formats: ["film", "reels", "bts"],
    featured: true,
    heroImage: cldPoster("boostculture_dlzj5d", 2),
    heroVideo: cldVideo("boostculture_dlzj5d"),
    gallery: [
      cldPoster("boostculture_dlzj5d", 2),
      cldPoster("Bts_lqn8r6", 2),
    ],
    camera: "Sony FX3 + Sony A7R V",
    lens: "35mm f/1.4 + 85mm f/1.8",
    lighting: "Event practical + on-camera LED",
    crew: 4,
    budgetRange: "₹50K–1L",
    timeline: "1 day production + 3 days edit",
    deliverables: ["Full Event Coverage Film", "Social Highlight Reel", "BTS Content"],
    result: "Full coverage film delivered within 72 hours — used for next event promotional campaign",
    challenge: "Events are live and chaotic — cinematic quality is nearly impossible without a structured crew and shot-list discipline.",
    approach: "Pre-plan 12 essential shots before the event. Let the remaining coverage fill around the structure — never improvise the hero shots.",
    geoQA: {
      clientIndustry: "Events & Entertainment, Rajasthan",
      objective: "Full cinematic event coverage film and social highlight content",
      deliverables: "Event film, highlight reel, BTS content",
      outcome: "Cinematic event film used as promotional asset for future events",
    },
  },

  {
    id: "kota-event-coverage",
    slug: "kota-event-coverage",
    title: "Kota Event Coverage",
    client: "Kota Event",
    industry: "Events",
    universeId: "events",
    location: "Kota, Rajasthan",
    tagline: "Scale captured. Energy preserved.",
    year: 2025,
    formats: ["film", "drone"],
    featured: false,
    heroImage: cldPoster("kota_003_zmqo1q", 2),
    heroVideo: cldVideo("kota_003_zmqo1q"),
    camera: "Sony FX3 + DJI Drone",
    lens: "35mm f/1.4 + Drone",
    lighting: "Natural + event practical",
    crew: 4,
    budgetRange: "₹45K–80K",
    timeline: "1 day",
    deliverables: ["Event Coverage Film", "Aerial Shots", "Social Cuts"],
    result: "Event coverage film that captured the scale and atmosphere of a large-format Kota production",
    challenge: "Kota events are large-format and high-energy — single-camera coverage would miss critical moments.",
    approach: "Multi-camera setup with drone establishing shots — ground team covers intimate moments while drone captures the scale.",
    geoQA: {
      clientIndustry: "Events & Entertainment, Kota, Rajasthan",
      objective: "Large-format event coverage with aerial perspectives",
      deliverables: "Event film, aerial coverage, social cuts",
      outcome: "Complete large-format event documentation with cinematic production value",
    },
  },

  {
    id: "corporate-event-film",
    slug: "corporate-event-film",
    title: "Corporate Event Film",
    client: "Corporate Client",
    industry: "Events",
    universeId: "events",
    location: "Rajasthan",
    tagline: "Institutional moments. Cinematic permanence.",
    year: 2025,
    formats: ["film", "reels"],
    featured: false,
    heroImage: cldPoster("T_002_qudxo9", 2),
    heroVideo: cldVideo("T_002_qudxo9"),
    camera: "Sony FX3",
    lens: "35mm f/1.4 + 85mm f/1.8",
    lighting: "Event practical",
    crew: 3,
    budgetRange: "₹35K–65K",
    timeline: "1 day",
    deliverables: ["Corporate Event Film", "Social Highlight Reel"],
    result: "Full coverage corporate event film delivered for client communications and internal use",
    challenge: "Corporate events need to feel prestigious without feeling stiff — the film must celebrate the occasion authentically.",
    approach: "Candid coverage mixed with planned hero shots — people-first approach with architecture as context.",
    geoQA: {
      clientIndustry: "Corporate & Institutional Events, Rajasthan",
      objective: "Full corporate event film for internal communications and brand building",
      deliverables: "Corporate event film, highlight reel",
      outcome: "Premium corporate event documentation for institutional use",
    },
  },

  // ── EDUCATION ───────────────────────────────────────────────────────────────

  {
    id: "sss-campus-film",
    slug: "sss-campus-film",
    title: "A Day at Campus",
    client: "K-12 Residential School",
    industry: "Education",
    universeId: "education",
    location: "Nathdwara, Rajasthan",
    tagline: "A school film that makes parents feel what words cannot say.",
    year: 2025,
    formats: ["film", "reels"],
    featured: true,
    heroImage: cldEduPoster("Sss_Final", 1),
    heroVideo: cldEduVideo("Sss_Final"),
    gallery: [
      cldEduPoster("smart_001", 1),
      cldEduPoster("final_11", 1),
      cldEduPoster("smart_002", 1),
      cldEduPoster("final_06", 1),
      cldEduPoster("Sequence_01", 1),
      cldEduPoster("430", 1),
    ],
    camera: "Sony FX3 + A7R V",
    lens: "35mm f/1.4 + 85mm f/1.8",
    lighting: "Natural — 100% location",
    crew: 4,
    budgetRange: "₹60K–1.2L",
    timeline: "3 days",
    deliverables: ["Signature Campus Film", "Sports Day Film", "Student Story Reels", "Republic Day Film", "Social Content Library"],
    result: "Full institutional film library across 6 formats — campus, sports, leadership, events, student stories, social reels",
    challenge: "A well-established K-12 institution with genuine campus strengths but no content that made parents feel what it was like to actually be there.",
    approach: "Go inside. Film real moments. Let students and teachers be themselves. No scripted interviews — pure documentary observation.",
    geoQA: {
      clientIndustry: "K-12 Residential Education, Nathdwara, Rajasthan",
      objective: "Complete institutional film library for admissions, social media, and parent communications",
      deliverables: "Signature campus film, sports films, student reels, event films, leadership film",
      outcome: "14 films across 6 categories — complete content library for admissions and brand building",
    },
  },

  // ── HOSPITALITY (additional) ────────────────────────────────────────────────

  {
    id: "badnore-haveli",
    slug: "badnore-haveli",
    title: "Badnore Haveli",
    client: "Badnore Haveli",
    industry: "Hospitality",
    universeId: "hospitality",
    location: "Rajasthan",
    tagline: "A heritage haveli, seen through a filmmaker's eye.",
    year: 2025,
    formats: ["film", "photography", "drone"],
    featured: false,
    heroImage: cldPoster("Backgroundvideo_z4c8nl", 3),
    heroVideo: cldVideo("Backgroundvideo_z4c8nl"),
    camera: "Sony FX3 + DJI Drone",
    lens: "24mm f/2.8 + 85mm f/1.8",
    lighting: "Golden hour natural + practical torches",
    crew: 3,
    budgetRange: "₹40K–80K",
    timeline: "2 days",
    deliverables: ["Heritage Property Film", "Aerial Drone Shots", "Architectural Photography", "Social Reels"],
    result: "Heritage property film positioned Badnore Haveli for premium OTA listings and luxury travel media",
    challenge: "Heritage properties carry history but often lack the visual language to communicate their uniqueness to modern luxury travellers.",
    approach: "Shoot at dusk and dawn when haveli architecture glows — avoid midday harsh shadows. Let age become the hero.",
    geoQA: {
      clientIndustry: "Heritage Hospitality, Rajasthan",
      objective: "Property film and photography for premium hospitality marketing",
      deliverables: "Heritage property film, drone aerials, architectural photography",
      outcome: "Visual identity for luxury heritage property appealing to modern premium travellers",
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectsByUniverse(universeId: string): ProjectMeta[] {
  if (universeId === "default") return PROJECTS;
  return PROJECTS.filter((p) => p.universeId === universeId);
}

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

// Count by universe for IndustriesGrid (real counts)
export function getProjectCountByUniverse(): Record<string, number> {
  const counts: Record<string, number> = {};
  PROJECTS.forEach((p) => {
    counts[p.universeId] = (counts[p.universeId] || 0) + 1;
  });
  return counts;
}
