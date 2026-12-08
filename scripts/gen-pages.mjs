import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  SITE,
  HERO,
  PROJECTS,
  SERVICES,
  PROCESS,
  SKILLS,
  TIMELINE,
  FUN_THINGS,
  LAB_SPECIMENS,
  TESTIMONIALS,
  NOW_PAGE,
} from '../src/content.ts';

const ROOT = resolve(import.meta.dirname, '..');

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Crect width='26' height='26' fill='%23f4efe6'/%3E%3Ccircle cx='9' cy='13' r='6.5' fill='none' stroke='%2317140f' stroke-width='1.2'/%3E%3Ccircle cx='17' cy='13' r='6.5' fill='%23e8481f'/%3E%3C/svg%3E";

const SERVICE_SVGS = {
  code: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ic-r" d="m16 18 6-6-6-6"/><path class="ic-l" d="m8 6-6 6 6 6"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18"/><path class="ic-b1" d="M7 20V12"/><path class="ic-b2" d="M12 20V6"/><path class="ic-b3" d="M17 20V10"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ic-sp1" d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path class="ic-sp2" d="M19 16v4M17 18h4M5 4v3M3.5 5.5h3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><g class="ic-ph"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></g></svg>`,
  video: `<svg viewBox="0 0 24 24" aria-hidden="true"><g class="ic-rec"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3Z"/></g></svg>`,
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function splitHeroChars(name) {
  const parts = name.split(' ');
  const line1 = parts.slice(0, 1).join(' ');
  const line2 = parts.slice(1).join(' ');
  let idx = 0;
  const renderLine = (txt) =>
    `<span class="line" aria-hidden="true">${[...txt]
      .map((ch) =>
        ch === ' '
          ? `<span class="ch">&nbsp;</span>`
          : `<span class="ch" style="--i:${idx++}">${esc(ch)}</span>`
      )
      .join('')}</span>`;
  return renderLine(line1) + renderLine(line2);
}

function headHtml({ title, description, canonical, base, page, ogImage = 'img/og-home.png', jsonLd = '', preloadImg = '' }) {
  const absOg = `${SITE.url.replace(/\/$/, '')}/${ogImage}`;
  return `<!doctype html>
<html lang="en" data-base="${base}" data-page="${page}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(SITE.author)}">
  <meta name="theme-color" content="#0d0e14">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="icon" href="${FAVICON}">
  ${preloadImg ? `<link rel="preload" as="image" href="${esc(preloadImg)}" fetchpriority="high">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(absOg)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(absOg)}">
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
  <script>
    try {
      var t = localStorage.getItem('nk:theme') || 'dark';
      document.documentElement.dataset.theme = t;
      var m = document.querySelector('meta[name=theme-color]');
      if (m) m.setAttribute('content', t === 'dark' ? '#0d0e14' : '#f4efe6');
    } catch (e) { document.documentElement.dataset.theme = 'dark'; }
  </script>
  <script type="module" src="/src/boot.ts"></script>
</head>`;
}

function footerHtml(base) {
  const names = Array.from({ length: 4 }, () => `<span>${esc(SITE.author)}</span>`).join('');
  return `
  <footer class="site-footer" data-uses="ANIM-247">
    <div class="fkn-top">
      <p class="mono">${esc(SITE.edition)} · ${esc(SITE.location)} · Crafted with Motion Index</p>
      <button type="button" class="src-btn" data-view-source="footer">View source</button>
    </div>
    <div class="fkn-band" aria-hidden="true">
      <div class="fkn-track">${names}</div>
    </div>
    <div class="fkn-row">
      <p>© 2026 ${esc(SITE.author)}, Bengaluru</p>
      <nav aria-label="Footer">
        <a href="${base}universe/">Universe</a>
        <a href="${base}progression/">Progression</a>
        <a href="${base}#work">Work</a>
        <a href="${base}#fun">For fun</a>
        <a href="${base}play/">Play</a>
        <a href="${base}now/">Now</a>
        <a href="${base}#contact">Contact</a>
        <a href="${esc(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </div>
  </footer>`;
}

function buildHomeHtml() {
  const personJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.author,
    url: SITE.url,
    jobTitle: SITE.role,
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
    sameAs: [SITE.githubUrl],
  });

  const rotatingList = [...HERO.rotatingWords, HERO.rotatingWords[0]]
    .map((w) => `<b>${esc(w)}</b>`)
    .join('');

  const projectsHtml = PROJECTS.map(
    (p) => `
      <article class="pgv-card" data-span="${p.span ?? 6}" data-slug="${esc(p.slug)}" data-uses="ANIM-241">
        <div class="pgv-head">
          <span class="pgv-id mono">${esc(p.id)}</span>
          <span class="pgv-meta mono"><span>${esc(p.year)}</span><span>${esc(p.status)}</span></span>
        </div>
        <a class="pgv-link" href="./work/${esc(p.slug)}/">
          <span class="pgv-media">
            <img src="./${esc(p.poster)}" alt="${esc(p.title)} — ${esc(p.tagline)}" width="800" height="500" loading="lazy" decoding="async" />
            ${
              p.videoMp4
                ? `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1">${
                    p.videoWebm ? `<source src="./${esc(p.videoWebm)}" type="video/webm">` : ''
                  }<source src="./${esc(p.videoMp4)}" type="video/mp4"></video>`
                : ''
            }
            ${!p.hasRealPreview ? '<span class="pgv-badge">Preview coming</span>' : ''}
          </span>
          <span class="pgv-body">
            <h3 class="pgv-title">${esc(p.title)}</h3>
            <p class="pgv-tagline">${esc(p.tagline)}</p>
            <p class="pgv-role">${esc(p.role)}</p>
            <span class="pgv-chips">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</span>
          </span>
        </a>
        <div class="pgv-foot">
          <a href="./work/${esc(p.slug)}/">Read case study →</a>
          <a href="./?solo=${esc(p.slug)}" title="Open ${esc(p.title)} in solo mode">Solo link</a>
        </div>
      </article>`
  ).join('');

  const servicesHtml = SERVICES.map(
    (s) => `
      <article class="svc-card" data-uses="${esc(s.animId)}">
        <div class="svc-top">
          <div class="svc-ico" aria-hidden="true">${SERVICE_SVGS[s.iconKey]}</div>
          <span class="mono" style="color:var(--ink-3)">${esc(s.id)}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </article>`
  ).join('');

  const processHtml = PROCESS.map(
    (step) => `
      <li data-step="${esc(step.num)}" data-title="${esc(step.title)}" data-deliverable="${esc(step.deliverable)}">
        <div class="pss-step-head">
          <span class="pss-step-num mono">${esc(step.num)}</span>
          <h3>${esc(step.title)}</h3>
        </div>
        <p>${esc(step.body)}</p>
        <p class="pss-step-deliv mono">${esc(step.deliverable)}</p>
      </li>`
  ).join('');

  const skillRow = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  const timelineHtml = TIMELINE.map(
    (item) => `
      <li>
        <span class="tpd-year mono">${esc(item.year)}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.detail)}</p>
      </li>`
  ).join('');

  const funHtml = FUN_THINGS.map(
    (item) => `
      <article class="fun-card${item.kind === 'game' ? ' is-game' : ''}" data-uses="ANIM-241">
        <div class="fun-head">
          <span class="mono" style="color:var(--accent-ink)">${esc(item.id)}</span>
          <span class="mono" style="color:var(--ink-3)">${esc(item.meta)}</span>
        </div>
        <div class="fun-media">
          <img src="./${esc(item.poster)}" alt="${esc(item.title)} preview" width="800" height="450" loading="lazy" decoding="async" />
          ${
            item.videoMp4
              ? `<video muted loop playsinline preload="none" poster="./${esc(item.poster)}" aria-hidden="true" tabindex="-1">${
                  item.videoWebm ? `<source src="./${esc(item.videoWebm)}" type="video/webm">` : ''
                }<source src="./${esc(item.videoMp4)}" type="video/mp4"></video>`
              : ''
          }
        </div>
        <div class="fun-body">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.tagline)}</p>
        </div>
        <div class="fun-foot">
          ${
            item.kind === 'game'
              ? `<a class="cta fun-play-btn" href="${esc(item.href)}">${esc(item.ctaLabel)}</a>
                 <a class="link mono" href="${esc(item.secondaryHref || './?play')}" data-open-play>${esc(item.secondaryLabel || 'Full screen (?play)')}</a>`
              : `<a class="cta-ghost" href="${esc(item.href)}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.ctaLabel)}</a>
                 ${item.secondaryHref ? `<a class="link mono" href="${esc(item.secondaryHref)}">${esc(item.secondaryLabel)}</a>` : ''}`
          }
        </div>
      </article>`
  ).join('');

  const labHtml = LAB_SPECIMENS.map(
    (spec) => `
      <article class="lab-card" data-uses="${esc(spec.id)}">
        <div class="lab-head">
          <span class="lab-id mono">${esc(spec.id)}</span>
          <span class="lab-cat mono">${esc(spec.category)}</span>
        </div>
        <div class="lab-stage">
          <mi-lab-demo slug="${esc(spec.slug)}"></mi-lab-demo>
        </div>
        <div class="lab-foot">
          <h3>${esc(spec.title)}</h3>
          <p>${esc(spec.note)}</p>
          <a class="lab-open" href="${esc(SITE.motionIndexUrl.replace(/\/$/, ''))}/${esc(spec.motionIndexHash)}" target="_blank" rel="noopener noreferrer">Open in Motion Index →</a>
        </div>
      </article>`
  ).join('');

  const testimonialsHtml = TESTIMONIALS.items
    .map(
      (t, i) => `
      <figure class="tc-slide"${i > 0 ? ' hidden' : ''}>
        <blockquote>${esc(t.quote)}</blockquote>
        <figcaption><b>${esc(t.name)}</b>${esc(t.role)}</figcaption>
      </figure>`
    )
    .join('');

  return `${headHtml({
    title: `${SITE.author} — Websites, dashboards, AI tools, apps & ad films`,
    description: HERO.sub,
    canonical: `${SITE.url}/`,
    base: './',
    page: 'home',
    jsonLd: personJsonLd,
  })}
<body id="top">
  <a class="skip" href="#main">Skip to main content</a>
  <mi-topbar></mi-topbar>

  <main id="main" tabindex="-1">
    <!-- 1. Split-Screen 3D Mission Showcase Hero -->
    <header class="hero sc-hero">
      <div class="sc-frame">
        <div class="sc-stage">
          <canvas class="sc-canvas" aria-label="Interactive 3D portfolio preview"></canvas>
          <div class="sc-hud-top">
            <div class="sc-switcher" role="group" aria-label="3D preview scenes">
              <button type="button" class="sc-switch-btn is-active"><span class="mono">01</span><span>Orbital</span></button>
              <button type="button" class="sc-switch-btn"><span class="mono">02</span><span>Lattice</span></button>
              <button type="button" class="sc-switch-btn"><span class="mono">03</span><span>CabMitra</span></button>
              <button type="button" class="sc-switch-btn"><span class="mono">04</span><span>CipherGuard</span></button>
              <button type="button" class="sc-switch-btn"><span class="mono">05</span><span>Byte Core</span></button>
            </div>
            <div class="sc-hud-controls">
              <button type="button" class="sc-tour-btn mono" aria-pressed="true">Auto tour: ON</button>
              <button type="button" class="sc-skip-btn mono">Skip preview</button>
            </div>
          </div>
          <div class="sc-hud-bottom">
            <div>
              <p class="mono sc-now-kicker">Now showing · <span data-sc="title">Orbital Portfolio</span></p>
              <p class="sc-now-sub" data-sc="sub">9 real builds orbiting in 3D space</p>
            </div>
            <a class="sc-now-link mono" data-sc="link" href="./universe/#cabmitra">Inspect in Universe →</a>
          </div>
        </div>

        <div class="sc-pitch">
          <p class="hero-kicker mono">
            <b>${esc(SITE.edition)}</b>
            <span>Bengaluru, IN</span>
            <span class="hero-ist" aria-label="Current Bengaluru time">--:--:-- IST</span>
            <button type="button" class="src-btn" data-view-source="hero">View source</button>
          </p>

          <div class="sc-pitch-body">
            <p class="mono sc-eyebrow">MY WORK AS A 3D UNIVERSE</p>
            <h1 class="hns-name" aria-label="${esc(HERO.name)}" data-uses="ANIM-240">${splitHeroChars(HERO.name)}</h1>

            <p class="rws" data-uses="ANIM-015">
              <span>${esc(HERO.prefix)}</span>
              <span class="rws-slot" aria-hidden="true"><span class="rws-list">${rotatingList}</span></span>
              <span class="sr">${esc(HERO.rotatingWords.join(', '))}</span>
              <span>${esc(HERO.suffix)}</span>
            </p>

            <p class="hero-sub">Fly Byte’s probe between planets and moons: every client build, AI tool, mobile app and skill in one interactive space—or scroll straight into the portfolio.</p>

            <div class="hero-cta">
              <a class="cta mag-btn" href="./universe/" data-uses="ANIM-047"><span class="mag-label">Enter the Universe</span></a>
              <button type="button" class="cta-ghost mag-btn" data-browse-portfolio data-uses="ANIM-047"><span class="mag-label">Or browse the portfolio →</span></button>
            </div>

            <div class="sc-status-row">
              <span class="asp-pill" data-state="open" data-uses="ANIM-248"><i aria-hidden="true"></i><span>Available for work</span></span>
              <a class="mono sc-prog-link" href="./progression/">Tech Progression →</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating 3D Cartridge Launcher (?oneshot) -->
      <div class="cartridge-dock">
        <button type="button" class="cartridge-btn" data-open-play aria-label="Play BYTE: ONE SHOT arcade game (?oneshot)">
          <span class="cartridge-grip" aria-hidden="true"></span>
          <span class="cartridge-art">
            <img src="./video/byte-one-shot.jpg" alt="BYTE: ONE SHOT pixel game cartridge" width="120" height="68" loading="eager" />
          </span>
          <span class="cartridge-label mono">
            <b>BYTE: ONE SHOT</b>
            <span class="cartridge-pill">Play</span>
          </span>
        </button>
      </div>
    </header>

    <!-- 2. Selected Work -->
    <section id="work" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">01 · Selected work</p>
            <h2>Projects as specimens</h2>
            <p class="sec-desc">Hover or focus any project card to preview its motion. Open a card for the full scroll-driven case study, or share its solo link directly.</p>
          </div>
          <div class="sec-actions">
            <button type="button" class="src-btn" data-view-source="work">View source</button>
          </div>
        </div>
        <div class="pgv-grid">${projectsHtml}</div>
      </div>
    </section>

    <!-- 3. Services -->
    <section id="services" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">02 · Services</p>
            <h2>What I build</h2>
            <p class="sec-desc">Scoped engineering and commercial creative work built to ship quickly and stay maintainable.</p>
          </div>
        </div>
        <div class="svc-grid">${servicesHtml}</div>
      </div>
    </section>

    <!-- 4. Process -->
    <section id="process" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">03 · Process</p>
            <h2>Brief to support</h2>
            <p class="sec-desc">Five clear stages from initial scope to production launch and ongoing updates.</p>
          </div>
        </div>
        <div class="pss" data-uses="ANIM-037">
          <div class="pss-pin">
            <div class="pss-vis dot-paper" data-on="01">
              <p class="mono" style="color:var(--ink-3)">Active stage</p>
              <div class="pss-n">01</div>
              <div>
                <div class="pss-vis-title">Brief</div>
                <p class="pss-vis-deliv mono">${esc(PROCESS[0].deliverable)}</p>
              </div>
            </div>
          </div>
          <ol class="pss-steps">${processHtml}</ol>
        </div>
      </div>
    </section>

    <!-- 5. Skills Marquee -->
    <section id="skills" class="skm dot-paper" aria-label="Skills and tools" data-uses="ANIM-243">
      <div class="skm-band" data-uses="ANIM-018">
        <div class="skm-track">${skillRow(SKILLS.primary)}${skillRow(SKILLS.primary)}</div>
      </div>
      <div class="skm-band">
        <div class="skm-track is-secondary">${skillRow(SKILLS.secondary)}${skillRow(SKILLS.secondary)}</div>
      </div>
    </section>

    <!-- 6. Timeline -->
    <section id="timeline" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">04 · Timeline</p>
            <h2>Recent log</h2>
            <p class="sec-desc">Client work, college builds, hackathon entries and personal tools shipped so far.</p>
          </div>
        </div>
        <div class="tpd-body" data-uses="ANIM-244">
          <svg class="tpd-line" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
            <path class="tpd-track" d="M10 0V100"/>
            <path class="tpd-draw" d="M10 0V100" pathLength="1"/>
          </svg>
          <ol class="tpd-list">${timelineHtml}</ol>
        </div>
      </div>
    </section>

    <!-- 6b. Things I make for fun -->
    <section id="fun" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">05 · Things I make for fun</p>
            <h2>Games, tools &amp; companions</h2>
            <p class="sec-desc">Side builds made for the joy of craft: a playable Bengaluru night arcade brawler, a 254-specimen motion catalogue, and my GitHub robot buddy.</p>
          </div>
          <div class="sec-actions">
            <a class="link mono" href="./play/">Launch BYTE: ONE SHOT →</a>
          </div>
        </div>
        <div class="fun-grid">${funHtml}</div>
      </div>
    </section>

    <!-- 7. Motion Lab -->
    <section id="lab" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">06 · Motion Lab</p>
            <h2>Live specimens from Motion Index</h2>
            <p class="sec-desc">Six live Shadow-DOM specimens embedded from my 254-animation library. Each lazy-mounts near the viewport and pauses automatically off-screen.</p>
          </div>
          <div class="sec-actions">
            <a class="link mono" href="${esc(SITE.motionIndexUrl)}" target="_blank" rel="noopener noreferrer">Open full catalogue →</a>
          </div>
        </div>
        <div class="lab-grid">${labHtml}</div>
      </div>
    </section>

    <!-- 8. Testimonials -->
    <section id="testimonials" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">06 · Testimonials</p>
            <h2>Client notes</h2>
          </div>
        </div>
        <div class="tc" aria-roledescription="carousel" aria-label="Client testimonials" data-uses="ANIM-245">
          <p class="tc-tag">${esc(TESTIMONIALS.notice)}</p>
          <div class="tc-stage" aria-live="off">${testimonialsHtml}</div>
          <div class="tc-nav">
            <button type="button" data-go="-1" aria-label="Previous quote">Prev</button>
            <span class="tc-count">1 / ${TESTIMONIALS.items.length}</span>
            <button type="button" data-go="1" aria-label="Next quote">Next</button>
            <button type="button" class="tc-pause" aria-pressed="false">Pause</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Contact -->
    <section id="contact" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">07 · Contact</p>
            <h2>Start a project</h2>
            <p class="sec-desc">Tell me what you are building, your timeline, and what matters most. I reply directly.</p>
          </div>
        </div>

        <div class="contact-grid">
          <div class="cfs" data-uses="ANIM-246">
            <form class="cfs-form" novalidate data-endpoint="${esc(SITE.contactEndpoint)}">
              <div class="cfs-field">
                <label for="cfs-name">Your name</label>
                <input id="cfs-name" name="name" type="text" required autocomplete="name" aria-describedby="cfs-name-err" placeholder="Rohan Sharma">
                <span class="cfs-err" id="cfs-name-err" role="alert"></span>
              </div>
              <div class="cfs-field">
                <label for="cfs-email">Email</label>
                <input id="cfs-email" name="email" type="email" required autocomplete="email" aria-describedby="cfs-email-err" placeholder="rohan@company.in">
                <span class="cfs-err" id="cfs-email-err" role="alert"></span>
              </div>
              <div class="cfs-field cfs-wide">
                <label for="cfs-msg">What do you need?</label>
                <textarea id="cfs-msg" name="message" rows="4" required aria-describedby="cfs-msg-err" placeholder="Booking website, admin dashboard, AI tool, app or ad film — share a quick brief."></textarea>
                <span class="cfs-err" id="cfs-msg-err" role="alert"></span>
              </div>
              <p class="cfs-net-err" role="alert"></p>
              <button type="submit" class="cfs-send"><span>Send message</span><i aria-hidden="true"></i></button>
            </form>

            <div class="cfs-done" hidden>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="20" pathLength="1"/>
                <path d="M15 24.5l6 6 12-13" pathLength="1"/>
              </svg>
              <h3 tabindex="-1">Message sent, <span class="cfs-who">friend</span>.</h3>
              <p>Thanks for reaching out. I will review your brief and reply shortly.</p>
              <button type="button" class="cfs-again">Send another message</button>
            </div>
          </div>

          <aside class="contact-aside dot-paper">
            <p class="mono" style="color:var(--accent-ink)">Direct channels</p>
            <h3>Prefer a quick chat?</h3>
            <p>Reach out directly on WhatsApp for project enquiries, or browse my code on GitHub.</p>
            <div class="contact-links">
              <button type="button" class="copy-email-btn" data-email="${esc(SITE.email)}" data-uses="ANIM-061">
                <span class="copy-email-label">${esc(SITE.email)}</span>
                <span class="mono copy-email-hint">Copy</span>
              </button>
              <a href="${esc(SITE.whatsappUrl)}" target="_blank" rel="noopener noreferrer"><span>Message on WhatsApp</span><span class="mono">→</span></a>
              <a href="${esc(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer"><span>GitHub · Nithinkumaru777</span><span class="mono">→</span></a>
            </div>
            <p class="mono" style="color:var(--ink-3)">${esc(SITE.availabilityNote)}</p>
          </aside>
        </div>
      </div>
    </section>
  </main>

  ${footerHtml('./')}
</body>
</html>`;
}

function buildCaseStudyHtml(project, index) {
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const base = '../../';
  const framesHtml = project.chapters
    .map(
      (ch, i) => `
      <div class="css-frame${i === 0 ? ' is-on' : ''}">
        <img src="${base}${esc(ch.visual)}" alt="${esc(project.title)} — ${esc(ch.title)}" width="800" height="500" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">
      </div>`
    )
    .join('');

  const stepsHtml = project.chapters
    .map(
      (ch, i) => `
      <li class="${i === 0 ? 'is-on' : ''}" data-caption="${esc(ch.caption)}">
        <span class="mono" style="color:var(--accent-ink)">0${i + 1} · ${esc(ch.caption)}</span>
        <h2>${esc(ch.title)}</h2>
        <p>${esc(ch.body)}</p>
      </li>`
    )
    .join('');

  const links = [];
  if (project.liveUrl && !project.liveUrl.startsWith('TODO')) {
    links.push(`<a class="cta" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Visit live project</a>`);
  }
  if (project.repoUrl && !project.repoUrl.startsWith('TODO')) {
    links.push(`<a class="cta-ghost" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View GitHub repo</a>`);
  }

  return `${headHtml({
    title: `${project.title} — Case study · ${SITE.author}`,
    description: project.summary,
    canonical: `${SITE.url}/work/${project.slug}/`,
    base,
    page: 'case-study',
    preloadImg: `${base}${project.poster}`,
  })}
<body id="top">
  <a class="skip" href="#main">Skip to case study</a>
  <mi-topbar></mi-topbar>

  <main id="main" tabindex="-1">
    <header class="cs-hero">
      <div class="cs-hero-inner">
        <a class="cs-back mono" href="${base}#work">← All work</a>
        <div class="cs-meta mono">
          <span class="cs-id">${esc(project.id)}</span>
          <span>${esc(project.category)}</span>
          <span>${esc(project.role)}</span>
          <span>${esc(project.year)}</span>
          <span>${esc(project.status)}</span>
        </div>
        <h1 class="xd-title">${esc(project.title)}</h1>
        <p class="cs-summary">${esc(project.summary)}</p>
        ${links.length ? `<div class="hero-cta" style="margin-top:4px">${links.join('')}</div>` : ''}
        <figure class="cs-cover xd-cover" data-uses="ANIM-134">
          <img src="${base}${esc(project.poster)}" alt="${esc(project.title)} cover preview" width="800" height="500" fetchpriority="high">
        </figure>
      </div>
    </header>

    <section class="sec">
      <div class="sec-inner">
        <div class="css-story" data-uses="ANIM-242">
          <div class="css-pin">
            ${framesHtml}
            <div class="css-bar">
              <span class="css-count">1 / ${project.chapters.length}</span>
              <span class="css-caption">${esc(project.chapters[0].caption)}</span>
            </div>
          </div>
          <ol class="css-steps">${stepsHtml}</ol>
        </div>

        <dl class="cs-facts">
          <div><dt class="mono">Role</dt><dd>${esc(project.role)}</dd></div>
          <div><dt class="mono">Stack</dt><dd>${esc(project.stack.join(' · '))}</dd></div>
          <div><dt class="mono">Result</dt><dd>${esc(project.result)}</dd></div>
          <div><dt class="mono">Share</dt><dd><a class="link" href="${base}?solo=${esc(project.slug)}">Open solo view</a></dd></div>
        </dl>
      </div>
    </section>

    <section class="sec">
      <div class="sec-inner">
        <a class="cs-next" href="${base}work/${esc(next.slug)}/">
          <div>
            <p class="mono" style="color:var(--accent-ink)">Next project · ${esc(next.id)}</p>
            <strong>${esc(next.title)}</strong>
          </div>
          <span class="mono">Open case study →</span>
        </a>
      </div>
    </section>
  </main>

  ${footerHtml(base)}
</body>
</html>`;
}

function buildNowHtml() {
  const base = '../';
  return `${headHtml({
    title: `Now — ${SITE.author}`,
    description: NOW_PAGE.intro,
    canonical: `${SITE.url}/now/`,
    base,
    page: 'now',
  })}
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <mi-topbar></mi-topbar>

  <main id="main" tabindex="-1">
    <section class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">Now · Updated ${esc(NOW_PAGE.updated)} · ${esc(NOW_PAGE.location)}</p>
            <h1 style="font:360 clamp(40px,7vw,92px)/0.94 var(--font-display);letter-spacing:-0.035em">What I am working on</h1>
            <p class="sec-desc">${esc(NOW_PAGE.intro)}</p>
          </div>
          <div class="sec-actions">
            <a class="link mono" href="${base}">← Back home</a>
          </div>
        </div>

        <div class="now-grid">
          ${NOW_PAGE.blocks
            .map(
              (b) => `
            <article class="now-card">
              <p class="mono" style="color:var(--accent-ink)">${esc(b.label)}</p>
              <h2>${esc(b.title)}</h2>
              <p>${esc(b.body)}</p>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  </main>

  ${footerHtml(base)}
</body>
</html>`;
}

function buildUniverseHtml() {
  const base = '../';
  return `${headHtml({
    title: `3D Universe — ${SITE.author}`,
    description: 'Explore Nithin Kumar U’s 9 projects as orbiting planets in an interactive Three.js 3D Universe.',
    canonical: `${SITE.url}/universe/`,
    base,
    page: 'universe',
  })}
<body id="top" class="uni-page">
  <a class="skip" href="#universe-root">Skip to 3D Universe</a>
  <mi-topbar></mi-topbar>
  <main id="universe-root" class="uni-shell" tabindex="-1">
    <canvas class="uni-canvas" aria-label="Interactive 3D project universe"></canvas>

    <aside class="uni-sidebar" aria-label="Orbiting project planets">
      <div class="uni-side-head">
        <p class="mono" style="color:var(--accent-ink)">09 PLANETS · ORBITAL MAP</p>
        <div class="uni-side-btns">
          <button type="button" class="play-btn" data-uni-act="auto" aria-pressed="true">Orbit: ON</button>
          <button type="button" class="play-btn" data-uni-act="reset">Reset View</button>
        </div>
      </div>
      <div class="uni-list"></div>
      <p class="mono uni-controls-hint">Drag to orbit · Scroll to zoom · WASD move · Click any planet</p>
    </aside>

    <section class="uni-brief" aria-label="Selected planet mission brief">
      <p class="mono" data-uni="meta" style="color:var(--accent-ink)">WORK-01 · Client work · 2026</p>
      <h1 data-uni="title">CabMitra / Driver Mitra Taxi</h1>
      <p class="uni-tagline" data-uni="tagline"></p>
      <p class="uni-summary" data-uni="summary"></p>
      <div class="pgv-chips" data-uni="stack"></div>
      <div class="uni-brief-actions">
        <a class="cta" data-uni="case" href="${base}work/cabmitra/">Open case study →</a>
        <a class="cta-ghost" data-uni="solo" href="${base}?solo=cabmitra">Solo view</a>
      </div>
    </section>
  </main>
</body>
</html>`;
}

function buildProgressionHtml() {
  const base = '../';
  const tracks = [
    {
      num: '01',
      title: 'Websites & Interactive UI',
      stack: ['TypeScript', 'Vite', 'Astro', 'GSAP', 'Lenis', 'Three.js', 'Shadow DOM'],
      projects: ['cabmitra', 'motion-index', 'byte'],
      note: 'Production booking sites, editorial portfolios, 254-specimen motion systems, and WebGL experiences.',
    },
    {
      num: '02',
      title: 'Dashboards & Mobile Apps',
      stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Mobile Apps', 'Admin Panels'],
      projects: ['cabmitra', 'zygo-cabs', 'meeting-action-log'],
      note: 'Multi-surface operations tools connecting customers, drivers, and dispatch teams.',
    },
    {
      num: '03',
      title: 'AI, Systems & Security',
      stack: ['Python', 'AI / ML', 'IPsec / IKEv2', 'Packet Analysis', 'Windows Desktop'],
      projects: ['saakh', 'cipherguard', 'nexus-optimize'],
      note: 'Explainable loan-risk models, passive VPN crypto-posture auditing (SIH 2026), and Windows utilities.',
    },
    {
      num: '04',
      title: 'Commercial Motion & Games',
      stack: ['Ad Films', 'Motion Graphics', 'Reels', 'Canvas 60 Hz', 'WebAudio'],
      projects: ['bluebirds-holidays'],
      note: 'Short-form commercial films for travel brands and browser pixel-art arcade games.',
    },
  ];

  const trackCards = tracks
    .map((tr) => {
      const links = tr.projects
        .map((slug) => PROJECTS.find((p) => p.slug === slug))
        .filter(Boolean)
        .map((p) => `<a class="link mono" href="${base}work/${esc(p.slug)}/">${esc(p.title)} →</a>`)
        .join('');
      return `
      <article class="prog-card">
        <div class="prog-head">
          <span class="mono" style="color:var(--accent-ink)">TRACK ${esc(tr.num)}</span>
          <span class="mono" style="color:var(--ink-3)">${tr.stack.length} technologies</span>
        </div>
        <h2>${esc(tr.title)}</h2>
        <p>${esc(tr.note)}</p>
        <div class="pgv-chips">${tr.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
        <div class="prog-links">${links}</div>
      </article>`;
    })
    .join('');

  return `${headHtml({
    title: `Tech Progression — ${SITE.author}`,
    description: 'Engineering stack and project progression across websites, dashboards, mobile apps, AI, security, and commercial motion.',
    canonical: `${SITE.url}/progression/`,
    base,
    page: 'progression',
  })}
<body id="top">
  <a class="skip" href="#main">Skip to Tech Progression</a>
  <mi-topbar></mi-topbar>
  <main id="main" tabindex="-1">
    <section class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">Tech Progression · Bengaluru, IN</p>
            <h1 style="font:360 clamp(40px,6.8vw,88px)/0.94 var(--font-display);letter-spacing:-0.035em">Stack &amp; build progression</h1>
            <p class="sec-desc">Four engineering and creative tracks mapped directly to shipped client systems, college builds, and hackathon entries.</p>
          </div>
          <div class="sec-actions">
            <a class="cta" href="${base}universe/">Explore in 3D Universe →</a>
          </div>
        </div>
        <div class="prog-grid">${trackCards}</div>
      </div>
    </section>
  </main>
  ${footerHtml(base)}
</body>
</html>`;
}

function buildPlayHtml() {
  const base = '../';
  return `${headHtml({
    title: `BYTE: ONE SHOT — Play · ${SITE.author}`,
    description: 'Play BYTE: ONE SHOT, an original Bengaluru night pixel-art brawler/platformer starring Byte.',
    canonical: `${SITE.url}/play/`,
    base,
    page: 'play',
  })}
<body id="top" class="play-page">
  <a class="skip" href="#play-root">Skip to game</a>
  <main id="play-root" class="play-shell" tabindex="-1"></main>
</body>
</html>`;
}

function build404Html() {
  return `${headHtml({
    title: `404 — Page not found · ${SITE.author}`,
    description: 'The requested page could not be found.',
    canonical: `${SITE.url}/404.html`,
    base: './',
    page: '404',
  })}
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <mi-topbar></mi-topbar>

  <main id="main" class="sec" tabindex="-1">
    <div class="sec-inner notfound">
      <p class="mono" style="color:var(--accent-ink)">ERR · 404</p>
      <h1>404</h1>
      <p>This specimen does not exist or has moved. Return to the portfolio index or press ⌘K / Ctrl+K to jump straight to a project.</p>
      <div class="hero-cta">
        <a class="cta" href="./">Back to portfolio</a>
        <a class="cta-ghost" href="./now/">Visit /now</a>
      </div>
    </div>
  </main>

  ${footerHtml('./')}
</body>
</html>`;
}

function writeOut(relPath, content) {
  const full = resolve(ROOT, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
}

// Generate all HTML pages
writeOut('index.html', buildHomeHtml());
PROJECTS.forEach((p, i) => writeOut(`work/${p.slug}/index.html`, buildCaseStudyHtml(p, i)));
writeOut('universe/index.html', buildUniverseHtml());
writeOut('progression/index.html', buildProgressionHtml());
writeOut('now/index.html', buildNowHtml());
writeOut('play/index.html', buildPlayHtml());
writeOut('404.html', build404Html());

// Generate sitemap.xml & robots.txt
const urls = [
  `${SITE.url}/`,
  `${SITE.url}/universe/`,
  `${SITE.url}/progression/`,
  `${SITE.url}/play/`,
  `${SITE.url}/now/`,
  ...PROJECTS.map((p) => `${SITE.url}/work/${p.slug}/`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
writeOut('public/sitemap.xml', sitemap);
writeOut('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Generated index.html, ${PROJECTS.length} case studies, now/index.html, 404.html, sitemap.xml and robots.txt.`);
