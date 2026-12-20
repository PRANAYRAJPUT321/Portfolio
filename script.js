'use strict';

/* =====================================================================
   YOUR LINKS: fill these in. A button only appears when its link is filled.
   ===================================================================== */
const LINKS = {
  linkedin: '',   // TODO: your LinkedIn URL, e.g. 'https://www.linkedin.com/in/your-name'
  instagram: '',  // TODO: your Instagram page, e.g. 'https://www.instagram.com/your_handle'
  github: 'https://github.com/PRANAYRAJPUT321',
};

/* YOUR PHOTO: put the image in this folder and write its file name here,
   e.g. 'photo.jpg'. Until then the About section shows your initials. */
const PHOTO = '';

/* ===================================================================== */

const de = document.documentElement;
de.classList.remove('no-js');

const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
let REDUCED = reduceMQ.matches;
const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = t => 1 - Math.pow(1 - t, 3);

/* =====================================================================
   THEMES: page colours live in style.css; these are the canvas colours.
   ===================================================================== */
const THEMES = {
  daylight: {
    label: 'Daylight', meta: '#ffffff', neon: false, night: false,
    ground: '#ffffff', block: '#eef0f2', blockLine: null, years: 'rgba(22,24,27,.07)',
    road: '#16181b', edge: '#ffffff', centre: '#ffcc00',
    tree: '#19c463', treeShade: 'rgba(22,24,27,.14)', treeHi: 'rgba(255,255,255,.22)', shadow: 'rgba(22,24,27,.16)',
    truckBox: '#ffffff', truckLine: 'rgba(22,24,27,.45)', truckCab: '#1238d6', tail: '#ff4a3d',
    signBg: '#1238d6', signBorder: '#ffffff', signYear: '#ffcc00', signText: '#ffffff', post: '#8a9098',
    chartBg: '#1238d6', chartGrid: 'rgba(255,255,255,.14)', chartLine: '#ffffff', up: '#19c463', down: '#ff4a3d',
    dot: '#ffffff', dotLast: '#ffcc00', chartLabel: '#ffffff', chartSub: 'rgba(255,255,255,.8)',
    cloudA: .9, streak: 'rgba(22,24,27,.3)',
  },
  night: {
    label: 'Night Drive', meta: '#07080c', neon: true, night: true,
    ground: '#07080c', block: '#0c0f16', blockLine: 'rgba(34,230,255,.11)', years: 'rgba(34,230,255,.08)',
    road: '#101218', edge: '#22e6ff', centre: '#ffe14d',
    tree: '#12c96f', treeShade: 'rgba(0,0,0,.35)', treeHi: 'rgba(180,255,220,.25)', shadow: 'rgba(0,0,0,.55)',
    truckBox: '#e9f6ff', truckLine: 'rgba(34,230,255,.7)', truckCab: '#3d6bff', tail: '#ff3d71',
    signBg: '#0b1030', signBorder: '#22e6ff', signYear: '#ffe14d', signText: '#e9f6ff', post: '#2a3344',
    chartBg: '#04050a', chartGrid: 'rgba(34,230,255,.12)', chartLine: '#22e6ff', up: '#19ff8c', down: '#ff3d71',
    dot: '#e9f6ff', dotLast: '#ffe14d', chartLabel: '#e9f6ff', chartSub: 'rgba(233,246,255,.7)',
    cloudA: .22, streak: 'rgba(34,230,255,.6)', lamp: '#ffcf70', headlight: '#fff3c4', particle: '#22e6ff',
  },
  synthwave: {
    label: 'Synthwave', meta: '#12001f', neon: true, night: true,
    ground: '#14001f', block: '#1c0430', blockLine: 'rgba(255,43,214,.15)', years: 'rgba(255,43,214,.09)',
    road: '#0b0014', edge: '#ff2bd6', centre: '#00f0ff',
    tree: '#a63dff', treeShade: 'rgba(0,0,0,.35)', treeHi: 'rgba(255,200,255,.25)', shadow: 'rgba(0,0,0,.5)',
    truckBox: '#fff0fb', truckLine: 'rgba(255,43,214,.7)', truckCab: '#00c8e6', tail: '#ff5c8a',
    signBg: '#2a0050', signBorder: '#ff2bd6', signYear: '#00f0ff', signText: '#fbeaff', post: '#3a1458',
    chartBg: '#0e0019', chartGrid: 'rgba(255,43,214,.15)', chartLine: '#ff2bd6', up: '#00f0ff', down: '#ff5c8a',
    dot: '#fbeaff', dotLast: '#ffd23f', chartLabel: '#fbeaff', chartSub: 'rgba(251,234,255,.7)',
    cloudA: .28, streak: 'rgba(0,240,255,.6)', lamp: '#ff2bd6', headlight: '#e6fbff', particle: '#ff2bd6',
  },
  terminal: {
    label: 'Terminal', meta: '#020604', neon: true, night: true,
    ground: '#020604', block: '#05110a', blockLine: 'rgba(25,255,122,.12)', years: 'rgba(25,255,122,.08)',
    road: '#060c08', edge: '#19ff7a', centre: '#ffb000',
    tree: '#0f9a50', treeShade: 'rgba(0,0,0,.35)', treeHi: 'rgba(200,255,220,.2)', shadow: 'rgba(0,0,0,.5)',
    truckBox: '#d8ffe6', truckLine: 'rgba(25,255,122,.7)', truckCab: '#12c65e', tail: '#ff4a3d',
    signBg: '#031a0c', signBorder: '#19ff7a', signYear: '#ffb000', signText: '#d8ffe6', post: '#123a22',
    chartBg: '#010402', chartGrid: 'rgba(25,255,122,.12)', chartLine: '#19ff7a', up: '#19ff7a', down: '#ff4a3d',
    dot: '#d8ffe6', dotLast: '#ffb000', chartLabel: '#d8ffe6', chartSub: 'rgba(216,255,230,.7)',
    cloudA: .18, streak: 'rgba(25,255,122,.55)', lamp: '#ffb000', headlight: '#eaffef', particle: '#19ff7a',
  },
  sunset: {
    label: 'Sunset', meta: '#fff4e8', neon: false, night: false,
    ground: '#fff4e8', block: '#ffe6cf', blockLine: null, years: 'rgba(43,29,22,.07)',
    road: '#2b1d16', edge: '#fff4e8', centre: '#ff7a1a',
    tree: '#2fa36b', treeShade: 'rgba(43,29,22,.14)', treeHi: 'rgba(255,255,255,.22)', shadow: 'rgba(43,29,22,.18)',
    truckBox: '#ffffff', truckLine: 'rgba(43,29,22,.45)', truckCab: '#0f766e', tail: '#ff6b4a',
    signBg: '#0f766e', signBorder: '#fff4e8', signYear: '#ffd166', signText: '#fff4e8', post: '#9c8576',
    chartBg: '#0f766e', chartGrid: 'rgba(255,244,232,.16)', chartLine: '#fff4e8', up: '#7cf0b0', down: '#ff9a7a',
    dot: '#fff4e8', dotLast: '#ffd166', chartLabel: '#fff4e8', chartSub: 'rgba(255,244,232,.8)',
    cloudA: .9, streak: 'rgba(43,29,22,.3)',
  },
};
const THEME_ORDER = Object.keys(THEMES);
let THEME_NAME = THEMES[de.dataset.theme] ? de.dataset.theme : 'daylight';
let T = THEMES[THEME_NAME];

/* ---------------- Links, photo, small bits ---------------- */
$$('[data-link]').forEach(a => {
  const url = (LINKS[a.dataset.link] || '').trim();
  if (url) { a.href = url; a.hidden = false; } else { a.remove(); }
});

if (PHOTO) {
  const fig = $('#photo');
  const img = new Image();
  img.src = PHOTO; img.alt = 'Pranay Dadghaye'; img.decoding = 'async';
  img.onload = () => { fig.querySelector('.photo-initials')?.remove(); fig.prepend(img); };
}

const yearEl = $('#year');
if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

const toastEl = $('#toast');
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

const copyBtn = $('#copyBtn');
copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  let ok = true;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = email; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;left:0;top:0';
    document.body.append(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
  }
  copyBtn.textContent = ok ? 'Copied' : 'Press Ctrl+C';
  if (ok) toast('Email address copied');
  clearTimeout(copyBtn._t);
  copyBtn._t = setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
});

/* ---------------- Scramble (glitch) text reveal ---------------- */
const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>';
function scramble(el, dur = 650) {
  if (!el) return;
  const final = el.dataset.text || (el.dataset.text = el.textContent);
  if (REDUCED) { el.textContent = final; return; }
  el.setAttribute('aria-label', final);
  cancelAnimationFrame(el._raf);
  const start = performance.now();
  el.classList.add('scrambling');
  const tick = now => {
    const t = clamp((now - start) / dur);
    const shown = Math.floor(t * final.length);
    let out = '';
    for (let i = 0; i < final.length; i++) {
      const c = final[i];
      out += (i < shown || c === ' ' || c === ',' || c === '&') ? c : POOL[(Math.random() * POOL.length) | 0];
    }
    el.textContent = out;
    if (t < 1) el._raf = requestAnimationFrame(tick);
    else { el.textContent = final; el.classList.remove('scrambling'); }
  };
  el._raf = requestAnimationFrame(tick);
}

/* ---------------- Count-up numbers ---------------- */
function countUp(el) {
  const to = +el.dataset.count, suf = el.dataset.suffix || '';
  if (REDUCED) { el.textContent = to + suf; return; }
  cancelAnimationFrame(el._raf);
  const start = performance.now(), dur = 1300;
  const tick = now => {
    const t = clamp((now - start) / dur);
    el.textContent = Math.round(easeOut(t) * to) + suf;
    if (t < 1) el._raf = requestAnimationFrame(tick);
  };
  el._raf = requestAnimationFrame(tick);
}

/* ---------------- Reveal on scroll ---------------- */
const revealIO = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    if (e.target.classList.contains('section-title')) scramble(e.target, 700);
    revealIO.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal], .candle-strip, .section-title').forEach(el => revealIO.observe(el));

/* ---------------- Nav: current section + progress road ---------------- */
const navLinks = $$('.nav nav a');
const navIO = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
['story', 'about', 'work', 'apps', 'projects', 'markets', 'contact'].forEach(id => {
  const el = document.getElementById(id); if (el) navIO.observe(el);
});
const progressEl = $('.progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressEl?.style.setProperty('--p', clamp(window.scrollY / (max || 1)).toFixed(4));
}

/* ---------------- Deterministic random ---------------- */
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------- Markets: decorative candlestick strip ---------------- */
(function buildCandleStrip() {
  const host = $('#candleStrip');
  if (!host) return;
  const r = rng(27), N = 60, W = 1800, H = 170, step = W / N;
  let price = 100;
  const vals = [], parts = [];
  for (let i = 0; i < N; i++) {
    const o = price;
    const c = o + (r() - .5) * 16 + (100 - o) * .18;
    const hi = Math.max(o, c) + 1 + r() * 6, lo = Math.min(o, c) - 1 - r() * 6;
    vals.push({ o, c, hi, lo }); price = c;
  }
  const mn = Math.min(...vals.map(v => v.lo)), mx = Math.max(...vals.map(v => v.hi));
  const y = v => 14 + (1 - (v - mn) / (mx - mn)) * (H - 28);
  vals.forEach((v, i) => {
    const x = i * step + step / 2, cls = v.c >= v.o ? 'up' : 'down';
    const top = y(Math.max(v.o, v.c)), bot = y(Math.min(v.o, v.c));
    parts.push(`<g class="${cls}" style="--i:${i}"><line x1="${x}" x2="${x}" y1="${y(v.hi).toFixed(1)}" y2="${y(v.lo).toFixed(1)}" stroke-width="2"/>` +
      `<rect x="${(x - step * .3).toFixed(1)}" y="${top.toFixed(1)}" width="${(step * .6).toFixed(1)}" height="${Math.max(2, bot - top).toFixed(1)}" stroke="none"/></g>`);
  });
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" focusable="false">${parts.join('')}</svg>`;
})();

/* ---------------- Apps: side-view truck drives along the lane ---------------- */
const yard = $('.yard');
const sideTruck = $('#sideTruck');
let lastTruckX = 0;
function updateSideTruck() {
  if (!yard || !sideTruck) return;
  const r = yard.getBoundingClientRect(), vh = window.innerHeight;
  if (r.bottom < -50 || r.top > vh + 50) return;
  const tw = sideTruck.getBoundingClientRect().width;
  const stackLeft = $('.yard-stack', yard).getBoundingClientRect().left - r.left;
  const end = stackLeft - tw - Math.max(16, r.width * .03);
  let p = clamp((vh - r.top) / (vh * .9));
  if (REDUCED) p = 1;
  const x = lerp(-tw, end, easeInOut(p));
  sideTruck.style.setProperty('--truck-x', x.toFixed(1) + 'px');
  sideTruck.classList.toggle('moving', Math.abs(x - lastTruckX) > .5 && !REDUCED);
  clearTimeout(sideTruck._t);
  sideTruck._t = setTimeout(() => sideTruck.classList.remove('moving'), 160);
  lastTruckX = x;
}

/* ---------------- Ticker: stock tape that speeds up with scrolling ---------------- */
(function ticker() {
  const track = $('#tickerTrack');
  if (!track) return;
  const list = $('.ticker-list', track);
  const clone = list.cloneNode(true); clone.setAttribute('aria-hidden', 'true');
  track.append(clone);
  if (REDUCED) return;
  let x = 0, boost = 0, dir = 1, lastY = window.scrollY, last = 0, visible = false, raf = 0;
  const loop = now => {
    raf = 0;
    const dt = Math.min(48, now - (last || now)); last = now;
    const sv = window.scrollY - lastY; lastY = window.scrollY;
    if (sv) dir = sv > 0 ? 1 : -1;
    boost = lerp(boost, clamp(Math.abs(sv) * .5, 0, 24), .12);
    x -= (.55 + boost) * dir * dt / 16;
    const w = list.offsetWidth || 1;
    if (x <= -w) x += w;
    if (x > 0) x -= w;
    track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    if (visible) raf = requestAnimationFrame(loop); else last = 0;
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(track.parentElement);
})();

/* ---------------- Pointer niceties (desktop) ---------------- */
if (FINE) {
  // pointer-following glow
  document.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.glowcard');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  if (!REDUCED) {
    // cursor ring + dot
    const ring = document.createElement('div'); ring.className = 'cursor';
    const dot = document.createElement('div'); dot.className = 'cursor-dot';
    document.body.append(ring, dot);
    let mx = -100, my = -100, rx = -100, ry = -100, running = false;
    const loop = () => {
      rx += (mx - rx) * .2; ry += (my - ry) * .2;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      if (Math.abs(mx - rx) + Math.abs(my - ry) > .2) requestAnimationFrame(loop); else running = false;
    };
    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      ring.classList.add('on'); dot.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerover', e => ring.classList.toggle('hover', !!e.target.closest?.('a, button, .tilt')));
    de.addEventListener('pointerleave', () => { ring.classList.remove('on'); dot.classList.remove('on'); });

    // magnetic buttons
    $$('.btn, .theme-btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.transform = `translate(${(dx * .18).toFixed(1)}px, ${(dy * .3).toFixed(1)}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });

    // 3D tilt on app cards
    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.transform = `rotateX(${((.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - .5) * 11).toFixed(2)}deg) translateZ(0)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }
}

/* =====================================================================
   THE STORY ENGINE: a road that turns into a chart
   World units: x to the right, y down (so "up the chart" is negative y).
   ===================================================================== */
const story = $('#story');
const canvas = $('#scene');
const ctx = canvas.getContext('2d', { alpha: false });
const stepEls = $$('.step');
const STEPS = stepEls.length; // 8

const RAW0 = [
  [-1100, 150],
  [0, 0, 0],                // Sausar
  [220, -120], [380, -60],
  [700, -270, 1],           // 2024 BCA Gold Medal
  [1050, -270, 2],          // CAT year: the flat stretch
  [1400, -270],
  [1620, -440], [1800, -370],
  [2100, -580, 3],          // PGDM
  [2330, -720], [2500, -660],
  [2800, -850, 4],          // Internship
  [3040, -1020], [3220, -960],
  [3500, -1180, 5],         // Citco
  [4600, -1400],
];
const Y_SCALE = 1.5; // steeper climb = a taller chart
const RAW = RAW0.map(p => (p.length === 3 ? [p[0], p[1] * Y_SCALE, p[2]] : [p[0], p[1] * Y_SCALE]));
const MPTS = RAW.filter(p => p.length === 3);
const CHART = RAW.slice(1, RAW.length - 1).map(p => [p[0], p[1]]);
const MILESTONES = [
  { title: 'SAUSAR', sub: 'Start', year: 'HOME', sign: 'SAUSAR, MP' },
  { title: 'BCA, Gold', sub: '2024', year: '2024', sign: 'BCA · GOLD' },
  { title: 'CAT year', sub: '2024 to 2025', year: '2024–25', sign: 'CAT YEAR', below: true },
  { title: 'PGDM', sub: '2025 to 2027', year: '2025', sign: 'PGDM · PUNE' },
  { title: 'Internship', sub: 'May to July 2026', year: '2026', sign: 'INTERNSHIP' },
  { title: 'Citco', sub: 'January 2027', year: '2027', sign: 'CITCO' },
];
const ROAD_W = 100, LANE = 24;

// Round the corners of the route, then resample at a fixed spacing.
const STEP_D = 3;
const PX = [], PY = [];
let ROUTE_PTS = [];
(function buildRoute() {
  const pts = [[RAW[0][0], RAW[0][1]]];
  for (let i = 1; i < RAW.length - 1; i++) {
    const [ax, ay] = RAW[i - 1], [bx, by] = RAW[i], [cx, cy] = RAW[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
    const ux = (bx - ax) / l1, uy = (by - ay) / l1, vx = (cx - bx) / l2, vy = (cy - by) / l2;
    if (Math.abs(ux * vy - uy * vx) < 1e-3) { pts.push([bx, by]); continue; }
    const r = Math.min(90, l1 * .45, l2 * .45);
    const sx = bx - ux * r, sy = by - uy * r, ex = bx + vx * r, ey = by + vy * r;
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, m = 1 - t;
      pts.push([m * m * sx + 2 * m * t * bx + t * t * ex, m * m * sy + 2 * m * t * by + t * t * ey]);
    }
  }
  pts.push([RAW[RAW.length - 1][0], RAW[RAW.length - 1][1]]);
  ROUTE_PTS = pts;
  PX.push(pts[0][0]); PY.push(pts[0][1]);
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
    const len = Math.hypot(bx - ax, by - ay);
    let d = STEP_D - carry;
    while (d <= len) { const t = d / len; PX.push(lerp(ax, bx, t)); PY.push(lerp(ay, by, t)); d += STEP_D; }
    carry = len - (d - STEP_D);
  }
})();
const ROUTE_LEN = (PX.length - 1) * STEP_D;

function posAt(d) {
  const f = clamp(d / STEP_D, 0, PX.length - 1.001), i = Math.floor(f), t = f - i;
  return [lerp(PX[i], PX[i + 1], t), lerp(PY[i], PY[i + 1], t)];
}
function headingAt(d) {
  const a = posAt(d - 45), b = posAt(d + 45);
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}
const DM = MPTS.map(p => {
  let best = 0, bd = Infinity;
  for (let i = 0; i < PX.length; i++) {
    const dd = (PX[i] - p[0]) ** 2 + (PY[i] - p[1]) ** 2;
    if (dd < bd) { bd = dd; best = i; }
  }
  return best * STEP_D;
});
function chartY(x) {
  for (let i = 1; i < CHART.length; i++) {
    if (x <= CHART[i][0]) {
      const [ax, ay] = CHART[i - 1], [bx, by] = CHART[i];
      return lerp(ay, by, (x - ax) / (bx - ax));
    }
  }
  return CHART[CHART.length - 1][1];
}
function distToRoute(x, y) {
  let m = Infinity;
  for (let i = 0; i < PX.length; i += 3) {
    const d = (PX[i] - x) ** 2 + (PY[i] - y) ** 2;
    if (d < m) m = d;
  }
  return Math.sqrt(m);
}

// Trees along both sides of the road
const TREES = [];
(function plantTrees() {
  const r = rng(11);
  for (let d = 0; d < ROUTE_LEN; d += 30) {
    const [x, y] = posAt(d), h = headingAt(d), nx = Math.sin(h), ny = -Math.cos(h);
    for (const side of [-1, 1]) {
      if (r() > .55) continue;
      const off = 95 + r() * 380, jit = (r() - .5) * 40, rad = 13 + r() * 17;
      const tx = x + nx * off * side + Math.cos(h) * jit, ty = y + ny * off * side + Math.sin(h) * jit;
      if (distToRoute(tx, ty) < ROAD_W / 2 + rad + 16) continue;
      if (DM.some(dm => Math.abs(dm - d) < 90) && side === 1 && off < 300) continue;
      TREES.push([tx, ty, rad]);
    }
  }
})();

// Street lamps (night themes), alternating sides
const LAMPS = [];
for (let d = 60, i = 0; d < ROUTE_LEN; d += 200, i++) {
  const [x, y] = posAt(d), h = headingAt(d), nx = Math.sin(h), ny = -Math.cos(h), side = i % 2 ? 1 : -1;
  const off = ROAD_W / 2 + 20;
  LAMPS.push([x + nx * off * side, y + ny * off * side]);
}

// Candles for the chart scene
const CANDLES = [];
(function buildCandles() {
  const r = rng(5), N = 34, x0 = 0, x1 = 3500, dx = (x1 - x0) / N;
  for (let j = 0; j < N; j++) {
    const xc = x0 + (j + .5) * dx;
    let o = chartY(xc - dx * .42), c = chartY(xc + dx * .42);
    if (Math.abs(o - c) < 6) { const m = (o + c) / 2; o = m + (r() - .5) * 26; c = m + (r() - .5) * 26; }
    else c += (r() - .5) * 18;
    const hi = Math.min(o, c) - (10 + r() * 34), lo = Math.max(o, c) + (10 + r() * 34);
    CANDLES.push({ x: xc, o, c, hi, lo, w: dx * .56 });
  }
})();

// Neon particles for the chart scene (screen space, 0..1)
const PARTICLES = (() => { const r = rng(9); return Array.from({ length: 40 }, () => ({ x: r(), y: r(), s: .4 + r() * 1.6, v: .01 + r() * .03, p: r() * 6.28 })); })();

// Soft cloud sprite, drawn once
const cloudSprite = document.createElement('canvas');
(function buildCloud() {
  cloudSprite.width = cloudSprite.height = 256;
  const c = cloudSprite.getContext('2d');
  const blobs = [[128, 140, 90], [80, 150, 62], [176, 150, 66], [120, 100, 64], [165, 112, 52]];
  for (const [x, y, rr] of blobs) {
    const g = c.createRadialGradient(x, y, 0, x, y, rr);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.fill();
  }
})();
const CLOUDS = (() => { const r = rng(3); return Array.from({ length: 9 }, (_, i) => ({ a: i / 9 * Math.PI * 2 + r() * .5, d: .1 + r() * .35, s: .5 + r() * .6 })); })();

// Coloured glow sprites (cheap neon: no shadowBlur)
const glowCache = new Map();
function glow(color) {
  let s = glowCache.get(color);
  if (s) return s;
  s = document.createElement('canvas'); s.width = s.height = 128;
  const c = s.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, color); g.addColorStop(.25, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = .9; c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  glowCache.set(color, s);
  return s;
}

/* ---------------- Canvas sizing ---------------- */
let W = 0, H = 0, DPR = 1, storyTop = 0, stepH = 1, dirty = true;
function measure() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  storyTop = story.getBoundingClientRect().top + window.scrollY;
  stepH = stepEls[0].offsetHeight || window.innerHeight;
  dirty = true; kick();
}

/* ---------------- Camera ---------------- */
function angleLerp(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
function truckDist(s) {
  if (s >= 5) return DM[5];
  const i = clamp(Math.floor(s), 0, 4), f = s - Math.floor(s);
  return lerp(DM[i], DM[i + 1], ease(clamp((f - .3) / .4)));
}
function camera(s) {
  const narrow = W < 900, portrait = H > W * 1.05;
  const d = truckDist(s), [px, py] = posAt(d), h = headingAt(d);
  const nx = Math.sin(h), ny = -Math.cos(h);
  const zr = narrow ? clamp(Math.min(W, H) / 430, .7, 1.15) : clamp(H / 800, .85, 1.5) * 1.05;
  const rr = -h - (portrait ? Math.PI / 2 : 0);
  const ar = narrow ? [W * .5, H * .36] : [W * lerp(.78, .7, clamp(s)), H * .52];
  const sa = narrow
    ? { x0: W * .12, x1: W * .92, y0: 56 + H * .07, y1: H * .6 }
    : { x0: W * .43, x1: W * .93, y0: H * .14, y1: H * .9 };
  const CH = 1180 * Y_SCALE;
  const zc = Math.min((sa.x1 - sa.x0) / 3500, (sa.y1 - sa.y0) / CH) * .84;
  const ac = [(sa.x0 + sa.x1) / 2, (sa.y0 + sa.y1) / 2];
  const fc = [1750, -CH / 2];
  const k = REDUCED ? (s >= 5.5 ? 1 : 0) : easeInOut(clamp((s - 5.22) / .78));
  const zoom = Math.exp(lerp(Math.log(zr), Math.log(zc), k));      // log-scale zoom
  const w = (1 / zoom - 1 / zr) / (1 / zc - 1 / zr || 1);            // keeps the zoom steady
  const tx = px + nx * LANE, ty = py + ny * LANE;
  return {
    zoom, k, rot: angleLerp(rr, 0, k),
    fx: lerp(tx, fc[0], w), fy: lerp(ty, fc[1], w),
    ax: lerp(ar[0], ac[0], k), ay: lerp(ar[1], ac[1], k),
    d, h, narrow, portrait,
  };
}

/* ---------------- Drawing ---------------- */
function mixHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(lerp(pa >> 16, pb >> 16, t)), g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, t)), bl = Math.round(lerp(pa & 255, pb & 255, t));
  return `rgb(${r},${g},${bl})`;
}
const hasStretch = 'fontStretch' in CanvasRenderingContext2D.prototype;
function setFont(px, weight = 800, stretch = 'expanded') {
  ctx.font = `${weight} ${px}px Archivo, system-ui, sans-serif`;
  if (hasStretch) ctx.fontStretch = stretch;
}
function glowAt(color, x, y, r, a) {
  ctx.globalAlpha = a;
  ctx.drawImage(glow(color), x - r, y - r, r * 2, r * 2);
}

let lastD = 0, speed = 0, clock = 0;

function draw(s) {
  const cam = camera(s);
  const { zoom, rot, fx, fy, ax, ay, k } = cam;
  const cos = Math.cos(rot), sin = Math.sin(rot);
  const toScreen = (x, y) => {
    const dx = (x - fx) * zoom, dy = (y - fy) * zoom;
    return [ax + dx * cos - dy * sin, ay + dx * sin + dy * cos];
  };
  const toWorld = (X, Y) => {
    const dx = (X - ax) / zoom, dy = (Y - ay) / zoom;
    return [fx + dx * cos + dy * sin, fy - dx * sin + dy * cos];
  };
  const cs = [toWorld(0, 0), toWorld(W, 0), toWorld(0, H), toWorld(W, H)];
  const vx0 = Math.min(...cs.map(c => c[0])) - 60, vx1 = Math.max(...cs.map(c => c[0])) + 60;
  const vy0 = Math.min(...cs.map(c => c[1])) - 60, vy1 = Math.max(...cs.map(c => c[1])) + 60;
  const inView = (x, y, m = 0) => x > vx0 - m && x < vx1 + m && y > vy0 - m && y < vy1 + m;

  // truck speed (for streaks and brake lights)
  speed = lerp(speed, Math.min(20, Math.abs(cam.d - lastD)), .35);
  lastD = cam.d;

  const roadA = REDUCED ? (s >= 5.5 ? 0 : 1) : 1 - clamp((s - 5.35) / .5);
  const chartA = REDUCED ? (s >= 5.5 ? 1 : 0) : clamp((s - 5.45) / .45);
  const dim = 1 - .86 * clamp((s - 6.3) / .5);

  // ground fades into the chart background
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = mixHex(T.ground, T.chartBg, k);
  ctx.fillRect(0, 0, W, H);

  ctx.translate(ax, ay); ctx.rotate(rot); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy);

  if (roadA > .01) {
    ctx.globalAlpha = roadA;

    // city blocks
    const G = 330, B = 296;
    if ((vx1 - vx0) / G * (vy1 - vy0) / G < 900) {
      ctx.beginPath();
      for (let gx = Math.floor(vx0 / G) * G; gx < vx1; gx += G)
        for (let gy = Math.floor(vy0 / G) * G; gy < vy1; gy += G)
          ctx.roundRect(gx + (G - B) / 2, gy + (G - B) / 2, B, B, 46);
      ctx.fillStyle = T.block; ctx.fill();
      if (T.blockLine) { ctx.strokeStyle = T.blockLine; ctx.lineWidth = 2; ctx.stroke(); }
    }

    // huge faint years painted on the ground
    setFont(240, 900);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = T.years;
    for (const [d, label] of [[DM[1] + 120, '2024'], [DM[3] - 60, '2025'], [DM[4] + 60, '2026'], [DM[5] + 220, '2027']]) {
      const [x, y] = posAt(d), h = headingAt(d), nx = Math.sin(h), ny = -Math.cos(h), off = ROAD_W / 2 + 150;
      ctx.save(); ctx.translate(x - nx * off, y - ny * off); ctx.rotate(h); ctx.fillText(label, 0, 0); ctx.restore();
    }

    // street lamp pools (night)
    if (T.night) {
      ctx.globalCompositeOperation = 'lighter';
      for (const [x, y] of LAMPS) if (inView(x, y, 140)) glowAt(T.lamp, x, y, 120, .2 * roadA);
      ctx.globalCompositeOperation = 'source-over';
    }

    // road
    ctx.globalAlpha = roadA;
    ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
    ctx.beginPath();
    ROUTE_PTS.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (T.neon) { // outer neon halo
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = T.edge;
      ctx.globalAlpha = .07 * roadA; ctx.lineWidth = ROAD_W + 40; ctx.stroke();
      ctx.globalAlpha = .12 * roadA; ctx.lineWidth = ROAD_W + 14; ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = roadA;
    }
    ctx.strokeStyle = T.road; ctx.lineWidth = ROAD_W; ctx.stroke();
    ctx.strokeStyle = T.edge; ctx.lineWidth = ROAD_W - 12; ctx.stroke();
    ctx.strokeStyle = T.road; ctx.lineWidth = ROAD_W - 18; ctx.stroke();
    if (T.neon) { // inner glow just inside the edge lines
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = T.edge; ctx.globalAlpha = .06 * roadA; ctx.lineWidth = ROAD_W - 22; ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = roadA;
      ctx.strokeStyle = T.road; ctx.lineWidth = ROAD_W - 34; ctx.stroke();
    }
    ctx.setLineDash([30, 26]);
    if (T.neon) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = T.centre; ctx.globalAlpha = .28 * roadA; ctx.lineWidth = 12; ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = roadA;
    }
    ctx.strokeStyle = T.centre; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.setLineDash([]);

    // trees with shadows
    const vis = TREES.filter(t => inView(t[0], t[1]));
    if (T.neon) {
      ctx.globalCompositeOperation = 'lighter';
      for (const [x, y, r] of vis) glowAt(T.tree, x, y, r * 2.2, .22 * roadA);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = roadA;
    }
    ctx.fillStyle = T.shadow;
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + 9 + r, y + 11); ctx.ellipse(x + 9, y + 11, r * 1.05, r * .92, 0, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = T.tree;
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = T.treeShade;
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + r * .2 + r * .62, y + r * .22); ctx.arc(x + r * .2, y + r * .22, r * .62, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = T.treeHi;
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x - r * .28 + r * .34, y - r * .3); ctx.arc(x - r * .28, y - r * .3, r * .34, 0, Math.PI * 2); }
    ctx.fill();

    // lamp heads
    if (T.night) {
      ctx.fillStyle = T.lamp;
      ctx.beginPath();
      for (const [x, y] of LAMPS) if (inView(x, y)) { ctx.moveTo(x + 4, y); ctx.arc(x, y, 4, 0, Math.PI * 2); }
      ctx.fill();
    }

    drawTruck(cam, roadA);
    ctx.globalAlpha = 1;
  }

  // chart scene
  if (chartA > .01) {
    const g = REDUCED ? 1 : clamp((s - 5.5) / .6);
    const lw = 1 / zoom;
    ctx.globalAlpha = chartA * dim;
    ctx.strokeStyle = T.chartGrid; ctx.lineWidth = lw;
    ctx.beginPath();
    for (let y = 0; y >= -1800; y -= 300) { ctx.moveTo(-250, y); ctx.lineTo(3750, y); }
    ctx.stroke();
    const N = CANDLES.length;
    CANDLES.forEach((c, j) => {
      const gj = clamp((g * (N + 6) - j) / 6);
      if (gj <= 0) return;
      const col = c.c < c.o ? T.up : T.down;
      const mid = (c.o + c.c) / 2;
      const top = mid + (Math.min(c.o, c.c) - mid) * gj, bot = mid + (Math.max(c.o, c.c) - mid) * gj;
      const hi = mid + (c.hi - mid) * gj, lo = mid + (c.lo - mid) * gj;
      ctx.globalAlpha = chartA * dim * (.35 + .65 * gj);
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.6 * lw;
      ctx.beginPath(); ctx.moveTo(c.x, hi); ctx.lineTo(c.x, lo); ctx.stroke();
      ctx.fillRect(c.x - c.w / 2, top, c.w, Math.max(bot - top, 2 * lw));
    });
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    CHART.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (T.neon) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = T.chartLine;
      ctx.globalAlpha = .12 * chartA * dim; ctx.lineWidth = 18 * lw; ctx.stroke();
      ctx.globalAlpha = .25 * chartA * dim; ctx.lineWidth = 8 * lw; ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = chartA * dim;
    ctx.strokeStyle = T.chartLine; ctx.lineWidth = 3.5 * lw; ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // ----- screen-space layer -----
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (roadA > .01) drawSigns(cam, toScreen, roadA);
  if (chartA > .01) {
    const la = (REDUCED ? 1 : clamp((s - 5.8) / .25)) * dim;
    if (T.neon && !REDUCED) drawParticles(chartA * dim);
    if (la > .01) drawDots(toScreen, la);
  }

  // clouds as the camera climbs
  if (!REDUCED) {
    const t = clamp((s - 5.15) / .75);
    const a = Math.sin(Math.PI * t) * T.cloudA;
    if (a > .01) {
      const m = Math.max(W, H);
      ctx.globalAlpha = a;
      for (const c of CLOUDS) {
        const r = (c.d + t * 1.1) * m * .75;
        const size = (.45 + t * 1.1) * m * c.s;
        ctx.drawImage(cloudSprite, W / 2 + Math.cos(c.a) * r - size / 2, H / 2 + Math.sin(c.a) * r - size / 2, size, size);
      }
    }
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

function drawTruck(cam, alpha) {
  const [px, py] = posAt(cam.d), h = cam.h;
  const nx = Math.sin(h), ny = -Math.cos(h);
  const x = px + nx * LANE, y = py + ny * LANE;
  const moving = speed > .6 && !REDUCED;

  ctx.save(); ctx.translate(x + 7, y + 9); ctx.rotate(h);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = T.shadow; ctx.beginPath(); ctx.roundRect(-44, -13, 86, 26, 3); ctx.fill();
  ctx.restore();

  ctx.save(); ctx.translate(x, y); ctx.rotate(h);

  // speed streaks behind the truck
  if (moving) {
    const L = Math.min(170, speed * 9);
    ctx.globalAlpha = alpha * clamp(speed / 8, 0, .9);
    ctx.strokeStyle = T.streak; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath();
    for (const [oy, f] of [[-15, .7], [-8, 1], [0, .55], [8, 1], [15, .7]]) { ctx.moveTo(-50, oy); ctx.lineTo(-50 - L * f, oy); }
    ctx.stroke();
  }

  // headlights (night)
  if (T.night) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = .55 * alpha;
    ctx.drawImage(glow(T.headlight), 30, -46, 250, 92);
    ctx.globalAlpha = .35 * alpha;
    ctx.drawImage(glow(T.headlight), 36, -26, 120, 52);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.globalAlpha = alpha;

  // container
  ctx.fillStyle = T.truckBox; ctx.strokeStyle = T.truckLine; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.rect(-44, -13, 64, 26); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,24,27,.12)'; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = -38; i < 18; i += 6) { ctx.moveTo(i, -11); ctx.lineTo(i, 11); }
  ctx.stroke();
  ctx.fillStyle = '#16181b'; ctx.fillRect(20, -4, 4, 8);
  // cab
  ctx.fillStyle = T.truckCab;
  ctx.beginPath(); ctx.roundRect(23, -12, 19, 24, [2, 5, 5, 2]); ctx.fill();
  ctx.fillStyle = 'rgba(22,24,27,.8)'; ctx.fillRect(36.5, -10, 4, 20);
  ctx.fillStyle = '#ffcc00'; ctx.fillRect(25, -7, 2.4, 14);
  ctx.fillStyle = '#16181b'; ctx.fillRect(33, -15.5, 3, 3.5); ctx.fillRect(33, 12, 3, 3.5);
  // tail / brake lights: brighter while waiting at a sign
  const brake = moving ? .45 : 1;
  ctx.fillStyle = T.tail; ctx.globalAlpha = alpha * brake;
  ctx.fillRect(-46, -11, 2.5, 5); ctx.fillRect(-46, 6, 2.5, 5);
  if (T.night || !moving) {
    ctx.globalCompositeOperation = 'lighter';
    glowAt(T.tail, -48, -8.5, 12, alpha * .5 * brake);
    glowAt(T.tail, -48, 8.5, 12, alpha * .5 * brake);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}

function drawSigns(cam, toScreen, alpha) {
  const z = clamp(cam.zoom, .35, 1.5);
  const PW = 156, PH = 84, POST = 26;
  for (let i = 0; i < 6; i++) {
    const d = DM[i], [x, y] = posAt(d), h = headingAt(d);
    const nx = Math.sin(h), ny = -Math.cos(h);
    const sx = nx * Math.cos(cam.rot) - ny * Math.sin(cam.rot), sy = nx * Math.sin(cam.rot) + ny * Math.cos(cam.rot);
    const corners = [[-PW / 2, -POST - PH], [PW / 2, -POST - PH], [-PW / 2, 0], [PW / 2, 0]];
    const reach = Math.max(...corners.map(([cx, cy]) => -(cx * sx + cy * sy))) * (z / cam.zoom);
    const off = ROAD_W / 2 + 14 + reach;
    const [X, Y] = toScreen(x + nx * off, y + ny * off);
    if (X < -200 || X > W + 200 || Y < -200 || Y > H + 260) continue;
    const here = Math.abs(cam.d - d) < 4;          // truck waiting at this sign
    const sc = z * (here ? 1.06 : 1);
    ctx.save();
    ctx.translate(X, Y); ctx.scale(sc, sc);
    if (T.neon) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * (here ? .55 : .3);
      ctx.drawImage(glow(T.signBorder), -PW / 2 - 40, -POST - PH - 40, PW + 80, PH + 80);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = T.shadow;
    ctx.fillRect(-PW / 2 + 8, -POST - PH + 10, PW, PH);
    ctx.fillStyle = T.post;
    ctx.fillRect(-PW / 2 + 20, -POST - 2, 5, POST + 2); ctx.fillRect(PW / 2 - 25, -POST - 2, 5, POST + 2);
    ctx.fillStyle = T.signBg;
    ctx.beginPath(); ctx.roundRect(-PW / 2, -POST - PH, PW, PH, 7); ctx.fill();
    ctx.strokeStyle = T.signBorder; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-PW / 2 + 6, -POST - PH + 6, PW - 12, PH - 12, 4); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    setFont(28, 900);
    ctx.fillStyle = T.signYear;
    ctx.fillText(MILESTONES[i].year, 0, -POST - PH + 43, PW - 26);
    setFont(14, 750, 'semi-expanded');
    ctx.fillStyle = T.signText;
    ctx.fillText(MILESTONES[i].sign, 0, -POST - 20, PW - 26);
    ctx.restore();
  }
}

function drawParticles(a) {
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = T.particle || T.chartLine;
  for (const p of PARTICLES) {
    const y = ((p.y - clock * p.v) % 1 + 1) % 1;
    const x = p.x + Math.sin(clock * .6 + p.p) * .01;
    ctx.globalAlpha = a * (.25 + .35 * Math.sin(clock * 2 + p.p) ** 2);
    ctx.beginPath(); ctx.arc(x * W, y * H, p.s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
}

function drawDots(toScreen, alpha) {
  const small = W < 600;
  for (let i = 0; i < 6; i++) {
    const p = MPTS[i];
    const [X, Y] = toScreen(p[0], p[1]);
    const last = i === 5;
    if (T.neon) {
      ctx.globalCompositeOperation = 'lighter';
      glowAt(last ? T.dotLast : T.dot, X, Y, last ? 34 : 16, alpha * .5);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = alpha;
    if (last) {
      // pulsing ring on the Citco dot
      const ph = REDUCED ? .4 : (clock * .8) % 1;
      ctx.strokeStyle = T.dotLast; ctx.lineWidth = 2;
      ctx.globalAlpha = alpha * (1 - ph);
      ctx.beginPath(); ctx.arc(X, Y, (small ? 9 : 12) + ph * (small ? 18 : 26), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = alpha;
    }
    ctx.fillStyle = last ? T.dotLast : T.dot;
    ctx.strokeStyle = T.chartBg; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(X, Y, last ? (small ? 7 : 9) : (small ? 4.5 : 6), 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    const fs = small ? 10 : 13;
    const below = MILESTONES[i].below;
    const lx = below ? X : X - (small ? 8 : 12);
    const ly = below ? Y + (small ? 18 : 24) : Y - (small ? 12 : 16) - fs;
    ctx.textAlign = below ? 'center' : 'right';
    ctx.fillStyle = last ? T.dotLast : T.chartLabel;
    setFont(fs, 850);
    ctx.fillText(MILESTONES[i].title.toUpperCase(), lx, ly);
    setFont(fs - 1, 600, 'normal');
    ctx.fillStyle = T.chartSub;
    ctx.fillText(MILESTONES[i].sub, lx, ly + fs + 2);
  }
  ctx.globalAlpha = 1;
}

/* ---------------- Loop ---------------- */
let sTarget = 0, sCur = 0, raf = 0, last = 0, activeStep = -1;
const railBtns = $$('#rail button');

function readScroll() {
  sTarget = clamp((window.scrollY - storyTop) / stepH, 0, STEPS - 1);
}
function storyVisible() { return window.scrollY < storyTop + stepH * STEPS + 10; }
/* ---------------- Pinned caption (HUD) ----------------
   Steps 1 to 6 show their text in one fixed caption that swaps at each stop,
   so nothing slides across the road. The step articles stay in the page for
   screen readers. */
const hud = $('#hud'), hudSlides = $('#hudSlides'), hudYear = $('#hudYear'), hudCount = $('#hudCount'), hudDots = $('#hudDots');
const HUD_FIRST = 1, HUD_LAST = 6;
const hudData = [];
let hudIdx = -1;
if (hud && hudSlides) {
  for (let i = HUD_FIRST; i <= HUD_LAST; i++) {
    const card = $('.card', stepEls[i]);
    if (!card) continue;
    const kick = $('.kicker', card), yr = $('span', kick);
    const slide = document.createElement('div');
    slide.className = 'hud-slide';
    for (const el of card.children) if (el !== kick) slide.append(el.cloneNode(true));
    hudSlides.append(slide);
    hudData[i] = { slide, year: yr ? yr.textContent.trim() : '', count: kick ? kick.textContent.replace(yr?.textContent || '', '').trim() : '' };
    const dot = document.createElement('i'); hudDots.append(dot);
  }
  de.classList.add('hud-on');
}
function updateHud(act) {
  if (!hud) return;
  const show = act >= HUD_FIRST && act <= HUD_LAST && !!hudData[act];
  hud.classList.toggle('show', show);
  if (!show || act === hudIdx) return;
  const prev = hudIdx;
  hudIdx = act;
  const d = hudData[act];
  hudYear.textContent = d.year;
  hudCount.textContent = d.count;
  $$('i', hudDots).forEach((dot, j) => {
    dot.classList.toggle('on', j + HUD_FIRST === act);
    dot.classList.toggle('done', j + HUD_FIRST < act);
  });
  const forward = prev === -1 || act > prev;
  hudData.forEach((x, j) => {
    if (!x) return;
    x.slide.classList.toggle('on', j === act);
    // outgoing slide leaves in the scroll direction; incoming arrives from the other side
    x.slide.classList.toggle('up', j !== act && (forward ? j < act : j > act));
  });
  hudSlides.style.height = d.slide.offsetHeight + 'px';
  if (prev !== -1) scramble($('h2', d.slide), 520);
  clearTimeout(hudSlides._t);
  hudSlides._t = setTimeout(sizeHud, 600); // re-measure once the scramble settles
}
function sizeHud() {
  if (hudIdx !== -1 && hudData[hudIdx]) hudSlides.style.height = hudData[hudIdx].slide.offsetHeight + 'px';
}

function updateSteps() {
  const act = clamp(Math.round(sTarget), 0, STEPS - 1);
  updateHud(act);
  stepEls.forEach((el, i) => {
    const near = Math.abs(i - sTarget) < .62;
    if (near && !el.classList.contains('is-near') && i === 7) $$('[data-count]', el).forEach(countUp);
    el.classList.toggle('is-near', near);
  });
  if (act !== activeStep) {
    stepEls.forEach((el, i) => el.classList.toggle('is-active', i === act));
    if (activeStep !== -1 && !hud) scramble($('.card h2', stepEls[act]));
    activeStep = act;
  }
  railBtns.forEach((b, i) => { b.classList.toggle('is-active', i === act); b.classList.toggle('is-done', i < act); });
  const inStory = window.scrollY < storyTop + stepH * (STEPS - 1) + stepH * .5;
  document.body.classList.toggle('in-story', inStory);
  document.body.classList.toggle('on-chart', inStory && sTarget > 5.6);
}
function frame(now) {
  raf = 0;
  const dt = Math.min(64, now - (last || now)); last = now;
  clock += dt / 1000;
  let target = sTarget;
  if (REDUCED) { target = Math.round(sTarget); sCur = target; }
  else {
    sCur += (target - sCur) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - sCur) < .0005) sCur = target;
  }
  const vis = storyVisible();
  if (vis) draw(sCur);
  dirty = false;
  // keep animating while moving, while the truck coasts, or while the chart is on screen (pulse, particles)
  const idleAnim = vis && !REDUCED && (sCur > 5.7 || speed > .05);
  if (sCur !== target || idleAnim) kick(); else last = 0;
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }
function drawNow() { if (storyVisible()) draw(sCur); }

railBtns.forEach(b => b.addEventListener('click', () => {
  window.scrollTo({ top: storyTop + (+b.dataset.go) * stepH, behavior: REDUCED ? 'auto' : 'smooth' });
}));

function onScroll() {
  readScroll();
  updateSteps();
  updateSideTruck();
  updateProgress();
  kick();
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { measure(); onScroll(); sizeHud(); });
if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); onScroll(); }).observe(canvas);
reduceMQ.addEventListener?.('change', e => { REDUCED = e.matches; onScroll(); });
document.fonts?.ready.then(() => { dirty = true; kick(); sizeHud(); });

/* =====================================================================
   THEME SWITCHER (with a circular wipe where View Transitions exist)
   ===================================================================== */
const themeBtn = $('#themeBtn'), themeMenu = $('#themeMenu'), themeCurrent = $('#themeCurrent');
const metaTheme = $('meta[name="theme-color"]');
function applyTheme(name) {
  THEME_NAME = THEMES[name] ? name : 'daylight';
  T = THEMES[THEME_NAME];
  de.dataset.theme = THEME_NAME;
  if (T.neon) de.dataset.neon = ''; else delete de.dataset.neon;
  if (metaTheme) metaTheme.content = T.meta;
  if (themeCurrent) themeCurrent.textContent = T.label;
  $$('[data-theme-pick]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themePick === THEME_NAME)));
  try { localStorage.setItem('pd-theme', THEME_NAME); } catch {}
  drawNow();
}
function setTheme(name, fromEl) {
  if (name === THEME_NAME) return;
  const go = () => applyTheme(name);
  if (!REDUCED && document.startViewTransition) {
    const r = (fromEl || themeBtn).getBoundingClientRect();
    de.style.setProperty('--vt-x', (r.left + r.width / 2) + 'px');
    de.style.setProperty('--vt-y', (r.top + r.height / 2) + 'px');
    document.startViewTransition(go);
  } else go();
  toast(`${THEMES[name].label}${THEMES[name].neon ? ' · neon' : ''} theme`);
}
function openMenu(open) {
  themeMenu.hidden = !open;
  themeBtn.setAttribute('aria-expanded', String(open));
}
themeBtn?.addEventListener('click', e => { e.stopPropagation(); openMenu(themeMenu.hidden); });
themeMenu?.addEventListener('click', e => {
  const b = e.target.closest('[data-theme-pick]');
  if (!b) return;
  setTheme(b.dataset.themePick, themeBtn);
  openMenu(false);
  themeBtn.focus();
});
document.addEventListener('click', e => { if (themeMenu && !themeMenu.hidden && !e.target.closest('.themer')) openMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && themeMenu && !themeMenu.hidden) { openMenu(false); themeBtn.focus(); }
  if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey && !e.altKey && !/input|textarea|select/i.test(e.target.tagName)) {
    setTheme(THEME_ORDER[(THEME_ORDER.indexOf(THEME_NAME) + 1) % THEME_ORDER.length]);
  }
});
applyTheme(THEME_NAME);

/* =====================================================================
   INTRO: loader on the first visit of a session, then letters rise
   ===================================================================== */
(function intro() {
  // split the hero name into letters for the rise-in
  let i = 0;
  $$('.hero-name .strip').forEach(strip => {
    const txt = strip.textContent;
    strip.textContent = '';
    for (const ch of txt) {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = ch; s.style.setProperty('--i', i++);
      s.setAttribute('aria-hidden', 'true');
      strip.append(s);
    }
  });
  const start = () => de.classList.add('intro-go');
  const loader = $('#loader');
  if (!loader || de.classList.contains('skip-intro') || REDUCED) {
    loader?.remove();
    requestAnimationFrame(() => requestAnimationFrame(start));
    return;
  }
  document.body.classList.add('is-loading');
  const count = $('#loaderCount');
  const t0 = performance.now(), MIN = 1300;
  let fontsOk = false;
  (document.fonts?.ready || Promise.resolve()).then(() => { fontsOk = true; });
  setTimeout(() => { fontsOk = true; }, 2600);
  const tick = now => {
    const p = clamp((now - t0) / MIN), e = easeOut(p);
    loader.style.setProperty('--p', e.toFixed(3));
    if (count) count.textContent = String(Math.round(e * 100));
    if (p < 1 || !fontsOk) { requestAnimationFrame(tick); return; }
    loader.classList.add('done');
    document.body.classList.remove('is-loading');
    try { sessionStorage.setItem('pd-intro', '1'); } catch {}
    setTimeout(start, 280);
    setTimeout(() => loader.remove(), 1200);
  };
  requestAnimationFrame(tick);
})();

measure();
onScroll();
