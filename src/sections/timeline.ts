import { runtime } from '../lib/runtime';

/**
 * Timeline with vertical SVG path draw on scroll (ANIM-244, prefix `tpd-`).
 * Writes scroll progress (0..1) into `--p` so the vermilion SVG line draws as you read.
 */
export function initTimeline() {
  const body = document.querySelector<HTMLElement>('.tpd-body');
  const line = document.querySelector<SVGElement>('.tpd-line');
  const items = [...document.querySelectorAll<HTMLElement>('.tpd-list li')];
  if (!body || !line || !items.length) return;

  let raf = 0;

  const update = () => {
    raf = 0;
    if (runtime.reduced) {
      line.style.setProperty('--p', '1');
      items.forEach((li) => li.classList.add('is-on'));
      return;
    }
    const rect = body.getBoundingClientRect();
    const tip = window.innerHeight * 0.65 - rect.top;
    const progress = Math.max(0, Math.min(1, tip / Math.max(1, rect.height)));
    line.style.setProperty('--p', String(progress));
    items.forEach((li) => {
      const liTop = li.getBoundingClientRect().top - rect.top;
      li.classList.toggle('is-on', liTop + 14 < tip);
    });
  };

  window.addEventListener('scroll', () => { raf ||= requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', () => { raf ||= requestAnimationFrame(update); }, { passive: true });
  runtime.on('reduced', update);
  update();
}
