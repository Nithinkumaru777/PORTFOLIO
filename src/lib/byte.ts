/**
 * Byte SVG robot buddy adapted from github.com/Nithinkumaru777/Nithinkumaru777 (scripts/lib/byte.ts).
 * Re-coloured to the portfolio's warm paper, ink and vermilion tokens.
 */

export type ByteMood = 'idle' | 'happy' | 'excited';

export interface ByteTheme {
  mode: 'light' | 'dark';
  ink: string;
  shell: string;
  shade: string;
  screen: string;
  eye: string;
  accent: string;
  soft: string;
}

export function portfolioByteTheme(mode: 'light' | 'dark'): ByteTheme {
  if (mode === 'dark') {
    return {
      mode: 'dark',
      ink: '#f1ebdf',
      shell: '#2a261f',
      shade: '#1d1a15',
      screen: '#14120e',
      eye: '#f1ebdf',
      accent: '#f04e27',
      soft: '#ff7350',
    };
  }
  return {
    mode: 'light',
    ink: '#17140f',
    shell: '#f4efe6',
    shade: '#dfd6c4',
    screen: '#17140f',
    eye: '#f4efe6',
    accent: '#e8481f',
    soft: '#f6b39f',
  };
}

export function renderByte(opts: { t: ByteTheme; mood: ByteMood; wave?: boolean; id?: string }): { css: string; svg: string } {
  const { t, mood, wave = false, id = 'bd' } = opts;
  const p = id;
  const ink = t.ink;
  const st = `stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const glee = mood === 'excited';

  const feet = `<rect class="${p}-footL" x="-31" y="-11" width="24" height="13" rx="6.5" fill="${t.shade}" ${st}/><rect class="${p}-footR" x="7" y="-11" width="24" height="13" rx="6.5" fill="${t.shade}" ${st}/>`;
  const arm = (side: 'L' | 'R') =>
    `<g class="${p}-arm${side}"><rect x="${side === 'L' ? -69 : 51}" y="-68" width="18" height="34" rx="9" fill="${t.shell}" ${st}/></g>`;
  const body =
    `<rect x="-52" y="-106" width="104" height="100" rx="42" fill="${t.shell}" ${st}/>` +
    `<path d="M-49,-44 C-47,-16 -28,-9 0,-9 C28,-9 47,-16 49,-44 C38,-24 -38,-24 -49,-44Z" fill="${t.shade}"/>` +
    `<rect class="${p}-core" x="-13" y="-24" width="26" height="10" rx="5" fill="${t.accent}" ${st}/>`;
  const screen = `<rect x="-38" y="-93" width="76" height="52" rx="20" fill="${t.screen}"/>`;

  const eye = (cx: number, n: number) => {
    if (glee) return `<path d="M${cx - 8},-62 q8,-10 16,0" fill="none" stroke="${t.eye}" stroke-width="3.6" stroke-linecap="round"/>`;
    return `<g class="${p}-eye ${p}-eye${n}"><ellipse cx="${cx}" cy="-66" rx="7.5" ry="9.5" fill="${t.eye}"/><circle cx="${cx + 2.6}" cy="-70" r="2.5" fill="${t.screen}"/><circle cx="${cx - 2.4}" cy="-62.5" r="1.2" fill="${t.screen}"/></g>`;
  };

  const mouth =
    mood === 'idle'
      ? `<path d="M-6,-51 q6,5 12,0" fill="none" stroke="${t.eye}" stroke-width="2.8" stroke-linecap="round"/>`
      : `<path d="M-8,-53 q8,11 16,0Z" fill="${t.accent}" stroke="${t.eye}" stroke-width="2.4" stroke-linejoin="round"/>`;

  const blush = `<ellipse cx="-28" cy="-51" rx="6" ry="3.4" fill="${t.accent}" opacity=".55"/><ellipse cx="28" cy="-51" rx="6" ry="3.4" fill="${t.accent}" opacity=".55"/>`;
  const antenna = `<g class="${p}-ant"><path d="M0,-106 v-15" fill="none" ${st}/><circle cx="0" cy="-127" r="6.5" fill="${t.accent}" ${st}/></g>`;

  const loop: Record<ByteMood, string> = {
    idle: `.${p}-root{animation:${p}-breathe calc(4.2s / var(--speed, 1)) var(--ease-in-out) infinite}`,
    happy: `.${p}-root{animation:${p}-bounce calc(1.7s / var(--speed, 1)) var(--ease-in-out) infinite}`,
    excited: `.${p}-root{transform-origin:0 -56px;animation:${p}-bounce calc(1.1s / var(--speed, 1)) var(--ease-in-out) infinite}`,
  };

  const css = `
.${p}-armL{transform-origin:-60px -62px}.${p}-armR{transform-origin:60px -62px}
.${p}-ant{transform-origin:0 -106px;animation:${p}-wob calc(3.1s / var(--speed, 1)) var(--ease-in-out) infinite}
.${p}-eye{transform-box:fill-box;transform-origin:center;animation:${p}-blink calc(9s / var(--speed, 1)) linear infinite}.${p}-eye1{animation-delay:.04s}
.${p}-core{animation:${p}-pulse calc(2s / var(--speed, 1)) var(--ease-in-out) infinite}
${wave ? `.${p}-armR{animation:${p}-wave calc(2.4s / var(--speed, 1)) var(--ease-in-out) infinite}` : ''}
${loop[mood]}
@keyframes ${p}-breathe{50%{transform:scale(1.018,.982)}}
@keyframes ${p}-bounce{0%,100%{transform:none}20%{transform:scale(1.07,.92)}45%{transform:translateY(-14px) scale(.96,1.05)}75%{transform:none}}
@keyframes ${p}-wob{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes ${p}-blink{0%,17%,21%,58%,62%,66%,70%,100%{transform:none}19%,60%,68%{transform:scaleY(.08)}}
@keyframes ${p}-wave{0%,100%{transform:rotate(-148deg)}25%,75%{transform:rotate(-118deg)}50%{transform:rotate(-158deg)}}
@keyframes ${p}-pulse{0%,100%{opacity:.4}50%{opacity:1}}`;

  const svg = `<g><ellipse cx="0" cy="3" rx="46" ry="7" fill="${ink}" opacity=".14"/>
<g class="${p}-root">${feet}${arm('L')}${arm('R')}${antenna}${body}${screen}<g class="${p}-eyes">${eye(-17, 0)}${eye(17, 1)}</g>${mouth}${blush}</g></g>`;

  return { css, svg };
}
