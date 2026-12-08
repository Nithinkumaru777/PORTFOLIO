import gsap from 'gsap';
import { runtime } from '../lib/runtime';

interface LabDemoModule {
  mount(root: HTMLElement, ctx: LabContext): void | Promise<void>;
  unmount(): void;
}

interface LabContext {
  readonly reduced: boolean;
  readonly speed: number;
  readonly paused: boolean;
  readonly trigger: string;
  readonly variant: string;
}

const LOADERS: Record<string, () => Promise<[string, string, LabDemoModule]>> = {
  '028-split-flap-board': () =>
    Promise.all([
      import('../lab/028-split-flap-board/demo.html?raw').then((m) => m.default),
      import('../lab/028-split-flap-board/demo.css?raw').then((m) => m.default),
      import('../lab/028-split-flap-board/demo'),
    ]),
  '031-path-draw-scroll': () =>
    Promise.all([
      import('../lab/031-path-draw-scroll/demo.html?raw').then((m) => m.default),
      import('../lab/031-path-draw-scroll/demo.css?raw').then((m) => m.default),
      import('../lab/031-path-draw-scroll/demo'),
    ]),
  '060-elastic-string': () =>
    Promise.all([
      import('../lab/060-elastic-string/demo.html?raw').then((m) => m.default),
      import('../lab/060-elastic-string/demo.css?raw').then((m) => m.default),
      import('../lab/060-elastic-string/demo'),
    ]),
  '215-three-hero-object': () =>
    Promise.all([
      import('../lab/215-three-hero-object/demo.html?raw').then((m) => m.default),
      import('../lab/215-three-hero-object/demo.css?raw').then((m) => m.default),
      import('../lab/215-three-hero-object/demo'),
    ]),
  '088-card-flip-3d': () =>
    Promise.all([
      import('../lab/088-card-flip-3d/demo.html?raw').then((m) => m.default),
      import('../lab/088-card-flip-3d/demo.css?raw').then((m) => m.default),
      import('../lab/088-card-flip-3d/demo'),
    ]),
  '229-radar-chart-morph': () =>
    Promise.all([
      import('../lab/229-radar-chart-morph/demo.html?raw').then((m) => m.default),
      import('../lab/229-radar-chart-morph/demo.css?raw').then((m) => m.default),
      import('../lab/229-radar-chart-morph/demo'),
    ]),
};

/** Shadow-DOM stage base styles adapted from Motion Index (src/shell/mi-demo.ts). */
const base = new CSSStyleSheet();
base.replaceSync(`
:host { display: block; position: relative; contain: layout paint; width: 100%; height: 100%; }
*, *::before, *::after { box-sizing: border-box; }
.stage { position: absolute; inset: 0; overflow: hidden; display: grid; place-items: center; container-type: size;
  font: 400 14px/1.45 var(--font-ui); color: var(--ink); -webkit-font-smoothing: antialiased;
  background: radial-gradient(var(--rule-strong) 0.9px, transparent 1px) 0 0 / 16px 16px, var(--paper-2); }
button, input, select, textarea { font: inherit; color: inherit; }
button { background: none; border: 0; padding: 0; cursor: pointer; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
h1, h2, h3, h4, p, ul, ol, figure { margin: 0; padding: 0; }
ul, ol { list-style: none; }
[hidden] { display: none !important; }
:host([data-paused]) *, :host([data-paused]) *::before, :host([data-paused]) *::after { animation-play-state: paused !important; }
:host([data-reduced]) *, :host([data-reduced]) *::before, :host([data-reduced]) *::after {
  animation-duration: 0.01ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }
`);

const live = new Set<MiLabDemo>();
const io = (margin: string, fn: (d: MiLabDemo, on: boolean) => void) =>
  new IntersectionObserver((es) => es.forEach((e) => fn(e.target as MiLabDemo, e.isIntersecting)), { rootMargin: margin });

const nearIO = io('30% 0px', (d, on) => on && d.mountDemo());
const visIO = io('0px', (d, on) => d.setVisible(on));

runtime.on('reduced', () => live.forEach((d) => d.mounted && d.replay()));
runtime.on('paused', () => live.forEach((d) => d.sync()));
runtime.on('speed', () => live.forEach((d) => d.sync()));
runtime.on('theme', () => live.forEach((d) => {
  // Re-mount Three.js specimen on theme change so material colours refresh cleanly.
  if (d.mounted && d.slug === '215-three-hero-object') d.replay();
}));

function tweensIn(root: ShadowRoot): gsap.core.Animation[] {
  return gsap.globalTimeline.getChildren(false, true, true).filter((a) => {
    const tweens = a instanceof gsap.core.Timeline ? a.getChildren(true, true, false) : [a];
    return tweens.some((t) => (t as gsap.core.Tween).targets?.().some((el: unknown) => el instanceof Node && el.getRootNode() === root));
  });
}

export class MiLabDemo extends HTMLElement {
  slug = '';
  visible = false;
  mounted = false;
  readonly ctx: LabContext;
  private mod?: LabDemoModule;
  private token = 0;
  private held = new Set<gsap.core.Animation | Animation>();

  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).adoptedStyleSheets = [base];
    const self = this;
    this.ctx = {
      get reduced() { return runtime.reduced; },
      get speed() { return runtime.speed; },
      get paused() { return runtime.paused || !self.visible; },
      get trigger() { return 'load'; },
      get variant() { return ''; },
    };
  }

  connectedCallback() {
    this.slug = this.getAttribute('slug') ?? '';
    live.add(this);
    nearIO.observe(this);
    visIO.observe(this);
    this.sync();
  }

  disconnectedCallback() {
    live.delete(this);
    nearIO.unobserve(this);
    visIO.unobserve(this);
    this.unmountDemo();
  }

  async mountDemo() {
    if (this.mounted) return;
    const loader = LOADERS[this.slug];
    if (!loader) return;
    const t = ++this.token;
    const [html, css, mod] = await loader();
    if (t !== this.token || !this.isConnected || this.mounted) return;
    this.shadowRoot!.innerHTML = `<style>${css}</style><div class="stage">${html}</div>`;
    this.mod = mod;
    this.mounted = true;
    this.sync();
    try {
      await mod.mount(this.shadowRoot!.querySelector<HTMLElement>('.stage')!, this.ctx);
    } catch (err) {
      console.error(`[lab:${this.slug}] mount failed`, err);
    }
  }

  unmountDemo() {
    this.token++;
    if (!this.mounted) return;
    try { this.mod?.unmount(); } catch (err) { console.error(`[lab:${this.slug}] unmount failed`, err); }
    this.held.clear();
    this.shadowRoot!.innerHTML = '';
    this.mounted = false;
  }

  async replay() {
    this.unmountDemo();
    await this.mountDemo();
  }

  setVisible(on: boolean) {
    this.visible = on;
    this.sync();
  }

  sync() {
    const paused = this.ctx.paused;
    this.toggleAttribute('data-paused', paused);
    this.toggleAttribute('data-reduced', runtime.reduced);
    this.style.setProperty('--speed', String(this.ctx.speed));
    if (!this.mounted) return;
    const root = this.shadowRoot!;
    if (paused) {
      root.getAnimations().forEach((a) => {
        if (a.playState === 'running') { a.pause(); this.held.add(a); }
      });
      if (!runtime.paused) {
        tweensIn(root).forEach((t) => {
          if (!t.paused()) { t.pause(); this.held.add(t); }
        });
      }
    } else {
      this.held.forEach((a) => ('playState' in a ? a.playState === 'paused' && a.play() : a.resume()));
      this.held.clear();
    }
    root.getAnimations().forEach((a) => {
      if (!(a instanceof CSSAnimation)) a.updatePlaybackRate(this.ctx.speed);
    });
  }
}

customElements.define('mi-lab-demo', MiLabDemo);
