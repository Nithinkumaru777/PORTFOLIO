import { runtime } from '../lib/runtime';

/**
 * Pixel-art cursor with a visible path. Native cursors cannot animate, so this draws its own:
 * a pixel arrow (pixel hand over links) with an animated badge, a sun by day and a twinkling star
 * by night, plus a fading pixel ribbon along the mouse path (sunshine / starlight).
 * Mouse and trackpad only; text fields keep the native text cursor. Under reduced motion the badge
 * holds still and no path is drawn.
 */

const PX = 3; // screen pixels per art pixel: ~1.5× a normal cursor

// o = outline, f = fill, . = empty
const ARROW = [
  'o..........',
  'oo.........',
  'ofo........',
  'offo.......',
  'offfo......',
  'offffo.....',
  'offfffo....',
  'offffffo...',
  'offfffffo..',
  'offffffffo.',
  'offfffooooo',
  'offoffo....',
  'ofo.offo...',
  'oo..offo...',
  'o....offo..',
  '.....offo..',
  '......oo...',
];
const HAND = [
  '....oo.......',
  '...offo......',
  '...offo......',
  '...offo......',
  '...offooo....',
  '...offoffoo..',
  '.oooffoffoffo',
  'offoffffffffo',
  'offfffffffffo',
  '.offfffffffo.',
  '.offfffffffo.',
  '..offfffffo..',
  '..offfffffo..',
  '...ooooooo...',
];
// Badges: two frames each, flipped by CSS. s = sun body, r = ray, t = star.
const SUN_A = ['...r...', '.......', '..sss..', 'r.sss.r', '..sss..', '.......', '...r...'];
const SUN_B = ['.r...r.', '.......', '..sss..', '..sss..', '..sss..', '.......', '.r...r.'];
const STAR_A = ['.......', '...t...', '...t...', '.ttttt.', '...t...', '...t...', '.......'];
const STAR_B = ['...t...', '.t.t.t.', '..ttt..', 'ttttttt', '..ttt..', '.t.t.t.', '...t...'];

function art(rows: string[], dx = 0, dy = 0) {
  let out = '';
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== '.') out += `<rect class="pc-${c}" x="${x + dx}" y="${y + dy}" width="1" height="1"/>`;
  }));
  return out;
}

function shape(rows: string[], name: string, badgeX: number, badgeY: number) {
  const w = Math.max(...rows.map((r) => r.length), badgeX + 7);
  const h = Math.max(rows.length, badgeY + 7);
  return `<svg class="pc-shape pc-${name}" viewBox="0 0 ${w} ${h}" width="${w * PX}" height="${h * PX}" shape-rendering="crispEdges" aria-hidden="true">
    ${art(rows)}
    <g class="pc-sun pc-fa">${art(SUN_A, badgeX, badgeY)}</g><g class="pc-sun pc-fb">${art(SUN_B, badgeX, badgeY)}</g>
    <g class="pc-star pc-fa">${art(STAR_A, badgeX, badgeY)}</g><g class="pc-star pc-fb">${art(STAR_B, badgeX, badgeY)}</g>
  </svg>`;
}

const CLICKABLE = 'a, button, [role="button"], [role="option"], label, summary, select, .pgv-link, .bb-chip';
const TEXT = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

export function initPixelCursor() {
  if (!matchMedia('(pointer: fine)').matches) return;
  const root = document.documentElement;
  root.classList.add('has-pcur');

  const cur = document.createElement('div');
  cur.className = 'pcur';
  cur.dataset.shape = 'arrow';
  cur.hidden = true;
  // Hotspots: arrow tip at (0,0); hand fingertip at art pixel (4,0).
  cur.innerHTML = shape(ARROW, 'arrow', 8, 12) + shape(HAND, 'hand', 10, 9);
  const canvas = document.createElement('canvas');
  canvas.className = 'ptrail';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas, cur);

  const ctx = canvas.getContext('2d')!;
  const size = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  };
  size();
  addEventListener('resize', size, { passive: true });

  // ---- cursor follows the pointer exactly (no easing, so it never lags behind clicks) ----
  let x = -100;
  let y = -100;
  let raf = 0;
  const place = () => {
    const ox = cur.dataset.shape === 'hand' ? 4 * PX : 0;
    cur.style.transform = `translate3d(${x - ox}px, ${y}px, 0)`;
  };

  // ---- path: points sampled every ~PX*2 px, faded over LIFE ms, drawn as snapped pixel squares ----
  const LIFE = 650;
  const pts: { x: number; y: number; t: number }[] = [];
  let lastX = NaN;
  let lastY = NaN;
  const addPoint = (nx: number, ny: number) => {
    const now = performance.now();
    if (Number.isNaN(lastX)) { lastX = nx; lastY = ny; }
    const dist = Math.hypot(nx - lastX, ny - lastY);
    const steps = Math.min(40, Math.floor(dist / (PX * 2)));
    for (let i = 1; i <= steps; i++) {
      pts.push({ x: lastX + ((nx - lastX) * i) / steps, y: lastY + ((ny - lastY) * i) / steps, t: now });
    }
    if (steps) { lastX = nx; lastY = ny; }
    if (pts.length > 260) pts.splice(0, pts.length - 260);
  };

  const draw = () => {
    raf = 0;
    place();
    const now = performance.now();
    while (pts.length && now - pts[0].t > LIFE) pts.shift();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dark = runtime.theme === 'dark';
    const g = PX * 2;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const a = 1 - (now - p.t) / LIFE;
      const s = a > 0.66 ? g * 1.5 : a > 0.33 ? g : PX; // ribbon thins out towards its tail
      const sx = Math.round(p.x / PX) * PX - s / 2;
      const sy = Math.round(p.y / PX) * PX - s / 2;
      if (dark) {
        ctx.fillStyle = `rgba(${a > 0.5 ? '210,225,255' : '180,160,255'},${a.toFixed(2)})`; // starlight, cooling to lavender
      } else {
        ctx.fillStyle = `rgba(255,${Math.round(150 + 60 * a)},${Math.round(40 + 40 * a)},${a.toFixed(2)})`;
      }
      ctx.fillRect(sx, sy, s, s);
      // Twinkling pixels scattered along the path.
      if (i % 7 === 0 && Math.random() < 0.5) {
        ctx.fillStyle = dark ? `rgba(255,232,150,${a.toFixed(2)})` : `rgba(255,255,255,${a.toFixed(2)})`;
        ctx.fillRect(sx + (Math.random() > 0.5 ? g : -g), sy + (Math.random() > 0.5 ? g : -g), PX, PX);
      }
    }
    canvas.dataset.points = String(pts.length);
    if (pts.length) raf = requestAnimationFrame(draw);
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') { cur.hidden = true; return; }
    x = e.clientX;
    y = e.clientY;
    const el = e.target as Element | null;
    const overText = !!el?.closest?.(TEXT);
    cur.hidden = overText;
    cur.dataset.shape = el?.closest?.(CLICKABLE) ? 'hand' : 'arrow';
    if (!runtime.reduced && !runtime.paused) addPoint(x, y);
    queue();
  }, { passive: true });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.documentElement.addEventListener('mouseleave', () => { cur.hidden = true; });
}
