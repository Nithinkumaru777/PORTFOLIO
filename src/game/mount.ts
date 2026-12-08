import { ByteOneShotGame, type GameSnapshot } from './engine';
import { rel } from '../lib/paths';

export interface MountedGame {
  game: ByteOneShotGame;
  close: () => void;
}

/**
 * Mounts "BYTE: ONE SHOT" either into the dedicated /play/ page container
 * or as a full-screen overlay when launched via ?play or the home card / palette.
 */
export function mountByteGame(opts: { container?: HTMLElement; overlay?: boolean; onClose?: () => void } = {}): MountedGame {
  const isOverlay = Boolean(opts.overlay);
  const host = opts.container ?? document.createElement('div');

  if (isOverlay) {
    host.className = 'play-overlay';
    host.setAttribute('role', 'dialog');
    host.setAttribute('aria-modal', 'true');
    host.setAttribute('aria-label', 'BYTE: ONE SHOT arcade game');
    document.body.append(host);
    document.documentElement.style.overflow = 'hidden';
  } else {
    host.classList.add('play-shell');
  }

  host.innerHTML = `
    <div class="play-bar">
      <div class="play-brand">
        <span class="mono" style="color:var(--accent-ink)">GAME · ARCADE</span>
        <strong>BYTE: ONE SHOT</strong>
      </div>
      <div class="play-status mono" aria-live="polite">
        <span data-hud="mode">TITLE</span>
        <span data-hud="stage">STG 01</span>
        <span data-hud="score">SCORE 00000</span>
        <span data-hud="hi">HI 00000</span>
      </div>
      <div class="play-actions">
        <button type="button" class="play-btn" data-act="start">Start / Pause <kbd>Enter</kbd></button>
        <button type="button" class="play-btn" data-act="mute" aria-pressed="true">Sound off <kbd>M</kbd></button>
        ${
          isOverlay
            ? `<button type="button" class="play-btn play-exit" data-act="exit">Exit to portfolio</button>`
            : `<a class="play-btn play-exit" href="${rel('')}">← Back to portfolio</a>`
        }
      </div>
    </div>

    <div class="play-stage">
      <canvas class="play-canvas" aria-label="BYTE: ONE SHOT game canvas" tabindex="0"></canvas>
    </div>

    <div class="play-touch" aria-label="Touch controls">
      <div class="play-dpad">
        <button type="button" data-touch="left" aria-label="Move left">◀</button>
        <button type="button" data-touch="right" aria-label="Move right">▶</button>
      </div>
      <div class="play-pad-actions">
        <button type="button" data-touch="hit" aria-label="Hit">O · HIT</button>
        <button type="button" data-touch="jump" aria-label="Jump">P · JUMP</button>
        <button type="button" data-touch="zap" aria-label="Antenna Zap special">O+P · ZAP</button>
      </div>
    </div>

    <div class="play-legend mono">
      <span><kbd>WASD</kbd> / <kbd>Arrows</kbd> Move</span>
      <span><kbd>O</kbd> Hit</span>
      <span><kbd>P</kbd> Jump</span>
      <span><kbd>O+P</kbd> Antenna Zap</span>
      <span><kbd>Enter</kbd> Start / Pause</span>
      <span><kbd>Esc</kbd> Pause</span>
      <span><kbd>M</kbd> Mute</span>
    </div>
    ${
      isOverlay
        ? `<div class="play-eject-dock">
            <button type="button" class="cartridge-eject" data-act="exit" aria-label="Eject BYTE: ONE SHOT cartridge and return to portfolio">
              <img src="${rel('video/byte-one-shot.jpg')}" alt="" width="76" height="43" />
              <span class="eject-pill">Eject</span>
            </button>
          </div>`
        : ''
    }
  `;

  const canvas = host.querySelector<HTMLCanvasElement>('.play-canvas')!;
  const modeEl = host.querySelector<HTMLElement>('[data-hud="mode"]')!;
  const stageEl = host.querySelector<HTMLElement>('[data-hud="stage"]')!;
  const scoreEl = host.querySelector<HTMLElement>('[data-hud="score"]')!;
  const hiEl = host.querySelector<HTMLElement>('[data-hud="hi"]')!;
  const muteBtn = host.querySelector<HTMLButtonElement>('[data-act="mute"]')!;
  const startBtn = host.querySelector<HTMLButtonElement>('[data-act="start"]')!;

  const syncHud = (snap: GameSnapshot) => {
    host.dataset.gameMode = snap.mode;
    host.dataset.gameMuted = String(snap.muted);
    host.dataset.playerX = String(snap.playerX);
    host.dataset.playerY = String(snap.playerY);
    modeEl.textContent = snap.mode.toUpperCase();
    stageEl.textContent = snap.stage === 4 ? 'BOSS' : `STG 0${snap.stage}`;
    scoreEl.textContent = `SCORE ${String(snap.score).padStart(5, '0')}`;
    hiEl.textContent = `HI ${String(snap.highScore).padStart(5, '0')}`;
    muteBtn.setAttribute('aria-pressed', String(snap.muted));
    muteBtn.innerHTML = `${snap.muted ? 'Sound off' : 'Sound on'} <kbd>M</kbd>`;
  };

  const game = new ByteOneShotGame({ canvas, onStateChange: syncHud });
  // Expose for automated verification & inspection
  (window as unknown as { __byteGame?: ByteOneShotGame }).__byteGame = game;

  startBtn.addEventListener('click', () => {
    const snap = game.getSnapshot();
    if (snap.mode === 'title' || snap.mode === 'gameover' || snap.mode === 'victory') game.startNewGame();
    else game.togglePause();
    canvas.focus();
  });

  muteBtn.addEventListener('click', () => {
    game.toggleMute();
    canvas.focus();
  });

  // Touch buttons
  host.querySelectorAll<HTMLButtonElement>('[data-touch]').forEach((btn) => {
    const ctrl = btn.dataset.touch as 'left' | 'right' | 'hit' | 'jump' | 'zap';
    const onDown = (e: Event) => {
      e.preventDefault();
      game.setTouchInput(ctrl, true);
    };
    const onUp = (e: Event) => {
      e.preventDefault();
      game.setTouchInput(ctrl, false);
    };
    btn.addEventListener('pointerdown', onDown);
    btn.addEventListener('pointerup', onUp);
    btn.addEventListener('pointercancel', onUp);
    btn.addEventListener('pointerleave', onUp);
  });

  const close = () => {
    game.destroy();
    delete (window as unknown as { __byteGame?: ByteOneShotGame }).__byteGame;
    if (isOverlay) {
      host.remove();
      document.documentElement.style.overflow = '';
      const params = new URLSearchParams(location.search);
      if (params.has('play') || params.has('oneshot')) {
        const url = new URL(location.href);
        url.searchParams.delete('play');
        url.searchParams.delete('oneshot');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }
    opts.onClose?.();
  };

  host.querySelectorAll('[data-act="exit"]').forEach((el) => el.addEventListener('click', close));
  canvas.focus();

  return { game, close };
}
