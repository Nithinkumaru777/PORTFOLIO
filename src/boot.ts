// Entry point adapted from Motion Index (src/boot.ts).
// Fonts and styles load immediately so the pre-painted hero renders with zero layout shift;
// interactive behaviour boots right after first paint.
import './styles/fonts.css';
import './styles/site.css';
import { initIntro } from './shell/intro';

// The opening animation starts with the page (only if the <head> script chose to play it).
initIntro();
requestAnimationFrame(() => setTimeout(() => import('./main'), 0));
