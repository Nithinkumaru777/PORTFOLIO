import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

let g: gsap.Context | undefined;

export function mount(root: HTMLElement, ctx: { reduced: boolean }) {
  if (ctx.reduced) return;
  const scroller = root.querySelector<HTMLElement>('.sc')!;
  g = gsap.context(() => {
    gsap.from('.pds-line', {
      drawSVG: '0%', ease: 'none',
      scrollTrigger: { scroller, trigger: '.pds', start: 'top 65%', end: 'bottom 65%', scrub: 0.4 },
    });
  }, root);
}

export function unmount() {
  g?.revert();
}
