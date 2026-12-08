const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:';
const ROWS = ['BLR GOA 0640', 'BLR DEL 0715', 'BLR COK 0805', 'BLR BOM 0930'];
let timers: number[] = [];
let ac: AbortController | undefined;

export function mount(root: HTMLElement, ctx: { reduced: boolean; paused: boolean; speed: number }) {
  const board = root.querySelector<HTMLElement>('.sfb-board')!;
  board.innerHTML = Array.from({ length: 12 }, () => '<div class="sfb-cell" aria-hidden="true"><span> </span></div>').join('');
  const cells = [...board.querySelectorAll<HTMLElement>('.sfb-cell')];
  let row = 0;

  const show = (text: string) => {
    board.setAttribute('aria-label', text);
    timers.forEach(clearTimeout); timers = [];
    cells.forEach((cell, i) => {
      const span = cell.firstElementChild as HTMLElement;
      const goal = text[i] ?? ' ';
      cell.classList.toggle('on', i > 7);
      if (ctx.reduced) return void (span.textContent = goal);
      // Step through the character set until this flap reaches its target, like the real thing.
      const flap = () => {
        if (ctx.paused) return void timers.push(window.setTimeout(flap, 200));
        if (span.textContent === goal) return;
        cell.classList.remove('flip'); void cell.offsetWidth; cell.classList.add('flip');
        span.textContent = CHARS[(CHARS.indexOf(span.textContent!) + 1) % CHARS.length];
        timers.push(window.setTimeout(flap, 45 / ctx.speed));
      };
      timers.push(window.setTimeout(flap, (i * 40) / ctx.speed));
    });
  };

  show(ROWS[0]);
  ac = new AbortController();
  root.querySelector('.sfb-b')!.addEventListener('click', () => show(ROWS[++row % ROWS.length]), { signal: ac.signal });
}

export function unmount() {
  timers.forEach(clearTimeout);
  timers = [];
  ac?.abort();
}
