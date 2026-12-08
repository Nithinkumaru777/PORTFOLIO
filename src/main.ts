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
  } else if (page === 'universe') {
    const uniRoot = document.getElementById('universe-root');
    if (uniRoot) {
      import('./space/universe').then(({ mountUniverse }) => {
        mountUniverse(uniRoot);
      });
    }
  } else if (page === 'home') {
    initHero();
    initShowcaseStage();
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

    // "or browse the portfolio →" smoothly scrolls to Selected Work
    document.querySelector<HTMLElement>('[data-browse-portfolio]')?.addEventListener('click', () => {
      document.getElementById('work')?.scrollIntoView({ behavior: runtime.reduced ? 'auto' : 'smooth' });
    });
  } else if (page === 'case-study') {
    initCaseStudy();
    initFooter();
  } else {
    initFooter();
  }
}

/** Lazy-mounts the interactive 3D showcase canvas on the split hero when visible. */
function initShowcaseStage() {
  const canvas = document.querySelector<HTMLCanvasElement>('.sc-canvas');
  if (!canvas) return;
  const nowTitle = document.querySelector<HTMLElement>('[data-sc="title"]');
  const nowSub = document.querySelector<HTMLElement>('[data-sc="sub"]');
  const nowLink = document.querySelector<HTMLAnchorElement>('[data-sc="link"]');
  const switcherBtns = [...document.querySelectorAll<HTMLButtonElement>('.sc-switch-btn')];
  const tourBtn = document.querySelector<HTMLButtonElement>('.sc-tour-btn');
  const skipBtn = document.querySelector<HTMLButtonElement>('.sc-skip-btn');

  let mounted = false;
  const mount = () => {
    if (mounted) return;
    mounted = true;
    import('./space/showcase')
      .then(({ mountShowcase3D }) => {
        const ctrl = mountShowcase3D({
          canvas,
          onSceneChange: (sc, idx) => {
            if (nowTitle) nowTitle.textContent = sc.label;
            if (nowSub) nowSub.textContent = sc.subtitle;
            if (nowLink) nowLink.href = `./universe/${sc.universeHash}`;
            switcherBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
          },
        });

        switcherBtns.forEach((b, i) => {
          b.addEventListener('click', () => ctrl.setScene(i));
        });

        let tourOn = true;
        tourBtn?.addEventListener('click', () => {
          tourOn = !tourOn;
          ctrl.setAutoTour(tourOn);
          tourBtn.setAttribute('aria-pressed', String(tourOn));
          tourBtn.textContent = tourOn ? 'Auto tour: ON' : 'Auto tour: OFF';
        });

        skipBtn?.addEventListener('click', () => {
          document.getElementById('work')?.scrollIntoView({ behavior: runtime.reduced ? 'auto' : 'smooth' });
        });
      })
      .catch(() => {});
  };

  // Defer WebGL init slightly so LCP stays instant
  if ('requestIdleCallback' in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(mount, { timeout: 600 });
  } else {
    setTimeout(mount, 120);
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
