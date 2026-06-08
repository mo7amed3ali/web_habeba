/* =============================================
   HABIBA ESSAM — PORTFOLIO JAVASCRIPT
   Full Interactive Experience
   ============================================= */

'use strict';

/* ============================
   1. CUSTOM CURSOR
   ============================ */
(function initCursor() {
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  if (!cursor || !cursorTrail) return;

  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth trail
  (function animateTrail() {
    tx += (mx - tx) * 0.14;
    ty += (my - ty) * 0.14;
    cursorTrail.style.left = tx + 'px';
    cursorTrail.style.top  = ty + 'px';
    requestAnimationFrame(animateTrail);
  })();

  // Hover effect
  document.querySelectorAll('a, button, .portfolio-item, .tag, .filter-btn, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
})();

/* ============================
   2. PARTICLE CANVAS
   ============================ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x    = Math.random() * W;
    this.y    = Math.random() * H;
    this.r    = Math.random() * 2.2 + 0.4;
    this.vx   = (Math.random() - .5) * 0.4;
    this.vy   = (Math.random() - .5) * 0.4;
    this.alpha = Math.random() * .55 + .15;
    this.hue  = Math.random() > .5 ? 270 : 320; // purple or pink
  };
  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, ${this.alpha})`;
    ctx.fill();
  };

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  // Draw connecting lines
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(167,95,237,${(1 - dist / 110) * .12})`;
          ctx.lineWidth = .8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ============================
   3. THEME TOGGLE
   ============================ */
(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const html   = document.documentElement;

  // Restore saved preference
  const saved = localStorage.getItem('hb-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  toggle && toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('hb-theme', next);
  });
})();

/* ============================
   4. LANGUAGE TOGGLE (AR / EN)
   ============================ */
(function initLang() {
  const toggle = document.getElementById('langToggle');
  const html   = document.documentElement;
  let lang = localStorage.getItem('hb-lang') || 'ar';

  function applyLang(l) {
    lang = l;
    html.setAttribute('lang', l);
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('hb-lang', l);

    // Swap [data-ar] / [data-en] text content
    document.querySelectorAll('[data-ar]').forEach(el => {
      const ar = el.getAttribute('data-ar');
      const en = el.getAttribute('data-en');
      if (!ar || !en) return;
      // Don't touch elements that are just attributes (labels)
      if (el.children.length === 0) el.textContent = l === 'ar' ? ar : en;
    });

    // Hero rotating items
    document.querySelectorAll('.rotating-item').forEach(el => {
      el.textContent = l === 'ar'
        ? el.getAttribute('data-ar')
        : el.getAttribute('data-en');
    });

    // Lightbox title
    const lb = document.getElementById('lightboxTitle');
    if (lb && lb.dataset.ar) {
      lb.textContent = l === 'ar' ? lb.dataset.ar : lb.dataset.en;
    }

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const ar = btn.getAttribute('data-ar');
      const en = btn.getAttribute('data-en');
      if (ar && en) btn.textContent = l === 'ar' ? ar : en;
    });

    // Contact link labels
    document.querySelectorAll('.contact-label').forEach(el => {
      if (el.dataset.ar) el.textContent = l === 'ar' ? el.dataset.ar : el.dataset.en;
    });

    // About quote author name stays
    const quoteAuthor = document.querySelector('.quote-author');
    if (quoteAuthor) quoteAuthor.textContent = '— حبيبة عصام';

    // Section tag highlight
    document.querySelectorAll('.lang-ar, .lang-en').forEach(el => {
      el.style.opacity = '';
    });
    const active   = document.querySelector(`.lang-${l}`);
    const inactive = document.querySelector(`.lang-${l === 'ar' ? 'en' : 'ar'}`);
    if (active)   { active.style.color   = 'var(--clr-primary-lite)'; active.style.fontWeight = '900'; }
    if (inactive) { inactive.style.color = ''; inactive.style.fontWeight = ''; }
  }

  applyLang(lang); // initial

  toggle && toggle.addEventListener('click', () => {
    applyLang(lang === 'ar' ? 'en' : 'ar');
  });
})();

/* ============================
   5. NAVBAR — scroll effect + mobile menu
   ============================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const links     = document.querySelectorAll('.nav-link');

  // Scroll class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveLink();
  });

  // Hamburger
  hamburger && hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Active link on scroll
  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 100;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }
})();

/* ============================
   6. HERO ROTATING TEXT
   ============================ */
(function initRotatingText() {
  const items = document.querySelectorAll('.rotating-item');
  if (!items.length) return;

  let current = 0;

  setInterval(() => {
    items[current].classList.remove('active');
    items[current].classList.add('exit');

    const prev = current;
    setTimeout(() => items[prev].classList.remove('exit'), 500);

    current = (current + 1) % items.length;
    items[current].classList.add('active');
  }, 2500);
})();

/* ============================
   7. PORTFOLIO FILTER + LIGHTBOX
   ============================ */
(function initPortfolio() {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const items       = document.querySelectorAll('.portfolio-item');
  const lightbox    = document.getElementById('lightbox');
  const lbImg       = document.getElementById('lightboxImg');
  const lbTitle     = document.getElementById('lightboxTitle');
  const lbClose     = document.getElementById('lightboxClose');
  const lbPrev      = document.getElementById('lightboxPrev');
  const lbNext      = document.getElementById('lightboxNext');

  let currentFilter = 'all';
  let visibleItems  = [];
  let currentIndex  = 0;

  // Filter
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      applyFilter();
    });
  });

  function applyFilter() {
    visibleItems = [];
    items.forEach(item => {
      const match = currentFilter === 'all' || item.dataset.category === currentFilter;
      if (match) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeSlideUp .5s var(--ease) both';
        visibleItems.push(item);
      } else {
        item.classList.add('hidden');
      }
    });
  }
  applyFilter();

  // Zoom buttons → open lightbox
  document.querySelectorAll('.overlay-zoom').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const img     = btn.dataset.img;
      const titleAr = btn.dataset.titleAr;
      const titleEn = btn.dataset.titleEn;
      const lang    = document.documentElement.getAttribute('lang') || 'ar';

      // Find index in visible items
      const parentItem = btn.closest('.portfolio-item');
      currentIndex = visibleItems.indexOf(parentItem);

      openLightbox(img, lang === 'ar' ? titleAr : titleEn, titleAr, titleEn);
    });
  });

  function openLightbox(src, title, ar, en) {
    lbImg.src = src;
    lbTitle.textContent = title;
    lbTitle.dataset.ar  = ar;
    lbTitle.dataset.en  = en;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  function navigateLightbox(dir) {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + dir + visibleItems.length) % visibleItems.length;
    const zoomBtn = visibleItems[currentIndex].querySelector('.overlay-zoom');
    if (!zoomBtn) return;
    const img     = zoomBtn.dataset.img;
    const titleAr = zoomBtn.dataset.titleAr;
    const titleEn = zoomBtn.dataset.titleEn;
    const lang    = document.documentElement.getAttribute('lang') || 'ar';
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = img;
      lbTitle.textContent = lang === 'ar' ? titleAr : titleEn;
      lbTitle.dataset.ar  = titleAr;
      lbTitle.dataset.en  = titleEn;
      lbImg.style.opacity = '1';
    }, 200);
    lbImg.style.transition = 'opacity .2s';
  }

  lbClose && lbClose.addEventListener('click', closeLightbox);
  lbPrev  && lbPrev.addEventListener('click',  () => navigateLightbox(-1));
  lbNext  && lbNext.addEventListener('click',  () => navigateLightbox(1));

  // Click outside
  lightbox && lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigateLightbox(document.dir === 'rtl' ? 1 : -1);
    if (e.key === 'ArrowRight')  navigateLightbox(document.dir === 'rtl' ? -1 : 1);
  });

  // Touch swipe
  let touchStartX = 0;
  lightbox && lightbox.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX, { passive: true });
  lightbox && lightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) navigateLightbox(dx > 0 ? -1 : 1);
  });
})();

/* ============================
   8. SKILL BARS ANIMATION
   ============================ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.getAttribute('data-width');
        setTimeout(() => { fill.style.width = width + '%'; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => observer.observe(f));
})();

/* ============================
   9. SCROLL REVEAL
   ============================ */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.service-card, .about-card, .about-quote, .skill-item, ' +
    '.contact-card, .contact-form, .section-header, ' +
    '.about-grid, .skills-layout, .portfolio-filter'
  );

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();

/* ============================
   10. CONTACT FORM
   ============================ */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.style.opacity = '.6';
    btn.disabled = true;

    // Simulate sending (replace with real EmailJS / FormSpree later)
    setTimeout(() => {
      form.reset();
      btn.style.opacity = '';
      btn.disabled = false;
      success && success.classList.add('show');
      setTimeout(() => success && success.classList.remove('show'), 5000);
    }, 1500);
  });
})();

/* ============================
   11. SMOOTH SCROLL OFFSET (for fixed navbar)
   ============================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================
   12. HOVER CURSOR EFFECT for portfolio items
   ============================ */
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect   = item.getBoundingClientRect();
    const x      = ((e.clientX - rect.left) / rect.width  - .5) * 12;
    const y      = ((e.clientY - rect.top)  / rect.height - .5) * 12;
    item.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.02)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

/* ============================
   13. TYPING EFFECT — Hero desc (optional polish)
   ============================ */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .5s ease';
  window.addEventListener('load', () => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
})();

console.log('%c✦ Habiba Essam Portfolio — Crafted with ❤️ ', 
  'background:linear-gradient(135deg,#a75fed,#ec4899);color:#fff;padding:8px 20px;border-radius:20px;font-weight:700;font-size:14px');
