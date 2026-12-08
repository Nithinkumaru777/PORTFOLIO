import { spawn, execSync } from 'node:child_process';
import { mkdirSync, renameSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..');
const TMP = resolve(ROOT, 'test-results/game-preview-tmp');
const OUT_DIR = resolve(ROOT, 'public/video');
mkdirSync(TMP, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4174', '--strictPort'], {
  cwd: ROOT,
  shell: true,
  stdio: 'ignore',
});

await new Promise((r) => setTimeout(r, 2200));

const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({
    viewport: { width: 768, height: 432 },
    recordVideo: { dir: TMP, size: { width: 768, height: 432 } },
  });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4174/play/', { waitUntil: 'networkidle' });
  await page.waitForSelector('.play-canvas');
  // Hide topbar/legend so preview is pure crisp gameplay canvas
  await page.addStyleTag({
    content: `.play-bar,.play-legend,.play-touch{display:none!important}.play-stage{padding:0!important}.play-canvas{width:768px!important;height:432px!important;border:0!important}`,
  });

  await page.waitForTimeout(350);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(350);

  // Choreograph a crisp 4-second gameplay loop: move right, jump, hit, antenna zap!
  await page.keyboard.down('KeyD');
  await page.waitForTimeout(700);
  await page.keyboard.press('KeyP'); // jump
  await page.waitForTimeout(450);
  await page.keyboard.press('KeyO'); // punch
  await page.waitForTimeout(350);
  await page.keyboard.press('KeyO');
  await page.waitForTimeout(300);
  await page.keyboard.up('KeyD');

  // Capture crisp poster JPEG mid-action
  await page.screenshot({ path: resolve(OUT_DIR, 'byte-one-shot.jpg'), type: 'jpeg', quality: 82 });

  // Antenna zap (O+P)
  await page.keyboard.down('KeyO');
  await page.keyboard.press('KeyP');
  await page.keyboard.up('KeyO');
  await page.waitForTimeout(700);

  await page.keyboard.down('KeyD');
  await page.waitForTimeout(600);
  await page.keyboard.press('KeyO');
  await page.waitForTimeout(500);
  await page.keyboard.up('KeyD');

  const video = page.video();
  await ctx.close();
  const rawWebm = await video.path();

  const outWebm = resolve(OUT_DIR, 'byte-one-shot.webm');
  const outMp4 = resolve(OUT_DIR, 'byte-one-shot.mp4');

  let hasFfmpeg = false;
  try {
    execSync('ffmpeg -version', { stdio: 'ignore' });
    hasFfmpeg = true;
  } catch {}

  if (hasFfmpeg) {
    // Trim initial 0.5s title frame and encode lightweight looping webm + mp4
    execSync(
      `ffmpeg -y -ss 0.5 -i "${rawWebm}" -t 3.8 -vf "scale=768:432:flags=neighbor" -c:v libvpx-vp9 -b:v 320k -an "${outWebm}"`,
      { stdio: 'ignore' }
    );
    execSync(
      `ffmpeg -y -ss 0.5 -i "${rawWebm}" -t 3.8 -vf "scale=768:432:flags=neighbor" -c:v libx264 -pix_fmt yuv420p -movflags +faststart -crf 24 -an "${outMp4}"`,
      { stdio: 'ignore' }
    );
    console.log('Encoded crisp byte-one-shot.webm, .mp4 and .jpg via ffmpeg.');
  } else {
    renameSync(rawWebm, outWebm);
    console.log('Saved raw Playwright byte-one-shot.webm and .jpg (ffmpeg not found).');
  }
} finally {
  await browser.close();
  server.kill();
  rmSync(TMP, { recursive: true, force: true });
}
