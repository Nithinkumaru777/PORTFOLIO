# Reference Study Notes (Ideas & Interaction Patterns Only)

Inspected in Playwright with Chrome at **1440×900** (desktop) and **390×844** (mobile) on 2026-12-08.
These notes capture **structure, pacing, and interaction mechanics only**. No code, text, images, icons, logos, colours, fonts, or pixel-exact layouts are copied into this portfolio.

---

## 1. Harma Davtian (`https://harmadavtian.com/`)

### Section order & purpose
1. **Top Masthead + Floating Nav Pills** (fixed/top): Identity (`Name / Location`) on the left; skewed pill navigation (`Home`, `Universe`, `Tech Progression`) on the right.
2. **Split Showcase Hero (single viewport on load)**:
   - Left pane: interactive live preview canvas showing a rotating tour of interactive scenes (`01 Skills lattice`, `02 Skillz`, `03 Career gallery`, `04 Orbital portfolio`, `05 About ride`, `06 Universe tour`, `07 Job moon`) with a `Skip preview` pill and a bottom-right `Now showing` indicator + gear toggle.
   - Right pane: bold display pitch, short explanatory copy, primary CTA (`Enter the universe`), and a secondary escape hatch (`or browse the portfolio →`) for visitors who want a fast scannable portfolio without waiting for WebGL.
3. **Sub-routes / Traditional Portfolio Views**: `/universe` (3D exploratory space), `/progression` (career/tech timeline), `/resume`, `/contact`, `/credits`.
4. **Compact Utility Footer**: domain/year on the left, flat horizontal route links on the right.

### Navigation pattern, page transitions & loading screen
- **Loading screen**: Immediate `.route-loading` ("Loading...") overlay during initial SPA hydration, fading out once the background canvas and preview stage are ready.
- **Navigation**: Multi-route SPA with top pill links and a mirrored footer link bar. Clear dual-track entry: interactive 3D showcase *or* direct portfolio browse.
- **Responsive (390px)**: Collapses from 2-column split frame into a vertical stacked card (preview stage above, pitch & CTAs below), drops the heavy ambient scene switcher chrome to keep mobile fast and legible.

### Interactions & animations (timing & feel)
- **Ambient background & grain**: Continuous subtle film-grain loop (`1200ms` infinite) and slow mood shift (`240s` loop) behind the framed showcase.
- **Scene-switch transitions**: Crisp glitch/fade entrance (`showcase-scene-glitch-in` `900ms`, `showcase-peek-fade` `600ms`, `showcase-scene-goto-in` `700ms`) as preview scenes cycle automatically (`Auto tour on`).
- **CTA & pill hover**: High-contrast solid fill shifts with crisp directional arrows (`→`) and instant tactile feedback.
- **Escape-hatch ergonomics**: Explicit `Skip preview` and `or browse the portfolio →` controls respect visitors on slow hardware or in a hurry.

### What makes it memorable
- Treats the portfolio as an **interactive showcase with an honest fast-path**: you immediately see live, moving work in a framed stage, can jump into a deeper interactive mode, or skip straight to structured career information.

---

## 2. Sujan Khadgi (`https://www.sujankhadgi.com/` & `/play`)

### Section order & purpose
1. **Ultra-minimal Header**:
   - Left: Name + a single plain-language bio sentence naming current work and **things made for fun**, including a direct inline link to `/play` ("One Shot").
   - Right: Vertical stack of 3 direct links (`X`, `LinkedIn`, `Email` with click-to-copy behaviour).
2. **Horizontal / Curved Project Showcase Carousel (Desktop) → Vertical Card Stack (Mobile)**:
   - Large clean device/product specimen cards arranged horizontally across the viewport on desktop (`1440px`), scrolling cleanly into a vertical stack (`2636px` tall) on mobile (`390px`).
   - Counter badge (`1 of 9`) indicates position in the showcase.
3. **Playable Game Trigger (3D Cartridge / Play Entry)**:
   - A tactile 3D game cartridge sits at the bottom centre of the home viewport; clicking it (or visiting `/play`) launches the browser arcade game full-screen over the site, with an **Eject** control to return to the portfolio.

### Navigation pattern, page transitions & loading screen
- **Loading screen**: Lightweight hidden `.tl-loader` element; the page renders content immediately with minimal blocking.
- **Navigation**: Virtually zero chrome—bio links + direct social/email links + the cartridge/play trigger. Clicking `One Shot` or the cartridge transitions into `/play` full-screen; clicking `Eject` returns cleanly to the portfolio.
- **Click-to-copy email**: Clicking the Email action copies the address to the clipboard and flips the label briefly from `Click to copy` to `Copied`.

### Interactions & animations (timing & feel)
- **Card carousel feel**: Smooth curved/arc horizontal flow on desktop with crisp hover/focus states; effortless vertical scroll on mobile (`390px`).
- **Click-to-copy micro-interaction**: Immediate state flip (`Click to copy` → `Copied`) with zero modal interruption.
- **Cartridge / Game launch**: Clicking the tactile object or `/play` opens a full-bleed dark arcade frame centred on the viewport, keeping `Controls ^` on bottom-left, `Eject` at bottom-centre, and `Sound off [M]` on bottom-right.

### The One Shot game (`/play`)
- **Genre**: Retro pixel-art arcade side-scrolling beat-'em-up / brawler rendered on a crisp low-resolution canvas (`368×256` internal pixel buffer scaled cleanly).
- **How it is reached**:
  1. Direct route `/play`
  2. Inline link from the home bio ("One Shot")
  3. Clicking the interactive cartridge docked at the bottom of the home page.
- **Game loop**:
  1. **Attract / Title screen**: Bold pixel logo + blinking `INSERT TOKEN` prompt + copyright/credit line.
  2. **Menu**: `START GAME` / `OPTIONS` navigated with `↑↓` and confirmed with `O` or `Enter`.
  3. **Active gameplay**: Side-scrolling combat stages with movement, melee attacks, jump, and a combined special move; includes a `Skip the game: see the work` accessibility escape link on mobile.
- **Controls**:
  - `W A S D` or Arrow keys: Move
  - `O`: Hit / Attack
  - `P`: Jump
  - `O + P`: Special move
  - `Enter`: Start / Pause
  - `M`: Toggle sound on/off (starts muted until player input)
  - `F`: Full screen
  - `Eject` button: Exit back to portfolio.

### What makes it memorable
- **Restraint + surprise**: The portfolio itself is whisper-quiet and scannable, which makes discovering a genuinely playable, responsive retro arcade game inside it feel like a genuine craft flex rather than clutter.
- **Low-friction utility**: Click-to-copy email, muted-by-default sound with `M` toggle, clear controls legend, and instant return to work.

---

## 3. Distilled Ideas We Will Adapt (Original Execution in Motion Index System)

| Idea from Reference Study | How We Adapt It Originally (Zero Copying) |
|---|---|
| Dual-track hero: live kinetic craft + clear fast-path to work | Motion Index specimen-sheet hero with split-char name (`ANIM-240`), rotating discipline slot (`ANIM-015`), live Bengaluru IST clock, and magnetic CTAs (`ANIM-047`) |
| Framed project showcase with live motion previews | Asymmetric 12-column specimen grid with hover/focus video previews (`ANIM-241`) and cross-document View Transitions (`ANIM-134`) into scroll-story case studies (`ANIM-242`) |
| "Things I make for fun" callout + playable browser game | Dedicated **Things I make for fun** section pairing **BYTE: ONE SHOT** (with Playwright-recorded looping preview clip + `Play` button) alongside **Motion Index** and **Byte** |
| Full-screen `/play` arcade game reachable from home & overlay | Original side-scrolling brawler/platformer **BYTE: ONE SHOT** starring pixel-art Byte in a stylised Bengaluru night (paper/ink/vermilion palette), reachable at `/play/`, via `?play` full-screen overlay, and via `⌘K` palette |
| Click-to-copy email with brief `"Copied"` feedback | Direct click-to-copy email button in the Contact section flipping to `"Copied"` for 2 s, paired with the `ANIM-246` form, WhatsApp, and GitHub links |
| Career/tech progression timeline | Scroll-driven vertical SVG path-draw timeline (`ANIM-244`) + velocity-reactive skills marquee (`ANIM-243` + `ANIM-018`) |
| Hardware-respecting motion controls & escape hatches | Motion Index global top bar: speed (`0.25×–2×`), `Pause all`, `Reduce motion`, `Show motion credits`, circular theme reveal (`ANIM-140`), and `⌘K` palette |
