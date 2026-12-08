import { SITE } from '../content';

/**
 * Relative base prefix set on <html data-base="..."> for each multi-page entry:
 * - Home & 404: "./"
 * - /now/: "../"
 * - /work/<slug>/: "../../"
 */
export function basePrefix(): string {
  return document.documentElement.dataset.base ?? './';
}

export function rel(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return basePrefix() + clean;
}

export function motionIndexLink(animId: string): string {
  const slug = animId.trim().toLowerCase();
  const base = SITE.motionIndexUrl.replace(/\/+$/, '');
  return `${base}/#${slug}`;
}
