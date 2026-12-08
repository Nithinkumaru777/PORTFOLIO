# Nithin Kumar U — Personal Portfolio

Personal portfolio website for **Nithin Kumar U** (college student and freelance developer in Bengaluru, India), built directly on the design tokens, typography, motion rules and live specimens of **Motion Index**.

- **Live URL (GitHub Pages):** https://nithinkumaru777.github.io/PORTFOLIO/
- **Repository:** https://github.com/Nithinkumaru777/PORTFOLIO

## How to run

Requires Node 24+ (or Node 20+). All package versions are pinned in `package.json`.

```bash
npm install
npm run gen:pages    # generates index.html, 9 case studies, /now, 404, sitemap.xml, robots.txt
npm run dev          # http://localhost:5173
npm run build        # production multi-page build in dist/
npm run preview      # serve dist/ at http://127.0.0.1:4173
npm run typecheck    # tsc --noEmit
npm test             # 21 Playwright tests (console errors, links, interactions)
npm run screenshots  # 48 screenshots (light/dark × 1440/390) + contact sheet
npm run lighthouse   # mobile & desktop Lighthouse audit (fails below 95)
```

## How to add a project or edit copy

Every piece of copy, project metadata, service, process step, skill, timeline entry, testimonial, `/now` block and link lives in **`src/content.ts`**.

1. Edit **`src/content.ts`** — add an object to `PROJECTS` (with `id: 'WORK-10'`, unique `slug`, `title`, `tagline`, `stack`, `chapters`, etc.) or update any text/URL in `SITE`, `HERO`, `SERVICES`, `PROCESS`, `TIMELINE`, `TESTIMONIALS`, or `NOW_PAGE`.
2. (Optional) Place a `public/video/<slug>.jpg` poster plus `<slug>.mp4` and `<slug>.webm` hover clips (under 400 KB), or run `npm run gen:previews`.
3. Regenerate the static HTML pages and rebuild:
   ```bash
   npm run gen:pages && npm run build
   ```

## Motion Index ANIM IDs used

| ANIM ID | Where used |
|---|---|
| `ANIM-240` | Hero name split reveal (`Nithin Kumar U`) |
| `ANIM-015` | Hero rotating word slot (`websites / dashboards / AI tools / apps / ad films`) |
| `ANIM-248` | Hero "Available for work" status pulse |
| `ANIM-047` | Magnetic hero CTA buttons |
| `ANIM-140` | Circular clip-path theme reveal from click point |
| `ANIM-076` | Top bar sliding speed indicator (`0.25× / 0.5× / 1× / 2×`) |
| `ANIM-061` | Top bar tactile press-scale buttons |
| `ANIM-071` | Top bar spring toggle switches (`Reduce motion`, `Show motion credits`) |
| `ANIM-241` | Selected work project grid with hover/touch video previews |
| `ANIM-203` | Services icon — Websites (code brackets) |
| `ANIM-201` | Services icon — Dashboards & admin panels (chart bars) |
| `ANIM-213` | Services icon — AI tools (sparkles twinkle) |
| `ANIM-178` | Services icon — Mobile apps (phone ring) |
| `ANIM-179` | Services icon — Ad films & creatives (video record) |
| `ANIM-037` | Process pinned step story (`Brief → Design → Build → Launch → Support`) |
| `ANIM-243` | Skills marquee bands |
| `ANIM-018` | Scroll-velocity boost and direction flip on skills marquee |
| `ANIM-244` | Timeline with scroll-driven vertical SVG path draw |
| `ANIM-028` | Motion Lab #1 — Split-flap board (Text) |
| `ANIM-031` | Motion Lab #2 — Path draw on scroll (Scroll) |
| `ANIM-060` | Motion Lab #3 — Elastic string (Cursor) |
| `ANIM-215` | Motion Lab #4 — Three.js hero object (WebGL, lazy-loaded) |
| `ANIM-088` | Motion Lab #5 — 3D card flip (Card) |
| `ANIM-229` | Motion Lab #6 — Radar chart morph (Data viz) |
| `ANIM-245` | Testimonials carousel |
| `ANIM-246` | Contact form with inline validation & animated SVG checkmark success state |
| `ANIM-247` | Footer pointer-reactive kinetic name |
| `ANIM-242` | Case-study scroll story (`/work/<slug>/`) |
| `ANIM-134` | Cross-document View Transitions (`@view-transition`) from cards to case studies |
| `ANIM-046` | Lenis smooth scroll (disabled under reduced motion and Pause all) |

## Lighthouse scores

Verified with `npm run lighthouse` (fails if any category drops below 95):

| Target | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Home (mobile) | 98 | 100 | 100 | 100 |
| Home (desktop) | 100 | 100 | 100 | 100 |
| Case study `/work/cabmitra/` (mobile) | 98 | 100 | 100 | 100 |
| Case study `/work/cabmitra/` (desktop) | 100 | 100 | 100 | 100 |

## Screenshot contact sheet

All 48 captures (12 pages × 2 themes × 2 viewports: 1440px and 390px) are combined in [`tests/screenshots/contact-sheet.jpg`](tests/screenshots/contact-sheet.jpg).

## Deploy

- **GitHub Pages (Live now):** Deployed from the `gh-pages` branch to https://nithinkumaru777.github.io/PORTFOLIO/.
- **Optional GitHub Actions auto-deploy:** A ready-to-use workflow is saved at `scripts/deploy-workflow.yml` (the local OAuth token did not include the `workflow` scope to push `.github/workflows/` directly). To switch to Actions auto-deploy on push to `main`:
  1. Copy `scripts/deploy-workflow.yml` to `.github/workflows/deploy.yml` in the GitHub UI (or push after `gh auth refresh -s workflow`).
  2. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
- **Vercel:** `vercel.json` is configured; import `Nithinkumaru777/PORTFOLIO` in Vercel for instant deploys.

## TODOs to fill in `src/content.ts`

- **`SITE.email`**: replace `nithin@example.com` with your real public contact email.
- **`SITE.whatsappUrl`**: replace `https://wa.me/910000000000` with your real WhatsApp number link.
- **`SITE.contactEndpoint`**: replace `https://formspree.io/f/TODO_REPLACE_ID` with your live Formspree or Web3Forms endpoint.
- **`SITE.motionIndexUrl`**: confirm or update once Motion Index is live at a public URL.
- **Client live URLs & approved metrics**: fill `liveUrl`, `result`, and chapter notes marked `TODO` for `CabMitra / Driver Mitra Taxi`, `Zygo Cabs`, and `Bluebirds Holidays`.
- **CipherGuard**: add `repoUrl` (if made public) and SIH 2026 outcome once finalized.
- **Real screenshots & preview clips**: replace the generated house-style placeholders (`public/video/<slug>.jpg/.mp4/.webm`) for `saakh`, `meeting-action-log`, `nexus-optimize`, and `cipherguard` (and set `hasRealPreview: true` in `src/content.ts`) once real captures are ready.
- **Real client testimonials**: replace the 3 clearly marked sample quotes in `TESTIMONIALS.items` once clients approve their quotes.
