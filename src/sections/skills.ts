import gsap from 'gsap';
import { runtime } from '../lib/runtime';

/**
 * Skills marquee (ANIM-243, prefix `skm-`) driven by scroll velocity (ANIM-018, prefix `km-`).
 * Two opposing tracks drift continuously, accelerate and flip direction with scroll speed,
 * pause on hover/focus/off-screen, and stop cleanly under reduced motion.
 */
export function initSkills() {
  const wrap = document.querySelector<HTMLElement>('.skm');
  if (!wrap) return;

  let ctx: gsap.Context | undefined;
  let ac: AbortController | undefined;
  let visible = false;
  let hovered = false;
  let loops: gsap.core.Tween[] = [];

  const syncPlayState = () => {
    const shouldPause = runtime.paused || runtime.reduced || !visible || hovered;
    loops.forEach((t) => (shouldPause ? t.pause() : t.resume()));
  };

  const setup = () => {
    ac?.abort();
    ctx?.revert();
    loops = [];
    if (runtime.reduced) return;

    ac = new AbortController();
    const { signal } = ac;

    ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>('.skm-track');
      loops = tracks.map((track, i) =>
        gsap.fromTo(
          track,
          { xPercent: i ? -50 : 0 },
          { xPercent: i ? 0 : -50, duration: i ? 28 : 22, ease: 'none', repeat: -1 }
        )
      );

      let lastY = window.scrollY;
      let dir = 1;
      window.addEventListener(
        'scroll',
        () => {
          if (!visible || runtime.paused || runtime.reduced || hovered) return;
          const delta = window.scrollY - lastY;
          lastY = window.scrollY;
          if (!delta) return;
          dir = delta > 0 ? 1 : -1;
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(delta) * 0.12);
          loops.forEach((t) => {
            gsap
              .timeline({ overwrite: true })
              .to(t, { timeScale: dir * boost, duration: 0.18 })
              .to(t, { timeScale: dir, duration: 1.1, ease: 'power2.out' });
          });
        },
        { signal, passive: true }
      );
    }, wrap);

    wrap.addEventListener('pointerenter', () => { hovered = true; syncPlayState(); }, { signal });
    wrap.addEventListener('pointerleave', () => { hovered = false; syncPlayState(); }, { signal });
    wrap.addEventListener('focusin', () => { hovered = true; syncPlayState(); }, { signal });
    wrap.addEventListener('focusout', () => { hovered = false; syncPlayState(); }, { signal });

    syncPlayState();
  };

  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      syncPlayState();
    },
    { rootMargin: '100px 0px' }
  );
  io.observe(wrap);

  setup();
  runtime.on('reduced', setup);
  runtime.on('paused', syncPlayState);
}
