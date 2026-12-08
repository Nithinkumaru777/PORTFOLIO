# Design System & Architecture — Nithin Kumar U Portfolio

Derived directly from **Motion Index** (`../motion-index`), maintaining its type-foundry specimen sheet × lab notebook aesthetic, tokens, motion rules, and interactive architecture.

---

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

---

## 2. Typography

Self-hosted via `@fontsource-variable` (Latin subset only):
- **Display**: `'Fraunces Variable', 'Iowan Old Style', Georgia, serif` (`font-optical-sizing: auto`, `SOFT` & `WONK` axes)
- **Interface & Body**: `'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif` (base `15px / 1.55`)
- **Metadata & Labels**: `'JetBrains Mono Variable', ui-monospace, monospace` (`11.5px`, `0.04em` tracking, uppercase)

### Type Scale
- **Hero H1**: `clamp(52px, 10.5vw, 168px) / 0.86`, Fraunces 340, `-0.045em`
- **Section H2**: `clamp(30px, 4vw, 54px) / 1.0`, Fraunces 400, `-0.025em`
- **Card / Step Title**: `clamp(18px, 1.8vw, 24px) / 1.15`, Fraunces 450 or Schibsted 600
- **Body**: `15px–17px / 1.55`, Schibsted 400
- **Mono Kicker / Specimen ID**: `11px–11.5px`, JetBrains Mono 500, uppercase

---

## 3. Layout & Section Order

Responsive from `360px` to `1920px`, with sticky `56px` top bar (`mi-topbar`), `clamp(18px, 3vw, 44px)` horizontal margins, 12-column CSS Grid, and `1px solid var(--rule)` hairline borders:

1. **Hero**: Split-char display name (`ANIM-240`), rotating discipline slot (`ANIM-015`), live Bengaluru IST clock, `"Available for work"` pulse (`ANIM-248`), magnetic CTAs (`ANIM-047`), and specimen summary sheet.
2. **Selected Work**: Asymmetric 12-column grid of client, college, personal and hackathon builds with hover/focus video previews (`ANIM-241`), solo deep-links (`?solo=<slug>`), and cross-document View Transitions (`ANIM-134`) into `/work/<slug>/` (`ANIM-242`).
3. **Services**: 5 scoped disciplines with Motion Index Category L line-icon animations (`ANIM-203`, `ANIM-201`, `ANIM-213`, `ANIM-178`, `ANIM-179`).
4. **Process**: Pinned step story (`Brief → Design → Build → Launch → Support`, `ANIM-037`).
5. **Skills Marquee**: Dual-band kinetic marquee (`ANIM-243`) accelerated and direction-flipped by scroll velocity (`ANIM-018`).
6. **Timeline**: Scroll-driven vertical SVG path draw (`ANIM-244`).
7. **Things I Make for Fun**: 3-column specimen shelf featuring **BYTE: ONE SHOT** (Playwright-recorded looping gameplay clip + `Play` button opening `/play/` or `?play` overlay), **Motion Index**, and **Byte** (GitHub profile).
8. **Motion Lab**: 6 live Shadow-DOM specimens from Motion Index (`ANIM-028`, `ANIM-031`, `ANIM-060`, `ANIM-215` lazy WebGL, `ANIM-088`, `ANIM-229`).
9. **Testimonials**: Accessible quote carousel (`ANIM-245`) with explicit sample-quote banner.
10. **Contact**: Inline-validated form with animated checkmark success state (`ANIM-246`), click-to-copy email button (`"Copied"` for 2 s), and direct WhatsApp & GitHub links.
11. **Footer**: Pointer-reactive kinetic name band (`ANIM-247`).
12. **Corner Companion**: Scroll-reactive SVG Byte robot (`scripts/lib/byte.ts` re-coloured to paper/ink/vermilion).

---

## 4. Reference Pattern → Motion Index / Original Mapping

Every interaction idea distilled in [`REFERENCE_NOTES.md`](./REFERENCE_NOTES.md) is mapped to a Motion Index specimen ID (`data-uses="ANIM-xxx"`) or a newly engineered original animation in our own visual system:

| Reference Pattern (`REFERENCE_NOTES.md`) | Portfolio Implementation | Motion ID / Source | Reduced-Motion & Off-Screen Behaviour |
|---|---|---|---|
| High-impact hero identity + immediate fast-path to work | Split-char Fraunces name reveal + rotating discipline slot + magnetic CTAs + live IST clock | `ANIM-240`, `ANIM-015`, `ANIM-047`, `ANIM-248` | Static crisp typography, no vertical slide/magnetic pull, pulse freezes |
| Framed interactive project showcase with live previews | 12-column specimen cards playing muted MP4/WebM on hover/focus | `ANIM-241` | Poster JPEG shown; video stays paused under reduced motion / pause all |
| Seamless transition from project card into full detail | Cross-document `@view-transition` morphing card cover & title into `/work/<slug>/` scroll story | `ANIM-134` + `ANIM-242` | `@view-transition { navigation: none }` under reduced motion |
| Career & technology progression view | Scroll-driven vertical SVG path draw + velocity-reactive dual skills marquee | `ANIM-244`, `ANIM-243`, `ANIM-018` | Full path drawn statically; marquee paused |
| "Things made for fun" callout with playable game entry | Dedicated 3-card shelf (**BYTE: ONE SHOT** with looping Playwright preview clip + `Play`, **Motion Index**, **Byte**) | `ANIM-241` + **Original** `GAME-BYTE` | Preview clip pauses when off-screen or under reduced motion |
| Full-screen `/play` arcade game + instant return to work | Original **BYTE: ONE SHOT** side-scrolling brawler/platformer at `/play/`, `?play` overlay, and `⌘K` palette | **Original** (`src/game/`) | Screen shake & hit flash disabled under reduced motion; pauses on tab hide |
| Click-to-copy email micro-interaction | Direct copy button in Contact flipping label to `"Copied"` for `2000ms` with live status announcement | **Original** (`src/sections/contact.ts`) + `ANIM-061` | Instant text flip without scale bounce |
| Theme / mode switching & hardware-friendly controls | Sticky top bar with circular clip-path theme reveal, global speed (`0.25×–2×`), `Pause all`, `Reduce motion`, `Show motion credits`, `⌘K` palette | `ANIM-140`, `ANIM-076`, `ANIM-061`, `ANIM-071` | Instant theme swap without clip-path circle; global pause freezes CSS/GSAP/rAF |
| Playful personal signature | Corner Byte SVG robot reacting to scroll velocity & waving at Contact | **Original** (adapted from `Nithinkumaru777/Nithinkumaru777`) | Static posture, no spring tilt or bounce |

---

## 5. Motion Rules
- **Properties**: `transform` and `opacity` first; `clip-path` / `stroke-dashoffset` only when integral.
- **Easing**: `--ease-out`, `--ease-in-out`, `--ease-spring`, `--ease-expo`.
- **Durations** (all divided by `--speed`):
  - `--t-press`: `90ms`
  - `--t-hover`: `160ms`
  - `--t-ui`: `240ms`
  - `--t-panel`: `380ms`
  - `--t-reveal`: `700ms`
  - `--t-hero`: `1200ms`
- **Accessibility**: Every animation honours `prefers-reduced-motion` and the site `Reduce motion` switch; `Pause all` freezes CSS, WAAPI, GSAP, and rAF loops; off-screen specimens pause via `IntersectionObserver`.

---

## 6. Game Design Spec — "BYTE: ONE SHOT" (`/play/` & `?play`)
- **Palette**: Strictly the portfolio's warm paper (`#f4efe6`), ink (`#17140f` / `#14120e`), muted paper-2/3 tones (`#dfd6c4`, `#2a261f`), and vermilion (`#e8481f` / `#f04e27`).
- **Canvas & Loop**: Internal `384×216` (16:9) crisp pixel buffer scaled by integer multiples (`image-rendering: pixelated`), fixed-timestep `60 Hz` accumulator, auto-paused on `document.hidden`, lazy-loaded via dynamic `import()` so the home page pays `0 KB` upfront.
- **Hero**: Pixel-art Byte derived from the silhouette in `scripts/lib/byte.ts` (capsule chassis, dark visor with blinking eyes, antenna with glowing vermilion orb, legs & arms).
- **World**: Stylised Bengaluru night parallax — Namma Metro elevated viaduct & passing train, Bengaluru skyline silhouettes, warm glowing roadside chai stall, and street-level platforms.
- **Enemies & Boss (3 Stages + Boss)**:
  - Stage 1 (*Indiranagar Viaduct*): **Glitch Blobs** (bouncy corrupted slime)
  - Stage 2 (*MG Road Chai Lane*): **Null Pointers** (fast darting `NULL` spears) + Glitch Blobs
  - Stage 3 (*Koramangala Night Shift*): **404 Ghosts** (floating translucent phantoms) + mixed wave
  - Boss (*The Deadline*): Giant ticking calendar/clock monolith **DEADLINE** with slam waves, spawning bug minions, and a clear telegraphed vulnerability window.
- **Controls**: `WASD` / Arrows move, `O` hit, `P` jump, `O + P` antenna zap special (costs combo/charge or cooldown), `Enter` start/pause, `Esc` pause, `M` mute/unmute; touch buttons on phones; optional Gamepad API polling.
- **Juice & Audio**: Hit-stop frames, screen shake (disabled under reduced motion), squash & stretch, combo counter, cookie pickups (`+50`), health hearts (`5 HP`), local high score (`localStorage` wrapped in `try/catch`), procedural WebAudio chiptune SFX (muted until first keypress, toggled by `M`).
