/**
 * Puts the Arunodaya walk-through (built outside this repo) into public/house/, served at /house/.
 *
 *   node scripts/import-house.mjs <folder with the built walk-through: index.html, house.js, scene.json, …>
 *
 * The files are copied as they are, apart from two:
 *   index.html  this site's share details, the typeface served from here instead of Google, a way back to the portfolio
 *   both        notes written to the owner ("as you drew it") reworded for visitors
 * Fails loudly if the page no longer looks as expected.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PROJECTS, SITE } from '../src/content.ts';

const src = process.argv[2];
if (!src || !existsSync(resolve(src, 'house.js'))) throw new Error('Pass the folder of the built walk-through (it holds house.js)');
const OUT = resolve(import.meta.dirname, '../public/house');
const project = PROJECTS.find((p) => p.slug === 'arunodaya');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

mkdirSync(OUT, { recursive: true });
// Files kept here that do not come from the build.
const OWN = ['anek-latin.woff2', 'anek-latin-OFL.txt', 'share.jpg'];
for (const f of readdirSync(OUT)) if (!OWN.includes(f)) rmSync(resolve(OUT, f));
for (const f of readdirSync(src)) if (f !== 'index.html') copyFileSync(resolve(src, f), resolve(OUT, f));

/** Replaces text that must occur exactly once. */
const once = (text, from, to) => {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`Expected once, found ${n} times: ${from.slice(0, 80)}`);
  return text.replace(from, () => to);
};

let scene = readFileSync(resolve(src, 'scene.json'), 'utf8');
for (const [from, to] of [
  ['with the wash basin outside the door as you drew it.', 'with the wash basin outside the door.'],
  ['Frangipani and flower planters stand along the front edge.', 'Potted trees and flower planters stand along the front edge.'],
  ['Lift controls and machinery, as marked on your plan.', 'Lift controls and machinery, as marked on the plan.'],
  ['The tall block from your façade picture.', 'The tall block from the façade picture.'],
]) scene = once(scene, from, to);
JSON.parse(scene);
writeFileSync(resolve(OUT, 'scene.json'), scene);

let html = readFileSync(resolve(src, 'index.html'), 'utf8');
const swap = (from, to) => { html = once(html, from, to); };
const cut = (re, to) => {
  if (!re.test(html)) throw new Error(`Not found in index.html: ${re}`);
  html = html.replace(re, () => to);
};

const url = `${SITE.url}/house/`;
const title = `${project.title}: walk through the house in 3D · ${SITE.author}`;
const about = `${project.summary}`;
cut(/<title>.*?<\/title>\n<meta name="claude:search"[^>]*>\n/s, `<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="author" content="${esc(SITE.author)}">
<meta name="theme-color" content="#1b1512">
<link rel="canonical" href="${url}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Crect width='26' height='26' fill='%23f4efe6'/%3E%3Ccircle cx='9' cy='13' r='6.5' fill='none' stroke='%2317140f' stroke-width='1.2'/%3E%3Ccircle cx='17' cy='13' r='6.5' fill='%23e8481f'/%3E%3C/svg%3E">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(about)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}share.jpg">
<meta name="twitter:card" content="summary_large_image">
`);
cut(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n/, `<link rel="preload" href="anek-latin.woff2" as="font" type="font/woff2" crossorigin>
`);
swap('<style>\n', `<style>
@font-face{font-family:"Anek Latin";src:url(anek-latin.woff2) format("woff2");font-weight:100 800;font-stretch:75% 125%;font-display:swap}
.home{position:fixed;left:calc(12px + var(--safe-l));top:calc(12px + var(--safe-t));min-height:46px;display:flex;align-items:center;gap:7px;padding:0 16px 0 10px;border-radius:14px;background:var(--panel);color:var(--ink);font-weight:600;font-size:15px;text-decoration:none}
.home:focus-visible{outline:3px solid var(--lit);outline-offset:2px}
body[data-ui=walk] .home,body[data-ui=over] .home{display:none}
@media(min-width:800px){.home{left:calc(18px + var(--safe-l));top:calc(18px + var(--safe-t))}}
`);
swap('<script src="house.js"></script>', `<a class="home" href="../"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${esc(SITE.author)}</a>
<script src="house.js"></script>`);
swap('  <h3>How this follows your plans</h3>', `  <p>A project by <a href="../">${esc(SITE.author)}</a>. <a href="../work/${project.slug}/">Read how it was made</a>.</p>
  <h3>How this follows the plans</h3>`);
swap('inside the 7.5 × 8 ft space you marked', 'inside the 7.5 × 8 ft space marked on the plan');
swap('as the three arched windows in your façade picture', 'as three arched windows, as in the façade picture');
swap('Please check before you build', 'To check before building');
swap('need approval from BBMP or your local authority', 'need approval from the local authority');
if (/\byour?\b/i.test(html.slice(html.indexOf('How this follows the plans'), html.indexOf('Real-world objects')))) throw new Error('A note to the owner is still in index.html');
writeFileSync(resolve(OUT, 'index.html'), html);
console.log(`public/house/: ${readdirSync(OUT).length} files`);
