# Nithin Kumar U — Personal Portfolio

Personal portfolio website for **Nithin Kumar U** (college student and freelance developer in Bengaluru, India), built on the **Motion Index** design system (warm paper, ink, and one vermilion accent; Fraunces Variable, Schibsted Grotesk Variable, JetBrains Mono Variable) and featuring an original playable Bengaluru-night arcade game **BYTE: ONE SHOT**.

- **Live URL (GitHub Pages):** https://nithinkumaru777.github.io/PORTFOLIO/
- **Play BYTE: ONE SHOT directly:** https://nithinkumaru777.github.io/PORTFOLIO/play/ (or `/?play`)
- **Walk through the Arunodaya house directly:** https://nithinkumaru777.github.io/PORTFOLIO/house/ (first design) and https://nithinkumaru777.github.io/PORTFOLIO/house-2/ (2.0)
- **Repository:** https://github.com/Nithinkumaru777/PORTFOLIO

---

## How to run

Requires Node 20+ (tested on Node 24).

```bash
npm install
npm run gen:pages    # generates index.html, 12 case studies, /play, /now, 404, sitemap.xml, robots.txt
npm run dev          # http://localhost:5173
npm run build        # production multi-page build in dist/
npm run preview      # serve dist/ at http://127.0.0.1:4173
npm run typecheck    # tsc --noEmit
npm test             # 25 Playwright tests (zero console errors, all interactions + BYTE: ONE SHOT game tests)
npm run screenshots  # 52 screenshots (13 pages × light/dark × 1440/390) + contact sheet
npm run lighthouse   # mobile & desktop Lighthouse audit (fails below 95)
```

---

## How to edit content & add projects

All copy, links, contact config, projects, "Things I make for fun", services, process steps, skills, timeline entries, testimonials and `/now` blocks live in **`src/content.ts`**.

1. Edit **`src/content.ts`**:
   - Update `SITE` for email, WhatsApp URL, Formspree/Web3Forms `contactEndpoint`, and `motionIndexUrl`.
   - Add a new entry to `PROJECTS` (with unique `slug`, `id`, `title`, `tagline`, `stack`, `chapters`, etc.).
2. (Optional) Add `public/video/<slug>.jpg` plus `<slug>.mp4` / `<slug>.webm` hover preview clips (or run `npm run gen:previews`).
   Optional fields: `latest: true` puts a project beside the hero (one project only), `span: 12` gives it a full row, `demo` adds a button to something on this site, `film` replaces the still cover of its case study, `related` links two projects that belong together.
3. Regenerate static HTML pages and rebuild:
   ```bash
   npm run gen:pages && npm run build
   ```

---

## CANDY

The case study `/work/candy/` shows the assistant's real interface following a script: `public/video/candy-film.*` (20 seconds), `public/video/candy.*` (card) and `public/shots/candy-*.webp`. The hotel site, names and prices in it are made up. Its code is not public yet. Once it is, put the address into `repoUrl` in `src/content.ts`, and the case study shows "View the code".

---

## The walk-through houses (`/house/` and `/house-2/`)

Two designs of Arunodaya Residence on the same plot. `public/house/` is the first, `public/house-2/` is 2.0. Each is a finished build: a 3D walk-through with its own page, script and data files. Vite copies them as they are.

| Design | Folder | Size | A visitor loads (daytime) |
|---|---|---|---|
| Arunodaya Residence | `public/house/` | 55 MB | about 45 MB on a computer, 29 MB on a phone |
| Arunodaya Residence 2.0 | `public/house-2/` | 60 MB | about 49 MB on a computer, 33 MB on a phone |

Nothing of this loads before a visitor opens a house; the home page and the case studies load none of it.

- **Source code:** [`houses/arunodaya/`](houses/arunodaya/) and [`houses/arunodaya-2/`](houses/arunodaya-2/), each with its own README, `npm start` and `npm test`.
- **Bring in a new build:** `node scripts/import-house.mjs <folder with the built walk-through> [arunodaya | arunodaya-2]`. It adds this site's share details, the typeface and the way back to the portfolio, and rewords notes that were written to the owner of the plans.
- **Pictures and film:** `public/video/<slug>*` and `public/shots/<slug>-*`, taken from the walk-throughs themselves. The card poster and hover clip are composed with `node scripts/capture-projects.mjs compose <slug>`.
- **Objects and textures** in them are openly licensed. The credits are on each page, under Settings.

---

## Audit issues → what changed

Issue numbers refer to [AUDIT.md](AUDIT.md) §3. "Tested" means a check in `tests/portfolio.spec.ts`.

| # | Issue | What changed | Status |
|---|---|---|---|
| 1 | 3D showcase was the hero; no name or hire button on a phone's first screen | Text-first hero: name, one-line offer, "See my work" / "Start a project", latest real project beside it. The 3D canvas no longer loads on the home page. | Done, tested at 390px |
| 2 | Generic poster template everywhere | Real captured UI per project; case studies show the key screens with captions and a source line; per-project OG images (`npm run gen:og`). | Done |
| 3 | Universe planets look like a diagram | Real planet maps (Solar System Scope, CC BY 4.0, credited on the page), lit only by the sun so each planet has a day and night side; Earth clouds, Saturn's rings, Milky Way sky, axial tilts; selecting a planet glides the camera to its sunlit side. Home hero and top bar link to it ("Explore my work in 3D" / "3D view"). | Done, tested |
| 4 | Eight controls in the top bar | Top bar is Work · About · Play, Jump to (⌘K), theme, "Start a project". Speed, pause, reduce motion and motion credits are palette commands. | Done, tested |
| 5 | Contact ~11 screens deep, no About | Timeline and Motion Lab removed; About added; contact is the sixth section, fun projects after it. | Done |
| 6 | Lab-notebook jargon | Copy rewritten in plain first person in `src/content.ts` and the generator; "View source" buttons removed. | Done |
| 7 | Cold blue-black dark theme | Override removed; dark theme is the warm DESIGN.md palette; `theme-color` is `#14120e`. | Done |
| 8 | Placeholder email, WhatsApp and form endpoint | Placeholders are never rendered; with no endpoint the form opens a pre-filled email. Real values still needed in `SITE`. | Partly done, tested |
| 9 | Broken Motion Index link and `/portfolio` URLs | `SITE.url` uses `/PORTFOLIO`; Motion Index links go to its case study until it is deployed. | Done |
| 10 | CabMitra promised a dashboard and driver app | Copy claims the website only; the dashboard/app line is a TODO and is not published. | Done |
| 11 | Rotating word overlap | Rotating word removed. | Done |
| 12 | `/work/nexus-optimize/` overflowed at 390px | No case study overflows at 390px. | Done, tested |
| 14 | Slow loads | The home page no longer boots a 3D canvas; case-study screens lazy-load. Not re-measured with Lighthouse. | Not measured |

Text in `src/content.ts` after a `TODO` marker is never published (tested on every case study and solo view).

---

## Reference Ideas → What Was Built (Original Execution + Motion Index ANIM IDs)

Full study notes are in [`REFERENCE_NOTES.md`](./REFERENCE_NOTES.md) and the full design/motion architecture is in [`DESIGN.md`](./DESIGN.md). Zero code, text, images, icons, logos, colours, fonts or pixel-exact layouts were copied.

| Reference Idea (`REFERENCE_NOTES.md`) | What Was Built | Motion IDs / Source |
|---|---|---|
| High-impact hero identity + fast-path to work | Specimen-sheet hero with split-char Fraunces name, rotating discipline slot, live Bengaluru IST clock, `"Available for work"` pulse, and magnetic CTAs | `ANIM-240`, `ANIM-015`, `ANIM-248`, `ANIM-047` |
| Interactive framed project showcase with motion previews | 12-column project grid with hover/focus video previews and `?solo=<slug>` deep links | `ANIM-241` |
| Seamless transition into full case study | Cross-document View Transitions (`@view-transition`) growing card cover & title into `/work/<slug>/` scroll-driven case studies | `ANIM-134`, `ANIM-242` |
| Scoped services & structured workflow | 5 service cards with animated Category L line icons + pinned 5-step process story (`Brief → Support`) | `ANIM-203`, `ANIM-201`, `ANIM-213`, `ANIM-178`, `ANIM-179`, `ANIM-037` |
| Career / tech progression | Scroll-velocity dual skills marquee + scroll-driven vertical SVG timeline path draw | `ANIM-243`, `ANIM-018`, `ANIM-244` |
| "Things I make for fun" + playable arcade game | 3-card shelf pairing **BYTE: ONE SHOT** (Playwright-recorded looping gameplay clip + `Play` button), **Motion Index**, and **Byte** GitHub profile | `ANIM-241` + Original `src/game/` |
| Full-screen `/play` arcade game & overlay | **BYTE: ONE SHOT** at `/play/`, `?play` full-screen overlay, and `⌘K` palette; lazy-loaded (`9.7 KB` gzipped chunk, `0 KB` upfront on home) | Original `src/game/` |
| Click-to-copy email micro-interaction | Click-to-copy email button in Contact flipping to `"Copied"` for `2 s`, alongside inline-validated form + WhatsApp & GitHub links | `ANIM-246`, `ANIM-061` + `src/sections/contact.ts` |
| Global motion & theme controls | Sticky top bar with circular clip-path theme reveal, global speed (`0.25×–2×`), `Pause all`, `Reduce motion`, `Show motion credits`, and `⌘K` palette | `ANIM-140`, `ANIM-076`, `ANIM-061`, `ANIM-071`, `ANIM-046` |
| Live motion showcase & playful signature | 6 live Shadow-DOM Motion Lab specimens + scroll-reactive corner **Byte** robot companion + kinetic footer name | `ANIM-028`, `ANIM-031`, `ANIM-060`, `ANIM-215`, `ANIM-088`, `ANIM-229`, `ANIM-245`, `ANIM-247` |

---

## BYTE: ONE SHOT — Game Controls

Play at **`/play/`**, **`/?play`**, or via **`⌘K` → Play BYTE: ONE SHOT**.

- **Move:** `W A S D` or `Arrow Keys`
- **Hit / Punch:** `O`
- **Jump:** `P` (also `W` / `Up` / `Space`)
- **Special (Byte's Antenna Zap):** `O + P` together
- **Start / Pause:** `Enter`
- **Pause / Resume:** `Esc`
- **Mute / Unmute Sound:** `M` (starts muted until first keypress)
- **Mobile:** On-screen touch buttons (`◀`, `▶`, `O · HIT`, `P · JUMP`, `O+P · ZAP`)
- **Gamepad:** Standard Gamepad API supported (D-pad/stick move, A jump, X/B hit, LB/RB zap, Start pause)

---

## Lighthouse Scores

Verified with `npm run lighthouse` (fails if any score drops below 95):

| Target | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Home (mobile) | 98 | 100 | 100 | 100 |
| Home (desktop) | 100 | 100 | 100 | 100 |
| Case study `/work/cabmitra/` (mobile) | 96 | 100 | 100 | 100 |
| Case study `/work/cabmitra/` (desktop) | 100 | 100 | 100 | 100 |

---

## Screenshot Contact Sheet

All **52 captures** (13 pages × 2 themes × 2 viewports: `1440px` and `390px`, including `/play/`) are assembled in [`tests/screenshots/contact-sheet.jpg`](./tests/screenshots/contact-sheet.jpg).

---

## Deploy

- **Live:** https://nithinkumaru777.github.io/PORTFOLIO/ (GitHub Pages, served from the `gh-pages` branch). Linked from the GitHub profile README.
- **Publish a new version (current method):** `npm run gen:pages && npm run build`, then replace the contents of the `gh-pages` branch with `dist/` plus an empty `.nojekyll`, commit and push. Pages rebuilds in about a minute.
- **Auto-deploy on every push to `main` (optional upgrade):** the workflow is ready at `scripts/deploy-workflow.yml`. The local GitHub token lacks the `workflow` scope needed to push it, so:
  1. Run `gh auth refresh -s workflow` once (opens a browser to approve).
  2. Copy `scripts/deploy-workflow.yml` to `.github/workflows/deploy.yml`, commit and push.
  3. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
- **Vercel:** `vercel.json` is configured with `cleanUrls: true` and immutable asset caching; import `Nithinkumaru777/PORTFOLIO` in Vercel for instant deploys.

---

## TODOs to Fill in `src/content.ts`

- **`SITE.email`**: replace `nithin@example.com` with your real public contact email.
- **`SITE.whatsappUrl`**: replace `https://wa.me/910000000000` with your real WhatsApp number link.
- **`SITE.contactEndpoint`**: replace `https://formspree.io/f/TODO_REPLACE_ID` with your live Formspree or Web3Forms endpoint.
- **`SITE.motionIndexUrl`**: confirm or update once Motion Index is live at a public URL.
- **Client live URLs, metrics & approved screenshots**: fill `liveUrl`, `result`, and chapter notes marked `TODO` for `CabMitra / Driver Mitra Taxi`, `Zygo Cabs`, and `Bluebirds Holidays`.
- **CipherGuard**: add `repoUrl` (if made public) and SIH 2026 outcome once finalized.
- **Real screenshots & preview clips**: replace generated placeholders (`public/video/<slug>.jpg/.mp4/.webm`) for `saakh`, `meeting-action-log`, `nexus-optimize`, and `cipherguard` (and set `hasRealPreview: true`).
- **Real client testimonials**: replace the 3 clearly marked sample quotes in `TESTIMONIALS.items` once clients approve their quotes.
