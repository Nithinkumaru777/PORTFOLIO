var e=`.rcm { display: flex; align-items: center; gap: 4cqw; padding: 0 5cqw; height: 100%; }
.rcm svg { height: 90%; flex: none; overflow: visible; }
.rcm-grid polygon, .rcm-grid line { fill: none; stroke: var(--rule-strong); stroke-width: 0.5; }
.rcm-shape { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 1.4; stroke-linejoin: round; }
.rcm-labels text { font: 500 6px var(--font-mono); fill: var(--ink-2); text-anchor: middle; dominant-baseline: middle; }
.rcm h3 { font: 500 15px/1.2 var(--font-ui); margin-bottom: 8px; }
.rcm label { display: block; margin-top: 4px; cursor: pointer; }
.rcm input { position: absolute; opacity: 0; }
.rcm label span { display: block; padding: 5px 10px; border: 1px solid var(--rule-strong); font-size: 12.5px; white-space: nowrap; transition: background-color calc(160ms / var(--speed, 1)), color calc(160ms / var(--speed, 1)); }
.rcm input:checked + span { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.rcm input:focus-visible + span { outline: 2px solid var(--accent); outline-offset: 2px; }
.rcm-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;export{e as default};