import { prepareSky } from './sky';
import { runtime } from '../lib/runtime';
import { rel } from '../lib/paths';
import { ICON } from './icons';
import { openPalette } from './mi-palette';

/**
 * Top bar adapted from Motion Index (src/shell/mi-topbar.ts).
 * Only navigation, search, theme and the hire button live here; speed, pause,
 * reduce motion and motion credits are commands in the ⌘K palette.
 * Uses ANIM-061 (press scale) and ANIM-140 (theme circular reveal).
 */
class MiTopbar extends HTMLElement {
  connectedCallback() {
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    const page = document.documentElement.dataset.page;
    const isHome = page === 'home';
    const home = (hash: string) => (isHome ? hash : rel(hash));

    this.setAttribute('role', 'banner');
    this.innerHTML = `
      <a class="brand" href="${home('#top')}" title="Home">
        <svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="8" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/><circle cx="13" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="1" opacity=".7"/><circle cx="18" cy="13" r="6.5" fill="var(--accent)"/></svg>
        <b>Nithin Kumar U</b><span class="mono">Bengaluru</span>
      </a>
      <nav class="tb-nav" aria-label="Primary">
        <a href="${home('#work')}">Work</a>
        <a href="${home('#about')}">About</a>
        <a href="${rel('universe/')}" ${page === 'universe' ? 'aria-current="page"' : ''}>3D view</a>
        <a href="${rel('play/')}" ${page === 'play' ? 'aria-current="page"' : ''}>Play</a>
      </nav>
      <button class="tb-btn tb-search" type="button" aria-label="Jump to a section, project or setting" aria-keyshortcuts="Control+K Meta+K">${ICON.search}<span>Jump to…</span><kbd>${mac ? '⌘' : 'Ctrl'} K</kbd></button>
      <button class="tb-btn theme-btn" type="button" aria-label="Switch colour theme" data-uses="ANIM-140">${ICON.theme}</button>
      <a class="cta tb-cta" href="${home('#contact')}" data-uses="ANIM-061">Start a project</a>`;

    this.querySelector('.tb-search')!.addEventListener('click', openPalette);

    // Theme switch with circular clip-path reveal (ANIM-140)
    let switching = false;
    this.querySelector('.theme-btn')!.addEventListener('click', async (ev) => {
      // A second tap while the reveal is running would start a new reveal from a half-finished picture.
      if (switching) return;
      const next = runtime.theme === 'dark' ? 'light' : 'dark';
      const { clientX: x, clientY: y } = ev as MouseEvent;
      const root = document.documentElement;
      if (!document.startViewTransition || runtime.reduced) return runtime.setTheme(next);
      // Read the button's position now: after the await below the event no longer has a currentTarget.
      const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      switching = true;
      // Draw the coming sky first so the reveal never shows an empty or half-built background.
      await prepareSky(next);
      const cx = x || r.left + r.width / 2;
      const cy = y || r.top + r.height / 2;
      root.style.setProperty('--vt-x', `${cx}px`);
      root.style.setProperty('--vt-y', `${cy}px`);
      root.style.setProperty('--vt-r', `${Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy))}px`);
      // vt-theme switches off CSS transitions, so the "after" picture is the finished new theme, not colours midway.
      root.classList.add('vt-theme');
      const vt = document.startViewTransition(() => runtime.setTheme(next));
      vt.finished.finally(() => {
        root.classList.remove('vt-theme');
        switching = false;
      });
    });
  }
}

customElements.define('mi-topbar', MiTopbar);
