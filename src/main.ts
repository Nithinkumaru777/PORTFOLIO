import './lib/runtime';
import './shell/mi-topbar';
import './shell/mi-lab-demo';
import { initPaletteShortcut } from './shell/mi-palette';
import { initSourceTriggers } from './shell/mi-source';
import { initMotionCredits } from './lib/credits';
import { initSmoothScroll } from './lib/smooth';
import { initSoloMode } from './sections/solo';
import { initHero } from './sections/hero';
import { initWork } from './sections/work';
import { initProcess } from './sections/process';
import { initSkills } from './sections/skills';
import { initTimeline } from './sections/timeline';
import { initTestimonials } from './sections/testimonials';
import { initContact } from './sections/contact';
import { initFooter } from './sections/footer';
import { initCaseStudy } from './sections/case-study';
import { initByteBuddy } from './shell/byte-buddy';
import { runtime } from './lib/runtime';

async function openPlayOverlay() {
  const { mountByteGame } = await import('./game/mount');
  if (!new URLSearchParams(location.search).has('play')) {
    const url = new URL(location.href);
    url.searchParams.set('play', '');
    history.pushState(null, '', url.pathname + '?play');
  }
  mountByteGame({ overlay: true });
}

// Solo mode (?solo=<project-slug>): show one project full screen with no furniture.
if (!initSoloMode()) {
  initPaletteShortcut();
  initSourceTriggers();
  initMotionCredits();
  initSmoothScroll();

  const page = document.documentElement.dataset.page;
  if (page === 'play') {
    const stage = document.getElementById('play-root');
    if (stage) {
      import('./game/mount').then(({ mountByteGame }) => {
        mountByteGame({ container: stage, overlay: false });
      });
    }
  } else if (page === 'home') {
    initHero();
    initWork();
    initServicesIcons();
    initProcess();
    initSkills();
    initTimeline();
    initFunPreviews();
    initTestimonials();
    initContact();
    initFooter();
    initByteBuddy();

    // ?play opens BYTE: ONE SHOT full screen over the home page (lazy-loaded)
    if (new URLSearchParams(location.search).has('play')) {
      void openPlayOverlay();
    }

    document.querySelectorAll<HTMLElement>('[data-open-play]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        void openPlayOverlay();
      });
    });
  } else if (page === 'case-study') {
    initCaseStudy();
    initFooter();
  } else {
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
