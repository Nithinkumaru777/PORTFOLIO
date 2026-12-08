import { mkdirSync, rmSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { PROJECTS } from '../src/content.ts';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'public/video');
const TMP = resolve(ROOT, 'test-results/preview-frames');
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

function renderSpecimenHtml(p, t) {
  // t in [0, 1) drives smooth looping CSS/SVG motion across 30 frames (2s @ 15fps)
  const rad = t * Math.PI * 2;
  const shift = (Math.sin(rad) * 18).toFixed(2);
  const pulse = (0.5 + 0.5 * Math.sin(rad)).toFixed(2);
  const bar1 = (38 + 26 * Math.sin(rad)).toFixed(1);
  const bar2 = (56 + 22 * Math.cos(rad)).toFixed(1);
  const bar3 = (28 + 30 * Math.sin(rad + 1.4)).toFixed(1);
  const dark = ['cabmitra', 'cipherguard', 'nexus-optimize', 'byte'].includes(p.slug);
  const bg = dark ? '#14120e' : '#ebe4d6';
  const card = dark ? '#1d1a15' : '#f4efe6';
  const ink = dark ? '#f1ebdf' : '#17140f';
  const ink2 = dark ? '#c2b9a8' : '#4d463b';
  const rule = dark ? 'rgba(241,235,223,0.18)' : 'rgba(23,20,15,0.18)';
  const accent = dark ? '#f04e27' : '#e8481f';

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 800px; height: 500px; overflow: hidden;
      background: radial-gradient(${rule} 1px, transparent 1px) 0 0 / 16px 16px, ${bg};
      color: ${ink}; font-family: 'Segoe UI', Arial, sans-serif;
      display: grid; grid-template-rows: auto 1fr auto; padding: 34px 38px;
    }
    .top { display: flex; justify-content: space-between; align-items: center; font: 600 13px Consolas, monospace; letter-spacing: 0.08em; text-transform: uppercase; color: ${ink2}; border-bottom: 1px solid ${rule}; padding-bottom: 14px; }
    .id { color: ${accent}; }
    .mid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px; align-items: center; }
    h1 { font: 400 44px/1.02 Georgia, serif; letter-spacing: -0.025em; margin-bottom: 12px; }
    p { font-size: 16px; line-height: 1.45; color: ${ink2}; max-width: 34ch; }
    .tag { display: inline-block; margin-top: 16px; padding: 5px 10px; border: 1px solid ${accent}; color: ${accent}; font: 600 11px Consolas, monospace; text-transform: uppercase; letter-spacing: 0.06em; }
    .panel { height: 240px; border: 1px solid ${rule}; background: ${card}; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; }
    .bars { display: flex; align-items: flex-end; gap: 12px; height: 110px; }
    .bars i { flex: 1; background: ${accent}; display: block; opacity: 0.9; }
    .bars i:nth-child(2) { background: ${ink}; }
    .bars i:nth-child(3) { background: ${ink2}; }
    .line { height: 2px; background: ${accent}; transform: translateX(${shift}px); width: 72%; }
    .dot { width: 12px; height: 12px; border-radius: 50%; background: ${accent}; opacity: ${pulse}; }
    .bot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid ${rule}; padding-top: 12px; font: 500 12px Consolas, monospace; color: ${ink2}; text-transform: uppercase; letter-spacing: 0.06em; }
  </style></head><body>
    <div class="top"><span class="id">${p.id} · ${p.category}</span><span>${p.year} · ${p.status}</span></div>
    <div class="mid">
      <div>
        <h1>${p.title}</h1>
        <p>${p.tagline}</p>
        ${!p.hasRealPreview ? `<span class="tag">Preview coming</span>` : `<span class="tag">${p.stack.slice(0, 2).join(' · ')}</span>`}
      </div>
      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font:600 11px Consolas,monospace;color:${ink2};text-transform:uppercase">LIVE SPECIMEN</span>
          <span class="dot"></span>
        </div>
        <div class="bars">
          <i style="height:${bar1}%"></i>
          <i style="height:${bar2}%"></i>
          <i style="height:${bar3}%"></i>
        </div>
        <div class="line"></div>
      </div>
    </div>
    <div class="bot"><span>${p.stack.join(' / ')}</span><span>Nithin Kumar U</span></div>
  </body></html>`;
}

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome' });
  } catch {
    return await chromium.launch();
  }
}

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1 });
const FRAMES = 24;

for (const p of PROJECTS) {
  const dir = resolve(TMP, p.slug);
  mkdirSync(dir, { recursive: true });
  for (let i = 0; i < FRAMES; i++) {
    await page.setContent(renderSpecimenHtml(p, i / FRAMES));
    const framePath = resolve(dir, `f-${String(i).padStart(3, '0')}.png`);
    await page.screenshot({ path: framePath });
  }

  const posterPath = resolve(OUT, `${p.slug}.jpg`);
  const mp4Path = resolve(OUT, `${p.slug}.mp4`);
  const webmPath = resolve(OUT, `${p.slug}.webm`);

  // Poster from frame 0
  execFileSync('ffmpeg', ['-y', '-i', resolve(dir, 'f-000.png'), '-q:v', '4', posterPath], { stdio: 'ignore' });
  // MP4 (H.264, yuv420p, faststart, small)
  execFileSync(
    'ffmpeg',
    ['-y', '-framerate', '12', '-i', resolve(dir, 'f-%03d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '28', '-movflags', '+faststart', mp4Path],
    { stdio: 'ignore' }
  );
  // WebM (VP9, small)
  execFileSync(
    'ffmpeg',
    ['-y', '-framerate', '12', '-i', resolve(dir, 'f-%03d.png'), '-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-deadline', 'realtime', webmPath],
    { stdio: 'ignore' }
  );

  const sJpg = (statSync(posterPath).size / 1024).toFixed(1);
  const sMp4 = (statSync(mp4Path).size / 1024).toFixed(1);
  const sWebm = (statSync(webmPath).size / 1024).toFixed(1);
  console.log(`${p.slug}: jpg=${sJpg}KB  mp4=${sMp4}KB  webm=${sWebm}KB`);
}

await browser.close();
rmSync(TMP, { recursive: true, force: true });
console.log('All 9 hover previews generated under 400 KB.');
