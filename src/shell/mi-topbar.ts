import { runtime } from '../lib/runtime';
import { rel } from '../lib/paths';
import { ICON } from './icons';
import { openPalette } from './mi-palette';

const SPEEDS = [0.25, 0.5, 1, 2];

/**
 * Top bar adapted from Motion Index (src/shell/mi-topbar.ts).
 * Uses ANIM-076 (speed indicator), ANIM-061 (press scale), ANIM-071 (switches), ANIM-140 (theme circular reveal).
 */
class MiTopbar extends HTMLElement {
  connectedCallback() {
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    const isHome = document.documentElement.dataset.page === 'home';
    const homeHref = isHome ? '#top' : rel('');
    const workHref = isHome ? '#work' : rel('#work');
    const labHref = isHome ? '#lab' : rel('#lab');
    const contactHref = isHome ? '#contact' : rel('#contact');
    const universeHref = rel('universe/');
    const progHref = rel('progression/');
    const playHref = rel('play/');
    const nowHref = rel('now/');

    this.setAttribute('role', 'banner');
    this.innerHTML = `
      <a class="brand" href="${homeHref}" title="Home">
        <svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="8" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/><circle cx="13" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="1" opacity=".7"/><circle cx="18" cy="13" r="6.5" fill="var(--accent)"/></svg>
        <b>Nithin Kumar U</b><span class="mono">Bengaluru</span>
      </a>
      <nav class="tb-nav" aria-label="Primary">
        <a href="${universeHref}" ${document.documentElement.dataset.page === 'universe' ? 'aria-current="page"' : ''}>Universe</a>
        <a href="${progHref}" ${document.documentElement.dataset.page === 'progression' ? 'aria-current="page"' : ''}>Progression</a>
        <a href="${workHref}">Work</a>
        <a href="${playHref}" ${document.documentElement.dataset.page === 'play' ? 'aria-current="page"' : ''}>Play</a>
        <a href="${nowHref}" ${document.documentElement.dataset.page === 'now' ? 'aria-current="page"' : ''}>Now</a>
        <a href="${contactHref}">Contact</a>
      </nav>
      <button class="tb-btn tb-search" type="button" aria-label="Jump to section or project" aria-keyshortcuts="Control+K Meta+K">${ICON.search}<span>Jump to…</span><kbd>${mac ? '⌘' : 'Ctrl'} K</kbd></button>
      <button class="switch credits-sw" type="button" role="switch" aria-checked="${runtime.credits}" aria-label="Show motion credits" data-uses="ANIM-071"><i></i><span class="mono">Show motion credits</span></button>
      <div class="seg" role="group" aria-label="Global animation speed" data-uses="ANIM-076"><i></i>${SPEEDS.map((s) => `<button type="button" data-speed="${s}" aria-pressed="${s === runtime.speed}" aria-label="Speed ${s} times">${s}×</button>`).join('')}</div>
      <button class="tb-btn pause-btn" type="button" aria-label="Pause all animations" aria-pressed="${runtime.paused}" data-uses="ANIM-061">${runtime.paused ? ICON.play : ICON.pause}<span class="lbl">${runtime.paused ? 'Resume all' : 'Pause all'}</span></button>
      <button class="switch reduce-sw" type="button" role="switch" aria-checked="${runtime.reduced}" aria-label="Reduce motion" data-uses="ANIM-071"><i></i><span class="mono">Reduce motion</span></button>
      <button class="tb-btn theme-btn" type="button" aria-label="Switch colour theme" data-uses="ANIM-140">${ICON.theme}</button>`;

    this.querySelector('.tb-search')!.addEventListener('click', openPalette);

    const seg = this.querySelector<HTMLElement>('.seg')!;
    const moveInd = () => {
      const on = seg.querySelector<HTMLElement>('[aria-pressed="true"]');
      const ind = seg.querySelector<HTMLElement>('i');
      if (!on || !ind) return;
      ind.style.translate = `${on.offsetLeft}px 0`;
      ind.style.width = `${on.offsetWidth + 1}px`;
    };
    seg.addEventListener('click', (ev) => {
      const b = (ev.target as HTMLElement).closest<HTMLElement>('[data-speed]');
      if (!b) return;
      seg.querySelectorAll('[data-speed]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      runtime.setSpeed(Number(b.dataset.speed));
      moveInd();
    });
    requestAnimationFrame(moveInd);
    document.fonts?.ready.then(moveInd);
    window.addEventListener('resize', moveInd, { passive: true });

    const pause = this.querySelector<HTMLElement>('.pause-btn')!;
    pause.addEventListener('click', () => {
      runtime.setPaused(!runtime.paused);
      pause.setAttribute('aria-pressed', String(runtime.paused));
      pause.innerHTML = `${runtime.paused ? ICON.play : ICON.pause}<span class="lbl">${runtime.paused ? 'Resume all' : 'Pause all'}</span>`;
    });

    const reduceSw = this.querySelector<HTMLElement>('.reduce-sw')!;
    reduceSw.addEventListener('click', () => runtime.setReduced(!runtime.reduced));
    runtime.on('reduced', () => reduceSw.setAttribute('aria-checked', String(runtime.reduced)));

    const creditsSw = this.querySelector<HTMLElement>('.credits-sw')!;
    creditsSw.addEventListener('click', () => runtime.setCredits(!runtime.credits));
    runtime.on('credits', () => creditsSw.setAttribute('aria-checked', String(runtime.credits)));

    // Theme switch with circular clip-path reveal (ANIM-140)
    this.querySelector('.theme-btn')!.addEventListener('click', (ev) => {
      const next = runtime.theme === 'dark' ? 'light' : 'dark';
      const { clientX: x, clientY: y } = ev as MouseEvent;
      const root = document.documentElement;
      if (!document.startViewTransition || runtime.reduced) return runtime.setTheme(next);
      const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      const cx = x || r.left + r.width / 2;
      const cy = y || r.top + r.height / 2;
      root.style.setProperty('--vt-x', `${cx}px`);
      root.style.setProperty('--vt-y', `${cy}px`);
      root.style.setProperty('--vt-r', `${Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy))}px`);
      root.classList.add('vt-theme');
      document.startViewTransition(() => runtime.setTheme(next)).finished.finally(() => root.classList.remove('vt-theme'));
    });
  }
}

customElements.define('mi-topbar', MiTopbar);
