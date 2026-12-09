// Converts Solar System Scope 2K maps (CC BY 4.0, https://www.solarsystemscope.com/textures/)
// into WebP at 2K (desktop) and 1K (mobile): public/textures/{2k,1k}/<name>.webp
// Usage: node scripts/make-textures.mjs <folder with downloaded 2k_*.jpg/png/tif>
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder containing the downloaded 2k_* maps');
const OUT = resolve(import.meta.dirname, '../public/textures');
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
