import { runtime } from './runtime';
import { motionIndexLink } from './paths';

/**
 * Motion credits ("uses ANIM-xxx") system adapted from Motion Index.
 * Turning on "Toggle motion credits" in the ⌘K palette pins a tag on every [data-uses] element,
 * linking to that animation in the Motion Index catalogue. Off by default; there is no hover tag,
 * because a tag popping up over hovered text read as a glitch.
 */
export function initMotionCredits() {
  const layer = document.createElement('div');
  layer.className = 'uses-layer';
  document.body.append(layer);

  const makeChip = (el: HTMLElement, animId: string) => {
    const a = document.createElement('a');
    a.className = 'uses-chip is-pinned';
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
    const frag = document.createDocumentFragment();
    for (const el of document.querySelectorAll<HTMLElement>('[data-uses]')) {
      const id = el.dataset.uses;
      if (!id) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      frag.append(makeChip(el, id));
    }
    layer.append(frag);
  };

  let raf = 0;
  window.addEventListener('resize', () => {
    if (!runtime.credits) return;
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      renderAll();
    });
  }, { passive: true });
  runtime.on('credits', renderAll);

  if (runtime.credits) {
    requestAnimationFrame(renderAll);
    document.fonts?.ready.then(renderAll);
  }
}
