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

// Solo mode (?solo=<project-slug>): show one project full screen with no furniture.
if (!initSoloMode()) {
  initPaletteShortcut();
  initSourceTriggers();
  initMotionCredits();
  initSmoothScroll();

  const page = document.documentElement.dataset.page;
  if (page === 'home') {
    initHero();
    initWork();
    initServicesIcons();
    initProcess();
    initSkills();
    initTimeline();
    initTestimonials();
    initContact();
    initFooter();
    initByteBuddy();
  } else if (page === 'case-study') {
    initCaseStudy();
    initFooter();
  } else {
    initFooter();
  }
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
