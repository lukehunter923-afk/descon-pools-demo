/* Descon Pools & Landscapes · redesign concept by Hunter Alfonso */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const TZ = 'America/Toronto';
  const EMAIL = 'info@desconpools.com';
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // minutes after midnight; null = closed
  const HOURS = { 0: null, 1: [420, 1140], 2: [420, 1140], 3: [420, 1140], 4: [420, 1140], 5: [420, 1140], 6: null };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) document.documentElement.classList.add('reduce-motion');

  /* =======================================================
     DATA · every photo is a Descon project from desconpools.com
     ======================================================= */
  const TAGS = [
    ['all', 'All'],
    ['pool', 'Pools'],
    ['water', 'Spas & water features'],
    ['structure', 'Cabanas & pergolas'],
    ['living', 'Outdoor living'],
    ['land', 'Stone & gardens'],
    ['night', 'Dusk & night'],
    ['aerial', 'From above'],
  ];

  // [id, caption, tags]. Every photo is from Descon's own gallery and pages on desconpools.com.
  // Captions only describe what is in the photo.
  const P = {
    1: [
      ['p1-11', 'The whole backyard lit up at dusk', 'pool night structure'],
      ['p1-05', 'Pool looking toward the timber cabana', 'pool structure'],
      ['p1-06', 'Pool, cabana and natural stone steps from the house', 'pool structure land'],
      ['p1-13', 'Inside the cabana: stone fireplace, TV and lounge seating', 'living structure'],
      ['p1-14', 'Cabana lounge looking back toward the house', 'living structure'],
      ['p1-01', 'Pool below the walk-out deck, with armour stone steps', 'pool land'],
      ['p1-15', 'From above: pool, cabana and patio', 'aerial pool'],
      ['p1-10', 'Built-in stainless barbecue in a stone surround', 'living'],
      ['p1-04', 'Natural stone slab steps up from the pool deck', 'land'],
      ['p1-12', 'The pool and patio lit up at night', 'pool night'],
      ['p1-08', 'Pool along the fence line with ornamental grasses', 'pool'],
      ['p1-09', 'Steps across the shallow end', 'pool'],
      ['p1-07', 'Timber beams inside the cabana roof', 'structure'],
      ['p1-03', 'Cabana post with outdoor curtains', 'structure'],
      ['p1-02', 'Close-up of the pool edge and coping', 'pool'],
    ],
    2: [
      ['p2-16', 'Freeform pool with the timber cabana behind', 'pool structure'],
      ['p2-01', 'Tanning ledge with in-pool loungers beside the cabana', 'pool structure'],
      ['p2-17', 'Freeform pool, tanning ledge and rock waterfall', 'pool water'],
      ['p2-11', 'Timber cabana with a stone chimney and bar seating', 'structure living'],
      ['p2-10', 'Under the cabana: fireplace lounge and outdoor kitchen', 'living structure'],
      ['p2-20', 'Natural rock waterfall spilling into the pool', 'water pool'],
      ['e-pavilion-above', 'Cabana and pool from above', 'aerial structure'],
      ['p2-02', 'Pool, cabana and patio from above', 'aerial pool'],
      ['e-freeform-above', 'Top-down view of the freeform pool and waterfall', 'aerial pool'],
      ['p2-06', 'Lounge in front of the stone fireplace', 'living structure'],
      ['p2-03', 'Water spilling over natural stone into the pool', 'water land'],
      ['p2-18', 'Wide view of the pool deck and waterfall', 'pool water'],
      ['p2-12', 'Timber trusses of the cabana roof', 'structure'],
      ['p2-09', 'Herringbone firebox in the stone fireplace', 'living land'],
      ['p2-08', 'Patio lounge set by the pool fence', 'living'],
      ['p2-13', 'Muskoka chairs on the stone patio', 'living'],
      ['p2-19', 'Stone pillar at the outdoor kitchen', 'land'],
      ['p2-15', 'Stepping-stone walkway through the garden to the pool', 'land'],
    ],
    3: [
      ['p3-04', 'Pool looking toward the cabana and pergola', 'pool structure'],
      ['p3-01', 'Rectangular pool with wide entry steps, from above', 'pool aerial'],
      ['p3-11', 'The pool, patio and house', 'pool'],
      ['p3-05', 'The full length of the pool and lawn', 'pool'],
      ['p3-16', 'Pergola over lounge chairs and planters', 'structure living'],
      ['p3-13', 'Covered lounge with cedar walls', 'living structure'],
      ['p3-06', 'Covered lounge with a wall-mounted TV', 'living structure'],
      ['p3-12', 'Wide entry steps into the pool', 'pool'],
      ['p3-02', 'Pool, stairs and railings up to the covered porch', 'pool'],
      ['p3-07', 'Dining patio behind a glass railing', 'living'],
      ['p3-14', 'Patio dining under a cantilever umbrella', 'living'],
      ['p3-03', 'Raised patio with glass railing and stone steps', 'land'],
      ['p3-10', 'Pergola rafters against the sky', 'structure'],
      ['p3-17', 'Armour stone boulders beside the stairs', 'land'],
      ['p3-18', 'Natural stone steps through the garden', 'land'],
      ['p3-20', 'Natural stone steps, close up', 'land'],
      ['p3-08', 'Stone steps and patio detail', 'land'],
    ],
    4: [
      ['p4-10', 'Raised spa spilling into the pool, cabana beyond', 'pool water structure'],
      ['p4-04', 'Pool, spa and cabana behind the home', 'pool structure'],
      ['p4-01', 'Freeform pool with raised spa and lawn', 'pool water'],
      ['e-spa-above', 'Freeform pool and raised spa from above', 'pool water aerial'],
      ['p4-09', 'Cabana bar with TV and stools', 'structure living'],
      ['p4-02', 'White cabana with a bar counter', 'structure'],
      ['p4-08', 'Inside the cabana bar', 'structure living'],
      ['p4-15', 'Lit spa spillover at night', 'water night'],
      ['p4-11', 'Fire pit with Muskoka chairs at night', 'living night'],
      ['e-firepit-night', 'Fire pit glowing at dusk by the pool', 'living night'],
      ['p4-13', 'Stone fire pit surrounded by Muskoka chairs', 'living'],
      ['p4-06', 'Dining patio with the cabana beyond', 'living'],
      ['p4-05', 'Raised deck and patio by the house at dusk', 'living night'],
      ['p4-12', 'Raised stone spa wall', 'water land'],
      ['e-pool-wall', 'Pool edge along a stone retaining wall', 'pool land'],
      ['p4-03', 'Pool beside a stone wall and tall grasses', 'pool'],
      ['p4-07', 'Muskoka chairs in a quiet corner', 'living'],
    ],
    5: [
      ['p5-11', 'The pool at dusk, cabana and house beyond', 'pool night structure'],
      ['p5-06', 'Pool, putting green and cabana', 'pool structure land'],
      ['p5-05', 'Putting green beside the pool', 'pool land'],
      ['p5-07', 'Cabana lounge with linear fireplace and kitchen', 'living structure'],
      ['p5-09', 'Sheer water feature spilling into the pool', 'water'],
      ['p5-01', 'The whole backyard from above', 'aerial'],
      ['p5-15', 'Top-down view of the pool, putting green and gardens', 'aerial pool'],
      ['p5-12', 'Across the gardens to the cabana and pool', 'structure land'],
      ['p5-10', 'Cabana and dining patio at dusk', 'structure living night'],
      ['p5-13', 'Cabana lounge and kitchen at night', 'living night'],
      ['p5-14', 'Bar seating at the outdoor kitchen', 'living night'],
      ['p5-08', 'Linear gas fireplace in stacked stone', 'living'],
      ['p5-03', 'Cabana with dining area and outdoor kitchen', 'structure living'],
      ['p5-04', 'Pool with a row of loungers', 'pool'],
      ['p5-02', 'Sculpted hedge garden beside the patio', 'land'],
    ],
  };

  // Tags on each project only use services Descon lists on their own site
  const PROJECTS = [
    { n: 1, title: 'Cabana & fireplace lounge', cover: 'p1-05', text: 'A rectangular pool, natural stone steps down from the house, and a timber cabana with a stone fireplace, TV lounge and built-in barbecue.', tags: ['Pool', 'Cabana', 'Outdoor kitchen', 'Patio'] },
    { n: 2, title: 'Freeform pool & timber cabana', cover: 'p2-17', text: 'A freeform pool with a tanning ledge and a natural rock waterfall, beside a timber cabana with a stone fireplace and outdoor kitchen.', tags: ['Tanning ledge', 'Waterfall', 'Cabana', 'Outdoor kitchen'] },
    { n: 3, title: 'Modern pool & pergola', cover: 'p3-04', text: 'A long rectangular pool with wide entry steps, a pergola lounge, a covered lounge with cedar walls, and patios on two levels.', tags: ['Custom steps', 'Pergola', 'Patio'] },
    { n: 4, title: 'Spill-over spa & cabana bar', cover: 'p4-01', text: 'A freeform pool with a raised stone spa spilling into it, a cabana with a bar, a stone retaining wall, and a deck and patio by the house.', tags: ['Spill-over spa', 'Cabana', 'Retaining wall', 'Deck', 'Patio'] },
    { n: 5, title: 'Estate pool & outdoor kitchen', cover: 'p5-12', text: 'A long pool with a sheer water feature, a cabana with a fireplace, outdoor dining and a full outdoor kitchen, and sculpted gardens.', tags: ['Pool', 'Cabana', 'Outdoor kitchen', 'Outdoor dining', 'Landscape design'] },
  ];

  const HERO = ['p1-11', 'p5-06', 'p2-16', 'p4-10', 'p3-11'];

  // Image sizes (thumbnails are 720 wide); anything not listed is about 720 x 460
  const SIZE = { 'p1-03': [480, 720], 'p1-04': [480, 720], 'p1-07': [480, 720], 'p1-10': [480, 720], 'p5-08': [480, 720], 'p1-15': [720, 540], 'p5-01': [720, 540], 'p5-15': [720, 540], 'e-firepit-night': [720, 307], 'e-freeform-above': [720, 613], 'e-pavilion-above': [720, 369] };

  const PHOTOS = [];
  const byId = {};
  Object.entries(P).forEach(([proj, list]) => list.forEach(([id, cap, tags]) => {
    const p = { id, cap, tags: tags.split(' '), proj: Number(proj), size: SIZE[id] || [720, 460] };
    PHOTOS.push(p); byId[id] = p;
  }));
  const projectPhotos = (n) => PHOTOS.filter((p) => p.proj === n);

  // Interleave projects so "All" shows variety up front
  const ORDER = (() => {
    const lists = [1, 2, 3, 4, 5].map((n) => projectPhotos(n));
    const out = []; let i = 0;
    while (out.length < PHOTOS.length) { lists.forEach((l) => { if (l[i]) out.push(l[i]); }); i++; }
    return out;
  })();

  const ICONS = {
    beach: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 34c5-3 9-3 14 0s9 3 14 0 9-3 12-1" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M4 26l40-14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="36" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
    stools: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20h36" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M14 26v12m10-12v12m10-12v12M11 26h6m4 0h6m4 0h6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M4 33c4-2 7-2 11 0s7 2 11 0 7-2 11 0 6 2 7 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>',
    bench: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 14v20h36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 26h14v8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 20c4-2 7-2 11 0s7 2 11 0 7-2 11 0 6 2 7 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>',
  };

  // Every feature here is named on desconpools.com: the home page, the services page,
  // or the checklist on their contact form. Beach entry, bar stools and benches have no photo
  // in their gallery, so they show an icon.
  const FEATURES = [
    { id: 'ledge', name: 'Tanning ledge', img: 'p2-01' },
    { id: 'spill', name: 'Spill-over spa', img: 'p4-15' },
    { id: 'steps', name: 'Custom steps', img: 'p3-12' },
    { id: 'benches', name: 'Benches', icon: 'bench' },
    { id: 'beach', name: 'Beach entry', icon: 'beach' },
    { id: 'stools', name: 'In-pool bar stools', icon: 'stools' },
    { id: 'falls', name: 'Waterfalls & fountains', img: 'p2-20' },
    { id: 'cabana', name: 'Cabana', img: 'p2-11' },
    { id: 'pergola', name: 'Pergola', img: 'p3-16' },
    { id: 'kitchen', name: 'Outdoor kitchen', img: 'p1-10' },
    { id: 'dining', name: 'Outdoor dining room', img: 'p5-03' },
    { id: 'deck', name: 'Deck', img: 'p4-05' },
    { id: 'patio', name: 'Patio & pavers', img: 'p3-14' },
    { id: 'walls', name: 'Retaining walls', img: 'e-pool-wall' },
    { id: 'walkways', name: 'Driveways & walkways', img: 'p2-15' },
    { id: 'design', name: 'Landscape design', img: 'p5-02' },
  ];

  const thumb = (id) => `img/t/${id}.webp`;
  const full = (id) => `img/${id}.webp`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* =======================================================
     TOAST
     ======================================================= */
  const toastEl = $('[data-toast]');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-shown');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-shown'), 2600);
  }

  /* =======================================================
     HEADER · progress · nav · back to top · FAB
     ======================================================= */
  const header = $('[data-header]');
  const progress = $('[data-progress]');
  const toTop = $('[data-to-top]');
  const ring = $('[data-ring]');
  const fab = $('[data-fab]');
  const RING = 2 * Math.PI * 18;
  let fabBlocked = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, y / max) : 0;
    header.classList.toggle('is-scrolled', y > 30);
    progress.style.transform = `scaleX(${pct})`;
    ring.style.strokeDashoffset = String(RING * (1 - pct));
    const past = y > window.innerHeight * 0.8;
    toTop.classList.toggle('is-shown', past);
    fab.classList.toggle('is-hidden', !past || fabBlocked);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  toTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); $('.brand').focus({ preventScroll: true }); });

  // Hide the floating button while the planner or contact section is on screen
  const fabIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { e.target.dataset.vis = e.isIntersecting ? '1' : ''; });
    fabBlocked = $$('#plan, #contact').some((s) => s.dataset.vis === '1');
    onScroll();
  }, { threshold: 0.08 });
  $$('#plan, #contact').forEach((s) => fabIO.observe(s));

  // Mobile menu
  const navToggle = $('[data-nav-toggle]');
  const nav = $('#mainNav');
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); navToggle.focus(); } });
  document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setNav(false); });

  // Highlight the section you're in
  const navLinks = $$('a', nav);
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute('href') === `#${e.target.id}`;
        a.classList.toggle('is-current', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => secIO.observe(s));

  /* =======================================================
     REVEAL ON SCROLL + COUNTERS
     ======================================================= */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    const sib = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
    const idx = sib.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${Math.min(idx, 5) * 80}ms`;
    revealIO.observe(el);
  });

  $('[data-photo-total]').dataset.count = String(PHOTOS.length);
  function countUp(el) {
    const target = Number(el.dataset.count); const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur); const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { countUp(e.target); countIO.unobserve(e.target); } });
  });
  $$('[data-count]').forEach((el) => countIO.observe(el));

  /* =======================================================
     HERO SLIDESHOW
     ======================================================= */
  const hero = $('.hero');
  const slidesEl = $('[data-slides]');
  const dotsEl = $('[data-dots]');
  const pauseBtn = $('[data-pause]');
  const SLIDE_MS = 6500;
  let slide = 0, slideTimer = null, paused = reduceMotion;
  hero.style.setProperty('--slide-ms', `${SLIDE_MS}ms`);

  HERO.forEach((id, i) => {
    const d = document.createElement('div');
    d.className = 'hero-slide';
    d.innerHTML = i === 0 ? `<img src="${full(id)}" alt="" fetchpriority="high">` : `<img data-src="${full(id)}" alt="">`;
    slidesEl.appendChild(d);
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Photo ${i + 1} of ${HERO.length}: ${byId[id].cap}`);
    b.addEventListener('click', () => { goSlide(i); restartTimer(); });
    dotsEl.appendChild(b);
  });
  const slideEls = $$('.hero-slide', slidesEl);
  const dotEls = $$('button', dotsEl);

  function loadSlide(i) {
    const img = $('img', slideEls[i]);
    if (!img.getAttribute('src')) img.src = img.dataset.src;
  }
  function goSlide(i) {
    slide = (i + HERO.length) % HERO.length;
    loadSlide(slide);
    // warm the next photo, but not until the page itself has finished loading
    if (document.readyState === 'complete') loadSlide((slide + 1) % HERO.length);
    slideEls.forEach((s, k) => {
      const on = k === slide;
      if (on) { s.classList.remove('is-on'); void s.offsetWidth; }
      s.classList.toggle('is-on', on);
    });
    dotEls.forEach((d, k) => {
      if (k === slide) { d.removeAttribute('aria-current'); void d.offsetWidth; d.setAttribute('aria-current', 'true'); }
      else d.removeAttribute('aria-current');
    });
  }
  function restartTimer() {
    clearInterval(slideTimer);
    if (!paused) slideTimer = setInterval(() => goSlide(slide + 1), SLIDE_MS);
  }
  function setPaused(p) {
    paused = p;
    hero.classList.toggle('is-paused', p);
    pauseBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
    restartTimer();
  }
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(slideTimer); else restartTimer(); });
  goSlide(0);
  setPaused(paused);
  if (document.readyState === 'complete') loadSlide(1); else window.addEventListener('load', () => loadSlide(1), { once: true });

  /* =======================================================
     MARQUEE (duplicate once for a seamless loop)
     ======================================================= */
  const mq = $('[data-marquee]');
  if (!reduceMotion) {
    $$('span', mq).forEach((s) => { const c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); mq.appendChild(c); });
  }

  /* =======================================================
     FIBREGLASS vs VINYL
     ======================================================= */
  const seg = $('.seg');
  const segTabs = $$('[role="tab"]', seg);
  const art = $('[data-pool-art]');
  const artLabel = $('[data-art-label]');
  const ART = { fib: 'Moulded shell with a built-in sun ledge', vin: 'Custom freeform shape with a beach entry' };
  if (reduceMotion) $$('[data-ripple]').forEach((a) => a.remove());
  function setPool(key, focus) {
    seg.dataset.active = key;
    segTabs.forEach((t) => {
      const on = t.dataset.pool === key;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
      if (on && focus) t.focus();
    });
    art.classList.toggle('is-vin', key === 'vin');
    artLabel.textContent = ART[key];
  }
  segTabs.forEach((t) => {
    t.addEventListener('click', () => setPool(t.dataset.pool));
    t.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        setPool(t.dataset.pool === 'fib' ? 'vin' : 'fib', true);
      }
    });
  });
  setPool('fib');
  $('[data-recommend]').addEventListener('click', () => {
    const r = $('input[name="pool"][value^="Not sure"]');
    r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* =======================================================
     ARIA TABS (services)
     ======================================================= */
  function initTabs(list) {
    const tabs = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(tabs[n], true); }
      });
    });
  }
  initTabs($('.tab-list'));

  /* =======================================================
     LIGHTBOX
     ======================================================= */
  const lightbox = (() => {
    const dlg = $('[data-lightbox]');
    const img = $('[data-lb-img]', dlg);
    const cap = $('[data-lb-cap]', dlg);
    const title = $('[data-lb-title]', dlg);
    const count = $('[data-lb-count]', dlg);
    const strip = $('[data-lb-strip]', dlg);
    const prev = $('[data-lb-prev]', dlg);
    const next = $('[data-lb-next]', dlg);
    let list = [], i = 0, opener = null;

    function show(k) {
      i = (k + list.length) % list.length;
      const p = list[i];
      img.src = full(p.id);
      img.alt = p.cap;
      img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
      cap.textContent = p.cap;
      count.textContent = `${i + 1} of ${list.length}`;
      $$('button', strip).forEach((b, n) => { if (n === i) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); } else b.removeAttribute('aria-current'); });
      // warm the next photo
      if (list.length > 1) { const pre = new Image(); pre.src = full(list[(i + 1) % list.length].id); }
    }
    function open(photos, start = 0, from = null, heading = 'Descon projects') {
      list = photos; opener = from || document.activeElement;
      title.textContent = heading;
      const multi = list.length > 1;
      prev.hidden = !multi; next.hidden = !multi; strip.hidden = !multi;
      strip.innerHTML = multi ? list.map((p, n) => `<button type="button" aria-label="Photo ${n + 1}: ${esc(p.cap)}"><img src="${thumb(p.id)}" alt="" loading="lazy"></button>`).join('') : '';
      $$('button', strip).forEach((b, n) => b.addEventListener('click', () => show(n)));
      dlg.showModal();
      show(start);
      $('[data-lb-close]', dlg).focus();
    }
    function close() { dlg.close(); }
    dlg.addEventListener('close', () => { img.removeAttribute('src'); if (opener && opener.isConnected) opener.focus(); });
    $('[data-lb-close]', dlg).addEventListener('click', close);
    prev.addEventListener('click', () => show(i - 1));
    next.addEventListener('click', () => show(i + 1));
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lb-stage') || e.target.classList.contains('lb-figure')) close(); });
    dlg.addEventListener('keydown', (e) => {
      if (list.length < 2) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
    let sx = null, sy = null;
    dlg.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    dlg.addEventListener('touchend', (e) => {
      if (sx === null || list.length < 2) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });
    return { open, close, get index() { return i; }, get size() { return list.length; } };
  })();

  /* =======================================================
     PROJECT CAROUSEL
     ======================================================= */
  const car = $('[data-carousel]');
  car.innerHTML = PROJECTS.map((pr) => {
    const n = projectPhotos(pr.n).length;
    return `<article class="project">
      <img src="${full(pr.cover)}" alt="" loading="lazy">
      <div class="project-body">
        <span class="project-num">Project ${String(pr.n).padStart(2, '0')}</span>
        <h3>${esc(pr.title)}</h3>
        <p>${esc(pr.text)}</p>
        <div class="project-tags">${pr.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <button type="button" class="project-open" data-project="${pr.n}">View all ${n} photos <span class="arrow" aria-hidden="true">→</span></button>
      </div>
    </article>`;
  }).join('');
  $$('[data-project]', car).forEach((b) => b.addEventListener('click', () => {
    const pr = PROJECTS.find((x) => x.n === Number(b.dataset.project));
    lightbox.open(projectPhotos(pr.n), 0, b, pr.title);
  }));
  const carPrev = $('[data-car-prev]'), carNext = $('[data-car-next]');
  const step = () => { const c = $('.project', car); return c ? c.getBoundingClientRect().width + 22 : 400; };
  carPrev.addEventListener('click', () => car.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  carNext.addEventListener('click', () => car.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  function carButtons() {
    carPrev.disabled = car.scrollLeft < 8;
    carNext.disabled = car.scrollLeft + car.clientWidth >= car.scrollWidth - 8;
  }
  car.addEventListener('scroll', carButtons, { passive: true });
  window.addEventListener('resize', carButtons);
  carButtons();
  car.addEventListener('keydown', (e) => {
    if (e.target !== car) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); carNext.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); carPrev.click(); }
  });

  /* =======================================================
     GALLERY with filters
     ======================================================= */
  const gal = $('[data-gallery]');
  const chips = $('[data-chips]');
  const moreBtn = $('[data-more]');
  const countText = $('[data-count-text]');
  const PAGE = 24;
  // a few standout shots get a double-size tile
  const BIG = new Set(['p1-11', 'p2-17', 'p4-10', 'p5-11', 'p3-01', 'p5-15', 'p2-11', 'p4-15']);
  let filter = 'all', shown = PAGE;
  const filtered = () => (filter === 'all' ? ORDER : ORDER.filter((p) => p.tags.includes(filter)));

  chips.innerHTML = TAGS.map(([k, label]) => {
    const n = k === 'all' ? PHOTOS.length : PHOTOS.filter((p) => p.tags.includes(k)).length;
    return `<button type="button" class="chip${k === 'all' ? ' is-active' : ''}" data-filter="${k}" aria-pressed="${k === 'all'}">${label}<span class="chip-n">${n}</span></button>`;
  }).join('');
  $$('.chip', chips).forEach((c) => c.addEventListener('click', () => {
    filter = c.dataset.filter; shown = PAGE;
    $$('.chip', chips).forEach((x) => { const on = x === c; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
    renderGallery();
  }));

  const cls = (p) => (p.size[1] > p.size[0] ? 'tall' : BIG.has(p.id) ? 'big' : '');
  const cells = (p) => ({ tall: 2, big: 4 }[cls(p)] || 1);
  // Show a few extra photos if needed so the last row isn't left with gaps
  function fillRow(list) {
    const cols = getComputedStyle(gal).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
    let used = list.slice(0, shown).reduce((s, p) => s + cells(p), 0);
    let guard = 0;
    while (used % cols && shown < list.length && guard++ < cols * 2) used += cells(list[shown++]);
  }

  function renderGallery(appendFrom = 0) {
    const list = filtered();
    fillRow(list);
    const slice = list.slice(appendFrom, shown);
    const html = slice.map((p, k) => {
      const [w, h] = p.size;
      return `<button type="button" class="g-item ${cls(p)}" data-i="${appendFrom + k}" style="animation-delay:${Math.min(k, 12) * 40}ms"><img src="${thumb(p.id)}" alt="${esc(p.cap)}" width="${w}" height="${h}" loading="lazy"><span class="g-cap" aria-hidden="true">${esc(p.cap)}</span></button>`;
    }).join('');
    if (appendFrom) gal.insertAdjacentHTML('beforeend', html); else gal.innerHTML = html;
    $$('.g-item', gal).slice(appendFrom).forEach((b) => b.addEventListener('click', () => lightbox.open(filtered(), Number(b.dataset.i), b, TAGS.find((t) => t[0] === filter)[1] === 'All' ? 'All projects' : TAGS.find((t) => t[0] === filter)[1])));
    const total = list.length, vis = Math.min(shown, total);
    moreBtn.hidden = vis >= total;
    moreBtn.textContent = `Show more photos (${total - vis} more)`;
    countText.textContent = `Showing ${vis} of ${total} photos`;
  }
  moreBtn.addEventListener('click', () => {
    const from = shown; shown += PAGE; renderGallery(from);
    const first = $(`.g-item[data-i="${from}"]`, gal); if (first) first.focus({ preventScroll: true });
  });
  renderGallery();

  /* =======================================================
     BACKYARD PLANNER
     ======================================================= */
  const form = $('[data-plan-form]');
  const featGrid = $('[data-features]');
  const boardGrid = $('[data-board-grid]');
  const boardList = $('[data-board-list]');
  const boardCount = $('[data-board-count]');
  const errBox = $('[data-plan-error]');
  const done = $('[data-plan-done]');
  const planner = $('[data-planner]');
  const KEY = 'dc-plan';

  featGrid.innerHTML = FEATURES.map((f) => `<label class="feature">
      <input type="checkbox" name="feature" value="${f.id}">
      <span class="f-box"><span class="f-img">${f.img ? `<img src="${thumb(f.img)}" alt="" loading="lazy">` : ICONS[f.icon]}</span><span class="f-name">${esc(f.name)}</span></span>
      <span class="f-tick" aria-hidden="true">✓</span>
    </label>`).join('');

  function readForm() {
    const fd = new FormData(form);
    return {
      pool: fd.get('pool') || '',
      features: fd.getAll('feature'),
      when: fd.get('when') || '',
      name: (fd.get('name') || '').trim(),
      phone: (fd.get('phone') || '').trim(),
      email: (fd.get('email') || '').trim(),
      town: (fd.get('town') || '').trim(),
      notes: (fd.get('notes') || '').trim(),
    };
  }
  const featName = (id) => FEATURES.find((f) => f.id === id).name;

  function renderBoard() {
    const d = readForm();
    const feats = d.features.map((id) => FEATURES.find((f) => f.id === id));
    boardCount.textContent = `${feats.length} feature${feats.length === 1 ? '' : 's'}`;
    if (!feats.length) {
      boardGrid.innerHTML = '<div class="board-empty">Tap features on the left and your mood board fills in here, using photos from Descon projects.</div>';
    } else {
      boardGrid.innerHTML = feats.slice(0, 7).map((f) => (f.img
        ? `<div class="tile"><img src="${thumb(f.img)}" alt="" loading="lazy"><span>${esc(f.name)}</span></div>`
        : `<div class="tile icon">${ICONS[f.icon]}<span>${esc(f.name)}</span></div>`)).join('');
    }
    const rows = [
      ['Pool', d.pool || '—'],
      ['Features', feats.length ? feats.map((f) => f.name).join(', ') : '—'],
      ['Timing', d.when || '—'],
    ];
    boardList.innerHTML = rows.map(([k, v]) => `<li><b>${k}</b><span>${esc(v)}</span></li>`).join('');
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(readForm())); } catch (e) { /* private mode */ } }
  function restore() {
    let d; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d) return;
    if (d.pool) { const r = $$('input[name="pool"]', form).find((x) => x.value === d.pool); if (r) r.checked = true; }
    if (d.when) { const r = $$('input[name="when"]', form).find((x) => x.value === d.when); if (r) r.checked = true; }
    (d.features || []).forEach((id) => { const c = $(`input[name="feature"][value="${id}"]`, form); if (c) c.checked = true; });
    ['name', 'phone', 'email', 'town', 'notes'].forEach((k) => { if (d[k]) form.elements[k].value = d[k]; });
  }

  function validate(d) {
    const digits = d.phone.replace(/\D/g, '');
    if (!d.name) return ['name', 'Please add your name.'];
    if (!d.phone) return ['phone', 'Please add a phone number so Descon can call you back.'];
    if (digits.length < 10) return ['phone', 'Phone number looks short. Please include the area code.'];
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return ['email', 'That email address doesn\'t look right.'];
    return null;
  }

  function summary(d) {
    const lines = ['Backyard consultation request', ''];
    lines.push(`Name: ${d.name}`, `Phone: ${d.phone}`);
    if (d.email) lines.push(`Email: ${d.email}`);
    if (d.town) lines.push(`Town: ${d.town}`);
    lines.push('', `Pool: ${d.pool || 'Not chosen'}`);
    lines.push(`Features: ${d.features.length ? d.features.map(featName).join(', ') : 'None picked yet'}`);
    lines.push(`Timing: ${d.when || 'Not chosen'}`);
    if (d.notes) lines.push('', `Notes: ${d.notes}`);
    return lines.join('\n');
  }

  form.addEventListener('change', () => { renderBoard(); save(); });
  form.addEventListener('input', (e) => {
    if (e.target.classList.contains('is-invalid')) { e.target.classList.remove('is-invalid'); e.target.removeAttribute('aria-invalid'); errBox.hidden = true; }
    save();
  });

  let lastSummary = '';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = readForm();
    $$('.is-invalid', form).forEach((x) => { x.classList.remove('is-invalid'); x.removeAttribute('aria-invalid'); });
    const bad = validate(d);
    if (bad) {
      const el = form.elements[bad[0]];
      el.classList.add('is-invalid'); el.setAttribute('aria-invalid', 'true');
      errBox.textContent = bad[1]; errBox.hidden = false;
      el.focus();
      return;
    }
    errBox.hidden = true;
    lastSummary = summary(d);
    $('[data-summary]').textContent = lastSummary;
    $('[data-mailto]').href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Backyard consultation: ${d.name}`)}&body=${encodeURIComponent(lastSummary)}`;
    planner.classList.add('is-sent');
    done.hidden = false;
    const board = $('[data-board]');
    if (board.getBoundingClientRect().top < 0 || board.getBoundingClientRect().top > window.innerHeight * 0.6) board.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    done.focus({ preventScroll: true });
    toast('Your backyard plan is ready to send');
  });
  $('[data-edit]').addEventListener('click', () => {
    done.hidden = true; planner.classList.remove('is-sent');
    form.elements.name.focus();
  });
  $('[data-copy]').addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(lastSummary); ok = true; } catch (err) {
      const ta = document.createElement('textarea'); ta.value = lastSummary; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
    }
    toast(ok ? 'Copied. Paste it into an email or text.' : 'Copy didn\'t work. Select the text and copy it.');
  });
  restore();
  renderBoard();

  /* =======================================================
     REVIEWS
     ======================================================= */
  const revs = $$('.review');
  const revDots = $('[data-rev-dots]');
  let rv = 0, revTimer = null, revHold = false;
  revs.forEach((r, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', `Review ${i + 1} of ${revs.length}`);
    b.addEventListener('click', () => { showRev(i); restartRev(); });
    revDots.appendChild(b);
  });
  function showRev(i) {
    rv = (i + revs.length) % revs.length;
    revs.forEach((r, k) => { r.classList.toggle('is-active', k === rv); r.setAttribute('aria-hidden', String(k !== rv)); });
    $$('button', revDots).forEach((b, k) => { if (k === rv) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function restartRev() {
    clearInterval(revTimer);
    if (!reduceMotion && !revHold) revTimer = setInterval(() => showRev(rv + 1), 8000);
  }
  $('[data-rev-prev]').addEventListener('click', () => { showRev(rv - 1); restartRev(); });
  $('[data-rev-next]').addEventListener('click', () => { showRev(rv + 1); restartRev(); });
  const revWrap = $('#reviews');
  ['mouseenter', 'focusin'].forEach((ev) => revWrap.addEventListener(ev, () => { revHold = true; clearInterval(revTimer); }));
  ['mouseleave', 'focusout'].forEach((ev) => revWrap.addEventListener(ev, (e) => { if (ev === 'focusout' && revWrap.contains(e.relatedTarget)) return; revHold = false; restartRev(); }));
  showRev(0); restartRev();

  /* =======================================================
     OPEN STATUS (Ontario time)
     ======================================================= */
  function torontoNow(at = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(at);
    const g = (t) => Number(parts.find((p) => p.type === t).value);
    const y = g('year'), m = g('month'), d = g('day');
    return { y, m, d, mins: (g('hour') % 24) * 60 + g('minute'), dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
  }
  const fmtTime = (mins) => { const h = Math.floor(mins / 60), mm = mins % 60; const h12 = ((h + 11) % 12) + 1; return `${h12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
  // "7 a.m." already ends a sentence; don't add a second full stop
  const sentence = (s) => (s.endsWith('.') ? s : `${s}.`);
  const ONLINE = 'You can plan your backyard and send it any time.';

  function openStatus(at) {
    const now = torontoNow(at);
    const today = HOURS[now.dow];
    if (today && now.mins >= today[0] && now.mins < today[1]) {
      const left = today[1] - now.mins;
      return { open: true, now, main: 'Office open now', sub: left <= 30 ? `Closing at ${fmtTime(today[1])} (${left} min left). Call now.` : `Open until ${fmtTime(today[1])} today. Call 905.928.9100.` };
    }
    if (today && now.mins < today[0]) {
      return { open: false, now, main: 'Closed right now', sub: `${sentence(`Opens today at ${fmtTime(today[0])}`)} ${ONLINE}` };
    }
    let k = 1, nd = (now.dow + 1) % 7;
    while (!HOURS[nd] && k < 7) { k++; nd = (nd + 1) % 7; }
    const when = k === 1 ? 'tomorrow' : DAYS[nd];
    const weekend = now.dow === 0 || now.dow === 6;
    return { open: false, now, main: weekend ? 'Closed weekends' : 'Closed for the day', sub: `${sentence(`Opens ${when} at ${fmtTime(HOURS[nd][0])}`)} ${ONLINE}` };
  }
  function renderStatus() {
    const s = openStatus();
    const card = $('[data-status]');
    card.classList.toggle('is-open', s.open); card.classList.toggle('is-closed', !s.open);
    $('[data-status-main]').textContent = s.main;
    $('[data-status-sub]').textContent = s.sub;
  }
  renderStatus();
  setInterval(renderStatus, 60000);
  $('[data-year]').textContent = String(torontoNow().y);

  onScroll();

  // for testing in the browser console
  window.__dc = { openStatus, torontoNow, PHOTOS, PROJECTS, FEATURES, lightbox, summary, validate, readForm };
})();
