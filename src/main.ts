import './lib/runtime';
import './shell/mi-topbar';
import { initPaletteShortcut } from './shell/mi-palette';
import { initMotionCredits } from './lib/credits';
import { initSmoothScroll } from './lib/smooth';
import { initSoloMode } from './sections/solo';
import { initHero } from './sections/hero';
import { initWork } from './sections/work';
import { initProcess } from './sections/process';
import { initSkills } from './sections/skills';
import { initTestimonials } from './sections/testimonials';
import { initContact } from './sections/contact';
import { initFooter } from './sections/footer';
import { initFilm } from './sections/film';
import { initBuddy } from './shell/buddy';
import { initSky } from './shell/sky';
import { initScrollByte } from './shell/scroll-byte';
import { initPixelCursor } from './shell/pixel-cursor';
import { initMotionPrompt } from './shell/motion-prompt';
import { runtime } from './lib/runtime';

async function openPlayOverlay(param: 'oneshot' | 'play' = 'oneshot') {
  if (document.querySelector('.play-overlay')) return;
  const { mountByteGame } = await import('./game/mount');
  const qs = new URLSearchParams(location.search);
  if (!qs.has('play') && !qs.has('oneshot')) {
    const url = new URL(location.href);
    history.pushState(null, '', `${url.pathname}?${param}`);
  }
  mountByteGame({ overlay: true });
}

// Solo mode (?solo=<project-slug>): show one project full screen with no furniture.
if (!initSoloMode()) {
  initPaletteShortcut();
  initMotionCredits();
  initSmoothScroll();

  const page = document.documentElement.dataset.page;
  // Byte, the sky and the scroll walker everywhere except the game and the 3D view, which bring their own scenery.
  if (page !== 'play' && page !== 'universe') {
    initSky();
    initBuddy();
    initScrollByte();
  }
  if (page !== 'play') initPixelCursor();
  initMotionPrompt();
  if (page === 'play') {
    const stage = document.getElementById('play-root');
    if (stage) {
      import('./game/mount').then(({ mountByteGame }) => {
        mountByteGame({ container: stage, overlay: false });
      });
    }
  } else if (page === 'universe') {
    const uniRoot = document.getElementById('universe-root');
    if (uniRoot) {
      import('./space/universe').then(({ mountUniverse }) => {
        mountUniverse(uniRoot);
      });
    }
  } else if (page === 'home') {
    initHero();
    initWork();
    initServicesIcons();
    initProcess();
    initSkills();
    initFunPreviews();
    initTestimonials();
    initContact();
    initFooter();

    // ?oneshot or ?play opens BYTE: ONE SHOT full screen over the home page (lazy-loaded)
    const qs = new URLSearchParams(location.search);
    if (qs.has('oneshot') || qs.has('play')) {
      void openPlayOverlay(qs.has('oneshot') ? 'oneshot' : 'play');
    }

    document.querySelectorAll<HTMLElement>('[data-open-play]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        void openPlayOverlay('oneshot');
      });
    });
  } else {
    if (page === 'case-study') initFilm();
    initFooter();
  }
}

/** Auto-plays the looping game preview clip in "Things I make for fun" when in view, pausing off-screen or under reduced motion. */
function initFunPreviews() {
  const vids = document.querySelectorAll<HTMLVideoElement>('.fun-card video');
  if (!vids.length) return;
  const sync = (v: HTMLVideoElement, visible: boolean) => {
    if (visible && !runtime.reduced && !runtime.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        v.dataset.vis = String(e.isIntersecting);
        sync(v, e.isIntersecting);
      }
    },
    { threshold: 0.2 }
  );
  vids.forEach((v) => io.observe(v));
  runtime.on('paused', () => vids.forEach((v) => sync(v, v.dataset.vis === 'true')));
  runtime.on('reduced', () => vids.forEach((v) => sync(v, v.dataset.vis === 'true')));
}

/** Triggers Motion Index Category L icon animations (ANIM-203, 201, 213, 178, 179) on card hover/focus. */
function initServicesIcons() {
  document.querySelectorAll<HTMLElement>('.svc-card').forEach((card) => {
    const ico = card.querySelector<HTMLElement>('.svc-ico');
    if (!ico) return;
    const play = () => {
      ico.classList.remove('is-on');
      void ico.offsetWidth;
      ico.classList.add('is-on');
    };
    card.addEventListener('pointerenter', play);
    card.addEventListener('focusin', play);
  });
}
