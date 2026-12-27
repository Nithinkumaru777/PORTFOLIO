/**
 * Puts a finished Arunodaya walk-through (built outside this repo) into public/, served as /house/ or /house-2/.
 *
 *   node scripts/import-house.mjs <folder with the built walk-through: index.html, house.js, scene.json, …> [arunodaya | arunodaya-2]
 *
 * The files are copied as they are, apart from two:
 *   index.html  this site's share details, the typeface served from here instead of Google, a way back to the portfolio
 *   both        notes written to the owner ("as you drew it") reworded for visitors
 * Fails loudly if the page no longer looks as expected.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PROJECTS, SITE } from '../src/content.ts';

/** Per design: what is reworded in the room notes (scene) and in the page. */
const HOUSES = {
  arunodaya: {
    heading: 'How this follows your plans',
    scene: [
      ['with the wash basin outside the door as you drew it.', 'with the wash basin outside the door.'],
      ['Frangipani and flower planters stand along the front edge.', 'Potted trees and flower planters stand along the front edge.'],
      ['Lift controls and machinery, as marked on your plan.', 'Lift controls and machinery, as marked on the plan.'],
      ['The tall block from your façade picture.', 'The tall block from the façade picture.'],
    ],
    page: [
      ['inside the 7.5 × 8 ft space you marked', 'inside the 7.5 × 8 ft space marked on the plan'],
      ['as the three arched windows in your façade picture', 'as three arched windows, as in the façade picture'],
    ],
  },
  'arunodaya-2': {
    heading: 'How this follows your new plans',
    scene: [
      ['The corner sofa stands against the north wall, as you drew it.', 'The corner sofa stands against the north wall.'],
      ['Bed against the north wall as you drew it, TV opposite', 'Bed against the north wall, TV opposite'],
    ],
    page: [
      ['follow your four new plans', 'follow four new plans'],
      ['keep the proportions of your drawings', 'keep the proportions of the drawings'],
      ['your plans have windows on the south wall', 'the plans have windows on the south wall'],
      ['Ask your architect to widen them.', 'They need to be widened.'],
    ],
  },
};

const [src, slug = 'arunodaya'] = process.argv.slice(2);
if (!src || !existsSync(resolve(src, 'house.js'))) throw new Error('Pass the folder of the built walk-through (it holds house.js)');
const house = HOUSES[slug];
if (!house) throw new Error(`Unknown design "${slug}". Known: ${Object.keys(HOUSES).join(', ')}`);
const project = PROJECTS.find((p) => p.slug === slug);
const other = PROJECTS.find((p) => p.slug === project.related.slug);
const PUBLIC = resolve(import.meta.dirname, '../public');
const OUT = resolve(PUBLIC, project.demo.path);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

mkdirSync(OUT, { recursive: true });
// Files kept here that do not come from the build.
const OWN = ['anek-latin.woff2', 'anek-latin-OFL.txt', 'share.jpg'];
for (const f of readdirSync(OUT)) if (!OWN.includes(f)) rmSync(resolve(OUT, f));
for (const f of readdirSync(src)) if (f !== 'index.html') copyFileSync(resolve(src, f), resolve(OUT, f));
for (const f of OWN.slice(0, 2)) if (!existsSync(resolve(OUT, f))) copyFileSync(resolve(PUBLIC, 'house', f), resolve(OUT, f));

/** Replaces text that must occur exactly once. */
const once = (text, from, to) => {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`Expected once, found ${n} times: ${from.slice(0, 80)}`);
  return text.replace(from, () => to);
};
/** No note may still speak to the owner of the plans. */
const forVisitors = (text, where) => {
  const left = text.match(/.{0,40}(?:\byours?\b|as you drew).{0,20}/i);
  if (left) throw new Error(`A note to the owner is still in ${where}: ${left[0]}`);
};

let scene = readFileSync(resolve(src, 'scene.json'), 'utf8');
for (const [from, to] of house.scene) scene = once(scene, from, to);
forVisitors(JSON.stringify(JSON.parse(scene).rooms), 'scene.json');
writeFileSync(resolve(OUT, 'scene.json'), scene);

let html = readFileSync(resolve(src, 'index.html'), 'utf8');
const swap = (from, to) => { html = once(html, from, to); };
const cut = (re, to) => {
  if (!re.test(html)) throw new Error(`Not found in index.html: ${re}`);
  html = html.replace(re, () => to);
};

const url = `${SITE.url}/${project.demo.path}`;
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
swap(`  <h3>${house.heading}</h3>`, `  <p>A project by <a href="../">${esc(SITE.author)}</a>. <a href="../work/${project.slug}/">Read how it was made</a> or <a href="../${other.demo.path}">walk through ${slug === 'arunodaya' ? 'the second design' : 'the first design'}</a>.</p>
  <h3>How this follows the plans</h3>`);
for (const [from, to] of house.page) swap(from, to);
swap('Please check before you build', 'To check before building');
swap('need approval from BBMP or your local authority', 'need approval from the local authority');
forVisitors(html.slice(html.indexOf('How this follows the plans'), html.indexOf('Real-world objects')), 'index.html');
writeFileSync(resolve(OUT, 'index.html'), html);
console.log(`public/${project.demo.path}: ${readdirSync(OUT).length} files`);
