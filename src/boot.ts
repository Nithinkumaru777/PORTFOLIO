// Entry point adapted from Motion Index (src/boot.ts).
// Fonts and styles load immediately so the pre-painted hero renders with zero layout shift;
// interactive behaviour boots right after first paint.
import './styles/fonts.css';
import './styles/site.css';

requestAnimationFrame(() => setTimeout(() => import('./main'), 0));
