'use strict';
/* ═══════════════════════════════════════════════════════
   Visio Marketing — JS + GSAP
   Loader · Theme · Header · Menu · Hero BG Slider
   GSAP Animations · Counters · Portfolio · Testimonials
   FAQ · Back to Top · Smooth Scroll · Misc
═══════════════════════════════════════════════════════ */

// ─── LOADER ────────────────────────────────────────────
function initLoader() {
  const el  = document.getElementById('loader');
  if (!el) return;
  const MIN = 1800;
  const t0  = Date.now();
  document.body.style.overflow = 'hidden';

  function hide() {
    const wait = Math.max(0, MIN - (Date.now() - t0));
    setTimeout(() => {
      el.classList.add('out');
      document.body.style.overflow = '';
      el.addEventListener('transitionend', () => el.remove(), { once: true });
      afterLoad();
    }, wait);
  }

  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide, { once: true });
  }
}

// ─── AFTER LOAD (GSAP) ────────────────────────────────
function afterLoad() {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    initHeroGSAP();
    initScrollAnimations();
    initParallax();
    initTrafBars();
  }
  initCounters();
}

// ─── THEME ────────────────────────────────────────────
function initTheme() {
  const html = document.documentElement;
  const btn  = document.getElementById('thm');
  const saved = localStorage.getItem('visio-t');
  const sys   = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  html.setAttribute('data-theme', saved || sys);

  btn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('visio-t', next);
  });
}

// ─── STICKY HEADER ────────────────────────────────────
function initHeader() {
  const hdr = document.getElementById('hdr');
  if (!hdr) return;
  const upd = () => hdr.classList.toggle('stuck', scrollY > 20);
  window.addEventListener('scroll', upd, { passive: true });
  upd();
}

// ─── MOBILE MENU ──────────────────────────────────────
function initMenu() {
  const ham   = document.getElementById('ham');
  const menu  = document.getElementById('mob-nav');
  if (!ham || !menu) return;
  let open = false;

  const toggle = () => {
    open = !open;
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  ham.addEventListener('click', toggle);
  menu.querySelectorAll('.mob-a, .btn-main').forEach(el =>
    el.addEventListener('click', () => open && toggle())
  );
  document.addEventListener('click', e => {
    if (open && !menu.contains(e.target) && !ham.contains(e.target)) toggle();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && open) toggle();
  });
}

// ─── SMOOTH SCROLL ────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      window.scrollTo({
        top: t.getBoundingClientRect().top + scrollY - 70,
        behavior: 'smooth'
      });
    });
  });
}

// ─── BACK TO TOP ──────────────────────────────────────
function initBTT() {
  const btn = document.getElementById('btt');
  if (!btn) return;
  window.addEventListener('scroll', () =>
    btn.classList.toggle('show', scrollY > 400), { passive: true }
  );
  btn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );
}

// ─── HERO BACKGROUND SLIDESHOW ────────────────────────
function initHeroBG() {
  const imgs   = document.querySelectorAll('.hb-img');
  if (!imgs.length) return;
  let cur = 0;
  imgs[0].classList.add('visible');

  setInterval(() => {
    imgs[cur].classList.remove('visible');
    cur = (cur + 1) % imgs.length;
    imgs[cur].classList.add('visible');
  }, 5000);
}

// ─── HERO GSAP ────────────────────────────────────────
function initHeroGSAP() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge',   { y: 20, opacity: 0, duration: .55, delay: .1 })
    .from('.hl',           { y: 60, opacity: 0, duration: .85, stagger: .16 }, '-=.25')
    .from('.hero-p',       { y: 24, opacity: 0, duration: .65 }, '-=.4')
    .from('.hero-actions', { y: 20, opacity: 0, duration: .5  }, '-=.4')
    .from('.hero-stats',   { y: 20, opacity: 0, duration: .5  }, '-=.35')
    .from('.hero-scroll',  { opacity: 0, duration: .4          }, '-=.2');
}

// ─── SCROLL ANIMATIONS ────────────────────────────────
function initScrollAnimations() {

  const fu = (sel, cfg = {}) => {
    gsap.utils.toArray(sel).forEach(el => {
      gsap.from(el, {
        y: cfg.y ?? 36, opacity: 0,
        duration: cfg.d ?? .75,
        ease: cfg.e ?? 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: cfg.s ?? 'top 88%',
          once: true
        }
      });
    });
  };

  // Generic labels/titles
  fu('.eyebrow',   { y: 16, d: .5 });
  fu('.sec-h2, .svc-h2', { y: 28, d: .7 });
  fu('.sec-sub',   { y: 18, d: .6 });

  // Serviço intro cards
  gsap.from('.si-card', {
    y: 30, opacity: 0, duration: .6, stagger: .12, ease: 'power2.out',
    scrollTrigger: { trigger: '.si-grid', start: 'top 88%', once: true }
  });

  // Fotografia section
  gsap.from('.svc-text', {
    x: -40, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.foto-section', start: 'top 82%', once: true }
  });
  gsap.from('.foto-gallery', {
    x: 40, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.foto-section', start: 'top 82%', once: true }
  });
  fu('.sf-item', { y: 20, d: .5 });

  // Mosaico
  gsap.from('.mg-item', {
    scale: .92, opacity: 0, duration: .6, stagger: .06, ease: 'power2.out',
    scrollTrigger: { trigger: '.mosaic-grid', start: 'top 88%', once: true }
  });

  // Social media section
  gsap.from('.social-mockup', {
    y: 40, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.social-section', start: 'top 82%', once: true }
  });

  // Tráfego section
  gsap.from('.traf-visual', {
    x: 40, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.traf-section', start: 'top 82%', once: true }
  });
  gsap.from('.traf-dashboard', {
    y: 24, opacity: 0, duration: .65,
    scrollTrigger: { trigger: '.traf-dashboard', start: 'top 88%', once: true }
  });

  // Sobre
  gsap.from('.sobre-imgs', {
    x: -40, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.sobre-grid', start: 'top 82%', once: true }
  });
  gsap.from('.sobre-text > *', {
    y: 20, opacity: 0, duration: .6, stagger: .09, ease: 'power2.out',
    scrollTrigger: { trigger: '.sobre-grid', start: 'top 82%', once: true }
  });

  // Portfólio — usa autoAlpha para não deixar display:none
  gsap.fromTo('.pc',
    { y: 40, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: .65, stagger: .09, ease: 'power2.out',
      scrollTrigger: { trigger: '.port-grid', start: 'top 90%', once: true }
    }
  );

  // Resultados cards
  gsap.from('.rc', {
    y: 36, opacity: 0, scale: .96, duration: .6, stagger: .1, ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '.res-grid', start: 'top 86%', once: true }
  });

  // Depoimentos
  fu('.dep-wrap', { y: 36, d: .8 });

  // Processo
  gsap.from('.pg', {
    y: 28, opacity: 0, duration: .6, stagger: .12, ease: 'power2.out',
    scrollTrigger: { trigger: '.proc-grid', start: 'top 86%', once: true }
  });

  // FAQ
  gsap.from('.fq', {
    y: 16, opacity: 0, duration: .5, stagger: .07, ease: 'power2.out',
    scrollTrigger: { trigger: '#faq-list', start: 'top 88%', once: true }
  });

  // CTA
  gsap.from('.cta-inner > *', {
    y: 28, opacity: 0, duration: .65, stagger: .12, ease: 'power2.out',
    scrollTrigger: { trigger: '.cta-section', start: 'top 85%', once: true }
  });

  // Footer
  gsap.from('.ft-brand, .ft-col', {
    y: 18, opacity: 0, duration: .55, stagger: .1,
    scrollTrigger: { trigger: '#footer', start: 'top 90%', once: true }
  });
}

// ─── PARALLAX ─────────────────────────────────────────
function initParallax() {
  // Float cards on tráfego section
  gsap.to('.tv-c1', {
    y: -15, ease: 'none',
    scrollTrigger: {
      trigger: '.traf-section',
      start: 'top bottom', end: 'bottom top', scrub: 1
    }
  });
  gsap.to('.tv-c2', {
    y: 15, ease: 'none',
    scrollTrigger: {
      trigger: '.traf-section',
      start: 'top bottom', end: 'bottom top', scrub: 1
    }
  });

  // CTA background subtle movement
  gsap.to('.cta-bg-img img', {
    yPercent: -8, ease: 'none',
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top bottom', end: 'bottom top', scrub: true
    }
  });

  // Mosaic items parallax
  gsap.utils.toArray('.mg-item').forEach((item, i) => {
    gsap.to(item, {
      y: (i % 2 === 0 ? -15 : 15),
      ease: 'none',
      scrollTrigger: {
        trigger: '.mosaic-grid',
        start: 'top bottom', end: 'bottom top', scrub: 1
      }
    });
  });
}

// ─── TRÁFEGO BARS ANIMATION ───────────────────────────
function initTrafBars() {
  ScrollTrigger.create({
    trigger: '.traf-dashboard',
    start: 'top 85%',
    once: true,
    onEnter: () => {
      document.querySelectorAll('.td-bar').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.transition = `height .8s cubic-bezier(.34,1.2,.64,1) ${i * 80}ms`;
        }, 50);
      });
    }
  });
}

// ─── COUNTERS ─────────────────────────────────────────
function initCounters() {
  const els = document.querySelectorAll('.rc-num[data-t]');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      runCounter(e.target);
    });
  }, { threshold: .4 });

  els.forEach(el => obs.observe(el));
}

function runCounter(el) {
  const target  = parseFloat(el.dataset.t);
  const suffix  = el.dataset.s || '';
  const dur     = 2200;
  const t0      = performance.now();
  const ease    = t => 1 - Math.pow(1 - t, 3);

  function tick(now) {
    const p   = Math.min((now - t0) / dur, 1);
    const val = Math.floor(ease(p) * target);
    el.textContent = (val >= 1000 ? val.toLocaleString('pt-BR') : val) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = (target >= 1000 ? target.toLocaleString('pt-BR') : target) + suffix;
  }

  requestAnimationFrame(tick);
}

// ─── PORTFOLIO FILTER ─────────────────────────────────
function initPortfolio() {
  const btns  = document.querySelectorAll('.pf');
  const cards = document.querySelectorAll('.pc');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.removeAttribute('aria-pressed'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const f = btn.dataset.f;
      const visible = [];

      cards.forEach(c => {
        const cat  = c.dataset.cat || '';
        const show = f === 'all' || cat.split(' ').includes(f);
        c.classList.toggle('hide', !show);
        if (show) visible.push(c);
      });

      if (window.gsap && visible.length) {
        gsap.from(visible, {
          y: 16, opacity: 0, duration: .4, stagger: .07, ease: 'power2.out'
        });
      }
    });
  });
}

// ─── TESTIMONIALS SLIDER ──────────────────────────────
function initSlider() {
  const track   = document.getElementById('dep-track');
  const dotsEl  = document.getElementById('dep-dots');
  const prevBtn = document.getElementById('dp-prev');
  const nextBtn = document.getElementById('dp-next');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.dep'));
  let cur = 0, timer;

  // Build dots
  cards.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'ddot' + (i === 0 ? ' on' : '');
    d.setAttribute('role', 'tab');
    d.setAttribute('aria-label', `Depoimento ${i + 1}`);
    d.setAttribute('aria-selected', String(i === 0));
    dotsEl?.appendChild(d);
    d.addEventListener('click', () => go(i));
  });

  function go(idx) {
    const prev = cur;
    cur = (idx + cards.length) % cards.length;
    if (prev === cur) return;

    cards[prev].classList.remove('active');
    cards[prev].classList.add('leaving');
    setTimeout(() => cards[prev].classList.remove('leaving'), 450);
    cards[cur].classList.add('active');

    dotsEl?.querySelectorAll('.ddot').forEach((d, i) => {
      d.classList.toggle('on', i === cur);
      d.setAttribute('aria-selected', String(i === cur));
    });

    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 5500);
  }

  prevBtn?.addEventListener('click', () => go(cur - 1));
  nextBtn?.addEventListener('click', () => go(cur + 1));

  // Touch / swipe
  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.changedTouches[0].screenX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = sx - e.changedTouches[0].screenX;
    if (Math.abs(dx) > 45) go(dx > 0 ? cur + 1 : cur - 1);
  });

  // Keyboard
  track.closest('[role="region"]')?.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') go(cur - 1);
    if (e.key === 'ArrowRight') go(cur + 1);
  });

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', resetTimer);

  resetTimer();
}

// ─── FAQ ──────────────────────────────────────────────
function initFAQ() {
  document.querySelectorAll('.fq').forEach(item => {
    const btn = item.querySelector('.fq-q');
    const ans = item.querySelector('.fq-a');
    if (!btn || !ans) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      document.querySelectorAll('.fq').forEach(other => {
        if (other === item) return;
        const ob = other.querySelector('.fq-q');
        const oa = other.querySelector('.fq-a');
        ob?.setAttribute('aria-expanded', 'false');
        if (oa) oa.hidden = true;
      });

      btn.setAttribute('aria-expanded', String(!expanded));
      ans.hidden = expanded;
    });
  });
}

// ─── SCROLLSPY ────────────────────────────────────────
function initScrollspy() {
  const sections = document.querySelectorAll('main section[id]');
  const links    = document.querySelectorAll('.nv');
  if (!sections.length || !links.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => {
        const active = l.getAttribute('href') === '#' + e.target.id;
        l.style.color      = active ? 'var(--gold-dk)' : '';
        l.style.fontWeight = active ? '700' : '';
        l.style.background = active ? 'var(--bg2)' : '';
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
}

// ─── CARD TILT ────────────────────────────────────────
function initTilt() {
  // Only on desktop
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.svc-section .svc-text, .sobre-badge-num').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r   = card.getBoundingClientRect();
      const rx  = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * 2;
      const ry  = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) * -2;
      card.style.transform      = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      card.style.transformStyle = 'preserve-3d';
      card.style.transition     = 'transform 100ms';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 400ms ease';
    });
  });
}

// ─── SERVICE CARD GLOW ────────────────────────────────
function initCardGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.si-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// ─── FOOTER YEAR ──────────────────────────────────────
function initYear() {
  const el = document.getElementById('yr');
  if (el) el.textContent = new Date().getFullYear();
}

// ─── LAZY IMAGES ──────────────────────────────────────
function initLazy() {
  if (!('IntersectionObserver' in window)) return;
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  // Native lazy loading handles it; just add class when loaded
  imgs.forEach(img => {
    img.addEventListener('load', () => img.classList.add('loaded'));
    if (img.complete) img.classList.add('loaded');
  });
}

// ─── PROCESS STEPS HOVER ──────────────────────────────
function initProcess() {
  document.querySelectorAll('.pg').forEach(step => {
    step.addEventListener('mouseenter', () => step.classList.add('active'));
    step.addEventListener('mouseleave', () => step.classList.remove('active'));
  });
}

// ─── SCROLLSPY NAV ACTIVE ─────────────────────────────
function injectNavStyles() {
  const s = document.createElement('style');
  s.textContent = `
    .nv { border-radius: 8px; transition: all 160ms ease; }
    img.loaded { animation: imgFadeIn .4s ease; }
    @keyframes imgFadeIn { from { opacity: 0; } to { opacity: 1; } }
    .pg.active .pg-icon { background: var(--gold) !important; border-color: var(--gold) !important; box-shadow: var(--sh-g) !important; }
    .pg.active .pg-icon svg { stroke: var(--ink) !important; }
  `;
  document.head.appendChild(s);
}

// ─── BOOTSTRAP ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectNavStyles();
  initTheme();
  initLoader();
  initHeader();
  initMenu();
  initSmoothScroll();
  initBTT();
  initHeroBG();
  initPortfolio();
  initSlider();
  initFAQ();
  initScrollspy();
  initTilt();
  initCardGlow();
  initYear();
  initLazy();
  initProcess();
});

// ─── GARANTIA DE VISIBILIDADE DO PORTFÓLIO ────────────
// Roda imediatamente no DOMContentLoaded — sem depender de GSAP
(function ensurePortfolioVisible() {
  document.addEventListener('DOMContentLoaded', () => {
    // Força todos os .pc visíveis por padrão
    document.querySelectorAll('.pc').forEach(el => {
      el.style.opacity  = '1';
      el.style.visibility = 'visible';
      el.style.transform  = 'none';
    });
  });
})();
