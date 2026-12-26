// Honest stand-in posters for projects with no runnable UI or footage in this workspace yet.
// Built from the project's real description, in the portfolio palette, and labelled "Preview coming".
// Replace by dropping real media at public/video/<slug>.jpg (+ .webm/.mp4) and setting hasRealPreview: true.
import { resolve } from 'node:path';
import sharp from 'sharp';

const OUT = resolve(import.meta.dirname, '../public/video');
const INK = '#17140f', PAPER = '#f4efe6', P2 = '#2a261f', MUTED = '#9c9382', ACC = '#f04e27';
const W = 1280, H = 800;
const mono = 'font-family="Consolas, monospace"';
const serif = 'font-family="Georgia, serif"';
const dots = `<defs><pattern id="d" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.9" fill="${PAPER}" fill-opacity="0.13"/></pattern></defs><rect width="${W}" height="${H}" fill="${INK}"/><rect width="${W}" height="${H}" fill="url(#d)"/>`;
const badge = `<g transform="translate(${W - 252} 40)"><rect width="212" height="40" rx="20" fill="none" stroke="${ACC}" stroke-width="2"/><text x="106" y="26" ${mono} font-size="16" fill="${ACC}" text-anchor="middle" letter-spacing="2">PREVIEW COMING</text></g>`;
const label = (x, y, t, c = MUTED, s = 15) => `<text x="${x}" y="${y}" ${mono} font-size="${s}" fill="${c}" letter-spacing="1.5">${t}</text>`;

// Zygo Cabs: the three surfaces it actually has, sharing one trip lifecycle.
const zygo = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${dots}${badge}
${label(56, 66, 'ZYGO CABS · TAXI PLATFORM', ACC, 16)}
<text x="56" y="128" ${serif} font-size="44" fill="${PAPER}">Three apps, one trip.</text>
${[['CUSTOMER APP', 'Book a ride', 120], ['DRIVER APP', 'Accept the job', 520]].map(([t, s, x]) => `
<g transform="translate(${x} 200)"><rect width="220" height="440" rx="34" fill="${P2}" stroke="${PAPER}" stroke-opacity="0.35" stroke-width="2"/>
<rect x="24" y="40" width="172" height="190" rx="12" fill="${INK}"/><path d="M40 200 C 80 120, 140 170, 180 70" stroke="${ACC}" stroke-width="4" fill="none"/><circle cx="40" cy="200" r="7" fill="${PAPER}"/><circle cx="180" cy="70" r="7" fill="${ACC}"/>
<rect x="24" y="250" width="172" height="18" rx="9" fill="${PAPER}" fill-opacity="0.25"/><rect x="24" y="282" width="120" height="18" rx="9" fill="${PAPER}" fill-opacity="0.15"/>
<rect x="24" y="360" width="172" height="48" rx="24" fill="${ACC}"/><text x="110" y="390" ${mono} font-size="15" fill="${INK}" text-anchor="middle">${s}</text>
<text x="110" y="476" ${mono} font-size="15" fill="${MUTED}" text-anchor="middle" letter-spacing="1.5">${t}</text></g>`).join('')}
<g transform="translate(860 200)"><rect width="364" height="300" rx="14" fill="${P2}" stroke="${PAPER}" stroke-opacity="0.35" stroke-width="2"/>
<rect x="0" y="0" width="364" height="36" rx="14" fill="${INK}"/>${[0, 1, 2].map((i) => `<rect x="20" y="${60 + i * 64}" width="324" height="48" rx="8" fill="${INK}"/><circle cx="44" cy="${84 + i * 64}" r="8" fill="${i === 0 ? ACC : PAPER}" fill-opacity="${i === 0 ? 1 : 0.4}"/><rect x="64" y="${78 + i * 64}" width="${180 - i * 30}" height="12" rx="6" fill="${PAPER}" fill-opacity="0.3"/>`).join('')}
<text x="182" y="336" ${mono} font-size="15" fill="${MUTED}" text-anchor="middle" letter-spacing="1.5">ADMIN DASHBOARD</text></g>
<g transform="translate(860 560)">${['Requested', 'Accepted', 'Picked up', 'Completed'].map((s, i) => `<circle cx="${12 + i * 112}" cy="12" r="9" fill="${i < 3 ? ACC : 'none'}" stroke="${ACC}" stroke-width="2"/>${i < 3 ? `<line x1="${24 + i * 112}" y1="12" x2="${112 + i * 112}" y2="12" stroke="${ACC}" stroke-width="2"/>` : ''}<text x="${12 + i * 112}" y="44" ${mono} font-size="13" fill="${PAPER}" text-anchor="middle">${s}</text>`).join('')}</g>
${label(56, 760, 'STAND-IN DIAGRAM FROM THE PROJECT BRIEF · REAL SCREENS TO BE ADDED')}
</svg>`;

// Bluebirds Holidays: the formats delivered (9:16 Reels/Stories, 1:1 and 4:5 feed) with safe zones.
const frame = (x, y, w, h, t) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="10" fill="${P2}" stroke="${PAPER}" stroke-opacity="0.4" stroke-width="2"/>
<rect x="${w * 0.08}" y="${h * 0.12}" width="${w * 0.84}" height="${h * 0.7}" rx="6" fill="none" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="6 6"/>
<path d="M0 ${h * 0.62} C ${w * 0.3} ${h * 0.48}, ${w * 0.6} ${h * 0.7}, ${w} ${h * 0.52} L ${w} ${h} L 0 ${h} Z" fill="${PAPER}" fill-opacity="0.08"/>
<circle cx="${w * 0.72}" cy="${h * 0.3}" r="${w * 0.08}" fill="${PAPER}" fill-opacity="0.2"/>
<polygon points="${w / 2 - 14},${h / 2 - 18} ${w / 2 - 14},${h / 2 + 18} ${w / 2 + 18},${h / 2}" fill="${PAPER}" fill-opacity="0.85"/>
<text x="${w / 2}" y="${h + 30}" ${mono} font-size="15" fill="${MUTED}" text-anchor="middle" letter-spacing="1.5">${t}</text></g>`;
const blue = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${dots}${badge}
${label(56, 66, 'BLUEBIRDS HOLIDAYS · AD FILMS', ACC, 16)}
<text x="56" y="128" ${serif} font-size="44" fill="${PAPER}">One campaign, every format.</text>
${frame(110, 190, 270, 480, '9:16 · REELS &amp; STORIES')}${frame(470, 270, 330, 330, '1:1 · FEED')}${frame(890, 230, 300, 375, '4:5 · FEED')}
${label(56, 760, 'DASHED LINE = PLATFORM SAFE ZONE · FILM STILLS TO BE ADDED')}
</svg>`;

for (const [slug, svg] of [['zygo-cabs', zygo], ['bluebirds-holidays', blue]]) {
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(resolve(OUT, `${slug}.jpg`));
  console.log('wrote', slug);
}
