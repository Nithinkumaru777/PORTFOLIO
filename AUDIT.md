# Portfolio audit — Nithin Kumar U

Audited 2026-12-09 against the live site (https://nithinkumaru777.github.io/PORTFOLIO/, `gh-pages`) and the `main` source.
Evidence: `tests/screenshots/before/` (90 full-page captures: 15 pages × 1440 / 1024 / 390 × light / dark) and `tests/screenshots/before/health.json` (console errors, layout shift, load time, overflow and broken links per page), produced by `tests/capture.spec.ts`.

> Working-copy note: on arrival `index.html` held an uncommitted experiment (a different "navbar_wrap / u-container" layout loading `src/shortscut/`). It was not part of the deployed site. It is preserved untouched at `src/shortscut/index.experiment.html` (untracked) and the generated `index.html` was restored from `scripts/gen-pages.mjs`.

## 1. The design system (as found)

Source: `src/tokens.css`, `src/styles/site.css`, `src/styles/fonts.css`, `DESIGN.md`. It is Motion Index's "type-foundry specimen sheet × lab notebook" system.

| Kind | Tokens |
|---|---|
| Light | `--paper #f4efe6` · `--paper-2 #ebe4d6` · `--paper-3 #dfd6c4` · `--ink #17140f` · `--ink-2 #4d463b` · `--ink-3 #6b6355` · `--rule rgb(23 20 15/.16)` · `--rule-strong /.32` |
| Dark | `--paper #14120e` · `--paper-2 #1d1a15` · `--paper-3 #2a261f` · `--ink #f1ebdf` · `--ink-2 #c2b9a8` · `--ink-3 #9c9382` |
| Accent | `--accent #e8481f` (dark `#f04e27`) · `--accent-ink #b22d0c` (dark `#ff7350`) for small text · `--on-accent` ink |
| Type | Display **Fraunces Variable** (SOFT/WONK axes) · UI **Schibsted Grotesk Variable** 15/1.55 · Labels **JetBrains Mono Variable** 11.5px uppercase, 0.04em |
| Motion | `--ease-out/-in-out/-spring/-expo`; `--t-press 90` → `--t-hero 1200ms`, all divided by `--speed` |
| Layout | 56px sticky top bar, `clamp(18px,3vw,44px)` gutters, 12-col grid, 1px hairline rules, faint 16px dot-grid paper |
| Components | `mi-topbar`, `.sec / .sec-head / .sec-kicker`, `.cta / .cta-ghost / .link`, `.pgv-card` (project card), `.asp-pill` (availability), `.cfs` (contact form), `.css-story` (case study), `⌘K` palette, source drawer, corner Byte robot |

## 2. Each project's real source of truth

| Project | Source found | Real look | Visual on the live site |
|---|---|---|---|
| CabMitra / Driver Mitra Taxi | private repo `Nithinkumaru777/driver-mitra-taxi` (Astro 7 + Tailwind 4), run locally | royal blue `#0B3D91`, taxi yellow `#FFD400`, ink `#121826`; heavy condensed display caps; "Just pay ₹10,000 for your car booking", Dzire photo, call/WhatsApp CTAs | generic "LIVE SPECIMEN" bar-chart card |
| Zygo Cabs | **nothing in the workspace or on GitHub** | unknown | same generic card |
| Bluebirds Holidays | **no films or stills in the workspace** (only abstract placeholders in `motion-index/public/video`) | unknown | same generic card |
| Saakh | https://nithinkumaru777.github.io/saakh/ (repo `saakh`) | paper `#f6f6f3`, black ink, Source Serif 4 + Geist; sentence-style loan form, A–E risk band | same generic card, "Preview coming" |
| Meeting Action Log | https://nithinkumaru777.github.io/meeting-action-log/ | deep green-black `#101d1c`, yellow accent, serif headline "Know who owns what before things slip." | same generic card |
| Nexus Optimize & Mod | `fix anything/NexusOptimize/ui` (Electron renderer), served locally | obsidian `#04050a`, cyan `#4de8d4`, violet `#8b7bff`, frosted panels | same generic card |
| CipherGuard | `fix anything/cipherguard` — static demo dashboard with analyses pre-computed by the real pipeline (`docs/data/*.json`) | paper `#e9edf0`, ink `#14212b`, IBM Plex Sans/Mono, observed teal `#1b6e8c`, inferred violet `#6d4e9c` | same generic card |
| Motion Index | `../motion-index` run locally (its public URL **404s**) | identical to this portfolio's system | same generic card |
| Byte | https://github.com/Nithinkumaru777 (profile README) | GitHub dark `#0d1117`, warm brown Byte card | same generic card |

## 3. Issues, ranked by damage to a first impression

| # | Where | Issue | Severity |
|---|---|---|---|
| 1 | Home hero (all widths) | The 3D showcase is the hero. On a 390px phone the whole first screen is the 3D stage and its scene switcher; my name, what I do and any hire button are below the fold. The primary button is "Enter the Universe", not "Start a project". | Critical |
| 2 | Work grid, case studies, OG | All nine project visuals are one generic template (title + three bars + "LIVE SPECIMEN"). Nothing shows the real product. Case-study "chapters" reuse that same image four times. | Critical |
| 3 | Universe `/universe/` + hero | Planets are flat-shaded low-poly icosahedrons in palette colours with toy torus rings, a wireframe "sun cage", full ambient light (no terminator), uniform 0.16 dot stars, fog. Reads as a diagram, not space. | High |
| 4 | Top bar | Eight controls on every page (Universe, Progression, Play, Now, ⌘K, motion credits, 4-step speed, Pause all, Reduce motion, theme). Motion-lab tooling crowds out Work and Contact; on mobile it wraps to two rows. | High |
| 5 | Home order | After work: services → process → skills marquee → timeline → fun → Motion Lab (6 live demos) → testimonials → contact. No about section and no photo. Contact is ~11 screens deep. | High |
| 6 | Copy | Lab-notebook jargon instead of plain first person: "Projects as specimens", "Fly Byte's probe between planets and moons", "MY WORK AS A 3D UNIVERSE", "View source" buttons on marketing sections. | Medium |
| 7 | Design system | The last commit overrides the dark tokens with a cold blue-black (`--paper #0b0c12`) and hardcodes `theme-color #0d0e14`, breaking the warm paper/ink system in DESIGN.md. | Medium |
| 8 | Contact | `SITE.email` = `nithin@example.com`, WhatsApp = `wa.me/910000000000`, form endpoint = `formspree.io/f/TODO_REPLACE_ID`: the form always fails and shows a network error. | Medium |
| 9 | Links | "Open Motion Index" / Motion Lab "Open in Motion Index" link to `nithinkumaru777.github.io/motion-index/`, which is a **404**. `SITE.url` uses `/portfolio` while the site lives at `/PORTFOLIO/`, so canonical and OG URLs are wrong. | Medium |
| 10 | CabMitra copy | Copy promises "booking website, admin dashboard and driver app"; the repo contains the public website only. Dashboard and driver-app screens are not in the workspace. | Medium |
| 11 | Hero rotating word | The rotating-word slot clips its next word over the current one at 1440 ("websites" overlapped by the next line). | Low |
| 12 | `/work/nexus-optimize/` @ 390 | 22px horizontal overflow. | Low |
| 13 | Layout shift | The first capture's CLS figures are invalid (my counter registered one observer per page load, so values compounded). Lighthouse CLS on the old build was 0 on home and case studies (`tests/lighthouse/*.json`); the after-pass measures CLS per fresh context. | Info |
| 14 | Load | Live timings for case studies were 4–50 s on this network: every card has a `preload="none"` video plus a 3D canvas booted on idle; the full-page captures show lazy images never painting. | Low |
| 15 | Console | No console errors on any page (good). | — |

## 4. What changed for each issue

Filled in after the rebuild — see the "Audit issues → changes" table in [README.md](README.md#audit-issues--what-changed).
