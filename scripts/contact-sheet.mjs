import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const DIR = resolve(import.meta.dirname, '../tests/screenshots');
const files = readdirSync(DIR)
  .filter((f) => f.endsWith('.png'))
  .sort();

if (!files.length) {
  console.error('No screenshots found in tests/screenshots/');
  process.exit(1);
}

const COLS = 4;
const TILE_W = 420;
const TILE_H = 270;
const GAP = 16;
const PAD = 24;
const ROWS = Math.ceil(files.length / COLS);
const W = PAD * 2 + COLS * TILE_W + (COLS - 1) * GAP;
const H = PAD * 2 + ROWS * TILE_H + (ROWS - 1) * GAP;

const composites = [];
for (let i = 0; i < files.length; i++) {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const buf = await sharp(resolve(DIR, files[i]))
    .resize(TILE_W, TILE_H, { fit: 'cover', position: 'top' })
    .toBuffer();
  composites.push({
    input: buf,
    left: PAD + col * (TILE_W + GAP),
    top: PAD + row * (TILE_H + GAP),
  });
}

const outPath = resolve(DIR, 'contact-sheet.jpg');
await sharp({
  create: { width: W, height: H, channels: 3, background: { r: 235, g: 228, b: 214 } },
})
  .composite(composites)
  .jpeg({ quality: 84 })
  .toFile(outPath);

console.log(`Built contact sheet (${files.length} tiles, ${W}x${H}) -> ${outPath}`);
