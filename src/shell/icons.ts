const s = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const ICON = {
  replay: s('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  expand: s('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
  search: s('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  pause: s('<path d="M8 5v14M16 5v14"/>'),
  play: s('<path d="m7 4 13 8-13 8z"/>'),
  close: s('<path d="M18 6 6 18M6 6l12 12"/>'),
  down: s('<path d="M12 5v14M5 12l7 7 7-7"/>'),
  zip: s('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
  list: s('<path d="M4 6h16M4 12h16M4 18h10"/>'),
  theme: s('<g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g><path class="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
  copy: s('<rect class="a" x="9" y="9" width="12" height="12" rx="1"/><path class="b" d="M5 15V4a1 1 0 0 1 1-1h9"/><path class="tick" d="m5 13 4.5 4.5L19 7"/>'),
};
