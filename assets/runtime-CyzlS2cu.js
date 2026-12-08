var e=`import gsap from 'gsap';

/**
 * Global motion & UI state: speed, pause-all, reduce-motion, theme, motion-credits.
 * Adapted from Motion Index (src/lib/runtime.ts). Choices persist in localStorage wrapped in try/catch.
 */
type Key = 'speed' | 'paused' | 'reduced' | 'theme' | 'credits';
const bus = new EventTarget();
const store = {
  get(k: string) { try { return localStorage.getItem('nk:' + k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem('nk:' + k, v); } catch { /* private mode */ } },
};
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

const savedSpeed = Number(store.get('speed'));
const initialSpeed = [0.25, 0.5, 1, 2].includes(savedSpeed) ? savedSpeed : 1;

export const runtime = {
  speed: initialSpeed,
  paused: store.get('paused') === '1',
  /** Site switch. \`null\` = follow the OS setting. */
  reduceSwitch: store.get('reduced') === null ? null : store.get('reduced') === '1',
  credits: store.get('credits') === '1',
  get reduced(): boolean { return this.reduceSwitch ?? mq.matches; },
  get theme(): 'light' | 'dark' { return root.dataset.theme === 'dark' ? 'dark' : 'light'; },

  setSpeed(v: number) {
    this.speed = v;
    store.set('speed', String(v));
    gsap.globalTimeline.timeScale(v);
    root.style.setProperty('--speed', String(v));
    emit('speed');
  },
  setPaused(v: boolean) {
    this.paused = v;
    store.set('paused', v ? '1' : '0');
    v ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume();
    root.toggleAttribute('data-paused', v);
    emit('paused');
  },
  setReduced(v: boolean) {
    this.reduceSwitch = v;
    store.set('reduced', v ? '1' : '0');
    root.toggleAttribute('data-reduced', v);
    emit('reduced');
  },
  setCredits(v: boolean) {
    this.credits = v;
    store.set('credits', v ? '1' : '0');
    root.toggleAttribute('data-credits', v);
    emit('credits');
  },
  setTheme(t: 'light' | 'dark') {
    root.dataset.theme = t;
    store.set('theme', t);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#14120e' : '#f4efe6');
    emit('theme');
  },
  on(k: Key, fn: () => void) { bus.addEventListener(k, fn); return () => bus.removeEventListener(k, fn); },
};

function emit(k: Key) { bus.dispatchEvent(new Event(k)); }

root.toggleAttribute('data-reduced', runtime.reduced);
root.toggleAttribute('data-paused', runtime.paused);
root.toggleAttribute('data-credits', runtime.credits);
root.style.setProperty('--speed', String(runtime.speed));
gsap.globalTimeline.timeScale(runtime.speed);
if (runtime.paused) gsap.globalTimeline.pause();

mq.addEventListener('change', () => {
  if (runtime.reduceSwitch === null) {
    root.toggleAttribute('data-reduced', mq.matches);
    emit('reduced');
  }
});
`;export{e as default};