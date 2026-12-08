import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { runtime } from './runtime';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let tickerFn: ((t: number) => void) | null = null;

/**
 * Lenis smooth scrolling (ANIM-046), synced with GSAP ScrollTrigger.
 * Disabled automatically under reduced motion or when Pause all is active.
 */
export function initSmoothScroll() {
  const start = () => {
    if (lenis || runtime.reduced || runtime.paused) return;
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    tickerFn = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  };

  const stop = () => {
    if (tickerFn) {
      gsap.ticker.remove(tickerFn);
      tickerFn = null;
    }
    lenis?.destroy();
    lenis = null;
  };

  const sync = () => {
    if (runtime.reduced || runtime.paused) stop();
    else start();
  };

  sync();
  runtime.on('reduced', sync);
  runtime.on('paused', sync);

  // Smooth anchor scrolling
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    e.preventDefault();
    if (lenis && !runtime.reduced) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: runtime.reduced ? 'auto' : 'smooth' });
    }
    history.pushState(null, '', hash);
  });
}

export function getLenis() {
  return lenis;
}
