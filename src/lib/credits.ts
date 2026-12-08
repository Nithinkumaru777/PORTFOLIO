import { runtime } from './runtime';
import { motionIndexLink } from './paths';

/**
 * Motion credits ("uses ANIM-xxx") system adapted from Motion Index.
 * - Hovering or focusing any [data-uses] element for 500ms reveals a clickable ink tag
 *   linking to that animation in the Motion Index catalogue.
 * - Turning on "Show motion credits" in the top bar shows all tags at once.
 */
export function initMotionCredits() {
  const layer = document.createElement('div');
  layer.className = 'uses-layer';
  document.body.append(layer);

  let hoverTimer = 0;
  let activeHoverEl: HTMLElement | null = null;
  let hoverChip: HTMLAnchorElement | null = null;

  const makeChip = (el: HTMLElement, animId: string, pinned: boolean) => {
    const a = document.createElement('a');
    a.className = pinned ? 'uses-chip is-pinned' : 'uses-chip is-hover';
    a.href = motionIndexLink(animId);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = `uses ${animId}`;
    a.dataset.anim = animId;
    const r = el.getBoundingClientRect();
    const top = Math.max(60, Math.min(window.innerHeight - 28, r.top + window.scrollY - 12));
    const left = Math.max(8, Math.min(document.documentElement.clientWidth - 118, r.left + window.scrollX + 6));
    a.style.top = `${top}px`;
    a.style.left = `${left}px`;
    return a;
  };

  const renderAll = () => {
    layer.innerHTML = '';
    if (!runtime.credits) return;
    const nodes = [...document.querySelectorAll<HTMLElement>('[data-uses]')];
    const frag = document.createDocumentFragment();
    for (const el of nodes) {
      const id = el.dataset.uses;
      if (!id) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      frag.append(makeChip(el, id, true));
    }
    layer.append(frag);
  };

  const clearHover = () => {
    clearTimeout(hoverTimer);
    activeHoverEl = null;
    hoverChip?.remove();
    hoverChip = null;
  };

  const showHover = (el: HTMLElement) => {
    if (runtime.credits) return;
    const id = el.dataset.uses;
    if (!id) return;
    if (activeHoverEl === el) return;
    clearHover();
    activeHoverEl = el;
    hoverTimer = window.setTimeout(() => {
      if (!activeHoverEl || runtime.credits) return;
      hoverChip = makeChip(activeHoverEl, id, false);
      layer.append(hoverChip);
    }, 500);
  };

  document.addEventListener('pointerover', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-uses]');
    if (target) showHover(target);
    else if (!(e.target as HTMLElement | null)?.closest('.uses-chip')) clearHover();
  });

  document.addEventListener('focusin', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-uses]');
    if (target) showHover(target);
  });

  document.addEventListener('focusout', (e) => {
    const next = e.relatedTarget as HTMLElement | null;
    if (!next?.closest('.uses-chip')) clearHover();
  });

  let raf = 0;
  const reposition = () => {
    if (!runtime.credits) return;
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      renderAll();
    });
  };

  window.addEventListener('resize', reposition, { passive: true });
  runtime.on('credits', () => {
    clearHover();
    renderAll();
  });

  if (runtime.credits) {
    requestAnimationFrame(renderAll);
    document.fonts?.ready.then(renderAll);
  }
}
