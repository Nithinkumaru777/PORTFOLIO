/**
 * Screenshot + health capture. SHOT_SET=before|after decides the output folder.
 *   LIVE_URL=https://nithinkumaru777.github.io/PORTFOLIO SHOT_SET=before npx playwright test tests/capture.spec.ts
 * Writes tests/screenshots/<set>/<theme>-<width>-<page>.png and tests/screenshots/<set>/health.json
 * (console errors, CLS, load time, broken links per page).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from '@playwright/test';
import { PROJECTS } from '../src/content.ts';

const SET = process.env.SHOT_SET || 'after';
const OUT = resolve(import.meta.dirname, 'screenshots', SET);
mkdirSync(OUT, { recursive: true });

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'universe', path: '/universe/' },
  { name: 'progression', path: '/progression/' },
  { name: 'now', path: '/now/' },
  { name: 'play', path: '/play/' },
  { name: '404', path: '/404.html' },
  ...PROJECTS.map((p) => ({ name: `work-${p.slug}`, path: `/work/${p.slug}/` })),
];
const WIDTHS = [1440, 1024, 390];
const THEMES = ['light', 'dark'] as const;

test('capture every page at 3 widths x 2 themes with health data', async ({ page, request, baseURL }) => {
  test.setTimeout(900_000);
  const health: Record<string, unknown>[] = [];
  const checked = new Map<string, number>();

  for (const theme of THEMES) {
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: w < 600 ? 844 : 900 });
      for (const p of PAGES) {
        const errors: string[] = [];
        const onConsole = (m: { type(): string; text(): string }) => m.type() === 'error' && errors.push(m.text());
        const onErr = (e: Error) => errors.push(e.message);
        page.on('console', onConsole);
        page.on('pageerror', onErr);
        await page.addInitScript((t) => {
          try { localStorage.setItem('nk:theme', t); } catch { /* storage blocked */ }
          (window as unknown as { __cls: number }).__cls = 0;
          new PerformanceObserver((l) => {
            for (const e of l.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
              if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
            }
          }).observe({ type: 'layout-shift', buffered: true });
        }, theme);
        const t0 = Date.now();
        const url = (baseURL ?? '').replace(/\/$/, '') + p.path;
        const res = await page.goto(url, { waitUntil: 'load' }).catch(() => null);
        const loadMs = Date.now() - t0;
        await page.waitForTimeout(1500);
        const overflowX = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls ?? 0);
        await page.screenshot({ path: resolve(OUT, `${theme}-${w}-${p.name}.png`), fullPage: true }).catch(async () => {
          await page.screenshot({ path: resolve(OUT, `${theme}-${w}-${p.name}.png`) });
        });

        let broken: string[] = [];
        if (theme === 'light' && w === 1440) {
          const hrefs = await page.evaluate(() =>
            [...document.querySelectorAll<HTMLAnchorElement>('a[href]')].map((a) => a.href).filter((h) => h.startsWith('http'))
          );
          for (const h of [...new Set(hrefs)]) {
            const clean = h.split('#')[0];
            if (!checked.has(clean)) {
              const r = await request.get(clean, { timeout: 15000, maxRedirects: 5 }).catch(() => null);
              checked.set(clean, r ? r.status() : 0);
            }
            const s = checked.get(clean)!;
            if (s === 0 || s >= 400) broken.push(`${s} ${clean}`);
          }
        }
        health.push({ page: p.name, theme, width: w, status: res?.status() ?? 0, loadMs, cls: +cls.toFixed(3), overflowX, errors, broken });
        page.off('console', onConsole);
        page.off('pageerror', onErr);
      }
    }
  }
  writeFileSync(resolve(OUT, 'health.json'), JSON.stringify(health, null, 2));
});
