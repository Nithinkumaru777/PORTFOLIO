# Design System & Architecture — Nithin Kumar U Portfolio

Derived directly from **Motion Index** (`../motion-index`), maintaining its type-foundry specimen sheet × lab notebook aesthetic, tokens, motion rules, and interactive architecture.

## 1. Colour Tokens (`src/tokens.css`)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f4efe6` | `#14120e` | Primary page canvas |
| `--paper-2` | `#ebe4d6` | `#1d1a15` | Stage / code / subtle surface |
| `--paper-3` | `#dfd6c4` | `#2a261f` | Media placeholder surface |
| `--ink` | `#17140f` | `#f1ebdf` | Primary text & strong rules |
| `--ink-2` | `#4d463b` | `#c2b9a8` | Body copy & secondary labels (≥ 4.5:1) |
| `--ink-3` | `#6b6355` | `#9c9382` | Metadata & tertiary mono labels |
| `--rule` | `rgb(23 20 15 / 0.16)` | `rgb(241 235 223 / 0.16)` | Hairline dividers |
| `--rule-strong` | `rgb(23 20 15 / 0.32)` | `rgb(241 235 223 / 0.34)` | Interactive borders & dot grid |
| `--accent` | `#e8481f` | `#f04e27` | Vermilion accent (fills, dots, borders) |
| `--accent-ink` | `#b22d0c` | `#ff7350` | Accessible small accent text (≥ 4.5:1) |
| `--accent-soft` | `#f6b39f` | `#6e2613` | Soft highlight |
| `--accent-deep` | `#8f2408` | `#ffb19c` | Deep accent |
| `--on-accent` | `#17140f` | `#14120e` | Ink on vermilion surfaces |

No other accent colours, no decorative gradients, no emoji. Faint dot-grid paper (`radial-gradient(var(--rule-strong) 0.9px, transparent 1px) 0 0 / 16px 16px`) is used on specimen stages and hero/lab surfaces.

## 2. Typography

Self-hosted via `@fontsource-variable` (Latin subset only):
- **Display**: `'Fraunces Variable', 'Iowan Old Style', Georgia, serif` (`font-optical-sizing: auto`, `SOFT` & `WONK` axes)
- **Interface & Body**: `'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif` (base `15px / 1.5`)
- **Metadata & Labels**: `'JetBrains Mono Variable', ui-monospace, monospace` (`11.5px`, `0.04em` tracking, uppercase)

### Type Scale
- **Hero H1**: `clamp(52px, 10.5vw, 168px) / 0.86`, Fraunces 340, `-0.045em`
- **Section H2**: `clamp(30px, 4vw, 54px) / 1.0`, Fraunces 400, `-0.025em`
- **Card / Step Title**: `clamp(18px, 1.8vw, 24px) / 1.15`, Fraunces 450 or Schibsted 600
- **Body**: `15px–17px / 1.55`, Schibsted 400
- **Mono Kicker / Specimen ID**: `11px–11.5px`, JetBrains Mono 500, uppercase

## 3. Layout Grid
- Responsive from `360px` to `1920px`.
- Sticky `56px` top bar (`mi-topbar`) with brand, search/palette button, motion-credits toggle, speed control (`0.25× / 0.5× / 1× / 2×`), Pause all, Reduce motion switch, and Theme switch.
- Horizontal padding: `clamp(18px, 3vw, 44px)`.
- 12-column CSS Grid for Selected Work (`span 6` on tablet, `span 7 / 5` editorial rhythm or `span 4` on desktop), Services, Motion Lab, and Case Studies.
- All sections separated by `1px solid var(--rule)` or `1px solid var(--ink)` hairline borders.

## 4. Motion Rules
- **Properties**: `transform` and `opacity` first; `clip-path` / `stroke-dashoffset` only when integral.
- **Easing**: `--ease-out`, `--ease-in-out`, `--ease-spring`, `--ease-expo`.
- **Durations** (all divided by `--speed`):
  - `--t-press`: `90ms`
  - `--t-hover`: `160ms`
  - `--t-ui`: `240ms`
  - `--t-panel`: `380ms`
  - `--t-reveal`: `700ms`
  - `--t-hero`: `1200ms`
- **Accessibility**: Every animation honours `prefers-reduced-motion` and the site Reduce motion switch; Pause all freezes CSS, WAAPI, GSAP, and rAF loops; off-screen specimens pause via `IntersectionObserver`.

## 5. Motion Index ANIM IDs Map

| ANIM ID | Prefix | Where Used |
|---|---|---|
| `ANIM-240` | `hns-` | Home hero name split reveal ("Nithin Kumar U") |
| `ANIM-015` | `rws-` | Hero rotating word slot ("websites / dashboards / AI tools / apps / ad films") |
| `ANIM-248` | `asp-` | Hero "Available for work" status pulse |
| `ANIM-047` | `mag-` | Hero magnetic buttons ("Start a project", "See the work") |
| `ANIM-140` | `vt-theme` | Circular reveal theme switch from pointer coordinates |
| `ANIM-076` | `seg` | Top bar sliding speed indicator |
| `ANIM-061` | `tb-btn` | Top bar press-scale tactile feedback |
| `ANIM-071` | `switch` | Top bar Reduce motion & Show motion credits switches |
| `ANIM-241` | `pgv-` | Selected work project grid with hover video previews |
| `ANIM-203` | `ico-` | Services icon: Websites (code brackets) |
| `ANIM-201` | `ico-` | Services icon: Dashboards & admin panels (chart bars) |
| `ANIM-213` | `ico-` | Services icon: AI tools (sparkles twinkle) |
| `ANIM-178` | `ico-` | Services icon: Mobile apps (phone ring) |
| `ANIM-179` | `ico-` | Services icon: Ad films & creatives (video record) |
| `ANIM-037` | `pss-` | Process section pinned step story (Brief → Support) |
| `ANIM-243` | `skm-` | Skills marquee bands |
| `ANIM-018` | `km-` | Scroll-velocity acceleration & direction flip on skills marquee |
| `ANIM-244` | `tpd-` | Timeline with scroll-driven vertical SVG path draw |
| `ANIM-028` | `sfb-` | Motion Lab specimen #1 (Text — Split-flap board) |
| `ANIM-031` | `pds-` | Motion Lab specimen #2 (Scroll — Path draw scroll) |
| `ANIM-060` | `els-` | Motion Lab specimen #3 (Cursor — Elastic string) |
| `ANIM-215` | `tho-` | Motion Lab specimen #4 (WebGL — Three.js hero object, lazy-loaded) |
| `ANIM-088` | `cf3-` | Motion Lab specimen #5 (Card — 3D card flip) |
| `ANIM-229` | `rcm-` | Motion Lab specimen #6 (Data viz — Radar chart morph) |
| `ANIM-245` | `tc-` | Testimonials carousel with sample-quote banner |
| `ANIM-246` | `cfs-` | Contact form with inline validation & SVG checkmark success state |
| `ANIM-247` | `fkn-` | Footer kinetic scrolling name |
| `ANIM-242` | `css-` | Case-study scroll story (`/work/<slug>/`) |
| `ANIM-134` | `xd-` | Cross-document View Transitions between home cards and case studies |
| `ANIM-046` | `lenis` | Lenis smooth scroll (off under reduced motion) |
