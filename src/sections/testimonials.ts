import { runtime } from '../lib/runtime';

const INTERVAL = 5000;

/**
 * Testimonial carousel (ANIM-245, prefix `tc-`).
 * Auto-advances until hovered, focused or controlled; respects reduced motion, speed and pause-all.
 */
export function initTestimonials() {
  const wrap = document.querySelector<HTMLElement>('.tc');
  if (!wrap) return;

  const stage = wrap.querySelector<HTMLElement>('.tc-stage')!;
  const slides = [...wrap.querySelectorAll<HTMLElement>('.tc-slide')];
  const count = wrap.querySelector<HTMLElement>('.tc-count')!;
  const pauseBtn = wrap.querySelector<HTMLButtonElement>('.tc-pause')!;
  if (!slides.length) return;

  let at = 0;
  let auto = !runtime.reduced;
  let visible = false;
  let timer = 0;

  const go = (dir: number) => {
    const from = slides[at];
    at = (at + dir + slides.length) % slides.length;
    const to = slides[at];
    count.textContent = `${at + 1} / ${slides.length}`;
    to.hidden = false;
    if (runtime.reduced) {
      from.hidden = true;
      return;
    }
    const opts = { duration: 520 / runtime.speed, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
    from.animate({ transform: ['none', `translateX(${dir * -8}%)`], opacity: [1, 0] }, opts).onfinish = () => {
      from.hidden = from !== slides[at];
    };
    to.animate({ transform: [`translateX(${dir * 8}%)`, 'none'], opacity: [0, 1] }, opts);
  };

  const stop = () => {
    auto = false;
    clearInterval(timer);
    timer = 0;
    pauseBtn.setAttribute('aria-pressed', 'true');
    pauseBtn.textContent = 'Paused';
    stage.setAttribute('aria-live', 'polite');
  };

  const startTimer = () => {
    clearInterval(timer);
    if (!auto || runtime.reduced) return;
    timer = window.setInterval(() => {
      if (!runtime.paused && visible) go(1);
    }, INTERVAL / runtime.speed);
  };

  wrap.querySelector('.tc-nav')!.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!btn) return;
    if (btn === pauseBtn) {
      if (auto) stop();
      else if (!runtime.reduced) {
        auto = true;
        pauseBtn.setAttribute('aria-pressed', 'false');
        pauseBtn.textContent = 'Pause';
        stage.setAttribute('aria-live', 'off');
        startTimer();
      }
      return;
    }
    stop();
    if (btn.dataset.go) go(Number(btn.dataset.go));
  });

  wrap.addEventListener('pointerenter', stop);
  wrap.addEventListener('focusin', stop);

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(wrap);
  runtime.on('speed', startTimer);
  runtime.on('reduced', () => { if (runtime.reduced) stop(); });

  if (auto) startTimer();
  else stop();
}
