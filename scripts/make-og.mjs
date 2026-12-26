import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { SITE, HERO } from '../src/content.ts';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'public/img');
mkdirSync(OUT, { recursive: true });

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome' });
  } catch {
    return await chromium.launch();
  }
}

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: radial-gradient(rgba(23,20,15,0.22) 1px, transparent 1px) 0 0 / 18px 18px, #f4efe6;
    color: #17140f; font-family: 'Segoe UI', Arial, sans-serif;
    display: grid; grid-template-rows: auto 1fr auto; padding: 52px 64px;
  }
  .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(23,20,15,0.28); padding-bottom: 18px; font: 600 15px Consolas, monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #4d463b; }
  .mark { display: inline-flex; align-items: center; gap: 12px; color: #17140f; }
  .mid { display: flex; flex-direction: column; justify-content: center; gap: 18px; }
  h1 { font: 400 108px/0.9 Georgia, serif; letter-spacing: -0.04em; }
  h1 em { font-style: italic; color: #b22d0c; }
  p { font-size: 26px; line-height: 1.4; color: #4d463b; max-width: 44ch; }
  .bot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #17140f; padding-top: 18px; font: 600 14px Consolas, monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #4d463b; }
  .pill { display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px; border: 1px solid rgba(23,20,15,0.34); border-radius: 999px; background: #f4efe6; color: #17140f; }
  .pill i { width: 10px; height: 10px; border-radius: 50%; background: #e8481f; display: inline-block; }
</style></head><body>
  <div class="top">
    <span class="mark">
      <svg width="28" height="28" viewBox="0 0 26 26"><circle cx="8" cy="13" r="6.5" fill="none" stroke="#17140f" stroke-width="1.2" opacity=".35"/><circle cx="13" cy="13" r="6.5" fill="none" stroke="#17140f" stroke-width="1.2" opacity=".7"/><circle cx="18" cy="13" r="6.5" fill="#e8481f"/></svg>
      <span>${SITE.edition} · Bengaluru, India</span>
    </span>
    <span>Personal Portfolio</span>
  </div>
  <div class="mid">
    <h1>Nithin <em>Kumar U</em></h1>
    <p>${HERO.line}</p>
  </div>
  <div class="bot">
    <span>${SITE.url.replace(/^https?:\/\//, '')}</span>
    <span class="pill"><i></i>Available for work</span>
  </div>
</body></html>`;

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.screenshot({ path: resolve(OUT, 'og-home.png') });
await browser.close();
console.log('Generated public/img/og-home.png (1200x630).');

// Per-project OG images: the real framed poster, cropped to 1200×630.
const { default: sharp } = await import('sharp');
const { PROJECTS } = await import('../src/content.ts');
mkdirSync(resolve(OUT, 'og'), { recursive: true });
for (const p of PROJECTS) {
  await sharp(resolve(ROOT, 'public', p.poster)).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 80, mozjpeg: true }).toFile(resolve(OUT, 'og', `${p.slug}.jpg`));
}
console.log(`Generated ${PROJECTS.length} project OG images in public/img/og/.`);
