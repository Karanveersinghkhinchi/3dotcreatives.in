/* ═══════════════════════════════════════════════════════
   3DOTCREATIVES — CINEMATIC EXPERIENCE ENGINE
   Main orchestration: preloader → hero → scroll → rails
   ═══════════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

// ─── LENIS SMOOTH SCROLL ───
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  mouseMultiplier: 1.0,
  smoothTouch: false,
  touchMultiplier: 2.0,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ─── PRELOADER ───
function runPreloader() {
  const messages = [
    'INITIALIZING ARCHIVE...',
    'ACCESSING VISUAL MEMORY...',
    'CALIBRATING CINEMATIC SYSTEM...',
    'ENTERING 3DOTCREATIVES...',
  ];
  const status = document.getElementById('preloaderStatus');
  const fill = document.getElementById('preloaderFill');
  const wordmark = document.getElementById('preloaderWordmark');
  const preloader = document.getElementById('preloader');

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          animateHero();
        },
      });
    },
  });

  // Wordmark blur reveal
  tl.to(wordmark, { opacity: 0.2, filter: 'blur(6px)', duration: 0.6, ease: 'power2.out' }, 0);

  // Cycle status messages
  messages.forEach((msg, i) => {
    tl.to(status, {
      duration: 0.05,
      onStart: () => { status.textContent = msg; },
    }, 0.5 + i * 0.6);
  });

  // Progress bar
  tl.to(fill, {
    width: '100%',
    duration: 2.8,
    ease: 'power4.inOut',
  }, 0.2);

  // Final wordmark sharpen
  tl.to(wordmark, { opacity: 0.9, filter: 'blur(0px)', duration: 0.4, ease: 'power2.in' }, 2.6);
}

// ─── HERO ANIMATIONS ───
function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('#heroEyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.2);

  // Animate title lines
  document.querySelectorAll('.hero-title-line').forEach((line, i) => {
    tl.from(line, {
      opacity: 0,
      y: 50,
      filter: 'blur(8px)',
      duration: 1,
      ease: 'power3.out',
    }, 0.4 + i * 0.12);
  });

  tl.from('#heroSub', { opacity: 0, y: 30, filter: 'blur(6px)', duration: 0.9 }, 1);
  tl.from('#heroCtas', { opacity: 0, y: 20, duration: 0.7 }, 1.3);
  tl.from('#heroBadge', { opacity: 0, duration: 0.6 }, 1.5);
  tl.from('.hero-scroll', { opacity: 0, y: 10, duration: 0.6 }, 1.6);
}

// ─── HERO BACKGROUND SLIDESHOW ───
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-bg-image');
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 7000);
}

// ─── RENDER CONTENT RAILS ───
function renderRails() {
  const configs = [
    { id: 'railTrending', data: RAIL_DATA.trending, type: 'portrait' },
    { id: 'railEvents', data: RAIL_DATA.events, type: 'landscape' },
    { id: 'railCulture', data: RAIL_DATA.culture, type: 'square' },
    { id: 'railPolitical', data: RAIL_DATA.political, type: 'landscape' },
    { id: 'railSports', data: RAIL_DATA.sports, type: 'wide' },
    { id: 'railFood', data: RAIL_DATA.food, type: 'portrait' },
  ];

  const playSVG = '<svg viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19"/></svg>';

  configs.forEach(({ id, data, type }) => {
    const wrapper = document.getElementById(id);
    if (!wrapper) return;
    wrapper.innerHTML = data.map((item) => `
      <div class="swiper-slide">
        <div class="rail-card rail-card--${type}" onclick="openModal('${item.title.replace(/'/g, "\\'")}','${item.cat}','${item.img}')">
          <img class="rail-card-img" src="${item.img}" alt="${item.title}" loading="lazy">
          <div class="rail-card-overlay"></div>
          <div class="rail-card-grain grain-animated" style="background:url('data:image/svg+xml,<svg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22g%22><feTurbulence baseFrequency=%220.7%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23g)%22/></svg>')"></div>
          <div class="rail-card-play">${playSVG}</div>
          <div class="rail-card-content">
            <p class="rail-card-category">${item.cat}</p>
            <p class="rail-card-title">${item.title}</p>
          </div>
        </div>
      </div>
    `).join('');
  });
}

// ─── INIT SWIPER RAILS ───
function initSwipers() {
  document.querySelectorAll('.rail-swiper').forEach((el) => {
    new Swiper(el, {
      slidesPerView: 'auto',
      spaceBetween: 12,
      freeMode: true,
      grabCursor: true,
      slidesOffsetBefore: Math.min(window.innerWidth * 0.05, 64),
      slidesOffsetAfter: Math.min(window.innerWidth * 0.05, 64),
    });
  });
}

// ─── RENDER CULTURE ARCHIVE ───
function renderArchive() {
  const grid = document.getElementById('archiveGrid');
  if (!grid) return;
  grid.innerHTML = ARCHIVE_ITEMS.map((item) => {
    let cls = 'archive-item';
    if (item.tall) cls += ' archive-item--tall';
    if (item.wide) cls += ' archive-item--wide';
    return `
      <div class="${cls}">
        <img src="${item.img}" alt="${item.caption}" loading="lazy">
        <div class="archive-grain grain-animated" style="background:url('data:image/svg+xml,<svg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22g%22><feTurbulence baseFrequency=%220.7%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23g)%22/></svg>')"></div>
        <div class="archive-caption">${item.caption}</div>
      </div>
    `;
  }).join('');
}

// ─── RENDER TEAM ───
function renderTeam() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;
  grid.innerHTML = TEAM_DATA.map((m) => `
    <div class="team-member">
      <img class="team-portrait" src="${m.img}" alt="${m.name}" loading="lazy">
      <div class="team-glow"></div>
      <div class="team-info">
        <p class="team-name">${m.name}</p>
        <p class="team-role">${m.role}</p>
      </div>
    </div>
  `).join('');
}

// ─── SCROLL ANIMATIONS ───
function initScrollAnimations() {
  // Nav background on scroll
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      document.getElementById('mainNav').classList.toggle('scrolled', self.progress > 0);
    },
  });

  // Fade-in sections
  gsap.utils.toArray('.section-header, .manifesto-stats, .manifesto-text, .manifesto-sub').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 0, y: 40, filter: 'blur(6px)', duration: 1, ease: 'power3.out',
    });
  });

  // Rail headers
  gsap.utils.toArray('.rail-header').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%' },
      opacity: 0, x: -30, duration: 0.8, ease: 'power3.out',
    });
  });

  // Timeline chapters
  gsap.utils.toArray('.timeline-chapter').forEach((ch, i) => {
    gsap.from(ch, {
      scrollTrigger: { trigger: ch, start: 'top 80%' },
      opacity: 0, x: -30, duration: 0.9, delay: i * 0.05, ease: 'power3.out',
    });
    gsap.from(ch.querySelector('.timeline-dot'), {
      scrollTrigger: { trigger: ch, start: 'top 80%' },
      scale: 0, duration: 0.5, delay: 0.2, ease: 'back.out(3)',
    });
  });

  // Service strips
  gsap.utils.toArray('.service-strip').forEach((s, i) => {
    gsap.from(s, {
      scrollTrigger: { trigger: s, start: 'top 88%' },
      opacity: 0, x: -40, duration: 0.8, delay: i * 0.04, ease: 'power3.out',
    });
  });

  // Archive items
  gsap.utils.toArray('.archive-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 90%' },
      opacity: 0, scale: 0.95, duration: 0.7, delay: i * 0.05, ease: 'power3.out',
    });
  });

  // Team members
  gsap.utils.toArray('.team-member').forEach((m, i) => {
    gsap.from(m, {
      scrollTrigger: { trigger: m, start: 'top 85%' },
      opacity: 0, y: 40, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
    });
  });

  // Featured project
  gsap.from('.featured-content', {
    scrollTrigger: { trigger: '.featured', start: 'top 60%' },
    opacity: 0, y: 60, filter: 'blur(8px)', duration: 1.2, ease: 'power3.out',
  });

  // Contact
  gsap.from('.contact-content', {
    scrollTrigger: { trigger: '.contact', start: 'top 60%' },
    opacity: 0, y: 50, filter: 'blur(10px)', duration: 1.2, ease: 'power3.out',
  });

  // Counter animation
  document.querySelectorAll('.stat-number[data-count]').forEach((el) => {
    const target = el.dataset.count;
    if (target === '∞') return;
    const num = parseInt(target);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: num,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.round(this.targets()[0].val); },
        });
      },
    });
  });
}

// ─── PROJECT MODAL ───
function openModal(title, cat, img) {
  const modal = document.getElementById('projectModal');
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div style="width:100%;aspect-ratio:16/9;overflow:hidden;position:relative">
      <img src="${img}" alt="${title}" style="width:100%;height:100%;object-fit:cover;filter:contrast(1.08) brightness(0.85) saturate(0.85)">
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(17,17,17,0.9) 0%,transparent 50%)"></div>
      <div style="position:absolute;bottom:2rem;left:2rem;z-index:5">
        <p style="font-family:var(--font-mono);font-size:0.5625rem;letter-spacing:0.3em;color:var(--color-ember);text-transform:uppercase;margin-bottom:0.5rem">// ${cat}</p>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,4vw,3rem);font-weight:400;color:var(--color-white);font-style:italic">${title}</h2>
      </div>
    </div>
    <div style="padding:2.5rem;display:grid;grid-template-columns:1fr 1fr;gap:3rem">
      <div>
        <p style="font-family:var(--font-mono);font-size:0.5625rem;letter-spacing:0.25em;color:var(--color-ghost);margin-bottom:1rem">PROJECT NARRATIVE</p>
        <p style="font-family:var(--font-ui);font-size:0.875rem;color:var(--color-ivory);line-height:1.8;font-weight:300">Every frame was intentional. Every cut was earned. This project represents the convergence of vision, trust, and the kind of controlled chaos that produces work people remember. Shot across multiple locations over intensive production days, the final piece transcends documentation — it becomes mythology.</p>
        <p style="font-family:var(--font-ui);font-size:0.8125rem;color:var(--color-muted);line-height:1.7;margin-top:1rem;font-weight:300">Director's Note: "We threw out the brief on day one. What emerged was something none of us expected — and all of us needed."</p>
      </div>
      <div>
        <p style="font-family:var(--font-mono);font-size:0.5625rem;letter-spacing:0.25em;color:var(--color-ghost);margin-bottom:1rem">PRODUCTION SPECS</p>
        <div style="display:flex;flex-direction:column;gap:0.75rem;font-family:var(--font-mono);font-size:0.6875rem;color:var(--color-muted)">
          <span>FORMAT ——— 4K CINEMATIC</span>
          <span>CAMERA ——— ARRI ALEXA MINI</span>
          <span>LENSES ——— COOKE S4/i PRIMES</span>
          <span>GRADE —— DAVINCI RESOLVE</span>
          <span>DURATION —— 4:32</span>
          <span>DELIVERY —— THEATRICAL + SOCIAL</span>
        </div>
        <div style="margin-top:2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem">
          <img src="${img}" alt="BTS" style="width:100%;aspect-ratio:1;object-fit:cover;filter:grayscale(0.5) brightness(0.8);border-radius:2px">
          <img src="${img}" alt="BTS" style="width:100%;aspect-ratio:1;object-fit:cover;filter:grayscale(0.5) brightness(0.8);border-radius:2px">
          <img src="${img}" alt="BTS" style="width:100%;aspect-ratio:1;object-fit:cover;filter:grayscale(0.5) brightness(0.8);border-radius:2px">
        </div>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
  gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
  gsap.fromTo(modal.querySelector('.modal-content'), { y: 40, scale: 0.97 }, { y: 0, scale: 1, duration: 0.7, ease: 'power3.out' });
  lenis.stop();
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  gsap.to(modal, {
    opacity: 0, duration: 0.4, ease: 'power2.in',
    onComplete: () => { modal.style.display = 'none'; lenis.start(); },
  });
}

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  renderRails();
  renderArchive();
  renderTeam();
  initSwipers();
  initHeroSlideshow();
  initScrollAnimations();
  runPreloader();
});
