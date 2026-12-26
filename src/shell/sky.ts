import { runtime } from '../lib/runtime';

/**
 * Animated sky behind every page. Light: sun with turning rays and a pulsing halo, drifting clouds and
 * a flock of birds. Dark: twinkling stars, sparkles, a glowing moon and shooting stars.
 *
 * Performance rules (the sky sits behind every pixel of every page, so it must be cheap):
 * - Only the current theme's sky exists. The other one is built on a theme switch and the old one is
 *   removed once the cross-fade ends, so a hidden sky never animates or holds GPU memory.
 * - Everything animates with transform or opacity only, so the compositor does the work and nothing
 *   repaints while you scroll.
 * - Phones, tablets and low-power machines get a lighter sky (fewer clouds, stars and sparkles, no birds).
 * - Parallax follows the mouse only (never scroll), and only on devices with a fine pointer. It writes
 *   transforms straight to the few layer elements, never CSS variables on <html>, so the page is not
 *   restyled on every frame.
 */

/** Small seeded PRNG so the star field is identical on every page and visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

// The cloud's soft shadow is drawn into the shape (a faint offset copy) instead of a CSS drop-shadow filter.
const CLOUD = `<svg viewBox="0 0 220 100" aria-hidden="true">
  <g class="sky-cloud-shade" transform="translate(0 8)"><ellipse cx="62" cy="62" rx="48" ry="22"/><ellipse cx="150" cy="60" rx="56" ry="26"/><circle cx="92" cy="44" r="30"/><circle cx="130" cy="36" r="34"/><circle cx="170" cy="50" r="22"/></g>
  <g><ellipse cx="62" cy="62" rx="48" ry="22"/><ellipse cx="150" cy="60" rx="56" ry="26"/><circle cx="92" cy="44" r="30"/><circle cx="130" cy="36" r="34"/><circle cx="170" cy="50" r="22"/></g>
</svg>`;
const BIRD = `<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6 Q6 0 12 6 Q18 0 23 6"/></svg>`;

/** A lighter sky for touch devices, small screens and machines with few cores or little memory. */
function isLite() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (
    matchMedia('(pointer: coarse)').matches ||
    innerWidth < 900 ||
    (nav.hardwareConcurrency ?? 8) <= 2 ||
    (nav.deviceMemory ?? 8) <= 2
  );
}

function starLayer(rand: () => number, count: number, size: number, d: number, delay: number) {
  const dots = Array.from({ length: count }, () => {
    const warm = rand() > 0.82 ? 'rgb(255 236 200)' : 'rgb(255 255 255)';
    return `${(rand() * 100).toFixed(2)}vw ${(rand() * 100).toFixed(2)}vh 0 ${(size / 2).toFixed(1)}px ${warm}`;
  });
  return `<span class="sky-stars" style="box-shadow:${dots.join(',')};--d:${d}s;animation-delay:-${delay}s"></span>`;
}

/** [top vh, scale, seconds per crossing, start offset s, opacity, rest x vw under reduced motion] */
type Cloud = [number, number, number, number, number, number];
const cloudsHtml = (list: Cloud[]) =>
  list
    .map(
      ([top, s, dur, off, o, x], i) =>
        `<div class="sky-cloud" style="top:${top}vh;--s:${s};--o:${o};--x:${x}vw;--dur:${dur}s;--delay:-${off}s"><div class="sky-bob" style="animation-delay:-${i * 1.7}s">${CLOUD}</div></div>`
    )
    .join('');

function dayHtml(lite: boolean) {
  const far: Cloud[] = [[18, 0.5, 70, 10, 0.55, 64], [30, 0.6, 85, 50, 0.5, 20], [48, 0.45, 60, 25, 0.45, 82], [62, 0.55, 78, 65, 0.5, 40]];
  const near: Cloud[] = [[6, 1.2, 48, 10, 0.95, 6], [26, 0.9, 40, 30, 0.85, 52], [40, 1.45, 58, 5, 0.9, 28], [58, 1, 44, 20, 0.85, 74], [74, 1.2, 52, 38, 0.9, 12]];
  const birds = [0, 1, 2, 3, 4]
    .map((i) => `<span class="sky-bird" style="--bx:${[0, 22, 40, 14, 34][i]}px;--by:${[0, 10, -6, 22, 26][i]}px;animation-delay:-${(i * 0.13).toFixed(2)}s">${BIRD}</span>`)
    .join('');
  return lite
    ? `<div class="sky-layer" data-depth="10"><div class="sky-sun"><span class="sky-halo"></span><span class="sky-core"></span></div></div>
       <div class="sky-layer" data-depth="24">${cloudsHtml([near[0], near[2], near[4], far[1]])}</div>`
    : `<div class="sky-layer" data-depth="6">${cloudsHtml(far)}</div>
       <div class="sky-layer" data-depth="14"><div class="sky-sun"><span class="sky-halo"></span><span class="sky-rays"></span><span class="sky-core"></span></div></div>
       <div class="sky-layer" data-depth="20"><div class="sky-flock">${birds}</div></div>
       <div class="sky-layer" data-depth="28">${cloudsHtml(near)}</div>`;
}

function nightHtml(lite: boolean) {
  const rand = rng(20261209);
  const sparkles = (n: number) =>
    Array.from({ length: n }, () => {
      const s = 7 + rand() * 10;
      return `<span class="sky-sparkle" style="left:${(rand() * 96).toFixed(1)}vw;top:${(rand() * 75).toFixed(1)}vh;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;animation-delay:-${(rand() * 6).toFixed(1)}s"></span>`;
    }).join('');
  const moon = `<div class="sky-moon"><span class="sky-moon-glow"></span></div>`;
  if (lite) {
    return `<div class="sky-layer" data-depth="5">${starLayer(rand, 150, 1.4, 3.4, 1.3)}${starLayer(rand, 45, 2.4, 2.2, 0.6)}${sparkles(5)}</div>
      <div class="sky-layer" data-depth="12">${moon}</div>
      <span class="sky-shoot" style="top:14vh;left:10vw;--sd:14s;animation-delay:4s"></span>`;
  }
  return `<div class="sky-layer" data-depth="5">${starLayer(rand, 210, 1.3, 3.2, 1.3)}</div>
    <div class="sky-layer" data-depth="10">${starLayer(rand, 76, 2.2, 1.9, 0.6)}${starLayer(rand, 16, 3.2, 2.6, 2)}${sparkles(10)}</div>
    <div class="sky-layer" data-depth="16">${moon}</div>
    <span class="sky-shoot" style="top:8vh;left:12vw;--sd:9s;animation-delay:2s"></span>
    <span class="sky-shoot" style="top:22vh;left:48vw;--sd:13s;animation-delay:7s"></span>
    <span class="sky-shoot" style="top:38vh;left:6vw;--sd:17s;animation-delay:11s"></span>`;
}

let prepare: ((dark: boolean) => Promise<void>) | null = null;

/**
 * Builds the sky for the coming theme while the current one is still showing, and waits two frames so
 * the browser has drawn it. The theme switch calls this before its circular reveal, so the reveal's
 * "after" picture already has a finished sky instead of an empty one.
 */
export function prepareSky(theme: 'light' | 'dark') {
  return prepare ? prepare(theme === 'dark') : Promise.resolve();
}

export function initSky() {
  const lite = isLite();
  const sky = document.createElement('div');
  sky.className = 'sky';
  if (lite) sky.classList.add('is-lite');
  sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = `<div class="sky-day"></div><div class="sky-night"></div>`;
  document.body.prepend(sky);
  const day = sky.querySelector<HTMLElement>('.sky-day')!;
  const night = sky.querySelector<HTMLElement>('.sky-night')!;

  let layers: HTMLElement[] = [];
  let clearTimer = 0;
  const fill = (dark: boolean) => {
    const el = dark ? night : day;
    if (!el.childElementCount) el.innerHTML = dark ? nightHtml(lite) : dayHtml(lite);
    return el;
  };
  prepare = (dark) => {
    clearTimeout(clearTimer);
    fill(dark);
    return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  };
  const build = () => {
    const dark = runtime.theme === 'dark';
    const on = fill(dark);
    const off = dark ? day : night;
    // Let the cross-fade finish, then drop the hidden sky so it stops animating and frees its layers.
    clearTimeout(clearTimer);
    clearTimer = window.setTimeout(() => { if ((runtime.theme === 'dark') !== (off === night)) off.replaceChildren(); }, 900);
    layers = [...on.querySelectorAll<HTMLElement>('.sky-layer')];
    target.x = target.y = 0;
    kick();
  };

  // Mouse parallax: eased in a short rAF loop that stops once the layers settle.
  const fine = matchMedia('(pointer: fine)').matches && !lite;
  const target = { x: 0, y: 0 };
  const cur = { x: 0, y: 0 };
  let raf = 0;
  const step = () => {
    raf = 0;
    const tx = runtime.reduced ? 0 : target.x;
    const ty = runtime.reduced ? 0 : target.y;
    cur.x += (tx - cur.x) * 0.08;
    cur.y += (ty - cur.y) * 0.08;
    const settled = Math.abs(tx - cur.x) < 0.002 && Math.abs(ty - cur.y) < 0.002;
    if (settled) { cur.x = tx; cur.y = ty; }
    for (const l of layers) {
      const d = Number(l.dataset.depth) || 0;
      l.style.transform = cur.x || cur.y ? `translate3d(${(-cur.x * d).toFixed(1)}px, ${(-cur.y * d * 0.6).toFixed(1)}px, 0)` : '';
    }
    if (!settled) raf = requestAnimationFrame(step);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  if (fine) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      target.x = (e.clientX / innerWidth) * 2 - 1;
      target.y = (e.clientY / innerHeight) * 2 - 1;
      kick();
    }, { passive: true });
  }

  build();
  runtime.on('theme', build);
  runtime.on('reduced', kick);
}
