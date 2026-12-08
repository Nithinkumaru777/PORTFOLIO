/**
 * Case-study scroll story (ANIM-242, prefix `css-`) for /work/<slug>/ pages.
 * Pins the visual frame on the left while chapters scroll past on the right.
 */
export function initCaseStudy() {
  const story = document.querySelector<HTMLElement>('.css-story');
  if (!story) return;

  const frames = [...story.querySelectorAll<HTMLElement>('.css-frame')];
  const steps = [...story.querySelectorAll<HTMLElement>('.css-steps li')];
  const count = story.querySelector<HTMLElement>('.css-count');
  const caption = story.querySelector<HTMLElement>('.css-caption');
  if (!steps.length) return;

  const activate = (at: number) => {
    steps.forEach((s, i) => s.classList.toggle('is-on', i === at));
    frames.forEach((f, i) => f.classList.toggle('is-on', i === at));
    if (count) count.textContent = `${at + 1} / ${steps.length}`;
    if (caption) caption.textContent = steps[at]?.dataset.caption ?? '';
  };

  activate(0);

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const at = steps.indexOf(entry.target as HTMLElement);
        if (at >= 0) activate(at);
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );

  steps.forEach((s) => io.observe(s));
}
