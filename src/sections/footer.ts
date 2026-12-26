import { runtime } from '../lib/runtime';

/**
 * Footer with big kinetic name (ANIM-247, prefix `fkn-`).
 * Drifts continuously, leans and accelerates with horizontal pointer movement,
 * pauses off-screen and stops under reduced motion or Pause all.
 */
export function initFooter() {
  const band = document.querySelector<HTMLElement>('.fkn-band');
  const track = document.querySelector<HTMLElement>('.fkn-track');
  if (!band || !track) return;

  const CRUISE = -0.55;
  let x = 0;
  let velocity = CRUISE;
  let push = 0;
  let lastX: number | null = null;
  let visible = false;
  let raf = 0;
  let loop = 0;
  new ResizeObserver(() => { loop = 0; }).observe(track);

  const frame = () => {
    raf = 0;
    if (!visible || runtime.reduced) return;
    raf = requestAnimationFrame(frame);
    if (runtime.paused) return;
    // Measured once (and on resize), not every frame: reading scrollWidth right after writing a transform forces a layout.
    if (!loop) loop = track.scrollWidth / 2;
    if (!loop) return;
    velocity += (CRUISE + push - velocity) * 0.08;
    push *= 0.9;
    x = (((x + velocity * runtime.speed) % loop) + loop) % loop - loop;
    const lean = Math.max(-10, Math.min(10, velocity * 0.75));
    track.style.transform = `translateX(${x}px) skewX(${-lean}deg)`;
  };

  const sync = () => {
    if (runtime.reduced) {
      cancelAnimationFrame(raf);
      raf = 0;
      track.style.transform = '';
      return;
    }
    if (visible && !raf) raf = requestAnimationFrame(frame);
  };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }, { rootMargin: '120px 0px' }).observe(band);

  band.addEventListener('pointermove', (e) => {
    if (runtime.reduced || runtime.paused) return;
    if (lastX !== null) push += (e.clientX - lastX) * 0.55;
    lastX = e.clientX;
  });
  band.addEventListener('pointerleave', () => { lastX = null; });

  runtime.on('reduced', sync);
}
