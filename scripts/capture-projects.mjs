/**
 * Captures each project's REAL UI and composes portfolio-style media.
 *
 *   node scripts/capture-projects.mjs capture [slug...]   # Playwright: desktop + mobile shots, key screens, raw scroll video
 *   node scripts/capture-projects.mjs compose [slug...]   # sharp + ffmpeg: framed poster + webm/mp4 hover clips (< 400 KB)
 *
 * Sources (see AUDIT.md): live GitHub Pages sites, or the project's own repo run locally.
 * Local URLs below assume you started those servers (see README "Re-capturing project media").
 * Outputs:
 *   public/video/<slug>.jpg|webm|mp4   card poster + hover clip (framed on the project's accent colour)
 *   public/shots/<slug>-<n>.webp       key screens for the case study (raw, framed by CSS)
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const ROOT = resolve(import.meta.dirname, '..');
const RAW = resolve(ROOT, '.capture'); // gitignored scratch
const VIDEO = resolve(ROOT, 'public/video');
const SHOTS = resolve(ROOT, 'public/shots');

/** slug → where its real UI lives, what to show in the URL bar, and its own colours. */
export const TARGETS = {
  cabmitra: { url: 'http://127.0.0.1:4321/driver-mitra-taxi/', bar: 'drivermitrataxi · booking site', bg: '#0B3D91', fg: '#FFD400' },
  saakh: { url: 'https://nithinkumaru777.github.io/saakh/', bar: 'nithinkumaru777.github.io/saakh', bg: '#f6f6f3', fg: '#1a1a17' },
  'meeting-action-log': { url: 'https://nithinkumaru777.github.io/meeting-action-log/', bar: 'nithinkumaru777.github.io/meeting-action-log', bg: '#101d1c', fg: '#f2c94c' },
  // The Electron renderer needs its preload bridge (window.nom); `init` stands it in with the backend absent,
  // so the real UI boots and its own sidebar navigation works. Its window does not scroll, so the clip tours views.
  'nexus-optimize': {
    url: 'http://127.0.0.1:8812/index.html', bar: 'Nexus Optimize & Mod · v2.0 (Electron)', wait: 4000,
    init: "{ const p = (v) => () => Promise.resolve(v); window.nom = { minimize() {}, maximize() {}, close() {}, getBackendPort: p(null), getToken: p(''), onBackendStatus() {}, toggleOverlay: p(false), onOverlayState() {}, pickFiles: p([]), onNxmLink() {}, nxmStatus: p({}), nxmRegister: p(false), openNexus: p(null), platform: 'win32' }; }",
    prep: "document.getElementById('boot')?.remove()",
    tour: ['.nav-item[data-view="system"]', '.nav-item[data-view="bench"]', '.nav-item[data-view="optimizer"]', '.nav-item[data-view="mods"]'],
    bg: '#080a12', fg: '#4de8d4',
  },
  // Static demo mode = analyses pre-computed by the real pipeline; open the IPsec tab.
  cipherguard: { url: 'http://127.0.0.1:8811/', prep: "document.getElementById('tab-ipsec')?.click()", bar: 'CipherGuard · posture dashboard', bg: '#14212b', fg: '#e9edf0' },
  'motion-index': { url: 'http://127.0.0.1:5299/', bar: 'Motion Index · 254 specimens', bg: '#17140f', fg: '#e8481f' },
  // Not captured live: the walk-throughs are filmed frame by frame outside this repo, and the raw pictures and film are put
  // into .capture/<slug>/ (desktop.png, mobile.png, screen-1..8.png, raw.webm, clip-start.txt) before `compose`.
  arunodaya: { url: 'http://127.0.0.1:4173/house/', bar: 'nithinkumaru777.github.io/PORTFOLIO/house', bg: '#2a1b14', fg: '#f0b45c' },
  'arunodaya-2': { url: 'http://127.0.0.1:4173/house-2/', bar: 'nithinkumaru777.github.io/PORTFOLIO/house-2', bg: '#10262b', fg: '#f3c98b' },
  // CANDY is a Windows program without a phone version, so its own panel (panel.png, see-through) stands where the phone is.
  // Filmed outside this repo; desktop.png, panel.png, screen-1..7.png, raw.webm and clip-start.txt are put into .capture/candy/.
  candy: { url: '', bar: 'CANDY on Windows', bg: '#2a0b17', fg: '#ffb52e', panel: true },
  byte: { url: 'https://github.com/Nithinkumaru777', bar: 'github.com/Nithinkumaru777', bg: '#0d1117', fg: '#d29a5a' },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function capture(slug, t, browser) {
  const dir = resolve(RAW, slug);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  // Desktop: viewport shot + 3 key screens down the page + raw scroll recording.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir, size: { width: 1440, height: 900 } }, colorScheme: 'dark' });
  if (t.init) await ctx.addInitScript(t.init);
  const page = await ctx.newPage();
  const rec0 = Date.now(); // the recording starts with the page, before navigation
  await page.goto(t.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await sleep(t.wait ?? 2500);
  if (t.prep) { await page.evaluate(t.prep); await sleep(1500); }
  await page.screenshot({ path: resolve(dir, 'desktop.png') });
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  // The clip is cut from here, however long the page took to load.
  writeFileSync(resolve(dir, 'clip-start.txt'), String((Date.now() - rec0) / 1000));

  if (t.tour) {
    // App windows that do not scroll: click through real views (~6 s), one key screen per view.
    for (const [i, sel] of t.tour.entries()) {
      await page.click(sel);
      await sleep(1500);
      if (i < 3) await page.screenshot({ path: resolve(dir, `screen-${i + 1}.png`) });
    }
    await ctx.close();
    const v = readdirSync(dir).find((f) => f.endsWith('.webm'));
    if (v) renameSync(resolve(dir, v), resolve(dir, 'raw.webm'));
    return captureMobile(slug, t, browser, dir);
  }

  // Smooth scroll for the hover clip (~6 s of real interaction).
  await page.evaluate(async (max) => {
    const target = Math.min(max, 2200);
    const t0 = performance.now();
    await new Promise((done) => {
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 6000);
        scrollTo(0, target * (0.5 - Math.cos(Math.PI * k) / 2));
        k < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
  }, H);
  await sleep(400);
  const stops = H > 300 ? [0, 0.33, 0.66].map((f) => Math.round(H * f)) : [0];
  for (const [i, y] of stops.entries()) {
    await page.evaluate((yy) => scrollTo(0, yy), y);
    await sleep(900);
    await page.screenshot({ path: resolve(dir, `screen-${i + 1}.png`) });
  }
  await ctx.close();
  const vid = readdirSync(dir).find((f) => f.endsWith('.webm'));
  if (vid) renameSync(resolve(dir, vid), resolve(dir, 'raw.webm'));
  return captureMobile(slug, t, browser, dir);
}

async function captureMobile(slug, t, browser, dir) {
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'dark' });
  if (t.init) await m.addInitScript(t.init);
  const mp = await m.newPage();
  await mp.goto(t.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await sleep(t.wait ?? 2500);
  if (t.prep) { await mp.evaluate(t.prep); await sleep(1500); }
  await mp.screenshot({ path: resolve(dir, 'mobile.png') });
  await m.close();
  console.log('captured', slug);
}

// ---------- composition ----------
const escXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Browser + phone frame at scale k (k=1 → 1600×1000 poster). Screen area of the browser is left transparent if hole. */
function frameSvg(t, k, hole) {
  const W = 1600 * k, H = 1000 * k;
  const bx = 90 * k, by = 120 * k, bw = 1140 * k, bar = 44 * k, sh = bw * 900 / 1440;
  const px = 1210 * k, py = 250 * k, pw = 300 * k, ph = 650 * k, r = 46 * k, bez = 11 * k;
  const dot = (i) => `<circle cx="${bx + 24 * k + i * 22 * k}" cy="${by + bar / 2}" r="${6 * k}" fill="${['#ff5f57', '#febc2e', '#28c840'][i]}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><pattern id="d" width="${20 * k}" height="${20 * k}" patternUnits="userSpaceOnUse"><circle cx="${1 * k}" cy="${1 * k}" r="${1.1 * k}" fill="${t.fg}" fill-opacity="0.14"/></pattern>
  <mask id="m"><rect width="${W}" height="${H}" fill="#fff"/>${hole ? `<rect x="${bx}" y="${by + bar}" width="${bw}" height="${sh}" fill="#000"/>` : ''}</mask></defs>
  <g mask="url(#m)">
    <rect width="${W}" height="${H}" fill="${t.bg}"/><rect width="${W}" height="${H}" fill="url(#d)"/>
    <rect x="${bx - 1 * k}" y="${by - 1 * k}" width="${bw + 2 * k}" height="${sh + bar + 2 * k}" rx="${14 * k}" fill="#000" fill-opacity="0.35" transform="translate(0 ${18 * k})"/>
    <rect x="${bx}" y="${by}" width="${bw}" height="${sh + bar}" rx="${12 * k}" fill="#17140f"/>
    ${[0, 1, 2].map(dot).join('')}
    <rect x="${bx + 110 * k}" y="${by + 10 * k}" width="${bw - 220 * k}" height="${bar - 20 * k}" rx="${(bar - 20 * k) / 2}" fill="#2a261f"/>
    <text x="${bx + bw / 2}" y="${by + bar / 2 + 5 * k}" font-family="Consolas, monospace" font-size="${14 * k}" fill="#c2b9a8" text-anchor="middle">${escXml(t.bar)}</text>
  </g>
  ${t.panel ? '' : `<rect x="${px - bez}" y="${py - bez}" width="${pw + 2 * bez}" height="${ph + 2 * bez}" rx="${r + bez}" fill="#17140f"/>`}
  </svg>`;
}

async function phoneScreen(dir, k) {
  const pw = Math.round(300 * k), ph = Math.round(650 * k), r = Math.round(46 * k);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="${r}"/></svg>`);
  return sharp(resolve(dir, 'mobile.png')).resize(pw, ph, { fit: 'cover', position: 'top' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}

/** What stands beside the desktop frame: the phone's screen, or the program's own panel. */
async function beside(dir, t, k) {
  if (!t.panel) return { input: await phoneScreen(dir, k), left: Math.round(1210 * k), top: Math.round(250 * k) };
  return { input: await sharp(resolve(dir, 'panel.png')).resize(Math.round(400 * k)).png().toBuffer(), left: Math.round(1170 * k), top: Math.round(196 * k) };
}

async function compose(slug, t) {
  const dir = resolve(RAW, slug);
  mkdirSync(VIDEO, { recursive: true });
  mkdirSync(SHOTS, { recursive: true });
  const k = 1;
  const desk = await sharp(resolve(dir, 'desktop.png')).resize(1140, 713).toBuffer();
  // sharp resizes before compositing within one pipeline, so composite first, then resize in a second pass.
  const full = await sharp(Buffer.from(frameSvg(t, k, false)))
    .composite([{ input: desk, left: 90, top: 164 }, await beside(dir, t, k)])
    .png().toBuffer();
  await sharp(full).resize(1280, 800).jpeg({ quality: 78, mozjpeg: true }).toFile(resolve(VIDEO, `${slug}.jpg`));

  for (const f of readdirSync(dir).filter((x) => x.startsWith('screen-'))) {
    await sharp(resolve(dir, f)).resize(1440).webp({ quality: 74 }).toFile(resolve(SHOTS, `${slug}-${f.match(/\d+/)[0]}.webp`));
  }
  if (!t.panel) await sharp(resolve(dir, 'mobile.png')).resize(390).webp({ quality: 74 }).toFile(resolve(SHOTS, `${slug}-mobile.webp`));

  // Hover clip at 800×500: real scroll recording inside the same frame.
  if (!existsSync(resolve(dir, 'raw.webm'))) return;
  const s = 0.5;
  const framePng = resolve(dir, 'frame-half.png');
  await sharp(Buffer.from(frameSvg(t, s, true)))
    .composite([await beside(dir, t, s)])
    .png().toFile(framePng);
  const startFile = resolve(dir, 'clip-start.txt');
  if (!existsSync(startFile)) throw new Error(`${slug}: no clip-start.txt; re-run capture first`);
  const start = Number(readFileSync(startFile, 'utf8')) + 0.1;
  const filter = `color=c=${t.bg.replace('#', '0x')}:s=800x500:r=24[bg];[1:v]trim=start=${start.toFixed(2)}:duration=6,setpts=PTS-STARTPTS,scale=570:356,fps=24[v];[bg][v]overlay=45:82:shortest=1[a];[a][0:v]overlay=0:0,format=yuv420p`;
  const common = ['-y', '-loglevel', 'error', '-loop', '1', '-i', framePng, '-i', resolve(dir, 'raw.webm'), '-filter_complex', filter, '-t', '6', '-an'];
  execFileSync('ffmpeg', [...common, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '42', '-row-mt', '1', '-deadline', 'good', resolve(VIDEO, `${slug}.webm`)]);
  execFileSync('ffmpeg', [...common, '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', resolve(VIDEO, `${slug}.mp4`)]);
  for (const ext of ['jpg', 'webm', 'mp4']) {
    const kb = statSync(resolve(VIDEO, `${slug}.${ext}`)).size / 1024;
    console.log(`  ${slug}.${ext} ${kb.toFixed(0)} KB${kb > 400 ? '  <-- OVER 400 KB' : ''}`);
  }
}

const [mode, ...only] = process.argv.slice(2);
const slugs = only.length ? only : Object.keys(TARGETS);
if (mode === 'capture') {
  const browser = await chromium.launch({ channel: 'chrome' });
  for (const s of slugs) await capture(s, TARGETS[s], browser).catch((e) => console.error('FAILED', s, e.message));
  await browser.close();
} else if (mode === 'compose') {
  for (const s of slugs) await compose(s, TARGETS[s]).catch((e) => console.error('FAILED', s, e.message));
} else {
  console.log('usage: node scripts/capture-projects.mjs capture|compose [slug...]');
}
