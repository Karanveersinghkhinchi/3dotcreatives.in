/* ============================================
   MAIN JS — 3dotcreatives
   Navigation · Loader · Scroll · Counter
   Video Modal · Filter · Lead Form
   ============================================ */

'use strict';

/* ── LOADER ───────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  // Remove loader after fonts + critical assets settle
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.style.overflow = '';
    }, 800);
  });

  // Fallback: never block more than 3s
  setTimeout(() => loader.classList.add('loaded'), 3000);

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';
})();

/* ── NAVIGATION ───────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!nav) return;

  // Scroll state — use nav--scrolled / nav--hero for homepage compatibility
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 60) {
      nav.classList.add('scrolled');
      nav.classList.add('nav--scrolled');
      nav.classList.remove('nav--hero');
    } else {
      nav.classList.remove('scrolled');
      nav.classList.remove('nav--scrolled');
      if (nav.classList.contains('nav--hero') === false) {
        nav.classList.add('nav--hero');
      }
    }
    lastY = y;
  }, { passive: true });

  // Hamburger toggle — support both 'open' and 'is-open' class conventions
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('menu-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open', 'open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
      });
    });

    // Close on backdrop click
    mobileMenu.addEventListener('click', e => {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('is-open', 'open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
      }
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && (mobileMenu.classList.contains('is-open') || mobileMenu.classList.contains('open'))) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Active nav link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ── SCROLL PROGRESS ──────────────────────── */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ── REVEAL ON SCROLL ─────────────────────── */
(function initReveal() {
  // Support both .revealed (homepage) and .is-visible (case-study pages)
  const elements = document.querySelectorAll('.reveal, .reveal-image');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');    // homepage
        entry.target.classList.add('is-visible');  // case-study pages
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

/* ── STAT COUNTER ─────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(easeOut(progress) * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ── VIDEO LOADER — universal lazy + hero ─── */
(function initVideoLoader() {
  'use strict';

  // ── 1. HERO VIDEO: load immediately (above the fold) ──
  //    Targets .cs-hero__video elements that have data-src
  document.querySelectorAll('.cs-hero__video[data-src]').forEach(function(v) {
    v.src = v.dataset.src;
    v.load();
    v.play().catch(function() {});
  });

  // ── 2. LAZY VIDEOS: load when entering viewport ──
  //    Covers: video[data-src], .lazy-video, .insta-frame-media video
  var lazyVids = document.querySelectorAll('video[data-src]:not(.cs-hero__video), .lazy-video, .insta-frame-media video');

  if (!lazyVids.length) return;

  var lazyObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      var v = entry.target;
      if (entry.isIntersecting) {
        // Load src from data-src if not already set
        if (v.dataset.src && (!v.src || v.src === window.location.href || v.src === '')) {
          v.src = v.dataset.src;
          v.load();
          v.addEventListener('canplay', function onCanPlay() {
            v.removeEventListener('canplay', onCanPlay);
            v.play().catch(function() {});
          });
        } else {
          v.play().catch(function() {});
        }
      } else {
        // Pause when out of view to save resources
        if (!v.paused) v.pause();
      }
    });
  }, {
    rootMargin: '400px 0px',
    threshold: 0
  });

  lazyVids.forEach(function(v) {
    lazyObserver.observe(v);
  });
})();

/* ── REEL MODAL ───────────────────────────── */
const modal = document.getElementById('reel-modal');
const modalVideo = document.getElementById('reel-modal-video');
const modalClose = document.getElementById('reel-modal-close');

function openReel(src) {
  if (!modal || !modalVideo) return;
  modalVideo.src = src;
  modalVideo.load();
  modalVideo.play().catch(() => {});
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeReel() {
  if (!modal || !modalVideo) return;
  modal.classList.remove('open');
  modalVideo.pause();
  modalVideo.src = '';
  document.body.style.overflow = '';
}

window.openReel = openReel;

if (modalClose) modalClose.addEventListener('click', closeReel);
if (modal) {
  modal.addEventListener('click', e => {
    if (e.target === modal) closeReel();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeReel();
});

// Also bind click on reel media elements without inline onclick
document.querySelectorAll('.insta-frame-media.portrait').forEach(el => {
  if (!el.getAttribute('onclick')) {
    el.addEventListener('click', () => {
      const video = el.querySelector('video');
      if (video) {
        const src = video.src || video.querySelector('source')?.src || video.dataset.src;
        if (src) openReel(src);
      }
    });
    el.style.cursor = 'pointer';
  }
});

/* ── CONTENT FILTER ───────────────────────── */
(function initFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const items = document.querySelectorAll('.content-masonry-item');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      // Update active tab
      tabs.forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });

      // Filter items
      items.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (show) {
          item.style.display = 'block';
          item.style.opacity = '0';
          item.style.transform = 'translateY(12px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            });
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(8px)';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });
})();

/* ── CAFE GROWTH AUDIT FORM ───────────────── */
(function initLeadForm() {
  const form = document.getElementById('audit-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const cafeName   = document.getElementById('cafe-name')?.value.trim() || '';
    const city       = document.getElementById('city')?.value.trim() || '';
    const instagram  = document.getElementById('instagram')?.value.trim() || '';
    const challenge  = document.getElementById('challenge')?.value || '';

    if (!cafeName || !city || !challenge) {
      // Shake required fields
      [cafeName ? null : 'cafe-name', city ? null : 'city', challenge ? null : 'challenge']
        .filter(Boolean)
        .forEach(id => {
          const el = document.getElementById(id);
          if (el) {
            el.style.borderColor = 'rgba(237,73,86,0.8)';
            el.addEventListener('input', () => el.style.borderColor = '', { once: true });
          }
        });
      return;
    }

    // Build WhatsApp message
    const igLine = instagram ? `%0AInstagram%3A%20${encodeURIComponent(instagram)}` : '';
    const message = `Hi%203dotcreatives!%20I'd%20like%20a%20free%20caf%C3%A9%20growth%20audit%20%F0%9F%8D%BD%EF%B8%8F%0A%0ACaf%C3%A9%20Name%3A%20${encodeURIComponent(cafeName)}%0ACity%3A%20${encodeURIComponent(city)}${igLine}%0ABiggest%20Challenge%3A%20${encodeURIComponent(challenge)}%0A%0ALooking%20forward%20to%20hearing%20from%20you!`;

    window.open(`https://wa.me/917296902012?text=${message}`, '_blank', 'noopener,noreferrer');

    // Visual feedback
    const btn = document.getElementById('audit-submit');
    if (btn) {
      btn.textContent = '✓ Opening WhatsApp...';
      btn.style.background = '#128C7E';
      setTimeout(() => {
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> Send via WhatsApp — Free`;
        btn.style.background = '';
        form.reset();
      }, 3000);
    }
  });
})();

/* ── CUSTOM CURSOR ────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  // Only on non-touch devices
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    return;
  }

  let mouseX = -100, mouseY = -100;
  let curX = -100, curY = -100;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function tick() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const hoverTargets = 'a, button, .insta-frame, .card, .service-card, .filter-tab, .phone-mockup, [onclick]';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.add('hovering');
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.remove('hovering');
    }
  });

  // Dark section detection
  const darkSections = document.querySelectorAll('[id="services-dark"], #reel-modal, #growth-audit');
  const cursorObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) cursor.classList.add('on-dark');
      else cursor.classList.remove('on-dark');
    });
  }, { threshold: 0.5 });

  darkSections.forEach(el => cursorObserver.observe(el));
})();

/* ── GSAP SCROLL ANIMATIONS (if loaded) ───── */
window.addEventListener('load', () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero phones parallax
  const phones = document.querySelector('.hero-phones');
  if (phones) {
    gsap.to(phones, {
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // Shake Plus stat numbers stagger
  gsap.utils.toArray('.shakeplus-stat-num').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, x: -32 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true
        },
        delay: i * 0.15
      }
    );
  });

  // Service cards stagger
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          once: true
        },
        delay: (i % 4) * 0.1
      }
    );
  });
});

/* ── SMOOTH HOVER GLOW ON DARK CARDS ─────── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});
