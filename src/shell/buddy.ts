import { BUDDY, PROJECTS } from '../content';
import { renderByte, portfolioByteTheme, type ByteMood } from '../lib/byte';
import { runtime } from '../lib/runtime';
import { rel } from '../lib/paths';
import { answer, type Reply } from './buddy-brain';

/**
 * Byte, the corner companion (the robot from github.com/Nithinkumaru777). Click Byte and it asks what you
 * want to know about Nithin; answers come from buddy-brain.ts (site content only). Byte also follows the
 * cursor, comments on project cards, waves at Contact, dozes off when ignored and likes being petted.
 */

const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)];
const SLEEP_AFTER = 60_000;

let openPanel: (() => void) | null = null;
/** Opens Byte's chat (used by the ⌘K palette). */
export function openBuddy() {
  openPanel?.();
}

export function initBuddy() {
  const isHome = document.documentElement.dataset.page === 'home';
  const root = document.createElement('div');
  root.className = 'buddy';
  root.dataset.state = 'idle';
  root.innerHTML = `
    <p class="bb-bubble" hidden></p>
    <section class="bb-panel" id="bb-panel" role="dialog" aria-label="Ask Byte about Nithin" hidden>
      <header class="bb-head">
        <button type="button" class="bb-mini" aria-label="Pet Byte" title="Pet Byte"></button>
        <div><b>${BUDDY.name}</b><span class="mono">Ask me about Nithin</span></div>
        <button type="button" class="bb-close" aria-label="Close chat">✕</button>
      </header>
      <div class="bb-log" role="log" aria-live="polite" aria-label="Conversation"></div>
      <div class="bb-chips" aria-label="Suggested questions"></div>
      <form class="bb-form">
        <label class="sr" for="bb-in">Your question</label>
        <input id="bb-in" type="text" autocomplete="off" maxlength="200" placeholder="${BUDDY.chat.placeholder}">
        <button type="submit" aria-label="Send question">→</button>
      </form>
      <p class="bb-note mono">${BUDDY.chat.note}</p>
    </section>
    <button type="button" class="bb-btn" aria-expanded="false" aria-controls="bb-panel" aria-label="Ask Byte about Nithin"></button>`;
  document.body.append(root);

  const btn = root.querySelector<HTMLButtonElement>('.bb-btn')!;
  const mini = root.querySelector<HTMLButtonElement>('.bb-mini')!;
  const panel = root.querySelector<HTMLElement>('.bb-panel')!;
  const log = root.querySelector<HTMLElement>('.bb-log')!;
  const chipsEl = root.querySelector<HTMLElement>('.bb-chips')!;
  const form = root.querySelector<HTMLFormElement>('.bb-form')!;
  const input = root.querySelector<HTMLInputElement>('#bb-in')!;
  const bubble = root.querySelector<HTMLElement>('.bb-bubble')!;

  const calm = () => runtime.reduced || runtime.paused;

  // ---- drawing (re-rendered only when mood, wave or theme change) ----
  let mood: ByteMood = 'idle';
  let wave = false;
  let drawn = '';
  let eyes: SVGGElement | null = null;
  const draw = () => {
    const key = `${mood}-${wave}-${runtime.theme}`;
    if (key === drawn) return;
    drawn = key;
    const t = portfolioByteTheme(runtime.theme);
    const big = renderByte({ t, mood, wave, id: 'bd' });
    btn.innerHTML = `<svg viewBox="-80 -145 160 155" aria-hidden="true"><style>${big.css}</style>${big.svg}</svg><span class="bb-z" aria-hidden="true">z</span>`;
    const small = renderByte({ t, mood: 'happy', id: 'bdm' });
    mini.innerHTML = `<svg viewBox="-80 -145 160 155" aria-hidden="true"><style>${small.css}</style>${small.svg}</svg>`;
    eyes = btn.querySelector('.bd-eyes');
  };
  draw();
  runtime.on('theme', () => { drawn = ''; draw(); });

  let moodTimer = 0;
  const setMood = (m: ByteMood, ms = 0, w = wave) => {
    mood = m;
    wave = w;
    draw();
    clearTimeout(moodTimer);
    if (ms) moodTimer = window.setTimeout(() => { mood = 'idle'; wave = nearContact; draw(); }, ms);
  };

  // ---- speech bubble (when the panel is closed) ----
  let bubbleTimer = 0;
  const say = (text: string, ms = 4500) => {
    if (!panel.hidden) return;
    bubble.textContent = text;
    bubble.hidden = false;
    clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => (bubble.hidden = true), ms);
  };
  bubble.addEventListener('click', () => open());

  // ---- chat ----
  const href = (h: string) => (/^https?:/.test(h) ? h : h.startsWith('#') && isHome ? h : rel(h));
  let busy = false;

  const addMsg = (who: 'bot' | 'me', text: string, links: Reply['links'] = []) => {
    const m = document.createElement('div');
    m.className = `bb-msg is-${who}`;
    const p = document.createElement('p');
    p.textContent = text; // visitor text is never parsed as HTML
    m.append(p);
    if (links.length) {
      const row = document.createElement('div');
      row.className = 'bb-links';
      for (const l of links) {
        const a = Object.assign(document.createElement('a'), { textContent: `${l.label} →`, href: href(l.href) });
        if (/^https?:/.test(l.href)) Object.assign(a, { target: '_blank', rel: 'noopener noreferrer' });
        else if (l.href.startsWith('#') && isHome) a.addEventListener('click', () => close(false));
        row.append(a);
      }
      m.append(row);
    }
    log.append(m);
    log.scrollTop = log.scrollHeight;
    return m;
  };

  const setChips = (chips: string[] = []) => {
    chipsEl.replaceChildren(
      ...chips.map((c) => {
        const b = Object.assign(document.createElement('button'), { type: 'button', textContent: c, className: 'bb-chip' });
        b.addEventListener('click', () => ask(c));
        return b;
      })
    );
  };

  /** Byte "thinks" briefly before replying. */
  const reply = (r: Reply) => {
    busy = true;
    setChips();
    setMood('excited');
    const typing = addMsg('bot', '');
    typing.classList.add('is-typing');
    typing.setAttribute('aria-label', 'Byte is typing');
    const delay = calm() ? 120 : Math.min(1100, 420 + r.text.length * 4);
    window.setTimeout(() => {
      typing.remove();
      addMsg('bot', r.text, r.links);
      setChips(r.chips ?? BUDDY.chat.suggestions);
      log.scrollTop = log.scrollHeight; // chips shrink the log, so re-pin to the newest message
      setMood('happy', 1400);
      busy = false;
    }, delay);
  };

  const ask = (q: string) => {
    const text = q.trim().slice(0, 200);
    if (!text || busy) return;
    addMsg('me', text);
    input.value = '';
    reply(answer(text));
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ask(input.value);
  });

  // ---- open / close ----
  const open = () => {
    if (!panel.hidden) return input.focus();
    bubble.hidden = true;
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    wake();
    if (!log.childElementCount) reply({ text: BUDDY.chat.ask, chips: BUDDY.chat.suggestions });
    input.focus();
  };
  const close = (refocus = true) => {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus();
  };
  openPanel = open;

  btn.addEventListener('click', () => (panel.hidden ? open() : close()));
  root.querySelector('.bb-close')!.addEventListener('click', () => close());
  mini.addEventListener('click', () => {
    addMsg('bot', pick(BUDDY.pet));
    setMood('happy', 1600, true);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) close();
  });

  // ---- eyes follow the cursor ----
  let raf = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      poke();
      if (calm() || raf || !eyes) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260) * 6; // SVG units the eyes may travel inside the screen
        eyes?.setAttribute('transform', `translate(${((dx / d) * k).toFixed(1)} ${((dy / d) * k * 0.6).toFixed(1)})`);
      });
    },
    { passive: true }
  );

  // ---- dozes off when ignored, wakes on any activity ----
  let idleTimer = 0;
  const wake = () => {
    if (root.dataset.state === 'sleep') {
      root.dataset.state = 'idle';
      say(pick(BUDDY.wake), 2600);
    }
  };
  const poke = () => {
    clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      if (!panel.hidden) return;
      root.dataset.state = 'sleep';
      say(BUDDY.sleep, 3500);
    }, SLEEP_AFTER);
  };
  btn.addEventListener('pointerenter', wake);
  addEventListener('keydown', poke);
  addEventListener('scroll', poke, { passive: true });
  poke();

  // ---- waves at Contact, comments on project cards (home) ----
  let nearContact = false;
  const contact = document.querySelector('#contact');
  if (contact) {
    new IntersectionObserver(([e]) => {
      nearContact = e.isIntersecting;
      if (mood !== 'excited') setMood(nearContact ? 'happy' : 'idle', 0, nearContact);
    }, { threshold: 0.35 }).observe(contact);
  }
  let lastQuip = 0;
  document.querySelectorAll<HTMLElement>('.pgv-card[data-slug]').forEach((card) => {
    card.addEventListener('pointerenter', () => {
      const p = PROJECTS.find((x) => x.slug === card.dataset.slug);
      if (!p || Date.now() - lastQuip < 2500) return;
      lastQuip = Date.now();
      say(p.quip, 3600);
    });
  });

  // ---- one hello per visit, one tip later ----
  try {
    if (!sessionStorage.getItem('nk:buddy')) {
      sessionStorage.setItem('nk:buddy', '1');
      window.setTimeout(() => say(pick(BUDDY.greet), 5500), 3500);
    }
  } catch {
    /* storage blocked: skip the greeting */
  }
  window.setTimeout(() => {
    if (panel.hidden && bubble.hidden && root.dataset.state !== 'sleep') say(pick(BUDDY.tips), 5000);
  }, 40_000);
}
