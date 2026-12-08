import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const MIN_SCORE = 95;
const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'tests/lighthouse');
mkdirSync(OUT, { recursive: true });

const liveBase = process.argv[2]?.replace(/\/+$/, '');
let server;

if (!liveBase) {
  server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
    cwd: ROOT,
    shell: true,
    stdio: 'ignore',
  });
  await new Promise((r) => setTimeout(r, 2500));
}

const baseUrl = liveBase || 'http://127.0.0.1:4173';
const targets = [
  { name: 'home', url: `${baseUrl}/` },
  { name: 'case-study', url: `${baseUrl}/work/cabmitra/` },
];
const presets = ['mobile', 'desktop'];

const chrome = await chromeLauncher.launch({
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});

const summary = [];
let failed = false;

try {
  for (const t of targets) {
    for (const preset of presets) {
      const opts = {
        port: chrome.port,
        output: 'json',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        formFactor: preset,
        screenEmulation:
          preset === 'desktop'
            ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
            : undefined,
        throttling:
          preset === 'desktop'
            ? { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 }
            : undefined,
        throttlingMethod: 'simulate',
      };
      const result = await lighthouse(t.url, opts);
      const cats = result.lhr.categories;
      const scores = {
        target: `${t.name} (${preset})`,
        performance: Math.round((cats.performance.score ?? 0) * 100),
        accessibility: Math.round((cats.accessibility.score ?? 0) * 100),
        bestPractices: Math.round((cats['best-practices'].score ?? 0) * 100),
        seo: Math.round((cats.seo.score ?? 0) * 100),
      };
      summary.push(scores);
      writeFileSync(resolve(OUT, `${t.name}-${preset}.json`), result.report);
      for (const k of ['performance', 'accessibility', 'bestPractices', 'seo']) {
        if (scores[k] < MIN_SCORE) failed = true;
      }
    }
  }
} finally {
  await chrome.kill();
  if (server) server.kill();
}

console.table(summary);
if (failed) {
  console.error(`Lighthouse failed: one or more scores below ${MIN_SCORE}.`);
  process.exit(1);
}
console.log(`All Lighthouse scores are >= ${MIN_SCORE}!`);
