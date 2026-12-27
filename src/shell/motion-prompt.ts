import { runtime } from '../lib/runtime';

/**
 * When the visitor's device asks for reduced motion and they have not chosen on this site yet, a small
 * banner offers full animation. The OS setting is respected until they choose; the choice is saved per site.
 * "Turn them on" reloads, so every animation (smooth scroll, timers, sky) starts in full-motion mode.
 */
export function initMotionPrompt() {
  if (runtime.reduceSwitch !== null || !matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const show = () => {
    const bar = document.createElement('section');
    bar.className = 'motion-prompt';
    bar.setAttribute('aria-label', 'Animation preference');
    bar.innerHTML = `
      <p>Your device asks for less motion, so animations here are calmer. Turn them on?</p>
      <div>
        <button type="button" class="cta mp-on">Turn animations on</button>
        <button type="button" class="cta-ghost mp-calm">Keep it calm</button>
      </div>`;
    document.body.append(bar);
    bar.querySelector('.mp-on')!.addEventListener('click', () => {
      runtime.setReduced(false);
      location.reload();
    });
    bar.querySelector('.mp-calm')!.addEventListener('click', () => {
      runtime.setReduced(true);
      bar.remove();
    });
  };

  // Not on top of the opening animation.
  if (document.documentElement.dataset.intro) addEventListener('intro:done', show, { once: true });
  else show();
}
