import gsap from 'gsap';

/** GSAP version: one paused timeline per icon. The CSS version is in demo.css. */
function build(svg: SVGSVGElement) {
  const q = gsap.utils.selector(svg);
  return gsap.timeline({ paused: true })
    .to(q('.ic-rec'), { keyframes: { scale: [1, 1.6, 1, 1.6, 1], opacity: [1, 0.4, 1, 0.4, 1] }, duration: 1.2, ease: 'power2.inOut', transformOrigin: '50% 50%' }, 0);
}

let g: gsap.Context | undefined;
let ac: AbortController | undefined;
let io: IntersectionObserver | undefined;
let timer = 0;

export function mount(root: HTMLElement, ctx: { reduced: boolean; paused: boolean; speed: number; trigger: string; variant: string }) {
  const btn = root.querySelector<HTMLButtonElement>('.ico')!;
  const engine = ctx.variant === 'gsap' ? 'gsap' : 'css';
  btn.dataset.engine = engine;
  let timelines: gsap.core.Timeline[] = [];
  if (engine === 'gsap') g = gsap.context(() => { timelines = [...btn.querySelectorAll('svg')].map(build); }, root);

  // One shot. CSS: re-add .is-on to restart the animation. GSAP: restart the timeline.
  const play = () => {
    if (ctx.reduced) return;
    if (engine === 'gsap') return timelines.forEach((t) => t.restart());
    btn.classList.remove('is-on');
    void btn.offsetWidth;
    btn.classList.add('is-on');
  };

  ac = new AbortController();
  const { signal } = ac;
  if (ctx.trigger === 'hover') {
    for (const type of ['pointerenter', 'focus']) btn.addEventListener(type, play, { signal });
  } else if (ctx.trigger === 'loop') {
    play();
    timer = window.setInterval(() => { if (!ctx.paused) play(); }, 2200 / ctx.speed);
  } else if (ctx.trigger === 'in-view') {
    io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) play(); }, { threshold: 0.6 });
    io.observe(btn);
  }
  btn.addEventListener('click', play, { signal });
}

export function unmount() {
  clearInterval(timer);
  io?.disconnect();
  ac?.abort();
  g?.revert();
}
