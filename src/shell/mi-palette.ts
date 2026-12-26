import { PROJECTS, SITE } from '../content';
import { runtime } from '../lib/runtime';
import { rel } from '../lib/paths';
import { openBuddy } from './buddy';

const SPEEDS = [0.25, 0.5, 1, 2];

/** Subsequence fuzzy match adapted from Motion Index (src/shell/mi-palette.ts). */
export function fuzzy(query: string, text: string): { score: number; hits: number[] } | null {
  const q = query.toLowerCase().replace(/\s+/g, '');
  const t = text.toLowerCase();
  if (!q) return { score: 0, hits: [] };
  let score = 0, qi = 0, last = -2;
  const hits: number[] = [];
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] !== q[qi]) continue;
    score += 1 + (i === last + 1 ? 4 : 0) + (i === 0 || /[\s\-/·]/.test(t[i - 1]) ? 3 : 0);
    hits.push(i);
    last = i;
    qi++;
  }
  return qi === q.length ? { score: score - t.length * 0.01, hits } : null;
}

interface PaletteItem {
  id: string;
  title: string;
  group: string;
  keywords: string;
  run: () => void;
}

function buildItems(): PaletteItem[] {
  const isHome = document.documentElement.dataset.page === 'home';
  const navTo = (hash: string) => {
    if (isHome) {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) target.scrollIntoView({ behavior: runtime.reduced ? 'auto' : 'smooth' });
      history.pushState(null, '', hash);
    } else {
      location.href = rel(hash);
    }
  };

  const sections: PaletteItem[] = [
    { id: 'SEC-01', title: 'Selected work', group: 'Section', keywords: 'projects work portfolio', run: () => navTo('#work') },
    { id: 'SEC-02', title: 'Services', group: 'Section', keywords: 'websites dashboards ai apps ad films 3d house walk-through', run: () => navTo('#services') },
    { id: 'SEC-03', title: 'About', group: 'Section', keywords: 'about me bio who nithin', run: () => navTo('#about') },
    { id: 'SEC-04', title: 'How we work', group: 'Section', keywords: 'process talk design build launch support', run: () => navTo('#process') },
    { id: 'SEC-05', title: 'What clients say', group: 'Section', keywords: 'testimonials quotes clients reviews', run: () => navTo('#testimonials') },
    { id: 'SEC-06', title: 'Contact', group: 'Section', keywords: 'hire start project message form email whatsapp', run: () => navTo('#contact') },
    { id: 'SEC-07', title: 'Things I make for fun', group: 'Section', keywords: 'fun game byte one shot motion index', run: () => navTo('#fun') },
    { id: 'UNI', title: '3D Universe — explore projects in 3D', group: 'Page', keywords: 'universe 3d space planets fly ship', run: () => { location.href = rel('universe/'); } },
    { id: 'PROG', title: 'Tech Progression — stack & timeline', group: 'Page', keywords: 'progression tech stack career timeline', run: () => { location.href = rel('progression/'); } },
    { id: 'GAME', title: 'Play BYTE: ONE SHOT (?oneshot)', group: 'Game', keywords: 'play arcade game one shot oneshot byte brawler cartridge', run: () => { location.href = rel('?oneshot'); } },
    { id: 'PAGE', title: 'Now — what I am working on', group: 'Page', keywords: 'now current month status', run: () => { location.href = rel('now/'); } },
  ];

  const demos: PaletteItem[] = PROJECTS.flatMap((p) =>
    p.demo
      ? [{ id: 'TRY', title: `${p.demo.label} — ${p.title}`, group: 'Page', keywords: `3d walk rooms demo try ${p.slug} ${p.tagline}`, run: () => { location.href = rel(p.demo!.path); } }]
      : []
  );

  const projects: PaletteItem[] = PROJECTS.map((p) => ({
    id: p.id,
    title: p.title,
    group: 'Case study',
    keywords: `${p.slug} ${p.category} ${p.stack.join(' ')} ${p.tagline}`,
    run: () => { location.href = rel(`work/${p.slug}/`); },
  }));

  const actions: PaletteItem[] = [
    ...(document.querySelector('.buddy')
      ? [{ id: 'ASK', title: 'Ask Byte about Nithin', group: 'Action', keywords: 'chat ask question companion byte robot help', run: openBuddy }]
      : []),
    {
      id: 'ACT-01',
      title: 'Copy email',
      group: 'Action',
      keywords: `email mail contact ${SITE.email}`,
      run: () => {
        navigator.clipboard?.writeText(SITE.email).catch(() => {});
        announce(`Copied ${SITE.email}`);
      },
    },
    {
      id: 'ACT-02',
      title: 'Switch theme',
      group: 'Action',
      keywords: 'dark light mode appearance colour color',
      run: () => runtime.setTheme(runtime.theme === 'dark' ? 'light' : 'dark'),
    },
    {
      id: 'ACT-03',
      title: 'Toggle motion credits',
      group: 'Action',
      keywords: 'anim tags credits motion index',
      run: () => runtime.setCredits(!runtime.credits),
    },
    {
      id: 'ACT-04',
      title: runtime.paused ? 'Resume all animations' : 'Pause all animations',
      group: 'Motion',
      keywords: 'pause stop freeze resume play animations motion',
      run: () => runtime.setPaused(!runtime.paused),
    },
    {
      id: 'ACT-05',
      title: runtime.reduced ? 'Turn reduce motion off' : 'Turn reduce motion on',
      group: 'Motion',
      keywords: 'reduce motion accessibility calm vestibular',
      run: () => runtime.setReduced(!runtime.reduced),
    },
    ...SPEEDS.map((s) => ({
      id: `SPD-${s}`,
      title: `Animation speed ${s}×${s === runtime.speed ? ' (current)' : ''}`,
      group: 'Motion',
      keywords: 'speed slow fast animation tempo',
      run: () => runtime.setSpeed(s),
    })),
  ];

  return [...sections, ...demos, ...projects, ...actions];
}

let dialog: HTMLDialogElement;
let sel = 0;
let results: PaletteItem[] = [];

function announce(msg: string) {
  let toast = document.querySelector<HTMLElement>('.nk-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'nk-toast mono';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.append(toast);
  }
  toast.textContent = msg;
  toast.classList.add('is-on');
  window.setTimeout(() => toast?.classList.remove('is-on'), 2200);
}

function mark(text: string, hits: number[]) {
  const set = new Set(hits);
  return [...text].map((c, i) => (set.has(i) ? `<mark>${c}</mark>` : c)).join('');
}

function render(q: string) {
  const list = dialog.querySelector('ul')!;
  const all = buildItems();
  const scored = all
    .map((item) => {
      const title = fuzzy(q, item.title);
      const rest = fuzzy(q, `${item.id} ${item.group} ${item.keywords}`);
      const score = Math.max(title ? title.score + 6 : -1, rest ? rest.score : -1);
      return { item, score, hits: title?.hits ?? [] };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score);
  results = scored.map((r) => r.item);
  sel = 0;
  list.innerHTML = scored.length
    ? scored
        .map(
          (r, i) =>
            `<li role="option" id="pal-${i}" aria-selected="${i === 0}" data-i="${i}"><span class="mono">${r.item.id}</span><span>${mark(r.item.title, r.hits)}</span><small>${r.item.group}</small></li>`
        )
        .join('')
    : `<li class="none" role="option" aria-selected="false">No match for “${q.replace(/</g, '&lt;')}”.</li>`;
  dialog.querySelector('input')!.setAttribute('aria-activedescendant', scored.length ? 'pal-0' : '');
}

function move(d: number) {
  if (!results.length) return;
  sel = (sel + d + results.length) % results.length;
  dialog.querySelectorAll('li').forEach((li, i) => li.setAttribute('aria-selected', String(i === sel)));
  dialog.querySelector(`#pal-${sel}`)?.scrollIntoView({ block: 'nearest' });
  dialog.querySelector('input')!.setAttribute('aria-activedescendant', `pal-${sel}`);
}

function go(i: number) {
  const r = results[i];
  if (!r) return;
  dialog.close();
  r.run();
}

export function openPalette() {
  if (!dialog) {
    dialog = Object.assign(document.createElement('dialog'), { className: 'palette' });
    dialog.setAttribute('aria-label', 'Command palette');
    dialog.innerHTML = `<input type="text" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" aria-label="Jump to section, project or action" placeholder="Jump to section, project, or action…" autocomplete="off" spellcheck="false">
      <ul id="pal-list" role="listbox" aria-label="Results"></ul>
      <div class="hint mono"><span>↑↓ move</span><span>↵ open</span><span>esc close</span></div>`;
    document.body.append(dialog);
    const input = dialog.querySelector('input')!;
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); move(1); }
      if (ev.key === 'ArrowUp') { ev.preventDefault(); move(-1); }
      if (ev.key === 'Enter') { ev.preventDefault(); go(sel); }
    });
    dialog.addEventListener('click', (ev) => {
      if (ev.target === dialog) return dialog.close();
      const li = (ev.target as HTMLElement).closest<HTMLElement>('li[data-i]');
      if (li) go(Number(li.dataset.i));
    });
  }
  const input = dialog.querySelector('input')!;
  input.value = '';
  render('');
  if (!dialog.open) dialog.showModal();
  input.focus();
}

export function initPaletteShortcut() {
  addEventListener('keydown', (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      openPalette();
    }
  });
}
