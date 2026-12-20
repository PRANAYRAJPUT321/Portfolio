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

document.documentElement.classList.remove('no-js');

const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
let REDUCED = reduceMQ.matches;

const PAL = {
  white: '#ffffff', asphalt: '#16181b', blue: '#1238d6', yellow: '#ffcc00',
  green: '#19c463', red: '#ff4a3d', concrete: '#eef0f2',
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ---------------- Links, photo, small bits ---------------- */
document.querySelectorAll('[data-link]').forEach(a => {
  const url = (LINKS[a.dataset.link] || '').trim();
  if (url) { a.href = url; a.hidden = false; } else { a.remove(); }
});

if (PHOTO) {
  const fig = document.getElementById('photo');
  const img = new Image();
  img.src = PHOTO;
  img.alt = 'Pranay Dadghaye';
  img.decoding = 'async';
  img.onload = () => { fig.querySelector('.photo-initials')?.remove(); fig.prepend(img); };
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

const copyBtn = document.getElementById('copyBtn');
const copyStatus = document.getElementById('copyStatus');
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
  copyStatus.textContent = ok ? 'Email address copied' : '';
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

/* ---------------- Reveal on scroll ---------------- */
const revealIO = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    if (e.target.classList.contains('section-title')) scramble(e.target, 700);
    revealIO.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-reveal], .candle-strip').forEach(el => revealIO.observe(el));
document.querySelectorAll('.section-title:not([data-reveal])').forEach(el => revealIO.observe(el));

/* ---------------- Nav: highlight current section ---------------- */
const navLinks = [...document.querySelectorAll('.nav nav a')];
const navIO = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
['story', 'about', 'work', 'apps', 'projects', 'markets', 'contact'].forEach(id => {
  const el = document.getElementById(id); if (el) navIO.observe(el);
});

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
  const host = document.getElementById('candleStrip');
  if (!host) return;
  const r = rng(27), N = 60, W = 1800, H = 170, step = W / N;
  let price = 100, parts = [];
  const vals = [];
  for (let i = 0; i < N; i++) {
    const o = price;
    const c = o + (r() - .5) * 16 + (100 - o) * .18;
    const hi = Math.max(o, c) + 1 + r() * 6, lo = Math.min(o, c) - 1 - r() * 6;
    vals.push({ o, c, hi, lo }); price = c;
  }
  const mn = Math.min(...vals.map(v => v.lo)), mx = Math.max(...vals.map(v => v.hi));
  const y = v => 14 + (1 - (v - mn) / (mx - mn)) * (H - 28);
  vals.forEach((v, i) => {
    const x = i * step + step / 2, up = v.c >= v.o;
    const col = up ? PAL.green : PAL.red;
    const top = y(Math.max(v.o, v.c)), bot = y(Math.min(v.o, v.c));
    parts.push(`<g style="--i:${i}"><line x1="${x}" x2="${x}" y1="${y(v.hi).toFixed(1)}" y2="${y(v.lo).toFixed(1)}" stroke="${col}" stroke-width="2"/>` +
      `<rect x="${(x - step * .3).toFixed(1)}" y="${top.toFixed(1)}" width="${(step * .6).toFixed(1)}" height="${Math.max(2, bot - top).toFixed(1)}" fill="${col}"/></g>`);
  });
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" focusable="false">${parts.join('')}</svg>`;
})();

/* ---------------- Apps: side-view truck drives along the lane ---------------- */
const yard = document.querySelector('.yard');
const sideTruck = document.getElementById('sideTruck');
function updateSideTruck() {
  if (!yard || !sideTruck) return;
  const r = yard.getBoundingClientRect(), vh = window.innerHeight;
  if (r.bottom < -50 || r.top > vh + 50) return;
  const tw = sideTruck.getBoundingClientRect().width;
  const stackLeft = yard.querySelector('.yard-stack').getBoundingClientRect().left - r.left;
  const end = stackLeft - tw - Math.max(16, r.width * .03);
  let p = clamp((vh - r.top) / (vh * .9));
  if (REDUCED) p = 1;
  const x = lerp(-tw, end, easeInOut(p));
  sideTruck.style.setProperty('--truck-x', x.toFixed(1) + 'px');
}

/* =====================================================================
   THE STORY ENGINE: a road that turns into a chart
   World units: x to the right, y down (so "up the chart" is negative y).
   ===================================================================== */
const story = document.getElementById('story');
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d', { alpha: false });
const stepEls = [...document.querySelectorAll('.step')];
const STEPS = stepEls.length; // 8

// The route. Vertices tagged with a milestone index (0..5).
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
  // uniform resample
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
// distance along the route of each milestone vertex
const DM = RAW.filter(p => p.length === 3).map(p => {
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
      // keep sign spots clear
      if (DM.some(dm => Math.abs(dm - d) < 90) && side === 1 && off < 300) continue;
      TREES.push([tx, ty, rad, r()]);
    }
  }
})();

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

/* ---------------- Canvas sizing ---------------- */
let W = 0, H = 0, DPR = 1, storyTop = 0, stepH = 1;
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
  const i = clamp(Math.floor(s), 0, 5), f = s - Math.floor(s);
  if (s >= 5) return DM[5];
  const t = ease(clamp((f - .3) / .4));
  return lerp(DM[i], DM[i + 1], t);
}
function camera(s) {
  const narrow = W < 900, portrait = H > W * 1.05;
  const d = truckDist(s), [px, py] = posAt(d), h = headingAt(d);
  const nx = Math.sin(h), ny = -Math.cos(h);
  // road shot
  const zr = narrow ? clamp(Math.min(W, H) / 430, .7, 1.15) : clamp(H / 800, .85, 1.5) * 1.05;
  const rr = -h - (portrait ? Math.PI / 2 : 0);
  const ar = narrow ? [W * .5, H * .36] : [W * lerp(.78, .7, clamp(s)), H * .52];
  // chart shot
  const sa = narrow
    ? { x0: W * .12, x1: W * .92, y0: 56 + H * .07, y1: H * .6 }
    : { x0: W * .43, x1: W * .95, y0: H * .14, y1: H * .9 };
  const CH = 1180 * Y_SCALE;
  const zc = Math.min((sa.x1 - sa.x0) / 3500, (sa.y1 - sa.y0) / CH) * .84;
  const ac = [(sa.x0 + sa.x1) / 2, (sa.y0 + sa.y1) / 2];
  const fc = [1750, -CH / 2];

  const k = REDUCED ? (s >= 5.5 ? 1 : 0) : easeInOut(clamp((s - 5.22) / .78));
  const zoom = Math.exp(lerp(Math.log(zr), Math.log(zc), k));      // log-scale zoom
  const w = (1 / zoom - 1 / zr) / (1 / zc - 1 / zr || 1);            // keeps the zoom steady
  const tx = px + nx * LANE, ty = py + ny * LANE;
  return {
    zoom, k,
    rot: angleLerp(rr, 0, k),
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
  // visible world box
  const cs = [toWorld(0, 0), toWorld(W, 0), toWorld(0, H), toWorld(W, H)];
  const vx0 = Math.min(...cs.map(c => c[0])) - 60, vx1 = Math.max(...cs.map(c => c[0])) + 60;
  const vy0 = Math.min(...cs.map(c => c[1])) - 60, vy1 = Math.max(...cs.map(c => c[1])) + 60;

  const roadA = REDUCED ? (s >= 5.5 ? 0 : 1) : 1 - clamp((s - 5.35) / .5);
  const chartA = REDUCED ? (s >= 5.5 ? 1 : 0) : clamp((s - 5.45) / .45);
  const dim = 1 - .86 * clamp((s - 6.3) / .5);

  // ground: white fades to sea blue
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = mixHex(PAL.white, PAL.blue, k);
  ctx.fillRect(0, 0, W, H);

  // world transform
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.translate(ax, ay); ctx.rotate(rot); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy);

  if (roadA > .01) {
    ctx.globalAlpha = roadA;

    // city blocks (as in the reel: white world, soft concrete blocks)
    const G = 330, B = 296;
    if ((vx1 - vx0) / G * (vy1 - vy0) / G < 900) {
      ctx.fillStyle = PAL.concrete;
      ctx.beginPath();
      for (let gx = Math.floor(vx0 / G) * G; gx < vx1; gx += G)
        for (let gy = Math.floor(vy0 / G) * G; gy < vy1; gy += G)
          ctx.roundRect(gx + (G - B) / 2, gy + (G - B) / 2, B, B, 46);
      ctx.fill();
    }

    // huge faint years painted on the ground (right-hand side of the road)
    setFont(240, 900);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(22,24,27,.07)';
    const yearSpots = [[DM[1] + 120, '2024'], [DM[3] - 60, '2025'], [DM[4] + 60, '2026'], [DM[5] + 220, '2027']];
    for (const [d, label] of yearSpots) {
      const [x, y] = posAt(d), h = headingAt(d), nx = Math.sin(h), ny = -Math.cos(h);
      const off = ROAD_W / 2 + 150;
      ctx.save(); ctx.translate(x - nx * off, y - ny * off); ctx.rotate(h); ctx.fillText(label, 0, 0); ctx.restore();
    }

    // road
    ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
    ctx.beginPath();
    ROUTE_PTS.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = PAL.asphalt; ctx.lineWidth = ROAD_W; ctx.stroke();
    ctx.strokeStyle = PAL.white; ctx.lineWidth = ROAD_W - 12; ctx.stroke();
    ctx.strokeStyle = PAL.asphalt; ctx.lineWidth = ROAD_W - 18; ctx.stroke();
    ctx.setLineDash([30, 26]); ctx.lineDashOffset = 0;
    ctx.strokeStyle = PAL.yellow; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.setLineDash([]);

    // trees with shadows
    const vis = TREES.filter(t => t[0] > vx0 && t[0] < vx1 && t[1] > vy0 && t[1] < vy1);
    ctx.fillStyle = 'rgba(22,24,27,.16)';
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + 9 + r, y + 11); ctx.ellipse(x + 9, y + 11, r * 1.05, r * .92, 0, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = PAL.green;
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = 'rgba(22,24,27,.14)';
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x + r * .2 + r * .62, y + r * .22); ctx.arc(x + r * .2, y + r * .22, r * .62, 0, Math.PI * 2); }
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.beginPath();
    for (const [x, y, r] of vis) { ctx.moveTo(x - r * .28 + r * .34, y - r * .3); ctx.arc(x - r * .28, y - r * .3, r * .34, 0, Math.PI * 2); }
    ctx.fill();

    drawTruck(cam);
    ctx.globalAlpha = 1;
  }

  // chart scene
  if (chartA > .01) {
    const g = REDUCED ? 1 : clamp((s - 5.5) / .6);
    const lw = 1 / zoom;
    ctx.globalAlpha = chartA * dim;
    // faint grid
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = lw;
    ctx.beginPath();
    for (let y = 0; y >= -1800; y -= 300) { ctx.moveTo(-250, y); ctx.lineTo(3750, y); }
    ctx.stroke();
    // candles grow left to right
    const N = CANDLES.length;
    CANDLES.forEach((c, j) => {
      const gj = clamp((g * (N + 6) - j) / 6);
      if (gj <= 0) return;
      const up = c.c < c.o, col = up ? PAL.green : PAL.red;
      const mid = (c.o + c.c) / 2;
      const top = mid + (Math.min(c.o, c.c) - mid) * gj, bot = mid + (Math.max(c.o, c.c) - mid) * gj;
      const hi = mid + (c.hi - mid) * gj, lo = mid + (c.lo - mid) * gj;
      ctx.globalAlpha = chartA * dim * (.35 + .65 * gj);
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.6 * lw;
      ctx.beginPath(); ctx.moveTo(c.x, hi); ctx.lineTo(c.x, lo); ctx.stroke();
      ctx.fillRect(c.x - c.w / 2, top, c.w, Math.max(bot - top, 2 * lw));
    });
    // the zigzag line
    ctx.globalAlpha = chartA * dim;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = PAL.white; ctx.lineWidth = 3.5 * lw;
    ctx.beginPath();
    CHART.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // ----- screen-space layer -----
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  if (roadA > .01) drawSigns(cam, toScreen, roadA);

  if (chartA > .01) {
    const la = (REDUCED ? 1 : clamp((s - 5.8) / .25)) * dim;
    if (la > .01) drawDots(cam, toScreen, la);
  }

  // clouds as the camera climbs
  if (!REDUCED) {
    const t = clamp((s - 5.15) / .75);
    const a = Math.sin(Math.PI * t);
    if (a > .01) {
      const m = Math.max(W, H);
      ctx.globalAlpha = a * .9;
      for (const c of CLOUDS) {
        const r = (c.d + t * 1.1) * m * .75;
        const size = (.45 + t * 1.1) * m * c.s;
        ctx.drawImage(cloudSprite, W / 2 + Math.cos(c.a) * r - size / 2, H / 2 + Math.sin(c.a) * r - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    }
  }
}

function drawTruck(cam) {
  const [px, py] = posAt(cam.d), h = cam.h;
  const nx = Math.sin(h), ny = -Math.cos(h);
  const x = px + nx * LANE, y = py + ny * LANE;
  // shadow (sun fixed in the world)
  ctx.save(); ctx.translate(x + 7, y + 9); ctx.rotate(h);
  ctx.fillStyle = 'rgba(22,24,27,.25)';
  ctx.beginPath(); ctx.roundRect(-44, -13, 86, 26, 3); ctx.fill();
  ctx.restore();

  ctx.save(); ctx.translate(x, y); ctx.rotate(h);
  // container
  ctx.fillStyle = PAL.white;
  ctx.strokeStyle = 'rgba(22,24,27,.45)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.rect(-44, -13, 64, 26); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,24,27,.12)'; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = -38; i < 18; i += 6) { ctx.moveTo(i, -11); ctx.lineTo(i, 11); }
  ctx.stroke();
  // hitch
  ctx.fillStyle = PAL.asphalt; ctx.fillRect(20, -4, 4, 8);
  // cab
  ctx.fillStyle = PAL.blue;
  ctx.beginPath(); ctx.roundRect(23, -12, 19, 24, [2, 5, 5, 2]); ctx.fill();
  ctx.fillStyle = 'rgba(22,24,27,.8)'; ctx.fillRect(36.5, -10, 4, 20);  // windscreen
  ctx.fillStyle = PAL.yellow; ctx.fillRect(25, -7, 2.4, 14);            // roof light bar
  ctx.fillStyle = PAL.asphalt; ctx.fillRect(33, -15.5, 3, 3.5); ctx.fillRect(33, 12, 3, 3.5); // mirrors
  ctx.restore();
}

function drawSigns(cam, toScreen, alpha) {
  const z = clamp(cam.zoom, .35, 1.5);
  const PW = 156, PH = 84, POST = 26;
  for (let i = 0; i < 6; i++) {
    const d = DM[i], [x, y] = posAt(d), h = headingAt(d);
    const nx = Math.sin(h), ny = -Math.cos(h);   // left side of the road (India)
    // direction of the left normal on screen
    const sx = nx * Math.cos(cam.rot) - ny * Math.sin(cam.rot), sy = nx * Math.sin(cam.rot) + ny * Math.cos(cam.rot);
    // push the panel out until its nearest corner clears the road edge
    const corners = [[-PW / 2, -POST - PH], [PW / 2, -POST - PH], [-PW / 2, 0], [PW / 2, 0]];
    const reach = Math.max(...corners.map(([cx, cy]) => -(cx * sx + cy * sy))) * (z / cam.zoom);
    const off = ROAD_W / 2 + 14 + reach;
    const [X, Y] = toScreen(x + nx * off, y + ny * off);
    if (X < -200 || X > W + 200 || Y < -200 || Y > H + 260) continue;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(X, Y); ctx.scale(z, z);
    // shadow + posts
    ctx.fillStyle = 'rgba(22,24,27,.18)';
    ctx.fillRect(-PW / 2 + 8, -POST - PH + 10, PW, PH);
    ctx.fillStyle = '#8a9098';
    ctx.fillRect(-PW / 2 + 20, -POST - 2, 5, POST + 2); ctx.fillRect(PW / 2 - 25, -POST - 2, 5, POST + 2);
    // panel
    ctx.fillStyle = PAL.blue;
    ctx.beginPath(); ctx.roundRect(-PW / 2, -POST - PH, PW, PH, 7); ctx.fill();
    ctx.strokeStyle = PAL.white; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-PW / 2 + 6, -POST - PH + 6, PW - 12, PH - 12, 4); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    setFont(28, 900);
    ctx.fillStyle = PAL.yellow;
    ctx.fillText(MILESTONES[i].year, 0, -POST - PH + 43, PW - 26);
    setFont(14, 750, 'semi-expanded');
    ctx.fillStyle = PAL.white;
    ctx.fillText(MILESTONES[i].sign, 0, -POST - 20, PW - 26);
    ctx.restore();
  }
}

function drawDots(cam, toScreen, alpha) {
  const small = W < 600;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 6; i++) {
    const p = RAW.filter(q => q.length === 3)[i];
    const [X, Y] = toScreen(p[0], p[1]);
    const last = i === 5;
    if (last) {
      ctx.fillStyle = 'rgba(255,204,0,.28)';
      ctx.beginPath(); ctx.arc(X, Y, small ? 13 : 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = last ? PAL.yellow : PAL.white;
    ctx.strokeStyle = PAL.blue; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(X, Y, last ? (small ? 7 : 9) : (small ? 4.5 : 6), 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // labels sit upper-left of each dot, clear of a line that climbs to the right
    const fs = small ? 10 : 13;
    const below = MILESTONES[i].below;
    const lx = below ? X : X - (small ? 8 : 12);
    const ly = below ? Y + (small ? 18 : 24) : Y - (small ? 12 : 16) - fs;
    ctx.textAlign = below ? 'center' : 'right';
    ctx.fillStyle = last ? PAL.yellow : PAL.white;
    setFont(fs, 850);
    ctx.fillText(MILESTONES[i].title.toUpperCase(), lx, ly);
    setFont(fs - 1, 600, 'normal');
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.fillText(MILESTONES[i].sub, lx, ly + fs + 2);
  }
  ctx.globalAlpha = 1;
}

/* ---------------- Loop ---------------- */
let sTarget = 0, sCur = 0, dirty = true, raf = 0, last = 0, activeStep = -1;

function readScroll() {
  sTarget = clamp((window.scrollY - storyTop) / stepH, 0, STEPS - 1);
}
function updateSteps() {
  const act = clamp(Math.round(sTarget), 0, STEPS - 1);
  stepEls.forEach((el, i) => el.classList.toggle('is-near', Math.abs(i - sTarget) < .62));
  if (act !== activeStep) {
    stepEls.forEach((el, i) => el.classList.toggle('is-active', i === act));
    if (activeStep !== -1) scramble(stepEls[act].querySelector('.card h2'));
    activeStep = act;
  }
}
function frame(now) {
  raf = 0;
  const dt = Math.min(64, now - (last || now)); last = now;
  let target = sTarget;
  if (REDUCED) {
    // no camera motion: cut between resting scenes
    target = Math.round(sTarget);
    sCur = target;
  } else {
    sCur += (target - sCur) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - sCur) < .0005) sCur = target;
  }
  const storyVisible = window.scrollY < storyTop + stepH * STEPS + 10;
  if (storyVisible) draw(sCur);
  dirty = false;
  if (sCur !== target) kick(); else last = 0;
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }

function onScroll() {
  readScroll();
  updateSteps();
  updateSideTruck();
  kick();
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { measure(); onScroll(); });
if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); onScroll(); }).observe(canvas);
reduceMQ.addEventListener?.('change', e => { REDUCED = e.matches; onScroll(); });
document.fonts?.ready.then(() => { dirty = true; kick(); });

measure();
onScroll();
