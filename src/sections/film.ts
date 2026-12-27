import { runtime } from '../lib/runtime';

/**
 * The film on top of a case study (`film` in content.ts). It plays without sound while it is in view and
 * stops when it is not. Visitors who asked for less motion, paused all animations or save data get the
 * still picture and start it themselves; the button always works.
 */
export function initFilm() {
  const figure = document.querySelector<HTMLElement>('.cs-cover.is-film');
  const video = figure?.querySelector('video');
  const button = figure?.querySelector<HTMLButtonElement>('.cs-film-btn');
  if (!figure || !video || !button) return;

  const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  const allowed = () => !runtime.reduced && !runtime.paused && !saveData;
  let wanted = allowed();
  let inView = false;

  const sync = () => {
    if (wanted && inView) video.play().catch(() => { /* the browser blocked autoplay: the button remains */ });
    else video.pause();
  };
  const show = () => {
    const playing = !video.paused;
    button.textContent = playing ? 'Pause film' : 'Play film';
    // Once it has started, the last frame stays when paused instead of jumping back to the still.
    if (playing) figure.classList.add('is-playing');
  };
  video.addEventListener('playing', show);
  video.addEventListener('pause', show);

  button.addEventListener('click', () => {
    wanted = video.paused;
    sync();
  });
  const follow = () => {
    wanted = allowed();
    sync();
  };
  runtime.on('paused', follow);
  runtime.on('reduced', follow);

  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { threshold: 0.25 }
  ).observe(figure);
}
