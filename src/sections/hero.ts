import gsap from 'gsap';
import { runtime } from '../lib/runtime';

/**
 * Home hero motion controller.
 * - ANIM-240 (`hns-`): Hero name split reveal (pre-painted in HTML/CSS, upgraded smoothly)
 * - ANIM-015 (`rws-`): Rotating word slot (CSS keyframes divided by --speed)
 * - ANIM-248 (`asp-`): Available for work status pulse
 * - ANIM-047 (`mag-`): Magnetic pull on primary and secondary CTAs
 * - Live IST clock in the mono kicker
 */
export function initHero() {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;

  // Live Bengaluru IST clock
  const clockEl = hero.querySelector<HTMLElement>('.hero-ist');
  if (clockEl) {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    };
    tick();
    window.setInterval(() => {
      if (!runtime.paused) tick();
    }, 1000);
  }

  // Mark pre-painted hero chars as settled after initial CSS rise so hover font-variation feels crisp
  const h1 = hero.querySelector<HTMLElement>('.hns-name');
  if (h1) {
    const settle = () => window.setTimeout(() => h1.classList.add('is-painted'), 1400);
    // While the opening animation plays, the letters are paused behind it; start the clock when it ends.
    if (document.documentElement.dataset.intro) addEventListener('intro:done', settle, { once: true });
    else settle();
  }

  // ANIM-047: Magnetic pull on hero CTA buttons
  let magCtx: gsap.Context | undefined;
  let magAc: AbortController | undefined;

  const bindMagnetic = () => {
    magAc?.abort();
    magCtx?.revert();
    if (runtime.reduced) return;

    magAc = new AbortController();
    const { signal } = magAc;
    const RADIUS = 110;

    magCtx = gsap.context(() => {
      hero.querySelectorAll<HTMLElement>('.mag-btn').forEach((btn) => {
        const label = btn.querySelector<HTMLElement>('.mag-label') ?? btn;
        const spring = { duration: 0.6, ease: 'elastic.out(1, 0.45)' };
        const bx = gsap.quickTo(btn, 'x', spring);
        const by = gsap.quickTo(btn, 'y', spring);
        const lx = gsap.quickTo(label, 'x', spring);
        const ly = gsap.quickTo(label, 'y', spring);

        btn.addEventListener('pointermove', (ev) => {
          if (ev.pointerType === 'touch' || runtime.paused) return;
          const r = btn.getBoundingClientRect();
          const dx = ev.clientX - (r.left + r.width / 2);
          const dy = ev.clientY - (r.top + r.height / 2);
          const near = Math.hypot(dx, dy) < RADIUS;
          bx(near ? dx * 0.32 : 0);
          by(near ? dy * 0.32 : 0);
          if (label !== btn) {
            lx(near ? dx * 0.14 : 0);
            ly(near ? dy * 0.14 : 0);
          }
        }, { signal });

        btn.addEventListener('pointerleave', () => {
          bx(0); by(0);
          if (label !== btn) { lx(0); ly(0); }
        }, { signal });
      });
    }, hero);
  };

  bindMagnetic();
  runtime.on('reduced', bindMagnetic);
}
