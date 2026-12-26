import { renderByte, portfolioByteTheme, type ByteMood } from '../lib/byte';
import { runtime } from '../lib/runtime';

/**
 * Scroll indicator: Byte walks down a dotted track on the right edge as the page scrolls,
 * stepping while you scroll and resting when you stop. At the bottom Byte waves; clicking Byte
 * goes back to the top.
 */
export function initScrollByte() {
  const root = document.createElement('div');
  root.className = 'scroll-byte';
  root.innerHTML = `<span class="sb-track" aria-hidden="true"><span class="sb-fill"></span></span>
    <button type="button" class="sb-bot" aria-label="Back to top"></button>`;
  document.body.append(root);

  const bot = root.querySelector<HTMLButtonElement>('.sb-bot')!;
  const fill = root.querySelector<HTMLElement>('.sb-fill')!;

  let mood: ByteMood = 'idle';
  let wave = false;
  let drawn = '';
  const draw = () => {
    const key = `${mood}-${wave}-${runtime.theme}`;
    if (key === drawn) return;
    drawn = key;
    const b = renderByte({ t: portfolioByteTheme(runtime.theme), mood, wave, id: 'sb' });
    bot.innerHTML = `<svg viewBox="-80 -145 160 155" aria-hidden="true"><style>${b.css}</style>${b.svg}</svg>`;
  };
  draw();
  runtime.on('theme', () => { drawn = ''; draw(); });

  let lastY = scrollY;
  let lastPct = -1;
  let walking = false;
  let up = false;
  let stopTimer = 0;
  let raf = 0;

  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    // Short pages have nothing to indicate.
    root.hidden = max < innerHeight * 0.3;
    if (root.hidden) return;
    const p = Math.min(1, Math.max(0, scrollY / max));
    const travel = root.clientHeight - bot.offsetHeight;
    bot.style.transform = `translateY(${(p * travel).toFixed(1)}px)`;
    fill.style.transform = `scaleY(${p.toFixed(4)})`;
    // Only touch the label when the whole percentage changes; attribute writes on every frame restyle the page.
    const pct = Math.round(p * 100);
    if (pct !== lastPct) { lastPct = pct; bot.setAttribute('aria-label', `Back to top (${pct}% scrolled)`); }

    const atEnd = p > 0.985;
    if (atEnd !== wave) {
      wave = atEnd;
      mood = atEnd ? 'happy' : 'idle';
      draw();
    }
  };

  addEventListener(
    'scroll',
    () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (dy !== 0) {
        // Class changes only when the state flips, not on every scroll event.
        if (!walking) { walking = true; root.classList.add('is-walking'); }
        if (up !== dy < 0) { up = dy < 0; root.classList.toggle('is-up', up); }
        clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => { walking = false; root.classList.remove('is-walking'); }, 180);
      }
      if (!raf) raf = requestAnimationFrame(update);
    },
    { passive: true }
  );
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  // Late-loading images change the page height.
  new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(update); }).observe(document.body);
  update();

  bot.addEventListener('click', () => scrollTo({ top: 0, behavior: runtime.reduced ? 'auto' : 'smooth' }));
}
