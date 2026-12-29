import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  SITE,
  HERO,
  PROJECTS,
  SERVICES,
  PROCESS,
  SKILLS,
  FUN_THINGS,
  ABOUT,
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
  house: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ic-roof" d="m2.5 11 9.5-7.5 9.5 7.5"/><path d="M5 12v8.5h14V12"/><path d="M10 20.5V15h4v5.5"/></svg>`,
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
  <meta name="theme-color" content="#14120e">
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
      if (m) m.setAttribute('content', t === 'dark' ? '#14120e' : '#f4efe6');
    } catch (e) { document.documentElement.dataset.theme = 'dark'; }
  </script>
  ${page === 'play' || page === 'universe' ? '' : `<script>
    // Opening animation: once per session, decided before first paint (src/shell/intro.ts plays it).
    // ?intro forces it; automated browsers and ?solo links skip it; reduced motion gets the calm version.
    try {
      var q = new URLSearchParams(location.search);
      var red = localStorage.getItem('nk:reduced');
      var calm = red === '1' || (red === null && matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (q.has('intro') || (!navigator.webdriver && !q.has('solo') && !sessionStorage.getItem('nk:intro'))) {
        document.documentElement.dataset.intro = calm ? 'calm' : 'full';
      }
    } catch (e) {}
  </script>`}
  <script type="module" src="/src/boot.ts"></script>
</head>`;
}

function footerHtml(base) {
  const names = Array.from({ length: 4 }, () => `<span>${esc(SITE.author)}</span>`).join('');
  return `
  <footer class="site-footer" data-uses="ANIM-247">
    <div class="fkn-top">
      <p class="mono">${esc(SITE.edition)} · ${esc(SITE.location)} · Crafted with Motion Index</p>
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
        <a href="${base}#about">About</a>
        <a href="${base}play/">Play</a>
        <a href="${base}now/">Now</a>
        <a href="${base}#contact">Contact</a>
        <a href="${esc(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </div>
  </footer>`;
}

/** Content still marked TODO in src/content.ts is never published. */
/** Only the text before a TODO marker is published; a string that is all TODO is dropped. */
const pub = (s) => String(s ?? '').split('TODO')[0].trim();
const isTodo = (s) => !pub(s);
/** Placeholder contact details are hidden until real ones are set in content.ts. */
const hasEmail = !SITE.email.endsWith('@example.com');
const hasWhatsapp = !/0{6,}/.test(SITE.whatsappUrl);

function projectCard(p) {
  return `
      <article class="pgv-card" data-span="${p.span ?? 6}" data-slug="${esc(p.slug)}" data-uses="ANIM-241">
        <div class="pgv-head">
          <span class="pgv-id mono">${esc(p.category)}</span>
          <span class="pgv-meta mono"><span>${esc(p.year)}</span></span>
        </div>
        <a class="pgv-link" href="./work/${esc(p.slug)}/">
          <span class="pgv-media" style="--pj-bg:${esc(p.accent.bg)}">
            <img src="./${esc(p.poster)}" alt="${esc(p.title)}: ${esc(p.tagline)}" width="800" height="500" loading="lazy" decoding="async" />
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
          <a href="./work/${esc(p.slug)}/">Read the case study →</a>
          ${p.demo ? `<a class="pgv-demo" href="./${esc(p.demo.path)}">${esc(p.demo.label)} →</a>` : ''}
        </div>
      </article>`;
}

function contactLinksHtml() {
  return [
    hasEmail
      ? `<button type="button" class="copy-email-btn" data-email="${esc(SITE.email)}" data-uses="ANIM-061">
                <span class="copy-email-label">${esc(SITE.email)}</span>
                <span class="mono copy-email-hint">Copy</span>
              </button>`
      : '',
    hasWhatsapp
      ? `<a href="${esc(SITE.whatsappUrl)}" target="_blank" rel="noopener noreferrer"><span>Message on WhatsApp</span><span class="mono">→</span></a>`
      : '',
    `<a href="${esc(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer"><span>GitHub · Nithinkumaru777</span><span class="mono">→</span></a>`,
  ].join('\n              ');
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

  const featured = PROJECTS.find((p) => p.latest) ?? PROJECTS.find((p) => p.hasRealPreview) ?? PROJECTS[0];

  const servicesHtml = SERVICES.map(
    (s) => `
      <article class="svc-card">
        <div class="svc-top">
          <div class="svc-ico" aria-hidden="true">${SERVICE_SVGS[s.iconKey]}</div>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
        <p class="svc-proof mono">For example: ${esc(s.proof)}</p>
      </article>`
  ).join('');

  const processHtml = PROCESS.map(
    (step) => `
      <li data-step="${esc(step.num)}" data-title="${esc(step.title)}">
        <div class="pss-step-head">
          <span class="pss-step-num mono">${esc(step.num)}</span>
          <h3>${esc(step.title)}</h3>
        </div>
        <p>${esc(step.body)}</p>
      </li>`
  ).join('');

  const skillRow = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  const funHtml = FUN_THINGS.map(
    (item) => `
      <article class="fun-card${item.kind === 'game' ? ' is-game' : ''}" data-uses="ANIM-241">
        <div class="fun-head">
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
                 <a class="link mono" href="./?play" data-open-play>Play over this page</a>`
              : `<a class="cta-ghost" href="${esc(item.href)}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.ctaLabel)}</a>`
          }
        </div>
      </article>`
  ).join('');

  const testimonialsHtml = TESTIMONIALS.items
    .map(
      (t, i) => `
      <figure class="tc-slide"${i > 0 ? ' hidden' : ''}>
        <blockquote>${esc(t.quote)}</blockquote>
        <figcaption><b>${esc(isTodo(t.name) ? 'Sample quote' : t.name)}</b>${esc(t.role)}</figcaption>
      </figure>`
    )
    .join('');

  const aboutFacts = ABOUT.facts.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  return `${headHtml({
    title: `${SITE.author}: websites, dashboards, AI tools, apps and ad films`,
    description: HERO.line,
    canonical: `${SITE.url}/`,
    base: './',
    page: 'home',
    jsonLd: personJsonLd,
  })}
<body id="top">
  <a class="skip" href="#main">Skip to main content</a>
  <mi-topbar></mi-topbar>

  <main id="main" tabindex="-1">
    <header class="hero">
      <div class="hero-main">
        <div>
          <p class="hero-kicker mono">
            <b>${esc(SITE.role)}</b>
            <span>${esc(SITE.location)}</span>
            <span class="hero-ist" aria-label="Current Bengaluru time">--:--:-- IST</span>
          </p>
          <h1 class="hns-name" aria-label="${esc(HERO.name)}" data-uses="ANIM-240">${splitHeroChars(HERO.name)}</h1>
          <p class="hero-line">${esc(HERO.line)}</p>
          <p class="hero-sub">${esc(HERO.sub)}</p>
          <div class="hero-cta">
            <a class="cta mag-btn" href="${esc(HERO.primaryCta.href)}" data-uses="ANIM-047"><span class="mag-label">${esc(HERO.primaryCta.label)}</span></a>
            <a class="cta-ghost mag-btn" href="${esc(HERO.secondaryCta.href)}" data-uses="ANIM-047"><span class="mag-label">${esc(HERO.secondaryCta.label)}</span></a>
          </div>
          <a class="hero-3d" href="./universe/"><span class="hero-3d-orb" aria-hidden="true"></span><span><b>Explore my work in 3D</b><span class="mono">${PROJECTS.length} projects as planets around the sun</span></span><span class="mono" aria-hidden="true">→</span></a>
        </div>
        ${SITE.available ? `<p><span class="asp-pill" data-state="open" data-uses="ANIM-248"><i aria-hidden="true"></i><span>${esc(SITE.availabilityNote)}</span></span></p>` : ''}
      </div>

      <aside class="hero-side" aria-label="Latest project">
        <a class="hero-feature" href="./work/${esc(featured.slug)}/" style="--pj-bg:${esc(featured.accent.bg)}">
          <img src="./${esc(featured.poster)}" alt="${esc(featured.title)}: ${esc(featured.tagline)}" width="800" height="500" fetchpriority="high" decoding="async">
          <span class="hero-feature-cap">
            <span class="mono">Latest · ${esc(featured.category)}</span>
            <b>${esc(featured.title)}</b>
            <span>${esc(featured.tagline)}</span>
          </span>
        </a>
        <dl class="hero-specs">
          <div><dt class="mono">Projects</dt><dd>${PROJECTS.length} shipped and in progress</dd></div>
          ${ABOUT.facts.slice(0, 1).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
        </dl>
      </aside>
    </header>

    <section id="work" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">01 · Work</p>
            <h2>Selected work</h2>
            <p class="sec-desc">Real screens from each project. Hover a card to watch it move, or open it for the problem, what I built and how it turned out.</p>
          </div>
        </div>
        <div class="pgv-grid">${PROJECTS.map(projectCard).join('')}</div>
      </div>
    </section>

    <section id="services" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">02 · Services</p>
            <h2>What I can build for you</h2>
            <p class="sec-desc">One person from brief to launch, so nothing gets lost between a designer, a developer and an editor.</p>
          </div>
        </div>
        <div class="svc-grid">${servicesHtml}</div>
      </div>
    </section>

    <section id="about" class="sec">
      <div class="sec-inner about">
        <div class="about-text">
          <p class="sec-kicker mono">03 · About</p>
          <h2>${esc(ABOUT.heading)}</h2>
          ${ABOUT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        <div class="about-side">
          ${ABOUT.photo ? `<img class="about-photo" src="./${esc(ABOUT.photo)}" alt="${esc(SITE.author)}" width="800" height="800" loading="lazy" decoding="async">` : ''}
          <dl class="about-facts">${aboutFacts}</dl>
        </div>
      </div>
    </section>

    <section id="process" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">04 · How we work</p>
            <h2>From first call to launch</h2>
            <p class="sec-desc">Four steps, a fixed price, and a link to try every week.</p>
          </div>
        </div>
        <div class="pss" data-uses="ANIM-037">
          <div class="pss-pin">
            <div class="pss-vis dot-paper" data-on="01">
              <p class="mono" style="color:var(--ink-3)">Step</p>
              <div class="pss-n">01</div>
              <div class="pss-vis-title">${esc(PROCESS[0].title)}</div>
            </div>
          </div>
          <ol class="pss-steps">${processHtml}</ol>
        </div>
      </div>
    </section>

    <section id="skills" class="skm dot-paper" aria-label="Skills and tools" data-uses="ANIM-243">
      <div class="skm-band" data-uses="ANIM-018">
        <div class="skm-track">${skillRow(SKILLS.primary)}${skillRow(SKILLS.primary)}</div>
      </div>
      <div class="skm-band">
        <div class="skm-track is-secondary">${skillRow(SKILLS.secondary)}${skillRow(SKILLS.secondary)}</div>
      </div>
    </section>

    <section id="testimonials" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">05 · Clients</p>
            <h2>What clients say</h2>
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

    <section id="contact" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">06 · Contact</p>
            <h2>Start a project</h2>
            <p class="sec-desc">Tell me what you need, by when, and what matters most. I reply within a day.</p>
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
                <textarea id="cfs-msg" name="message" rows="4" required aria-describedby="cfs-msg-err" placeholder="A booking website, a dashboard, an AI tool, an app or an ad film. A few lines is enough."></textarea>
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
              <p>Thanks. I will read your brief and reply within a day.</p>
              <button type="button" class="cfs-again">Send another message</button>
            </div>
          </div>

          <aside class="contact-aside dot-paper">
            <p class="mono" style="color:var(--accent-ink)">Direct</p>
            <h3>Prefer to message?</h3>
            <p>Write to me directly, or look through my code on GitHub.</p>
            <div class="contact-links">
              ${contactLinksHtml()}
            </div>
            <p class="mono" style="color:var(--ink-3)">${esc(SITE.availabilityNote)}</p>
          </aside>
        </div>
      </div>
    </section>

    <section id="fun" class="sec">
      <div class="sec-inner">
        <div class="sec-head">
          <div>
            <p class="sec-kicker mono">Also</p>
            <h2>Things I make for fun</h2>
            <p class="sec-desc">A pixel brawler set on Bengaluru streets, my library of 254 web animations, and the robot that lives on my GitHub.</p>
          </div>
        </div>
        <div class="fun-grid">${funHtml}</div>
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

  const links = [];
  if (project.demo) links.push(`<a class="cta" href="${base}${esc(project.demo.path)}">${esc(project.demo.label)}</a>`);
  if (!isTodo(project.liveUrl)) {
    links.push(`<a class="cta" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Visit the live site</a>`);
  }
  if (!isTodo(project.repoUrl)) {
    links.push(`<a class="cta-ghost" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View the code</a>`);
  }
  if (project.related) links.push(`<a class="cta-ghost" href="${base}work/${esc(project.related.slug)}/">${esc(project.related.label)}</a>`);

  // A film replaces the still cover; src/sections/film.ts plays it while it is in view.
  const cover = project.film
    ? `<figure class="cs-cover xd-cover is-film" data-uses="ANIM-134" style="--pj-bg:${esc(project.accent.bg)}">
          <img src="${base}${esc(project.film.poster)}" alt="${esc(project.title)}: ${esc(project.tagline)}" width="1280" height="720" fetchpriority="high">
          <video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"><source src="${base}${esc(project.film.webm)}" type="video/webm"><source src="${base}${esc(project.film.mp4)}" type="video/mp4"></video>
          <button type="button" class="cs-film-btn">Play film</button>
        </figure>`
    : `<figure class="cs-cover xd-cover" data-uses="ANIM-134" style="--pj-bg:${esc(project.accent.bg)}">
          <img src="${base}${esc(project.poster)}" alt="${esc(project.title)} cover" width="800" height="500" fetchpriority="high">
        </figure>`;

  const built = project.built.map(pub).filter(Boolean);
  const story = [
    ['The problem', `<p>${esc(project.problem)}</p>`],
    ['My role', `<p>${esc(project.myRole)}</p>`],
    ['What I built', `<ul>${built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`],
    ...(isTodo(project.result) ? [] : [['Result', `<p>${esc(pub(project.result))}</p>`]]),
  ]
    .map(([h, body]) => `<div><h2 class="mono">${h}</h2>${body}</div>`)
    .join('\n          ');

  const screens = project.screens
    .map(
      (s) => `
          <figure class="cs-shot${s.mobile ? ' is-mobile' : ''}">
            <img src="${base}${esc(s.src)}" alt="${esc(project.title)}: ${esc(s.caption)}" loading="lazy" decoding="async">
            <figcaption>${esc(s.caption)}</figcaption>
          </figure>`
    )
    .join('');

  return `${headHtml({
    title: `${project.title}: case study · ${SITE.author}`,
    description: project.summary,
    canonical: `${SITE.url}/work/${project.slug}/`,
    base,
    page: 'case-study',
    ogImage: `img/og/${project.slug}.jpg`,
    preloadImg: `${base}${project.film?.poster ?? project.poster}`,
  })}
<body id="top">
  <a class="skip" href="#main">Skip to case study</a>
  <mi-topbar></mi-topbar>

  <main id="main" tabindex="-1">
    <header class="cs-hero">
      <div class="cs-hero-inner">
        <a class="cs-back mono" href="${base}#work">← All work</a>
        <div class="cs-meta mono">
          <span class="cs-id">${esc(project.category)}</span>
          <span>${esc(project.role)}</span>
          <span>${esc(project.year)}</span>
        </div>
        <h1 class="xd-title">${esc(project.title)}</h1>
        <p class="cs-summary">${esc(project.summary)}</p>
        ${links.length ? `<div class="hero-cta" style="margin-top:4px">${links.join('')}</div>` : ''}
        ${cover}
      </div>
    </header>

    <section class="sec">
      <div class="sec-inner">
        <div class="cs-story">
          ${story}
        </div>
        ${screens ? `<div class="cs-shots">${screens}</div>` : ''}
        <p class="cs-source mono">${esc(project.source)}</p>

        <dl class="cs-facts">
          <div><dt class="mono">Role</dt><dd>${esc(project.role)}</dd></div>
          <div><dt class="mono">Stack</dt><dd>${esc(project.stack.join(' · '))}</dd></div>
          <div><dt class="mono">Year</dt><dd>${esc(project.year)}</dd></div>
          <div><dt class="mono">Share</dt><dd><a class="link" href="${base}?solo=${esc(project.slug)}">One-page view</a></dd></div>
        </dl>
      </div>
    </section>

    <section class="sec">
      <div class="sec-inner">
        <a class="cs-next" href="${base}work/${esc(next.slug)}/">
          <div>
            <p class="mono" style="color:var(--accent-ink)">Next project · ${esc(next.category)}</p>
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
  const first = PROJECTS[0];
  return `${headHtml({
    title: `My work in 3D · ${SITE.author}`,
    description: `${PROJECTS.length} projects as planets orbiting the sun. Click a planet to open its project.`,
    canonical: `${SITE.url}/universe/`,
    base,
    page: 'universe',
  })}
<body id="top" class="uni-page">
  <a class="skip" href="#universe-root">Skip to the 3D view</a>
  <mi-topbar></mi-topbar>
  <main id="universe-root" class="uni-shell" tabindex="-1">
    <canvas class="uni-canvas" aria-label="3D solar system: each planet is one of my projects"></canvas>

    <aside class="uni-sidebar" aria-label="Projects as planets">
      <div class="uni-side-head">
        <p class="mono" style="color:var(--accent-ink)">${PROJECTS.length} projects · ${PROJECTS.length} planets</p>
        <div class="uni-side-btns">
          <button type="button" class="play-btn" data-uni-act="auto" aria-pressed="true">Orbit: on</button>
          <button type="button" class="play-btn" data-uni-act="reset">See all</button>
        </div>
      </div>
      <div class="uni-list"></div>
      <p class="mono uni-controls-hint">Drag to look around · scroll to zoom · click a planet</p>
      <p class="mono uni-credit">Planet maps: <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer">Solar System Scope</a>, CC BY 4.0. Io and Europa: NASA/JPL-Caltech. Pluto: NASA</p>
    </aside>

    <section class="uni-brief" aria-label="Selected project">
      <p class="mono" data-uni="meta" style="color:var(--accent-ink)">${esc(first.category)} · ${esc(first.year)}</p>
      <h2 data-uni="title">${esc(first.title)}</h2>
      <p class="uni-tagline" data-uni="tagline"></p>
      <p class="uni-summary" data-uni="summary"></p>
      <div class="pgv-chips" data-uni="stack"></div>
      <div class="uni-brief-actions">
        <a class="cta" data-uni="case" href="${base}work/${esc(first.slug)}/">Open the case study →</a>
        <a class="cta-ghost" data-uni="solo" href="${base}?solo=${esc(first.slug)}">One-page view</a>
      </div>
    </section>
    <h1 class="sr">My work in 3D</h1>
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
      projects: ['cabmitra', 'arunodaya', 'arunodaya-2', 'motion-index', 'byte'],
      note: 'Production booking sites, two houses you can walk through in 3D, 254-specimen motion systems, and WebGL experiences.',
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
      projects: ['candy', 'saakh', 'cipherguard', 'nexus-optimize'],
      note: 'An assistant that works a whole Windows PC, explainable loan-risk models, passive VPN crypto-posture auditing (SIH 2026), and Windows utilities.',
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
  ...PROJECTS.filter((p) => p.demo).map((p) => `${SITE.url}/${p.demo.path}`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
writeOut('public/sitemap.xml', sitemap);
writeOut('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Generated index.html, ${PROJECTS.length} case studies, now/index.html, 404.html, sitemap.xml and robots.txt.`);
