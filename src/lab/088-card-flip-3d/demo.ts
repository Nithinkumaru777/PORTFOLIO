let ac: AbortController | undefined;

export function mount(root: HTMLElement, ctx: { trigger: string }) {
  const card = root.querySelector<HTMLButtonElement>('.cf3-card')!;
  const [front, back] = card.querySelectorAll<HTMLElement>('.cf3-face');
  card.classList.toggle('is-hover', ctx.trigger === 'hover');
  ac = new AbortController();
  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') !== 'true';
    card.setAttribute('aria-pressed', String(flipped));
    front.inert = flipped; back.inert = !flipped;     // only the visible face is exposed
  }, { signal: ac.signal });
}

export function unmount() {
  ac?.abort();
}
