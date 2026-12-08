import gsap from 'gsap';

let g: gsap.Context | undefined;
let ac: AbortController | undefined;

export function mount(root: HTMLElement, ctx: { reduced: boolean }) {
  if (ctx.reduced) return;
  const svg = root.querySelector<SVGSVGElement>('.es-svg')!;
  const path = svg.querySelector('path')!;
  // The curve is one quadratic Bézier; only its control point moves.
  const ctrl = { x: 200, y: 60 };
  const render = () => path.setAttribute('d', `M0 60 Q${ctrl.x} ${ctrl.y} 400 60`);
  ac = new AbortController();
  g = gsap.context(() => {
    svg.addEventListener('pointermove', (ev) => {
      const r = svg.getBoundingClientRect();
      gsap.killTweensOf(ctrl);
      ctrl.x = ((ev.clientX - r.left) / r.width) * 400;
      // A Bézier passes halfway to its control point, so double the offset to touch the pointer.
      ctrl.y = 60 + (((ev.clientY - r.top) / r.height) * 120 - 60) * 2;
      render();
    }, { signal: ac!.signal });
    svg.addEventListener('pointerleave', () => {
      gsap.to(ctrl, { x: 200, y: 60, duration: 1.4, ease: 'elastic.out(1.2, 0.18)', onUpdate: render });
    }, { signal: ac!.signal });
  }, root);
}

export function unmount() {
  ac?.abort();
  g?.revert();
}
