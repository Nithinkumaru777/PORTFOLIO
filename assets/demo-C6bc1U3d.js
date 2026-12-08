var e=`.cf3 { perspective: 900px; }
.cf3-card { position: relative; width: min(64cqw, 280px); aspect-ratio: 4 / 3; transform-style: preserve-3d; transition: transform calc(700ms / var(--speed, 1)) var(--ease-in-out); text-align: left; }
.cf3-card[aria-pressed='true'], .cf3-card.is-hover:hover { transform: rotateY(180deg); }
.cf3-face { position: absolute; inset: 0; padding: 16px; display: grid; align-content: space-between; backface-visibility: hidden; border: 1px solid var(--ink); background: var(--paper); }
.cf3-back { transform: rotateY(180deg); background: var(--ink); color: var(--paper); }
.cf3-face small { font: 500 10.5px var(--font-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent); }
.cf3-face b { font: 400 clamp(20px, 6.6cqw, 30px) / 1.05 var(--font-display); letter-spacing: -0.02em; }
.cf3-face em { font: 400 12.5px var(--font-ui); font-style: normal; opacity: 0.7; }
@media (prefers-reduced-motion: reduce) {
  .cf3-card, .cf3-card[aria-pressed='true'] { transform: none; transition: none; }
  .cf3-back { transform: none; opacity: 0; transition: opacity 200ms; }
  .cf3-card[aria-pressed='true'] .cf3-back { opacity: 1; }
}
`;export{e as default};