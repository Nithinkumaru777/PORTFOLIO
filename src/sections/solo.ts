import { PROJECTS } from '../content';
import { rel } from '../lib/paths';

/** Only the text before a TODO marker in content.ts is shown. */
const pub = (s: string) => s.split('TODO')[0].trim();

/**
 * Solo mode (?solo=<project-slug>): opens a single project full screen with nothing else on the page,
 * ready for sharing directly with clients.
 */
export function initSoloMode(): boolean {
  const params = new URLSearchParams(location.search);
  const slug = params.get('solo');
  if (!slug) return false;

  const project = PROJECTS.find((p) => p.slug === slug);
  document.documentElement.classList.add('solo');

  const main = document.querySelector('main') ?? document.body;
  document.querySelectorAll('mi-topbar, .hero, section, footer, .buddy').forEach((el) => {
    if (el !== main) el.remove();
  });

  if (!project) {
    main.innerHTML = `
      <div class="solo-view">
        <p class="mono">Solo specimen not found</p>
        <h1>No project matches “${slug.replace(/</g, '&lt;')}”.</h1>
        <a class="link" href="${rel('')}">Back to portfolio</a>
      </div>`;
    return true;
  }

  document.title = `${project.title} — Nithin Kumar U`;
  main.innerHTML = `
    <article class="solo-view" data-project="${project.slug}">
      <header class="solo-head">
        <div class="solo-meta mono">
          <span class="solo-id">${project.category}</span>
          <span>${project.year}</span>
        </div>
        <h1>${project.title}</h1>
        <p class="solo-sub">${project.summary}</p>
        <div class="solo-stack">${project.stack.map((s) => `<span class="mono">${s}</span>`).join('')}</div>
      </header>
      <figure class="solo-media">
        <img src="${rel(project.poster)}" alt="${project.title} preview" width="960" height="600" />
        ${project.videoMp4 ? `<video muted loop playsinline autoplay preload="metadata" poster="${rel(project.poster)}">${project.videoWebm ? `<source src="${rel(project.videoWebm)}" type="video/webm">` : ''}<source src="${rel(project.videoMp4)}" type="video/mp4"></video>` : ''}
      </figure>
      <div class="solo-grid">
        <div><h2 class="mono">Problem</h2><p>${project.problem}</p></div>
        <div><h2 class="mono">What I built</h2><ul>${project.built.map(pub).filter(Boolean).map((b) => `<li>${b}</li>`).join('')}</ul></div>
        ${pub(project.result) ? `<div><h2 class="mono">Result</h2><p>${pub(project.result)}</p></div>` : ''}
      </div>
      <footer class="solo-foot">
        ${project.demo ? `<a class="cta" href="${rel(project.demo.path)}">${project.demo.label}</a>` : ''}
        <a class="${project.demo ? 'cta-ghost' : 'cta'}" href="${rel(`work/${project.slug}/`)}">Open full case study</a>
        <a class="link" href="${rel('')}">View full portfolio</a>
      </footer>
    </article>`;
  return true;
}
