var e=`import { runtime } from '../lib/runtime';

/**
 * Selected work project grid with hover video previews (ANIM-241, prefix \`pgv-\`)
 * and cross-document view transition tagging (ANIM-134, prefix \`xd-\`).
 */
export function initWork() {
  const grid = document.querySelector<HTMLElement>('.pgv-grid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll<HTMLElement>('.pgv-card')];
  const isTouch = matchMedia('(hover: none)').matches;

  const syncRates = () => {
    cards.forEach((card) => {
      const video = card.querySelector<HTMLVideoElement>('video');
      if (!video) return;
      video.playbackRate = runtime.speed;
      if (runtime.paused || runtime.reduced) {
        video.pause();
        card.classList.remove('is-playing');
      }
    });
  };

  const playCard = (card: HTMLElement) => {
    if (runtime.reduced || runtime.paused) return;
    const video = card.querySelector<HTMLVideoElement>('video');
    if (!video) return;
    video.playbackRate = runtime.speed;
    video.play().then(() => card.classList.add('is-playing')).catch(() => {});
  };

  const stopCard = (card: HTMLElement) => {
    const video = card.querySelector<HTMLVideoElement>('video');
    card.classList.remove('is-playing');
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  cards.forEach((card) => {
    const link = card.querySelector<HTMLAnchorElement>('.pgv-link');
    if (!link) return;

    // Hover & keyboard focus play preview on pointer devices
    link.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') playCard(card);
    });
    link.addEventListener('focus', () => playCard(card));
    link.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'touch') stopCard(card);
    });
    link.addEventListener('blur', () => stopCard(card));

    // Tag clicked card for cross-document View Transition (ANIM-134)
    link.addEventListener('click', () => {
      cards.forEach((c) => {
        c.querySelector('.pgv-media')?.classList.remove('xd-cover');
        c.querySelector('.pgv-title')?.classList.remove('xd-title');
      });
      card.querySelector('.pgv-media')?.classList.add('xd-cover');
      card.querySelector('.pgv-title')?.classList.add('xd-title');
    });
  });

  // Autoplay in view on touch screens, pause off-screen everywhere
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        if (entry.isIntersecting && isTouch) playCard(card);
        else if (!entry.isIntersecting) stopCard(card);
      }
    },
    { threshold: 0.55 }
  );
  cards.forEach((c) => io.observe(c));

  runtime.on('speed', syncRates);
  runtime.on('paused', syncRates);
  runtime.on('reduced', syncRates);
}
`;export{e as default};