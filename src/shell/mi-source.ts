import { ICON } from './icons';

export type SourceKey = 'hero' | 'work' | 'footer';

interface SourceTab {
  label: string;
  file: string;
  raw: () => Promise<string>;
  shiki: () => Promise<string>;
}

const SOURCES: Record<SourceKey, { title: string; subtitle: string; tabs: SourceTab[] }> = {
  hero: {
    title: 'Hero section source',
    subtitle: 'ANIM-240 name split · ANIM-015 rotating word · ANIM-248 pulse · ANIM-047 magnetic CTAs',
    tabs: [
      {
        label: 'hero.ts',
        file: 'src/sections/hero.ts',
        raw: () => import('../sections/hero.ts?raw').then((m) => m.default),
        shiki: () => import('../sections/hero.ts?shiki').then((m) => m.default),
      },
      {
        label: 'tokens.css',
        file: 'src/tokens.css',
        raw: () => import('../tokens.css?raw').then((m) => m.default),
        shiki: () => import('../tokens.css?shiki').then((m) => m.default),
      },
    ],
  },
  work: {
    title: 'Selected work source',
    subtitle: 'ANIM-241 hover video previews · ANIM-134 cross-document view transitions',
    tabs: [
      {
        label: 'work.ts',
        file: 'src/sections/work.ts',
        raw: () => import('../sections/work.ts?raw').then((m) => m.default),
        shiki: () => import('../sections/work.ts?shiki').then((m) => m.default),
      },
      {
        label: 'content.ts',
        file: 'src/content.ts',
        raw: () => import('../content.ts?raw').then((m) => m.default),
        shiki: () => import('../content.ts?shiki').then((m) => m.default),
      },
    ],
  },
  footer: {
    title: 'Kinetic footer source',
    subtitle: 'ANIM-247 pointer-reactive kinetic name',
    tabs: [
      {
        label: 'footer.ts',
        file: 'src/sections/footer.ts',
        raw: () => import('../sections/footer.ts?raw').then((m) => m.default),
        shiki: () => import('../sections/footer.ts?shiki').then((m) => m.default),
      },
      {
        label: 'runtime.ts',
        file: 'src/lib/runtime.ts',
        raw: () => import('../lib/runtime.ts?raw').then((m) => m.default),
        shiki: () => import('../lib/runtime.ts?shiki').then((m) => m.default),
      },
    ],
  },
};

let drawer: HTMLDialogElement | undefined;
let currentRaw = '';

export async function openSourceDrawer(key: SourceKey) {
  const spec = SOURCES[key];
  if (!spec) return;

  if (!drawer) {
    drawer = document.createElement('dialog');
    drawer.className = 'src-drawer';
    drawer.setAttribute('aria-label', 'View running source code');
    drawer.innerHTML = `
      <header class="src-head">
        <div>
          <p class="mono src-kicker">The code you read is the code running</p>
          <h2 class="src-title"></h2>
          <p class="src-sub"></p>
        </div>
        <button type="button" class="tb-btn src-close" aria-label="Close source drawer">${ICON.close}</button>
      </header>
      <div class="card-tabs src-tabs" role="tablist"></div>
      <div class="src-pane">
        <div class="code">
          <span class="file mono"></span>
          <button type="button" class="copy" aria-label="Copy source code">${ICON.copy}<span>Copy</span></button>
          <div class="src-code-inner"></div>
        </div>
      </div>`;
    document.body.append(drawer);
    drawer.querySelector('.src-close')!.addEventListener('click', () => drawer?.close());
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer?.close();
    });
    const copyBtn = drawer.querySelector<HTMLButtonElement>('.copy')!;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(currentRaw);
        copyBtn.classList.add('done');
        copyBtn.querySelector('span')!.textContent = 'Copied';
        window.setTimeout(() => {
          copyBtn.classList.remove('done');
          copyBtn.querySelector('span')!.textContent = 'Copy';
        }, 1600);
      } catch {
        /* ignore clipboard restrictions */
      }
    });
  }

  drawer.querySelector('.src-title')!.textContent = spec.title;
  drawer.querySelector('.src-sub')!.textContent = spec.subtitle;

  const tabsEl = drawer.querySelector<HTMLElement>('.src-tabs')!;
  const fileEl = drawer.querySelector<HTMLElement>('.code .file')!;
  const innerEl = drawer.querySelector<HTMLElement>('.src-code-inner')!;

  const showTab = async (idx: number) => {
    const tab = spec.tabs[idx];
    tabsEl.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
    fileEl.textContent = tab.file;
    innerEl.innerHTML = '<pre><code>Loading highlighted source…</code></pre>';
    const [raw, html] = await Promise.all([tab.raw(), tab.shiki()]);
    currentRaw = raw;
    innerEl.innerHTML = html;
  };

  tabsEl.innerHTML = spec.tabs
    .map((t, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-idx="${i}">${t.label}</button>`)
    .join('');
  tabsEl.onclick = (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-idx]');
    if (btn) showTab(Number(btn.dataset.idx));
  };

  if (!drawer.open) drawer.showModal();
  await showTab(0);
}

export function initSourceTriggers() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-view-source]');
    if (!btn) return;
    openSourceDrawer(btn.dataset.viewSource as SourceKey);
  });
}
