/* ═══ DATA: Content Rails, Archive, Team ═══ */
const IMAGES = {
  concert: 'assets/images/concert_crowd.png',
  backstage: 'assets/images/backstage_production.png',
  aerial: 'assets/images/aerial_festival.png',
  restaurant: 'assets/images/luxury_restaurant.png',
  rally: 'assets/images/political_rally.png',
  sports: 'assets/images/sports_turf.png',
};

const RAIL_DATA = {
  trending: [
    { title: 'Midnight Frequencies', cat: 'CONCERT FILM', img: IMAGES.concert },
    { title: 'The Gold Standard', cat: 'CELEBRITY SHOOT', img: IMAGES.backstage },
    { title: 'Eternal Vows', cat: 'LUXURY WEDDING', img: IMAGES.restaurant },
    { title: 'Neon Dynasty', cat: 'FASHION FILM', img: IMAGES.aerial },
    { title: 'Crown & Glory', cat: 'BRAND FILM', img: IMAGES.backstage },
    { title: 'After Midnight', cat: 'AFTERMOVIE', img: IMAGES.concert },
    { title: 'Silk & Shadow', cat: 'EDITORIAL', img: IMAGES.restaurant },
    { title: 'The Coronation', cat: 'LUXURY EVENT', img: IMAGES.aerial },
  ],
  events: [
    { title: 'Soundwave 2024', cat: 'MUSIC FESTIVAL', img: IMAGES.aerial },
    { title: 'Backstage Chronicles', cat: 'BTS SERIES', img: IMAGES.backstage },
    { title: 'Drone Ascension', cat: 'AERIAL CINEMA', img: IMAGES.aerial },
    { title: 'The Last Encore', cat: 'CONCERT', img: IMAGES.concert },
    { title: 'Green Room Confessions', cat: 'DOCUMENTARY', img: IMAGES.backstage },
    { title: 'Above The Crowd', cat: 'DRONE FILM', img: IMAGES.aerial },
  ],
  culture: [
    { title: 'Ratio\'d', cat: 'MEME CAMPAIGN', img: IMAGES.concert },
    { title: 'Gen Z Manifesto', cat: 'YOUTH BRAND', img: IMAGES.backstage },
    { title: 'Trending Chaos', cat: 'VIRAL EDIT', img: IMAGES.aerial },
    { title: 'Algorithm Breaker', cat: 'SOCIAL SERIES', img: IMAGES.concert },
    { title: 'Unfiltered', cat: 'CREATOR BRAND', img: IMAGES.backstage },
    { title: 'The Comment Section', cat: 'VIRAL CAMPAIGN', img: IMAGES.aerial },
  ],
  political: [
    { title: 'Voice of the People', cat: 'CAMPAIGN FILM', img: IMAGES.rally },
    { title: 'The Rally', cat: 'LIVE COVERAGE', img: IMAGES.rally },
    { title: 'Mandate', cat: 'POLITICAL DOC', img: IMAGES.rally },
    { title: 'Ground Zero', cat: 'MOVEMENT FILM', img: IMAGES.rally },
    { title: 'The March Forward', cat: 'PUBLIC MEDIA', img: IMAGES.rally },
  ],
  sports: [
    { title: 'Turf Wars', cat: 'FOOTBALL EDIT', img: IMAGES.sports },
    { title: 'The Final Whistle', cat: 'SPORTS DOC', img: IMAGES.sports },
    { title: 'Grass & Glory', cat: 'CINEMATIC REEL', img: IMAGES.sports },
    { title: 'Under The Lights', cat: 'MATCH FILM', img: IMAGES.sports },
    { title: 'The Beautiful Game', cat: 'SPORTS SERIES', img: IMAGES.sports },
  ],
  food: [
    { title: 'Ember & Oak', cat: 'RESTAURANT BRAND', img: IMAGES.restaurant },
    { title: 'The Tasting Room', cat: 'LUXURY DINING', img: IMAGES.restaurant },
    { title: 'Pour & Savor', cat: 'CAFE FILM', img: IMAGES.restaurant },
    { title: 'Chef\'s Table', cat: 'CULINARY SERIES', img: IMAGES.restaurant },
    { title: 'Golden Hour Kitchen', cat: 'HOTEL PROMO', img: IMAGES.restaurant },
    { title: 'Plated Perfection', cat: 'FOOD CINEMA', img: IMAGES.restaurant },
  ],
};

const ARCHIVE_ITEMS = [
  { img: IMAGES.backstage, caption: 'BUILT FROM CHAOS.', tall: true },
  { img: IMAGES.concert, caption: 'CULTURE IN MOTION.', wide: true },
  { img: IMAGES.aerial, caption: 'THE CAMERA WAS ALWAYS ROLLING.' },
  { img: IMAGES.restaurant, caption: 'THIS IS THE PROCESS.' },
  { img: IMAGES.rally, caption: 'NO SECOND TAKES.', tall: true },
  { img: IMAGES.sports, caption: 'EVERY FRAME MATTERS.' },
  { img: IMAGES.concert, caption: 'BUILT FROM CHAOS.', wide: true },
  { img: IMAGES.backstage, caption: 'CULTURE IN MOTION.' },
];

const TEAM_DATA = [
  { name: 'Arjun Menon', role: 'FOUNDER & CREATIVE DIRECTOR', img: IMAGES.backstage },
  { name: 'Priya Sharma', role: 'HEAD OF PRODUCTION', img: IMAGES.concert },
  { name: 'Kael Rodriguez', role: 'LEAD CINEMATOGRAPHER', img: IMAGES.aerial },
  { name: 'Zara Khan', role: 'EDITORIAL DIRECTOR', img: IMAGES.restaurant },
];
