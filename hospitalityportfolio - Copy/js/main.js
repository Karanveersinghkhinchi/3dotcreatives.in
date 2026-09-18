/* ═══════════════════════════════════════════════════════════════
   3DOTCREATIVES — JAVASCRIPT EXPERIENCE ENGINE v2.0
   Luxury Hospitality Media House
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── LOADER ───────────────────────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2200);
});
document.body.style.overflow = 'hidden';

// ─── CUSTOM CURSOR ────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorText = document.getElementById('cursorText');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  const speed = 0.12;
  cursorX += (mouseX - cursorX) * speed;
  cursorY += (mouseY - cursorY) * speed;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

function refreshCursorListeners() {
  document.querySelectorAll('[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorText.textContent = el.getAttribute('data-cursor');
      cursor.classList.add('has-text');
      cursor.classList.remove('is-hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('has-text', 'is-hovered');
    });
  });
  document.querySelectorAll('a, button').forEach(el => {
    if (!el.hasAttribute('data-cursor')) {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hovered'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovered'));
    }
  });
}
refreshCursorListeners();

// ─── NAVIGATION ───────────────────────────────────────────────
const nav = document.getElementById('nav');
let lastScroll = 0;
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const current = window.scrollY;
      nav.classList.toggle('scrolled', current > 80);
      nav.classList.toggle('hidden', current > lastScroll && current > 300);
      lastScroll = current;
      ticking = false;
    });
    ticking = true;
  }
});

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', closeMobileMenu);
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// ─── HERO SOUND ───────────────────────────────────────────────
const heroVideo = document.getElementById('heroVideo');
const soundBtn = document.getElementById('soundBtn');
const muteX1 = document.getElementById('muteX1');
const muteX2 = document.getElementById('muteX2');
let isMuted = true;

soundBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  heroVideo.muted = isMuted;
  muteX1.style.display = isMuted ? '' : 'none';
  muteX2.style.display = isMuted ? '' : 'none';
});

// ─── SCROLL REVEAL ────────────────────────────────────────────
function addRevealClasses() {
  document.querySelectorAll(
    '.trusted, .properties-map .container, .property-cards, .filmvault .container, ' +
    '.floating-gallery .container, .before-after .container, .guest-journey .container, ' +
    '.growth .container, .founder-content, .bts .container, .manifesto .container, ' +
    '.why-us .container, .journal .container, .contact .container'
  ).forEach(el => el.classList.add('reveal'));

  document.querySelectorAll(
    '.pc-card, .fv-item, .gj-item, .trusted-logo, .ba-metric, .bts-item, ' +
    '.journal-card, .fp-rule, .gf-step, .why-card, .mb-item'
  ).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });
}
addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── COUNTER ANIMATION ────────────────────────────────────────
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.bam-num').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 2000;
  const start = performance.now();
  function update(time) {
    const eased = 1 - Math.pow(1 - Math.min((time - start) / duration, 1), 3);
    el.textContent = Math.floor(eased * target);
    if (eased < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

// ─── FILM VAULT — HOVER VIDEO PREVIEW ─────────────────────────
document.querySelectorAll('.fv-item').forEach(item => {
  const vid = item.querySelector('.fv-preview-vid');
  if (!vid) return;
  item.addEventListener('mouseenter', () => vid.play().catch(() => {}));
  item.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
});

// ─── VIDEO LIGHTBOX ───────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxVideo = document.getElementById('lightboxVideo');
const lightboxSource = document.getElementById('lightboxSource');
const lightboxClose = document.getElementById('lightboxClose');

function openVideoLightbox(src) {
  if (!src) return;
  lightboxSource.src = src;
  lightboxVideo.load();
  lightboxVideo.play().catch(() => {});
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.fv-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-video');
    if (src) openVideoLightbox(src);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxVideo.pause();
  lightboxSource.src = '';
  if (!document.getElementById('storyModal').classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeLightbox(); closeStoryModal(); }
});

// ─── MAP INTERACTION ──────────────────────────────────────────
const propertyData = {
  chomu: {
    name: 'Chomu Palace',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/Chomu_Palce_dv1e8w.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_2/q_auto/f_jpg/Chomu_Palce_dv1e8w.jpg',
    tags: ['Heritage Palace', 'Jaipur', 'Royal Experience', 'Cinematic Film']
  },
  alsisar: {
    name: 'Alsisar Mahal',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/Alsisarmahal_kvzjex.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_4/q_auto/f_jpg/Alsisarmahal_kvzjex.jpg',
    tags: ['Fort Hotel', 'Shekhawati', 'Heritage', 'Drone Film']
  },
  badnore: {
    name: 'Badnore Haveli',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/Backgroundvideo_z4c8nl.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_3/q_auto/f_jpg/Backgroundvideo_z4c8nl.jpg',
    tags: ['Royal Haveli', 'Rajasthan', 'Photography', 'Social Strategy']
  },
  chandravilla: {
    name: 'Chandravilla',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/chandravilla_qpohmm.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_3/q_auto/f_jpg/chandravilla_qpohmm.jpg',
    tags: ['Boutique Luxury', 'Kotharia', 'Full Production', 'Growth']
  },
  justa: {
    name: 'Justa Spectrum',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/spectrum_mx7r9h.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_3/q_auto/f_jpg/spectrum_mx7r9h.jpg',
    tags: ['Modern Luxury', 'Contemporary', 'Film', 'Campaigns']
  },
  radisson: {
    name: 'Radisson',
    video: 'https://res.cloudinary.com/dtymagpoi/video/upload/radddison_kecksg.mp4',
    img: 'https://res.cloudinary.com/dtymagpoi/video/upload/so_3/q_auto/f_jpg/radddison_kecksg.jpg',
    tags: ['International Brand', 'Luxury', 'Cinematic', 'Marketing']
  }
};

const mapPreviewName = document.getElementById('mapPreviewName');
const mapPreviewTags = document.getElementById('mapPreviewTags');
const mapPreviewCta = document.getElementById('mapPreviewCta');
const mapPreviewVideo = document.getElementById('mapPreviewVideo');
const mapPreviewImg = document.getElementById('mapPreviewImg');

document.querySelectorAll('.map-pin').forEach(pin => {
  pin.addEventListener('click', () => {
    const key = pin.getAttribute('data-property');
    const data = propertyData[key];
    if (!data) return;

    mapPreviewName.textContent = data.name;
    mapPreviewTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
    mapPreviewCta.href = '#';
    mapPreviewCta.onclick = (e) => { e.preventDefault(); openPropertyStory(key); };

    if (data.video) {
      mapPreviewVideo.innerHTML = `<source src="${data.video}" type="video/mp4">`;
      mapPreviewVideo.load();
      mapPreviewVideo.play().catch(() => {});
      mapPreviewVideo.style.opacity = '1';
      mapPreviewImg.style.opacity = '0';
    } else {
      mapPreviewVideo.style.opacity = '0';
      mapPreviewVideo.pause();
      mapPreviewImg.src = data.img;
      mapPreviewImg.style.opacity = '1';
    }
    mapPreviewImg.src = data.img;

    document.getElementById('mapPreview').classList.add('active');
  });
});

// ─── PROPERTY STORY DATA ──────────────────────────────────────
const propertyStories = {
  chomu: {
    name: 'Chomu Palace',
    location: 'Jaipur, Rajasthan',
    eyebrow: 'Heritage Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/Chomu_Palce_dv1e8w.mp4',
    tagline: 'Where centuries of royalty meet the modern gaze.',
    story: 'Chomu Palace is not a hotel. It is a living museum of Rajput heritage, architecture and story. Our brief was simple and impossible: create a film that makes international travelers feel the weight of history — and the lightness of luxury — in the same breath. Every frame was deliberate. Every angle, earned.',
    stats: { films: '01', assets: '25+', days: '3 Shoot Days', year: '2024' },
    services: ['Cinematic Heritage Film', 'Editorial Photography', 'Campaign Strategy', 'Social Architecture', 'Visual Positioning', 'Brand Storytelling'],
    markets: ['Wedding Market', 'International Travelers', 'Heritage Experience', 'Content Strategy', 'Visual Positioning'],
    outcome: 'A cinematic heritage film that repositioned Chomu Palace for the international luxury traveler market and created a social content library powering 12+ months of campaigns.',
    bts: [],
    secondary: []
  },
  alsisar: {
    name: 'Alsisar Mahal',
    location: 'Shekhawati, Rajasthan',
    eyebrow: 'Heritage Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/Alsisarmahal_kvzjex.mp4',
    tagline: 'A fort that holds the sky, the stars, and six centuries of silence.',
    story: 'In the heart of Shekhawati, Alsisar Mahal rises from the desert like a memory. Our drone and ground production team spent days capturing what most cameras miss — the hour before sunrise, the light that turns sandstone gold, the courtyard that breathes at night. Heritage is not about age. It is about atmosphere.',
    stats: { films: '01', assets: '18+', days: '2 Shoot Days', year: '2024' },
    services: ['Cinematic Film', 'Drone Aerial Production', 'Heritage Photography', 'Brand Storytelling', 'Social Strategy'],
    markets: ['Desert Tourism', 'International Travelers', 'Luxury Heritage Hotels', 'Destination Weddings'],
    outcome: 'A cinematic drone-and-ground production that placed Alsisar Mahal on the premium heritage hotel radar for international travel media.',
    bts: [],
    secondary: []
  },
  badnore: {
    name: 'Badnore Haveli',
    location: 'Rajasthan',
    eyebrow: 'Heritage Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/Backgroundvideo_z4c8nl.mp4',
    tagline: 'The haveli that whispers its history through every stone.',
    story: 'Badnore Haveli represents the intimate scale of Rajasthani heritage — not a palace, but a home. A royal home. Our production focused on texture, detail, and the human experience of inhabiting a space that has held centuries of stories. Intimacy is its own form of luxury.',
    stats: { films: '01', assets: '15+', days: '2 Shoot Days', year: '2024' },
    services: ['Photography', 'Social Strategy', 'Content Architecture', 'Brand Positioning', 'Visual Identity'],
    markets: ['Boutique Travelers', 'Cultural Tourism', 'Heritage Market', 'Luxury Couples'],
    outcome: 'A photography and social content system that gave Badnore Haveli a consistent visual identity and grew their social engagement by over 200%.',
    bts: [],
    secondary: []
  },
  chandravilla: {
    name: 'Chandravilla',
    location: 'Kotharia, Rajasthan',
    eyebrow: 'Boutique Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/Over_All_sgvroz.mp4',
    tagline: 'Eight films. Four days. The most documented luxury villa in Rajasthan.',
    story: 'Chandravilla is our most comprehensive production to date. Over four shoot days across multiple seasons and lighting conditions, we produced eight distinct films — from the grand cinematic overview to intimate villa sequences and BTS documentation. This is not a photoshoot. This is a complete visual identity system built from the ground up, designed to power marketing for years.',
    stats: { films: '08', assets: '42+', days: '4 Shoot Days', year: '2024' },
    services: ['Cinematic Film Series', 'Editorial Photography', 'Social Strategy', 'Brand Storytelling', 'Growth Strategy', 'BTS Documentation', 'Content Architecture'],
    markets: ['Luxury Couples', 'Destination Weddings', 'International Travelers', 'Wellness Market', 'Direct Booking Growth'],
    outcome: 'A complete visual identity system built on 8 films and 40+ photography assets, with a growth strategy that increased direct booking inquiries significantly within the first 90 days.',
    bts: ['https://res.cloudinary.com/dtymagpoi/video/upload/chandravilla01_tvbmhq.mp4', 'https://res.cloudinary.com/dtymagpoi/video/upload/chandravilla02_lv8rya.mp4'],
    secondary: ['https://res.cloudinary.com/dtymagpoi/video/upload/chandravilla_qpohmm.mp4', 'https://res.cloudinary.com/dtymagpoi/video/upload/Chandra_Villaamp4_d5sdzb.mp4', 'https://res.cloudinary.com/dtymagpoi/video/upload/Sequence_01_1_h3pfpy.mp4']
  },
  justa: {
    name: 'Justa Spectrum',
    location: 'Jaipur, Rajasthan',
    eyebrow: 'Luxury Resort Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/spectrum_mx7r9h.mp4',
    tagline: 'Modern luxury. Ancient city. The contrast that creates desire.',
    story: 'Justa Spectrum sits at the intersection of contemporary hospitality and Jaipur\'s centuries-old magnetic pull. Our production captured the energy of modern luxury — clean lines, curated spaces, the particular quality of light in a well-designed room — while never losing sight of the living city that frames it all.',
    stats: { films: '01', assets: '22+', days: '2 Shoot Days', year: '2024' },
    services: ['Cinematic Film', 'Luxury Photography', 'Campaign Strategy', 'Digital Distribution', 'Social Architecture'],
    markets: ['Business Travelers', 'Modern Luxury Segment', 'International Guests', 'Domestic Luxury'],
    outcome: 'A modern luxury film and photography system positioning Justa Spectrum as the premier contemporary hotel experience in the Pink City.',
    bts: [],
    secondary: []
  },
  radisson: {
    name: 'Radisson',
    location: 'Rajasthan, India',
    eyebrow: 'International Collection',
    film: 'https://res.cloudinary.com/dtymagpoi/video/upload/radddison_kecksg.mp4',
    tagline: 'International standard. Rajasthani soul.',
    story: 'Working with an international hotel brand like Radisson demands a different kind of storytelling — one that honors global luxury standards while discovering the local authenticity that makes a property irreplaceable. Our production navigated this balance across every frame, every angle, every moment of available light.',
    stats: { films: '01', assets: '20+', days: '2 Shoot Days', year: '2024' },
    services: ['Cinematic Film', 'Brand Photography', 'International Campaign', 'Marketing Strategy', 'Content Distribution'],
    markets: ['International Travelers', 'Corporate Guests', 'Luxury Leisure', 'Brand Compliance'],
    outcome: 'A world-class cinematic production that brought premium storytelling to an international brand\'s flagship Indian property.',
    bts: [],
    secondary: []
  }
};

// ─── PROPERTY STORY MODAL ─────────────────────────────────────
function openPropertyStory(key) {
  const data = propertyStories[key];
  if (!data) return;

  const modal = document.getElementById('storyModal');
  const inner = document.getElementById('storyModalInner');

  // BTS section
  let btsHTML = '';
  if (data.bts && data.bts.length > 0) {
    const items = data.bts.map(src => `
      <div class="sm-bts-item" onclick="openVideoLightbox('${src}')" data-cursor="Watch BTS">
        <video muted loop playsinline onmouseenter="this.play()" onmouseleave="this.pause();this.currentTime=0;">
          <source src="${src}" type="video/mp4">
        </video>
        <div class="sm-bts-overlay"></div>
        <div class="sm-bts-play">▶ Play BTS</div>
      </div>`).join('');
    btsHTML = `
      <div class="sm-section">
        <span class="sm-section-eye">Behind The Scenes</span>
        <div class="sm-bts-grid">${items}</div>
      </div>`;
  }

  // Secondary films
  let secondaryHTML = '';
  if (data.secondary && data.secondary.length > 0) {
    const labels = ['The Experience Film', 'The Villa Edit', 'The Sequence'];
    const items = data.secondary.map((src, i) => `
      <div class="sm-film-card" onclick="openVideoLightbox('${src}')" data-cursor="Watch">
        <video muted loop playsinline class="sm-film-bg" onmouseenter="this.play()" onmouseleave="this.pause();this.currentTime=0;">
          <source src="${src}" type="video/mp4">
        </video>
        <div class="sm-film-overlay"></div>
        <div class="sm-film-info">
          <span class="sm-film-label">${labels[i] || 'Film ' + (i + 2)}</span>
          <span class="sm-film-play">▶ Watch</span>
        </div>
      </div>`).join('');
    secondaryHTML = `
      <div class="sm-section">
        <span class="sm-section-eye">Additional Films</span>
        <div class="sm-films-grid">${items}</div>
      </div>`;
  }

  inner.innerHTML = `
    <div class="sm-hero">
      <video class="sm-hero-video" autoplay muted loop playsinline>
        <source src="${data.film}" type="video/mp4">
      </video>
      <div class="sm-hero-overlay"></div>
      <div class="sm-hero-content">
        <span class="sm-eyebrow">${data.eyebrow} · ${data.location}</span>
        <h2 class="sm-title">${data.name}</h2>
        <p class="sm-tagline">${data.tagline}</p>
      </div>
      <div class="sm-stats-bar">
        <div class="sm-stat"><span class="sm-stat-num">${data.stats.films}</span><span class="sm-stat-label">Films</span></div>
        <div class="sm-stat"><span class="sm-stat-num">${data.stats.assets}</span><span class="sm-stat-label">Assets</span></div>
        <div class="sm-stat"><span class="sm-stat-num">${data.stats.days}</span><span class="sm-stat-label"></span></div>
        <div class="sm-stat"><span class="sm-stat-num">${data.stats.year}</span><span class="sm-stat-label">Year</span></div>
      </div>
    </div>
    <div class="sm-body">
      <div class="sm-section">
        <span class="sm-section-eye">The Story</span>
        <p class="sm-story-text">${data.story}</p>
      </div>
      <div class="sm-two-col">
        <div class="sm-section">
          <span class="sm-section-eye">Services Delivered</span>
          <ul class="sm-list sm-list--services">
            ${data.services.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        <div class="sm-section">
          <span class="sm-section-eye">Market Strategy</span>
          <ul class="sm-list sm-list--markets">
            ${data.markets.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>
      </div>
      ${btsHTML}
      ${secondaryHTML}
      <div class="sm-outcome">
        <span class="sm-section-eye">Outcome</span>
        <p class="sm-outcome-text">${data.outcome}</p>
      </div>
      <div class="sm-cta-block">
        <p class="sm-cta-pre">Ready to build your story?</p>
        <a href="#contact" class="btn btn-gold" data-cursor="Connect" onclick="closeStoryModal()">Start Your Story →</a>
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  inner.scrollTop = 0;
}

function closeStoryModal() {
  const modal = document.getElementById('storyModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
  modal.querySelectorAll('video').forEach(v => { v.pause(); });
}

document.getElementById('storyModalClose').addEventListener('click', closeStoryModal);
document.getElementById('storyModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('storyModal')) closeStoryModal();
});

// ─── PROPERTY CARD — HOVER VIDEO PREVIEW ─────────────────────
document.querySelectorAll('.pc-card').forEach(card => {
  const vid = card.querySelector('.pc-hover-video');
  if (!vid) return;
  card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
});

// ─── FLOATING GALLERY — CINEMATIC DEPTH PARALLAX ─────────────
const floatItems = document.querySelectorAll('.float-item');
let scrollVelocity = 0;
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  scrollVelocity = currentY - lastScrollY;
  lastScrollY = currentY;

  const section = document.querySelector('.float-gallery-wrap');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;

  const progress = -rect.top / (rect.height + window.innerHeight);
  const velBoost = Math.min(Math.abs(scrollVelocity) * 0.4, 12);

  floatItems.forEach((item) => {
    const depth = parseInt(item.getAttribute('data-depth') || '1');
    const speed = depth * 30 + velBoost * depth * 0.5;
    const y = progress * speed;
    item.style.transform = `translate(var(--dx), calc(var(--dy) + ${y}px))`;
  });
}, { passive: true });

// Mouse parallax for gallery
let galleryMouseActive = false;
document.addEventListener('mousemove', (e) => {
  const galleryWrap = document.querySelector('.float-gallery-wrap');
  if (!galleryWrap) return;
  const rect = galleryWrap.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  const cx = window.innerWidth / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / (rect.height / 2);

  floatItems.forEach((item) => {
    const depth = parseInt(item.getAttribute('data-depth') || '1');
    const strength = depth * 8;
    item.style.transform = `translate(calc(var(--dx) + ${dx * strength}px), calc(var(--dy) + ${dy * strength}px))`;
  });
});

// Float item hover video preview & click
floatItems.forEach(item => {
  const videoSrc = item.getAttribute('data-video');
  const property = item.getAttribute('data-property');

  if (videoSrc) {
    const previewVid = document.createElement('video');
    previewVid.className = 'float-video-preview';
    previewVid.muted = true;
    previewVid.loop = true;
    previewVid.setAttribute('playsinline', '');
    previewVid.innerHTML = `<source src="${videoSrc}" type="video/mp4">`;
    item.insertBefore(previewVid, item.querySelector('.float-caption') || item.firstChild);

    item.addEventListener('mouseenter', () => previewVid.play().catch(() => {}));
    item.addEventListener('mouseleave', () => { previewVid.pause(); previewVid.currentTime = 0; });
  }

  item.addEventListener('click', () => {
    if (property) openPropertyStory(property);
    else if (videoSrc) openVideoLightbox(videoSrc);
  });
});

// ─── BTS ITEM CLICK ───────────────────────────────────────────
document.querySelectorAll('.bts-item').forEach(item => {
  item.addEventListener('click', () => {
    const vid = item.querySelector('video');
    if (vid) {
      const src = vid.querySelector('source')?.getAttribute('src') || vid.currentSrc;
      if (src) openVideoLightbox(src);
    }
  });
});

// ─── ESHORA FORM ────────────────────────────────────────────
(function() {
  const form = document.getElementById('eshoraForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✦ Sending…';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    try {
      const res = await fetch('https://formspree.io/f/mgobzzoe', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (res.ok) {
        btn.textContent = '✦ Access Requested';
        btn.style.background = 'var(--bronze)';
        btn.style.opacity = '1';
        form.reset();
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      } else {
        btn.textContent = 'Error — Try Again';
        btn.style.opacity = '1';
        btn.disabled = false;
        setTimeout(() => { btn.textContent = orig; }, 3000);
      }
    } catch {
      btn.textContent = 'Error — Try Again';
      btn.style.opacity = '1';
      btn.disabled = false;
      setTimeout(() => { btn.textContent = orig; }, 3000);
    }
  });
})();

// ─── CONTACT FORM ───────────────────────────────────────────
(function() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✦ Sending…';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    try {
      const res = await fetch('https://formspree.io/f/mgobzzoe', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (res.ok) {
        form.style.display = 'none';
        document.getElementById('contactSuccess').style.display = 'block';
      } else {
        btn.textContent = 'Error — Please Try Again';
        btn.style.opacity = '1';
        btn.disabled = false;
        setTimeout(() => { btn.textContent = orig; }, 3000);
      }
    } catch {
      btn.textContent = 'Error — Please Try Again';
      btn.style.opacity = '1';
      btn.disabled = false;
      setTimeout(() => { btn.textContent = orig; }, 3000);
    }
  });
})();

// ─── HOTEL GROWTH CALCULATOR ──────────────────────────────────
const calcBtn = document.getElementById('calcBtn');
const calcResults = document.getElementById('calcResults');

calcBtn.addEventListener('click', () => {
  const rooms = parseInt(document.getElementById('calcRooms').value) || 40;
  const occupancy = parseInt(document.getElementById('calcOccupancy').value) || 55;
  const adr = parseInt(document.getElementById('calcADR').value) || 6500;

  const currentRev = rooms * (occupancy / 100) * adr * 365;
  const maxRev = rooms * 0.82 * adr * 365;
  const leakage = maxRev - currentRev;
  const potential = currentRev * 0.35;

  document.getElementById('calcCurrent').textContent = '₹' + formatINR(currentRev);
  document.getElementById('calcLeakage').textContent = '₹' + formatINR(leakage);
  document.getElementById('calcPotential').textContent = '+₹' + formatINR(potential);

  calcResults.style.display = 'block';
  calcResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function formatINR(n) {
  if (n >= 10000000) return (n / 10000000).toFixed(1) + ' Cr';
  if (n >= 100000) return (n / 100000).toFixed(1) + ' L';
  return Math.round(n).toLocaleString('en-IN');
}


// ─── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ─── VIDEO LAZY LOADING ───────────────────────────────────────
const lazyVideos = document.querySelectorAll(
  'video[playsinline]:not(.hero-video):not(.fp-video):not(.footer-video):not(.sm-hero-video):not(.float-video-preview)'
);
const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.paused) entry.target.play().catch(() => {});
    } else {
      if (!entry.target.paused) entry.target.pause();
    }
  });
}, { threshold: 0.1 });

lazyVideos.forEach(v => videoObserver.observe(v));

// ─── ACTIVE NAV LINK ──────────────────────────────────────────
const navLinks = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('section[id]').forEach(s => navObserver.observe(s));

// ─── LUXURY BUTTON RIPPLE ─────────────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,0.15);width:10px;height:10px;top:${e.clientY-rect.top-5}px;left:${e.clientX-rect.left-5}px;transform:scale(0);animation:ripple 0.6s ease-out forwards;pointer-events:none;`;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple{to{transform:scale(40);opacity:0}}`;
document.head.appendChild(rippleStyle);


// ─── EDITORIAL GALLERY — IMAGE FADE-IN ───────────────────────
(function() {
  const cveImages = document.querySelectorAll('.cve-cell img, .cvp-cell img');
  if (!cveImages.length) return;
  const imgObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.complete) {
          img.classList.add('loaded');
        } else {
          img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        }
        imgObs.unobserve(img);
      }
    });
  }, { threshold: 0.05 });
  cveImages.forEach(img => imgObs.observe(img));
})();

// ─── NON-CRITICAL VIDEO PRELOAD OPTIMISATION ─────────────────
(function() {
  // Set preload="none" on all background/hover videos that are not the hero
  const deferVids = document.querySelectorAll(
    '.fv-preview-vid, .pc-hover-video, .float-video-preview, .sm-film-bg, .sm-bts-item video'
  );
  deferVids.forEach(v => { v.preload = 'none'; });
})();

// ─── CONSOLE SIGNATURE ────────────────────────────────────────
console.log('%c3DotCreatives', 'font-size:2rem;color:#c9a96e;font-family:Georgia,serif;');
console.log('%cLuxury Hospitality Media House', 'font-size:0.8rem;color:#9a9080;letter-spacing:0.2em;');
