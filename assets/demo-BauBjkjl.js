var e=`.sfb { display: grid; gap: 10px; justify-items: start; padding: 0 5cqw; width: 100%; }
.sfb-k { font: 500 11px var(--font-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-2); }
.sfb-board { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; width: 100%; perspective: 600px; }
.sfb-cell { position: relative; aspect-ratio: 3 / 4; background: var(--ink); color: var(--paper); display: grid; place-items: center; font: 600 clamp(12px, 4.6cqw, 28px) / 1 var(--font-mono); border-radius: 2px; overflow: hidden; }
.sfb-cell::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--paper); opacity: 0.25; }
.sfb-cell.flip span { animation: sfb-flip calc(110ms / var(--speed, 1)) ease-in both; }
@keyframes sfb-flip { from { transform: rotateX(90deg); } to { transform: rotateX(0); } }
.sfb-cell span { display: block; white-space: pre; }
.sfb-cell.on { color: var(--accent); }
.sfb-b { height: 32px; padding: 0 14px; border: 1px solid var(--ink); font: 500 11px var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; }
`;export{e as default};