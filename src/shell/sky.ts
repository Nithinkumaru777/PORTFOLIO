import { runtime } from '../lib/runtime';

/**
 * Animated sky behind every page. Light: sun with turning rays and a pulsing halo, near and far clouds
 * drifting and bobbing, birds flapping across. Dark: five twinkling star layers, sparkles, a breathing
 * moon and shooting stars. Layers shift a little with the mouse and scroll for depth.
 * Under reduced motion the sky stays alive but gentle: soft twinkle and slow drift, no parallax,
 * no shooting stars, no spinning (rules in site.css under [data-reduced]).
 */

/** Small seeded PRNG so the star field is identical on every page and visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const CLOUD = `<svg viewBox="0 0 220 90" aria-hidden="true"><g>
  <ellipse cx="62" cy="62" rx="48" ry="22"/><ellipse cx="150" cy="60" rx="56" ry="26"/>
  <circle cx="92" cy="44" r="30"/><circle cx="130" cy="36" r="34"/><circle cx="170" cy="50" r="22"/>
</g></svg>`;
const BIRD = `<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6 Q6 0 12 6 Q18 0 23 6"/></svg>`;

function starLayer(rand: () => number, count: number, size: number) {
  const dots = Array.from({ length: count }, () => {
    const warm = rand() > 0.82 ? 'rgb(255 236 200)' : 'rgb(255 255 255)';
    return `${(rand() * 100).toFixed(2)}vw ${(rand() * 100).toFixed(2)}vh 0 ${(size / 2).toFixed(1)}px ${warm}`;
  });
  return `<span class="sky-stars" style="box-shadow:${dots.join(',')}"></span>`;
}

/** [top vh, scale, seconds per crossing, start offset s, opacity, rest x vw under reduced motion] */
type Cloud = [number, number, number, number, number, number];
const cloudsHtml = (list: Cloud[]) =>
  list
    .map(
      ([top, s, dur, off, o, x], i) =>
        `<div class="sky-cloud" style="top:${top}vh;--s:${s};--o:${o};--x:${x}vw;--dur:${dur}s;animation-delay:-${off}s"><div class="sky-bob" style="animation-delay:-${i * 1.7}s">${CLOUD}</div></div>`
    )
    .join('');

export function initSky() {
  const rand = rng(20261209);
  const sparkles = Array.from({ length: 12 }, () => {
    const s = 7 + rand() * 10;
    return `<span class="sky-sparkle" style="left:${(rand() * 96).toFixed(1)}vw;top:${(rand() * 75).toFixed(1)}vh;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;animation-delay:-${(rand() * 6).toFixed(1)}s"></span>`;
  }).join('');
  const far: Cloud[] = [[18, 0.5, 70, 10, 0.55, 64], [30, 0.6, 85, 50, 0.5, 20], [48, 0.45, 60, 25, 0.45, 82], [62, 0.55, 78, 65, 0.5, 40]];
  const near: Cloud[] = [[6, 1.2, 48, 10, 0.95, 6], [26, 0.9, 40, 30, 0.85, 52], [40, 1.45, 58, 5, 0.9, 28], [58, 1, 44, 20, 0.85, 74], [74, 1.2, 52, 38, 0.9, 12]];
  const birds = [0, 1, 2, 3, 4]
    .map((i) => `<span class="sky-bird" style="--bx:${[0, 22, 40, 14, 34][i]}px;--by:${[0, 10, -6, 22, 26][i]}px;animation-delay:-${(i * 0.13).toFixed(2)}s">${BIRD}</span>`)
    .join('');

  const sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = `
    <div class="sky-day">
      <div class="sky-layer" style="--depth:6">${cloudsHtml(far)}</div>
      <div class="sky-layer" style="--depth:14"><div class="sky-sun"><span class="sky-halo"></span><span class="sky-rays"></span><span class="sky-core"></span></div></div>
      <div class="sky-layer" style="--depth:20"><div class="sky-flock">${birds}</div></div>
      <div class="sky-layer" style="--depth:28">${cloudsHtml(near)}</div>
    </div>
    <div class="sky-night">
      <div class="sky-layer" style="--depth:5">${starLayer(rand, 120, 1.2)}${starLayer(rand, 90, 1.6)}</div>
      <div class="sky-layer" style="--depth:10">${starLayer(rand, 60, 2.1)}${starLayer(rand, 34, 2.6)}${starLayer(rand, 16, 3.2)}${sparkles}</div>
      <div class="sky-layer" style="--depth:16"><div class="sky-moon"></div></div>
      <span class="sky-shoot" style="top:8vh;left:12vw;--sd:9s;animation-delay:2s"></span>
      <span class="sky-shoot" style="top:22vh;left:48vw;--sd:13s;animation-delay:7s"></span>
      <span class="sky-shoot" style="top:38vh;left:6vw;--sd:17s;animation-delay:11s"></span>
    </div>`;
  document.body.prepend(sky);

  // Parallax: mouse position and scroll progress feed CSS variables; layers move by their --depth.
  const root = document.documentElement;
  let raf = 0;
  let px = 0;
  let py = 0;
  const apply = () => {
    raf = 0;
    if (runtime.reduced) {
      root.style.setProperty('--px', '0');
      root.style.setProperty('--py', '0');
      root.style.setProperty('--sp', '0');
      return;
    }
    const max = Math.max(1, root.scrollHeight - innerHeight);
    root.style.setProperty('--px', px.toFixed(3));
    root.style.setProperty('--py', py.toFixed(3));
    root.style.setProperty('--sp', (scrollY / max).toFixed(3));
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
  addEventListener('pointermove', (e) => {
    px = (e.clientX / innerWidth) * 2 - 1;
    py = (e.clientY / innerHeight) * 2 - 1;
    queue();
  }, { passive: true });
  addEventListener('scroll', queue, { passive: true });
  runtime.on('reduced', queue);
}
