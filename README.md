# Nithin Kumar U — Personal Portfolio

Personal portfolio website for **Nithin Kumar U** (college student and freelance developer in Bengaluru, India), built on the **Motion Index** design system (warm paper, ink, and one vermilion accent; Fraunces Variable, Schibsted Grotesk Variable, JetBrains Mono Variable) and featuring an original playable Bengaluru-night arcade game **BYTE: ONE SHOT**.

- **Live URL (GitHub Pages):** https://nithinkumaru777.github.io/PORTFOLIO/
- **Play BYTE: ONE SHOT directly:** https://nithinkumaru777.github.io/PORTFOLIO/play/ (or `/?play`)
- **Repository:** https://github.com/Nithinkumaru777/PORTFOLIO

---

## How to run

Requires Node 20+ (tested on Node 24).

```bash
npm install
npm run gen:pages    # generates index.html, 9 case studies, /play, /now, 404, sitemap.xml, robots.txt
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
3. Regenerate static HTML pages and rebuild:
   ```bash
   npm run gen:pages && npm run build
   ```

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

- **GitHub Pages (Live):** Published from `gh-pages` branch to https://nithinkumaru777.github.io/PORTFOLIO/.
- **GitHub Actions workflow:** Saved at `scripts/deploy-workflow.yml` (local OAuth token does not include the `workflow` scope to push `.github/workflows/` directly). To enable auto-deploy on push to `main`:
  1. Copy `scripts/deploy-workflow.yml` into `.github/workflows/deploy.yml` in the GitHub UI (or after `gh auth refresh -s workflow`).
  2. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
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
