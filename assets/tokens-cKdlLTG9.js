var e=`/* Motion Index design tokens. Paste this file once into any project that uses the animations. */
:root {
  /* Paper, ink and one accent (vermilion). */
  --paper: #f4efe6;
  --paper-2: #ebe4d6;
  --paper-3: #dfd6c4;
  --ink: #17140f;
  --ink-2: #4d463b;
  --ink-3: #6b6355;
  --rule: rgb(23 20 15 / 0.16);
  --rule-strong: rgb(23 20 15 / 0.32);
  --accent: #e8481f;
  --accent-ink: #b22d0c;      /* accent dark enough for small text on paper */
  --accent-soft: #f6b39f;
  --accent-deep: #8f2408;
  --on-accent: #17140f;

  --font-display: 'Fraunces Variable', 'Iowan Old Style', Georgia, serif;
  --font-ui: 'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif;
  --font-mono: 'JetBrains Mono Variable', ui-monospace, 'SF Mono', Menlo, monospace;

  /* Easing */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.3, 1.3, 0.5, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);

  /* Durations. Divide by --speed so the global speed control reaches CSS too. */
  --speed: 1;
  --t-press: calc(90ms / var(--speed));
  --t-hover: calc(160ms / var(--speed));
  --t-ui: calc(240ms / var(--speed));
  --t-panel: calc(380ms / var(--speed));
  --t-reveal: calc(700ms / var(--speed));
  --t-hero: calc(1200ms / var(--speed));
}

:root[data-theme='dark'] {
  --paper: #14120e;
  --paper-2: #1d1a15;
  --paper-3: #2a261f;
  --ink: #f1ebdf;
  --ink-2: #c2b9a8;
  --ink-3: #9c9382;
  --rule: rgb(241 235 223 / 0.16);
  --rule-strong: rgb(241 235 223 / 0.34);
  --accent: #f04e27;
  --accent-ink: #ff7350;
  --accent-soft: #6e2613;
  --accent-deep: #ffb19c;
  --on-accent: #14120e;
}

/* The demos use the hidden attribute to remove things, including elements that have their own display value. */
[hidden] { display: none !important; }
`;export{e as default};