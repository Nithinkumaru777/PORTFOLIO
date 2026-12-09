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
    bot.setAttribute('aria-label', `Back to top (${Math.round(p * 100)}% scrolled)`);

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
        root.classList.add('is-walking');
        root.classList.toggle('is-up', dy < 0);
        clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => root.classList.remove('is-walking'), 180);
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
