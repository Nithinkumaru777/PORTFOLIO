// Converts Solar System Scope 2K maps (CC BY 4.0, https://www.solarsystemscope.com/textures/)
// into WebP at 2K (desktop) and 1K (mobile): public/textures/{2k,1k}/<name>.webp
// Usage: node scripts/make-textures.mjs <folder with downloaded 2k_*.jpg/png/tif>
//        node scripts/make-textures.mjs --io <Jupiter - Io (A).jpg>
//        node scripts/make-textures.mjs --europa <Jupiter - Europa.jpg>
//        node scripts/make-textures.mjs --pluto <Pluto.tif>
// Io, Europa and Pluto come from NASA 3D Resources ("Images and Textures/Jupiter - Io (A)", "Jupiter - Europa" and "Pluto", free of copyright).
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder containing the downloaded 2k_* maps');
const OUT = resolve(import.meta.dirname, '../public/textures');

/** The spacecraft never photographed Io's poles, so NASA's map is black there. Carry the nearest real colours up to the pole. */
async function makeIo(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const dark = (x, y) => { const i = (y * w + x) * 3; return data[i] + data[i + 1] + data[i + 2] < 60; };
  for (const dir of [1, -1]) {
    const row = (d) => (dir === 1 ? d : h - 1 - d);
    // How deep the black reaches in each column (nothing real is this dark within 60 rows of a pole).
    const edge = Array.from({ length: w }, (_, x) => { let d = 60; while (d > 0 && !dark(x, row(d - 1))) d--; while (d >= 60 && d < h / 3 && dark(x, row(d))) d++; return d ? d + 4 : 0; });
    const deepest = Math.max(...edge);
    const ring = edge.map((d, x) => { const i = (row(d) * w + x) * 3; return [data[i], data[i + 1], data[i + 2]]; });
    for (let d = deepest; d >= 0; d--) for (let x = 0; x < w; x++) {
      if (d >= edge[x]) continue;
      // The closer to the pole, the wider the average: columns meet there.
      const r = Math.min(w / 2, 6 + (edge[x] - d) * 9), n = 24, sum = [0, 0, 0];
      for (let k = -n; k <= n; k++) { const c = ring[(Math.round(x + (k / n) * r) + w * 2) % w]; for (let j = 0; j < 3; j++) sum[j] += c[j]; }
      for (let j = 0; j < 3; j++) data[(row(d) * w + x) * 3 + j] = sum[j] / (2 * n + 1);
    }
  }
  for (const [size, width] of [['2k', w], ['1k', 1024]]) {
    mkdirSync(resolve(OUT, size), { recursive: true });
    await sharp(data, { raw: { width: w, height: h, channels: 3 } }).resize({ width, height: width / 2, fit: 'fill' }).webp({ quality: 80 }).toFile(resolve(OUT, size, 'io.webp'));
  }
  console.log('io written to', OUT);
}
/** NASA's map of Europa is grey. Give the ice and the cracks their own colours: cream and rust. */
async function makeEuropa(file) {
  const { data, info } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true });
  const tones = [[0, 52, 30, 22], [80, 116, 74, 52], [150, 186, 150, 118], [205, 226, 210, 186], [255, 250, 246, 238]];
  const lut = Array.from({ length: 256 }, (_, g) => {
    const i = tones.findIndex(([at]) => at >= g) || 1, [a, b] = [tones[i - 1], tones[i]], k = (g - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map((c) => Math.round(a[c] + (b[c] - a[c]) * k));
  });
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) out.set(lut[data[i * info.channels]], i * 3);
  for (const [size, width] of [['2k', info.width], ['1k', 1024]]) {
    mkdirSync(resolve(OUT, size), { recursive: true });
    await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).resize({ width, height: width / 2, fit: 'fill' }).webp({ quality: 80 }).toFile(resolve(OUT, size, 'europa.webp'));
  }
  console.log('europa written to', OUT);
}
/** NASA's map of Pluto is small (720 x 360), so it is only made larger, with nothing added. */
async function makePluto(file) {
  for (const [size, width] of [['2k', 1440], ['1k', 1024]]) {
    mkdirSync(resolve(OUT, size), { recursive: true });
    await sharp(file).removeAlpha().resize({ width, height: width / 2, fit: 'fill', kernel: 'lanczos3' }).webp({ quality: 80 }).toFile(resolve(OUT, size, 'pluto.webp'));
  }
  console.log('pluto written to', OUT);
}
const moon = { '--io': makeIo, '--europa': makeEuropa, '--pluto': makePluto }[src];
if (moon) {
  await moon(process.argv[3]);
  process.exit(0);
}

const MAPS = {
  sun: '2k_sun.jpg', mercury: '2k_mercury.jpg', venus: '2k_venus_atmosphere.jpg',
  earth: '2k_earth_daymap.jpg', earth_night: '2k_earth_nightmap.jpg', earth_clouds: '2k_earth_clouds.jpg',
  earth_normal: '2k_earth_normal_map.tif', earth_spec: '2k_earth_specular_map.tif',
  moon: '2k_moon.jpg', mars: '2k_mars.jpg', jupiter: '2k_jupiter.jpg', saturn: '2k_saturn.jpg',
  saturn_ring: '2k_saturn_ring_alpha.png', uranus: '2k_uranus.jpg', neptune: '2k_neptune.jpg',
  stars: '2k_stars_milky_way.jpg',
};
for (const [size, w] of [['2k', 2048], ['1k', 1024]]) {
  mkdirSync(resolve(OUT, size), { recursive: true });
  for (const [name, file] of Object.entries(MAPS)) {
    const ring = name === 'saturn_ring';
    const img = sharp(resolve(src, file)).resize({ width: ring ? (size === '2k' ? 1024 : 512) : w, height: ring ? 64 : w / 2, fit: 'fill' });
    const q = name === 'earth_normal' || name === 'earth_spec' ? 70 : 78;
    await img.webp({ quality: q, alphaQuality: 90 }).toFile(resolve(OUT, size, `${name}.webp`));
  }
}
console.log('textures written to', OUT);
