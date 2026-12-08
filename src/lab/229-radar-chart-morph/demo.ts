const AXES = ['Design', 'Motion', 'Frontend', 'Backend', 'Mobile', 'Ads'];
// Share of effort per axis, 0 to 1, for each project.
const PROFILES = [
  [0.6, 0.5, 0.7, 0.9, 1.0, 0.2],
  [0.9, 0.7, 1.0, 0.4, 0.3, 0.5],
  [0.7, 1.0, 0.2, 0.1, 0.2, 1.0],
];
const R = 46, SVG = 'http://www.w3.org/2000/svg';
const corner = (i: number, k: number) => {
  const a = (i / AXES.length) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(a) * R * k, Math.sin(a) * R * k];
};

let raf = 0;
let ac: AbortController | undefined;

export function mount(root: HTMLElement, ctx: { reduced: boolean; paused: boolean; speed: number }) {
  const shape = root.querySelector<SVGPolygonElement>('.rcm-shape')!;
  const grid = root.querySelector<SVGGElement>('.rcm-grid')!;
  const labels = root.querySelector<SVGGElement>('.rcm-labels')!;
  const live = root.querySelector<HTMLElement>('.rcm-live')!;
  const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string>, text = '') => {
    const node = document.createElementNS(SVG, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    node.textContent = text;
    return node;
  };
  const ring = (k: number) => AXES.map((_, i) => corner(i, k).map((n) => n.toFixed(1)).join(',')).join(' ');
  [1 / 3, 2 / 3, 1].forEach((k) => grid.append(el('polygon', { points: ring(k) })));
  AXES.forEach((name, i) => {
    const [x, y] = corner(i, 1), [lx, ly] = corner(i, 1.22);
    grid.append(el('line', { x1: '0', y1: '0', x2: String(x), y2: String(y) }));
    labels.append(el('text', { x: lx.toFixed(1), y: ly.toFixed(1) }, name));
  });

  let now = [...PROFILES[0]];
  const draw = () => shape.setAttribute('points', now.map((v, i) => corner(i, v).map((n) => n.toFixed(2)).join(',')).join(' '));
  const morph = (to: number[]) => {
    cancelAnimationFrame(raf);
    live.textContent = AXES.map((a, i) => `${a} ${Math.round(to[i] * 100)}%`).join(', ');
    if (ctx.reduced) { now = [...to]; return draw(); }
    const from = [...now], duration = 650;
    let elapsed = 0, last = performance.now();
    const tick = (time: number) => {
      const dt = time - last;
      last = time;
      if (ctx.paused) { raf = requestAnimationFrame(tick); return; }     // Pause all freezes the morph mid-way
      elapsed += dt * ctx.speed;
      const t = Math.min(1, elapsed / duration), k = 1 - (1 - t) ** 4;
      now = from.map((v, i) => v + (to[i] - v) * k);     // move every corner along its own axis
      draw();
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  draw();

  ac = new AbortController();
  root.querySelector('[role=radiogroup]')!.addEventListener('change', (e) => morph(PROFILES[Number((e.target as HTMLInputElement).value)]), { signal: ac.signal });
}

export function unmount() {
  cancelAnimationFrame(raf);
  ac?.abort();
}
