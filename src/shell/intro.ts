import { renderByte, portfolioByteTheme } from '../lib/byte';

/**
 * Opening animation: Byte boots the portfolio. Byte bounces in over the theme's sky, the name types out,
 * a pixel bar tracks real loading (fonts + hero image, 1.4 s min, 3 s max), then Byte waves and the
 * screen opens as a circle from Byte. Plays once per session; click, Esc or Skip ends it early.
 *
 * Whether it plays is decided by an inline script in <head> (scripts/gen-pages.mjs) before first paint:
 * it sets html[data-intro] to "full", or "calm" (fades only) under reduced motion.
 * Kept free of gsap/runtime so it loads with the page instead of after it.
 */
const MIN_MS = 1400;
const MAX_MS = 3000;
const NAME = 'Nithin Kumar U';

export function initIntro() {
  const root = document.documentElement;
  const mode = root.dataset.intro;
  if (!mode) return;

  const theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
  const t = portfolioByteTheme(theme);
  const idle = renderByte({ t, mood: 'excited', id: 'ib' });
  const wave = renderByte({ t, mood: 'happy', wave: true, id: 'iw' });
  const letters = [...NAME]
    .map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`)
    .join('');

  // Randomly scattered stars (box-shadow dots), only painted in dark mode.
  const stars = Array.from({ length: 160 }, () => {
    const warm = Math.random() > 0.8 ? '#ffe9b0' : '#fff';
    return `${(Math.random() * 100).toFixed(1)}vw ${(Math.random() * 100).toFixed(1)}vh 0 ${(Math.random() * 1.1 + 0.4).toFixed(1)}px ${warm}`;
  }).join(',');

  const el = document.createElement('div');
  el.className = 'intro';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', 'Loading the portfolio');
  el.innerHTML = `
    <div class="intro-stars" aria-hidden="true" style="box-shadow:${stars}"></div>
    <div class="intro-stage">
      <div class="intro-byte" aria-hidden="true">
        <svg class="intro-idle" viewBox="-80 -145 160 155"><style>${idle.css}</style>${idle.svg}</svg>
        <svg class="intro-wave" viewBox="-80 -145 160 155"><style>${wave.css}</style>${wave.svg}</svg>
      </div>
      <p class="intro-name" aria-hidden="true">${letters}</p>
      <div class="intro-bar" aria-hidden="true"><i></i></div>
      <p class="intro-line mono" aria-hidden="true">Booting portfolio…</p>
    </div>
    <button type="button" class="intro-skip mono">Skip intro</button>`;
  document.body.prepend(el);
  root.classList.add('intro-built'); // the first-paint cover can go now

  const bar = el.querySelector<HTMLElement>('.intro-bar i')!;
  const line = el.querySelector<HTMLElement>('.intro-line')!;
  let done = false;

  const finish = (fast = false) => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('nk:intro', '1'); } catch { /* storage blocked */ }
    bar.style.transform = 'scaleX(1)';
    line.textContent = 'Ready!';
    el.classList.add('is-ready');
    const outMs = fast ? 280 : mode === 'calm' ? 500 : 1100;
    window.setTimeout(() => el.classList.add('is-out'), fast ? 0 : 450);
    window.setTimeout(() => {
      el.remove();
      delete root.dataset.intro; // releases paused hero animations
      root.classList.remove('intro-built');
      window.dispatchEvent(new Event('intro:done'));
    }, outMs + (fast ? 0 : 450));
  };

  // Real progress: fonts and the hero image; the bar moves as each finishes.
  const hero = document.querySelector<HTMLImageElement>('img[fetchpriority="high"]');
  const tasks = [document.fonts?.ready ?? Promise.resolve(), hero ? hero.decode().catch(() => {}) : Promise.resolve()];
  let finished = 0;
  tasks.forEach((p) => p.then(() => { bar.style.transform = `scaleX(${(0.25 + (0.6 * ++finished) / tasks.length).toFixed(2)})`; }));
  requestAnimationFrame(() => (bar.style.transform = 'scaleX(0.2)'));
  const started = performance.now();
  Promise.race([Promise.all(tasks), new Promise((r) => setTimeout(r, MAX_MS))]).then(() => {
    window.setTimeout(() => finish(), Math.max(0, MIN_MS - (performance.now() - started)));
  });

  el.addEventListener('click', () => finish(true));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') finish(true); });
}
