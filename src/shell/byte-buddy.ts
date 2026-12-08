import gsap from 'gsap';
import { renderByte, portfolioByteTheme, type ByteMood } from '../lib/byte';
import { runtime } from '../lib/runtime';

/**
 * Corner Byte companion adapted from github.com/Nithinkumaru777/Nithinkumaru777 (site/src/buddy.ts).
 * Appears once the hero leaves view, tracks scroll velocity, waves at the contact section,
 * and scrolls back to top when clicked.
 */
export function initByteBuddy() {
  const hero = document.querySelector('.hero');
  const contact = document.querySelector('#contact');
  if (!hero) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'byte-buddy';
  btn.hidden = true;
  btn.setAttribute('aria-label', 'Byte robot companion — back to top');
  btn.setAttribute('title', 'Byte — back to top');
  document.body.append(btn);

  let mood: ByteMood = 'idle';
  let wave = false;
  let shown = false;
  let eyes: SVGGElement | null = null;
  let lastY = window.scrollY;
  let lastT = performance.now();
  let calm = 0;
  let drawn = '';

  const draw = () => {
    const mode = runtime.theme;
    const key = `${mood}-${wave}-${mode}`;
    if (key === drawn) return;
    drawn = key;
    const b = renderByte({ t: portfolioByteTheme(mode), mood, wave, id: 'bd' });
    btn.innerHTML = `<svg viewBox="-80 -145 160 155" aria-hidden="true"><style>${b.css}</style>${b.svg}</svg>`;
    eyes = btn.querySelector('.bd-eyes');
  };

  draw();
  runtime.on('theme', () => { drawn = ''; draw(); });

  new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting;
    if (show === shown) return;
    shown = show;
    if (show) {
      btn.hidden = false;
      if (!runtime.reduced && !runtime.paused) {
        gsap.fromTo(btn, { y: 120, rotation: -16 }, { y: 0, rotation: 0, duration: 0.65, ease: 'back.out(1.8)' });
      }
    } else if (runtime.reduced || runtime.paused) {
      btn.hidden = true;
    } else {
      gsap.to(btn, { y: 120, duration: 0.3, ease: 'power2.in', onComplete: () => { btn.hidden = true; } });
    }
  }).observe(hero);

  if (contact) {
    new IntersectionObserver(([e]) => {
      wave = e.isIntersecting;
      mood = wave ? 'happy' : 'idle';
      draw();
    }, { threshold: 0.35 }).observe(contact);
  }

  window.addEventListener('scroll', () => {
    if (!shown || runtime.paused) return;
    const now = performance.now();
    const v = ((window.scrollY - lastY) / Math.max(16, now - lastT)) * 1000;
    lastY = window.scrollY;
    lastT = now;
    eyes?.setAttribute('transform', `translate(0,${Math.max(-5, Math.min(5, v / 180)).toFixed(1)})`);
    if (!runtime.reduced) {
      gsap.to(btn, { rotation: Math.max(-12, Math.min(12, v / 160)), duration: 0.28, overwrite: 'auto' });
    }
    if (Math.abs(v) > 3000 && !wave) {
      mood = 'excited';
      draw();
    }
    clearTimeout(calm);
    calm = window.setTimeout(() => {
      if (!runtime.reduced) gsap.to(btn, { rotation: 0, duration: 0.55, ease: 'elastic.out(1,0.45)' });
      eyes?.setAttribute('transform', '');
      if (!wave) {
        mood = 'idle';
        draw();
      }
    }, 260);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: runtime.reduced ? 'auto' : 'smooth' });
  });
}
