import { useEffect } from 'react';
import Lenis from 'lenis';
import { frame, cancelFrame } from 'motion/react';

let globalLenis: Lenis | null = null;
export const getLenis = () => globalLenis;

export const useLenis = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    globalLenis = lenis;

    const tick = ({ timestamp }: { timestamp: number }) => {
      lenis.raf(timestamp);
    };

    frame.update(tick, true);

    return () => {
      cancelFrame(tick);
      lenis.destroy();
      globalLenis = null;
    };
  }, []);
};
