/**
 * Process section pinned step story (ANIM-037, prefix `pss-`).
 * The left specimen panel stays pinned while the five numbered steps scroll past.
 */
export function initProcess() {
  const section = document.querySelector<HTMLElement>('.pss');
  if (!section) return;

  const vis = section.querySelector<HTMLElement>('.pss-vis');
  const num = section.querySelector<HTMLElement>('.pss-n');
  const label = section.querySelector<HTMLElement>('.pss-vis-title');
  const deliv = section.querySelector<HTMLElement>('.pss-vis-deliv');
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  if (!vis || !num || !steps.length) return;

  const activate = (el: HTMLElement) => {
    steps.forEach((s) => (s === el ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current')));
    const idx = el.dataset.step ?? '01';
    vis.dataset.on = idx;
    num.textContent = idx;
    if (label) label.textContent = el.dataset.title ?? '';
    if (deliv) deliv.textContent = el.dataset.deliverable ?? '';
  };

  activate(steps[0]);

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) activate(e.target as HTMLElement);
      }
    },
    { rootMargin: '-42% 0px -42% 0px' }
  );
  steps.forEach((s) => io.observe(s));
}
