import * as THREE from 'three';

export const THEMES = ['synapse', 'aurora', 'cyberpunk', 'sunset'] as const;
export type Theme = (typeof THEMES)[number];

const KEY = 'theme';

export const getTheme = (): Theme => {
  const t = document.documentElement.dataset.theme as Theme | undefined;
  return t && THEMES.includes(t) ? t : 'synapse';
};

export const setTheme = (t: Theme) => {
  if (t === 'synapse') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
  localStorage.setItem(KEY, t);
};

/** Reads a theme token (e.g. 'volt') as a THREE.Color for WebGL lights */
export const themeColor = (token: 'volt' | 'signal' | 'flare') =>
  new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim() || '#ffffff');

/** Calls cb whenever data-theme changes; returns an unsubscribe fn */
export const onThemeChange = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
};
