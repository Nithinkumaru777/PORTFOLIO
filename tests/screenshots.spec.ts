import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from '@playwright/test';
import { PROJECTS } from '../src/content.ts';

const OUT = resolve(import.meta.dirname, 'screenshots');
mkdirSync(OUT, { recursive: true });

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'universe', path: '/universe/' },
  { name: 'progression', path: '/progression/' },
  { name: 'play', path: '/play/' },
  { name: 'now', path: '/now/' },
  { name: '404', path: '/404.html' },
  ...PROJECTS.map((p) => ({ name: `work-${p.slug}`, path: `/work/${p.slug}/` })),
];

const VIEWPORTS = [
  { label: '1440', width: 1440, height: 900 },
  { label: '390', width: 390, height: 844 },
];

const THEMES = ['light', 'dark'] as const;

test('capture screenshots across pages, themes and viewports', async ({ page }) => {
  test.setTimeout(180_000);
  for (const theme of THEMES) {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const p of PAGES) {
        await page.addInitScript((t) => {
          try { localStorage.setItem('nk:theme', t); } catch {}
        }, theme);
        await page.goto(p.path, { waitUntil: 'networkidle' });
        await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
        await page.waitForTimeout(250);
        // Full page for home & primary views; viewport+scroll for case studies to keep sheet crisp
        const file = resolve(OUT, `${theme}-${vp.label}-${p.name}.png`);
        await page.screenshot({ path: file, fullPage: p.name === 'home' && vp.width === 1440 });
      }
    }
  }
});
