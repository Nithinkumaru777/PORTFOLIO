import { ChiptuneSound } from './sound';
import {
  GAME_W,
  GAME_H,
  GROUND_Y,
  PAL,
  px,
  drawByte,
  drawGlitchBlob,
  drawNullPointer,
  drawGhost404,
  drawDeadlineBoss,
  drawCookie,
  drawHeart,
  drawBengaluruWorld,
} from './sprites';

export type GameMode = 'title' | 'playing' | 'paused' | 'stage-clear' | 'gameover' | 'victory';
type EnemyKind = 'blob' | 'null' | 'ghost' | 'boss';

interface Enemy {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  facing: 1 | -1;
  hurt: number;
  timer: number;
  slamming: boolean;
}

interface Cookie {
  x: number;
  y: number;
  vy: number;
  life: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Shockwave {
  x: number;
  y: number;
  vx: number;
  life: number;
}

export interface GameSnapshot {
  mode: GameMode;
  stage: number;
  score: number;
  highScore: number;
  hp: number;
  maxHp: number;
  combo: number;
  muted: boolean;
  playerX: number;
  playerY: number;
  attacking: boolean;
  jumping: boolean;
}

export interface GameOptions {
  canvas: HTMLCanvasElement;
  onStateChange?: (snap: GameSnapshot) => void;
  isReducedMotion?: () => boolean;
}

const HI_KEY = 'nk:byte-oneshot-hi';
const FIXED_DT = 1 / 60;
const GRAVITY = 720;

const STAGE_PLATFORMS: Record<number, { x: number; y: number; w: number }[]> = {
  1: [
    { x: 160, y: 138, w: 68 },
    { x: 310, y: 124, w: 72 },
    { x: 480, y: 138, w: 68 },
    { x: 640, y: 122, w: 76 },
  ],
  2: [
    { x: 140, y: 134, w: 64 },
    { x: 290, y: 118, w: 68 },
    { x: 450, y: 134, w: 72 },
    { x: 620, y: 122, w: 68 },
  ],
  3: [
    { x: 150, y: 132, w: 64 },
    { x: 310, y: 116, w: 64 },
    { x: 470, y: 130, w: 64 },
    { x: 630, y: 116, w: 72 },
  ],
  4: [
    { x: 70, y: 134, w: 68 },
    { x: 246, y: 134, w: 68 },
  ],
};

function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(HI_KEY);
    const n = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number): void {
  try {
    const cur = loadHighScore();
    if (score > cur) localStorage.setItem(HI_KEY, String(score));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export class ByteOneShotGame {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private sound = new ChiptuneSound();
  private onStateChange?: (snap: GameSnapshot) => void;
  private isReducedMotion: () => boolean;

  private rafId = 0;
  private lastTs = 0;
  private accum = 0;
  private time = 0;
  private destroyed = false;

  // Game state
  private mode: GameMode = 'title';
  private stage = 1;
  private score = 0;
  private highScore = loadHighScore();
  private combo = 0;
  private comboTimer = 0;
  private stageClearTimer = 0;
  private hitStop = 0;
  private shakeTimer = 0;
  private shakeMag = 0;
  private camX = 0;
  private stageLen = 780;
  private nextEnemyId = 1;
  private spawnTimer = 0;
  private remainingToSpawn = 0;

  // Player (Byte)
  private px = 72;
  private py = GROUND_Y;
  private pvx = 0;
  private pvy = 0;
  private pFacing: 1 | -1 = 1;
  private pGrounded = true;
  private pHp = 5;
  private pMaxHp = 5;
  private pWalk = 0;
  private pAttackTimer = 0;
  private pAttackCooldown = 0;
  private pZapTimer = 0;
  private pZapCooldown = 0;
  private pHurtTimer = 0;
  private pScaleX = 1;
  private pScaleY = 1;
  private pHitSet = new Set<number>();

  // Entities
  private enemies: Enemy[] = [];
  private cookies: Cookie[] = [];
  private particles: Particle[] = [];
  private shockwaves: Shockwave[] = [];

  // Input state
  private keys = new Set<string>();
  private touch = { left: false, right: false, hit: false, jump: false, zap: false };
  private lastOPress = -1;
  private lastPPress = -1;
  private prevGpButtons = new Set<number>();

  private boundKeyDown: (e: KeyboardEvent) => void;
  private boundKeyUp: (e: KeyboardEvent) => void;
  private boundVis: () => void;
  private boundResize: () => void;

  constructor(opts: GameOptions) {
    this.canvas = opts.canvas;
    this.canvas.width = GAME_W;
    this.canvas.height = GAME_H;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    ctx.imageSmoothingEnabled = false;
    this.ctx = ctx;
    this.onStateChange = opts.onStateChange;
    this.isReducedMotion =
      opts.isReducedMotion ??
      // data-reduced follows the OS by default and the site's own switch once chosen (lib/runtime.ts).
      (() => document.documentElement.hasAttribute('data-reduced'));

    this.boundKeyDown = (e) => this.onKeyDown(e);
    this.boundKeyUp = (e) => this.onKeyUp(e);
    this.boundVis = () => {
      if (document.hidden && this.mode === 'playing') {
        this.mode = 'paused';
        this.emit();
      }
    };
    this.boundResize = () => this.fitIntegerScale();

    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    document.addEventListener('visibilitychange', this.boundVis);
    window.addEventListener('resize', this.boundResize, { passive: true });

    this.fitIntegerScale();
    this.emit();
    this.lastTs = performance.now();
    this.rafId = requestAnimationFrame((ts) => this.loop(ts));
  }

  /** Integer pixel scaling so every pixel stays razor sharp. */
  fitIntegerScale(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const availW = Math.max(240, parent.clientWidth - 16);
    const availH = Math.max(160, parent.clientHeight - 16);
    const intScale = Math.floor(Math.min(availW / GAME_W, availH / GAME_H));
    if (intScale >= 1) {
      this.canvas.style.width = `${GAME_W * intScale}px`;
      this.canvas.style.height = `${GAME_H * intScale}px`;
    } else {
      const ratio = Math.min(availW / GAME_W, availH / GAME_H);
      this.canvas.style.width = `${Math.floor(GAME_W * ratio)}px`;
      this.canvas.style.height = `${Math.floor(GAME_H * ratio)}px`;
    }
  }

  setTouchInput(control: 'left' | 'right' | 'hit' | 'jump' | 'zap', active: boolean): void {
    if (active) this.sound.unlockOnGesture();
    this.touch[control] = active;
    if (active && this.mode === 'playing') {
      if (control === 'hit') this.triggerHit();
      if (control === 'jump') this.triggerJump();
      if (control === 'zap') this.triggerZap();
    } else if (active && (this.mode === 'title' || this.mode === 'gameover' || this.mode === 'victory')) {
      this.startNewGame();
    }
  }

  toggleMute(): boolean {
    const muted = this.sound.toggleMute();
    this.emit();
    return muted;
  }

  togglePause(): void {
    if (this.mode === 'playing') {
      this.mode = 'paused';
      this.sound.playPause();
      this.emit();
    } else if (this.mode === 'paused') {
      this.mode = 'playing';
      this.sound.playPause();
      this.emit();
    }
  }

  startNewGame(): void {
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.pHp = this.pMaxHp;
    this.mode = 'playing';
    this.loadStage(1);
    this.sound.playStart();
    this.emit();
  }

  getSnapshot(): GameSnapshot {
    return {
      mode: this.mode,
      stage: this.stage,
      score: this.score,
      highScore: this.highScore,
      hp: this.pHp,
      maxHp: this.pMaxHp,
      combo: this.combo,
      muted: this.sound.isMuted(),
      playerX: Math.round(this.px),
      playerY: Math.round(this.py),
      attacking: this.pAttackTimer > 0 || this.pZapTimer > 0,
      jumping: !this.pGrounded,
    };
  }

  destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    document.removeEventListener('visibilitychange', this.boundVis);
    window.removeEventListener('resize', this.boundResize);
  }

  private emit(): void {
    this.onStateChange?.(this.getSnapshot());
  }

  private loadStage(num: number): void {
    this.stage = num;
    this.camX = 0;
    this.px = 72;
    this.py = GROUND_Y;
    this.pvx = 0;
    this.pvy = 0;
    this.pFacing = 1;
    this.pGrounded = true;
    this.enemies = [];
    this.cookies = [];
    this.particles = [];
    this.shockwaves = [];
    this.stageLen = num === 4 ? GAME_W : 760;

    if (num === 4) {
      // Boss stage: The Deadline
      this.remainingToSpawn = 0;
      this.enemies.push({
        id: this.nextEnemyId++,
        kind: 'boss',
        x: GAME_W - 72,
        y: GROUND_Y,
        vx: -28,
        vy: 0,
        hp: 26,
        maxHp: 26,
        facing: -1,
        hurt: 0,
        timer: 1.4,
        slamming: false,
      });
    } else {
      this.remainingToSpawn = 5 + num * 2;
      this.spawnTimer = 0.6;
      // Spawn initial pair immediately so action starts right away
      this.spawnStageEnemy(260);
      this.spawnStageEnemy(340);
      this.remainingToSpawn = Math.max(0, this.remainingToSpawn - 2);
      // Place a couple of welcoming cookies on platforms
      const plats = STAGE_PLATFORMS[num] || [];
      for (const pl of plats) {
        this.cookies.push({ x: pl.x + pl.w / 2, y: pl.y - 6, vy: 0, life: 999 });
      }
    }
    this.emit();
  }

  private spawnStageEnemy(xPos?: number): void {
    const spawnX = xPos ?? Math.min(this.stageLen - 30, Math.max(this.camX + GAME_W + 18, this.px + 180));
    let kind: EnemyKind = 'blob';
    if (this.stage === 2) kind = Math.random() < 0.55 ? 'null' : 'blob';
    if (this.stage === 3) kind = Math.random() < 0.5 ? 'ghost' : Math.random() < 0.5 ? 'null' : 'blob';

    const hp = kind === 'blob' ? 2 : kind === 'null' ? 2 : 3;
    this.enemies.push({
      id: this.nextEnemyId++,
      kind,
      x: spawnX,
      y: kind === 'ghost' ? GROUND_Y - 26 : GROUND_Y,
      vx: 0,
      vy: 0,
      hp,
      maxHp: hp,
      facing: -1,
      hurt: 0,
      timer: 0.4 + Math.random() * 0.8,
      slamming: false,
    });
  }

  private addScore(pts: number): void {
    const mult = 1 + Math.floor(this.combo / 4);
    this.score += pts * mult;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      saveHighScore(this.highScore);
    }
  }

  private triggerShake(dur: number, mag: number): void {
    if (this.isReducedMotion()) return;
    this.shakeTimer = Math.max(this.shakeTimer, dur);
    this.shakeMag = Math.max(this.shakeMag, mag);
  }

  private spawnParticles(x: number, y: number, color: string, count = 8): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 110;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 40,
        life: 0.25 + Math.random() * 0.2,
        maxLife: 0.45,
        color,
        size: Math.random() < 0.5 ? 2 : 3,
      });
    }
  }

  private triggerHit(): void {
    if (this.pAttackCooldown > 0 || this.pZapTimer > 0) return;
    this.pAttackTimer = 0.16;
    this.pAttackCooldown = 0.24;
    this.pHitSet.clear();
    this.pScaleX = 1.22;
    this.pScaleY = 0.86;
    this.sound.playSwing();
  }

  private triggerJump(): void {
    if (!this.pGrounded) return;
    this.pvy = -268;
    this.pGrounded = false;
    this.pScaleX = 0.78;
    this.pScaleY = 1.26;
    this.sound.playJump();
  }

  private triggerZap(): void {
    if (this.pZapCooldown > 0) return;
    this.pZapTimer = 0.35;
    this.pZapCooldown = 1.6;
    this.pScaleX = 1.28;
    this.pScaleY = 0.82;
    this.sound.playZap();
    this.triggerShake(0.18, 4);
    this.hitStop = 0.05;

    // Damage all enemies within zap radius (78px)
    let hitAny = false;
    for (const en of this.enemies) {
      const dx = en.x - this.px;
      const dy = en.y - this.py;
      if (Math.hypot(dx, dy) <= 82) {
        this.damageEnemy(en, 3, dx >= 0 ? 1 : -1);
        hitAny = true;
      }
    }
    if (hitAny) this.emit();
  }

  private damageEnemy(en: Enemy, dmg: number, dir: 1 | -1): void {
    en.hp -= dmg;
    en.hurt = 0.18;
    en.vx = dir * (en.kind === 'boss' ? 40 : 120);
    if (en.kind !== 'boss') en.vy = -90;
    this.hitStop = 0.055;
    this.triggerShake(0.12, 3);
    this.sound.playHit();
    this.combo++;
    this.comboTimer = 2.6;
    this.spawnParticles(en.x, en.y - 12, PAL.accentBright, 10);

    if (en.hp <= 0) {
      const pts = en.kind === 'boss' ? 1000 : en.kind === 'ghost' ? 150 : en.kind === 'null' ? 120 : 100;
      this.addScore(pts);
      this.spawnParticles(en.x, en.y - 14, PAL.paper, 14);
      if (en.kind !== 'boss' && Math.random() < 0.6) {
        this.cookies.push({ x: en.x, y: en.y - 8, vy: -110, life: 12 });
      }
    } else {
      this.addScore(25);
    }
    this.emit();
  }

  private hurtPlayer(fromX: number): void {
    if (this.pHurtTimer > 0) return;
    this.pHp = Math.max(0, this.pHp - 1);
    this.pHurtTimer = 1.0;
    this.combo = 0;
    this.pvx = this.px < fromX ? -130 : 130;
    this.pvy = -140;
    this.pGrounded = false;
    this.hitStop = 0.07;
    this.triggerShake(0.2, 4);
    this.sound.playHurt();
    this.spawnParticles(this.px, this.py - 14, PAL.accentBright, 10);

    if (this.pHp <= 0) {
      saveHighScore(this.score);
      this.mode = 'gameover';
      this.sound.playGameOver();
    }
    this.emit();
  }

  private onKeyDown(e: KeyboardEvent): void {
    const code = e.code;
    const key = e.key.toLowerCase();

    // Prevent scrolling on game keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }

    // M always toggles mute without unlocking first
    if (key === 'm') {
      e.preventDefault();
      this.toggleMute();
      return;
    }

    // First non-M keypress unlocks chiptune audio
    this.sound.unlockOnGesture();

    if (code === 'Escape') {
      if (this.mode === 'playing' || this.mode === 'paused') {
        e.preventDefault();
        this.togglePause();
      }
      return;
    }

    if (code === 'Enter') {
      e.preventDefault();
      if (this.mode === 'title' || this.mode === 'gameover' || this.mode === 'victory') {
        this.startNewGame();
      } else if (this.mode === 'playing' || this.mode === 'paused') {
        this.togglePause();
      }
      return;
    }

    const wasDown = this.keys.has(key);
    this.keys.add(key);

    if (this.mode !== 'playing' || wasDown) return;

    const now = performance.now();
    if (key === 'o') {
      this.lastOPress = now;
      if (this.keys.has('p') || now - this.lastPPress < 95) {
        this.triggerZap();
      } else {
        this.triggerHit();
      }
    } else if (key === 'p') {
      this.lastPPress = now;
      if (this.keys.has('o') || now - this.lastOPress < 95) {
        this.triggerZap();
      } else {
        this.triggerJump();
      }
    } else if (key === 'w' || code === 'ArrowUp' || code === 'Space') {
      this.triggerJump();
    }
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.key.toLowerCase());
  }

  private pollGamepad(): { left: boolean; right: boolean } {
    let left = false;
    let right = false;
    if (!navigator.getGamepads) return { left, right };
    const pads = navigator.getGamepads();
    const gp = pads?.[0];
    if (!gp) return { left, right };

    const axisX = gp.axes[0] ?? 0;
    left = axisX < -0.35 || gp.buttons[14]?.pressed;
    right = axisX > 0.35 || gp.buttons[15]?.pressed;

    const justPressed = (idx: number) => {
      const down = !!gp.buttons[idx]?.pressed;
      const prev = this.prevGpButtons.has(idx);
      if (down) this.prevGpButtons.add(idx);
      else this.prevGpButtons.delete(idx);
      return down && !prev;
    };

    if (justPressed(9)) {
      this.sound.unlockOnGesture();
      if (this.mode === 'title' || this.mode === 'gameover' || this.mode === 'victory') this.startNewGame();
      else this.togglePause();
    }
    if (this.mode === 'playing') {
      if (justPressed(0)) this.triggerJump();
      if (justPressed(2) || justPressed(1)) this.triggerHit();
      if (justPressed(4) || justPressed(5)) this.triggerZap();
    }
    return { left, right };
  }

  private step(dt: number): void {
    this.time += dt;
    const gp = this.pollGamepad();

    if (this.mode === 'stage-clear') {
      this.stageClearTimer -= dt;
      if (this.stageClearTimer <= 0) {
        this.mode = 'playing';
        this.loadStage(this.stage + 1);
      }
      return;
    }

    if (this.mode !== 'playing') return;

    if (this.hitStop > 0) {
      this.hitStop -= dt;
      return;
    }

    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.pAttackTimer > 0) this.pAttackTimer = Math.max(0, this.pAttackTimer - dt);
    if (this.pAttackCooldown > 0) this.pAttackCooldown = Math.max(0, this.pAttackCooldown - dt);
    if (this.pZapTimer > 0) this.pZapTimer = Math.max(0, this.pZapTimer - dt);
    if (this.pZapCooldown > 0) this.pZapCooldown = Math.max(0, this.pZapCooldown - dt);
    if (this.pHurtTimer > 0) this.pHurtTimer = Math.max(0, this.pHurtTimer - dt);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    // Relax squash & stretch toward 1
    this.pScaleX += (1 - this.pScaleX) * Math.min(1, dt * 16);
    this.pScaleY += (1 - this.pScaleY) * Math.min(1, dt * 16);

    // Horizontal movement
    const moveL = this.keys.has('a') || this.keys.has('arrowleft') || this.touch.left || gp.left;
    const moveR = this.keys.has('d') || this.keys.has('arrowright') || this.touch.right || gp.right;
    const speed = 132;

    if (moveL && !moveR) {
      this.pvx = -speed;
      this.pFacing = -1;
      this.pWalk += dt * 12;
    } else if (moveR && !moveL) {
      this.pvx = speed;
      this.pFacing = 1;
      this.pWalk += dt * 12;
    } else {
      this.pvx *= Math.pow(0.001, dt);
      if (Math.abs(this.pvx) < 4) this.pvx = 0;
    }

    // Gravity & platform landing
    const prevY = this.py;
    this.pvy += GRAVITY * dt;
    this.px = Math.max(16, Math.min(this.stageLen - 16, this.px + this.pvx * dt));
    this.py += this.pvy * dt;

    const wasGrounded = this.pGrounded;
    this.pGrounded = false;

    // Check elevated platforms (one-way from above)
    const plats = STAGE_PLATFORMS[this.stage] || [];
    if (this.pvy >= 0) {
      for (const pl of plats) {
        if (this.px >= pl.x - 6 && this.px <= pl.x + pl.w + 6 && prevY <= pl.y + 2 && this.py >= pl.y) {
          this.py = pl.y;
          this.pvy = 0;
          this.pGrounded = true;
          break;
        }
      }
    }

    if (this.py >= GROUND_Y) {
      this.py = GROUND_Y;
      this.pvy = 0;
      this.pGrounded = true;
    }

    if (!wasGrounded && this.pGrounded) {
      this.pScaleX = 1.2;
      this.pScaleY = 0.82;
    }

    // Camera follow
    const targetCam = Math.max(0, Math.min(this.stageLen - GAME_W, this.px - GAME_W * 0.36));
    this.camX += (targetCam - this.camX) * Math.min(1, dt * 8);

    // Melee hit detection
    if (this.pAttackTimer > 0) {
      const hitX = this.px + this.pFacing * 20;
      for (const en of this.enemies) {
        if (this.pHitSet.has(en.id) || en.hp <= 0) continue;
        const dx = Math.abs(en.x - hitX);
        const dy = Math.abs(en.y - this.py);
        if (dx < (en.kind === 'boss' ? 32 : 24) && dy < (en.kind === 'boss' ? 54 : 30)) {
          this.pHitSet.add(en.id);
          this.damageEnemy(en, 1, this.pFacing);
        }
      }
    }

    // Spawn remaining wave enemies
    if (this.remainingToSpawn > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0 && this.enemies.length < 4) {
        this.spawnStageEnemy();
        this.remainingToSpawn--;
        this.spawnTimer = 1.4;
      }
    }

    // Update enemies
    for (const en of this.enemies) {
      if (en.hurt > 0) en.hurt = Math.max(0, en.hurt - dt);
      const dx = this.px - en.x;
      en.facing = dx >= 0 ? 1 : -1;

      if (en.kind === 'blob') {
        en.timer -= dt;
        if (en.timer <= 0 && en.y >= GROUND_Y - 1) {
          en.vx = en.facing * 65;
          en.vy = -175;
          en.timer = 1.1 + Math.random() * 0.5;
        }
        en.vy += GRAVITY * dt;
        en.x += en.vx * dt;
        en.y += en.vy * dt;
        if (en.y >= GROUND_Y) {
          en.y = GROUND_Y;
          en.vy = 0;
          en.vx *= 0.7;
        }
      } else if (en.kind === 'null') {
        en.timer -= dt;
        if (en.timer <= 0) {
          en.vx = en.facing * 125;
          en.timer = 1.3;
        } else {
          en.vx *= Math.pow(0.25, dt);
        }
        en.x += en.vx * dt;
        en.y = GROUND_Y;
      } else if (en.kind === 'ghost') {
        en.vx += (en.facing * 56 - en.vx) * Math.min(1, dt * 3);
        en.x += en.vx * dt;
        const targetY = Math.min(GROUND_Y - 16, this.py - 10);
        en.y += (targetY - en.y) * Math.min(1, dt * 2.5);
      } else if (en.kind === 'boss') {
        en.timer -= dt;
        if (en.timer <= 0) {
          en.slamming = !en.slamming;
          if (en.slamming) {
            en.timer = 0.65;
            this.triggerShake(0.22, 4);
            this.shockwaves.push({ x: en.x - 16, y: GROUND_Y, vx: -135, life: 3 });
            this.shockwaves.push({ x: en.x + 16, y: GROUND_Y, vx: 135, life: 3 });
            if (this.enemies.length < 3 && Math.random() < 0.45) {
              this.spawnStageEnemy(en.x - 28);
            }
          } else {
            en.timer = 1.6;
          }
        }
        if (!en.slamming) {
          en.x += en.facing * 32 * dt;
        }
        en.x = Math.max(40, Math.min(GAME_W - 40, en.x));
        en.y = GROUND_Y;
      }

      en.x = Math.max(12, Math.min(this.stageLen - 12, en.x));

      // Player collision with enemy
      if (en.hp > 0 && Math.abs(en.x - this.px) < (en.kind === 'boss' ? 24 : 15) && Math.abs(en.y - this.py) < (en.kind === 'boss' ? 46 : 22)) {
        this.hurtPlayer(en.x);
      }
    }

    this.enemies = this.enemies.filter((e) => e.hp > 0);

    // Update boss shockwaves
    for (const sw of this.shockwaves) {
      sw.x += sw.vx * dt;
      sw.life -= dt;
      if (Math.abs(sw.x - this.px) < 12 && this.py > GROUND_Y - 14) {
        this.hurtPlayer(sw.x);
        sw.life = 0;
      }
    }
    this.shockwaves = this.shockwaves.filter((s) => s.life > 0 && s.x > -20 && s.x < this.stageLen + 20);

    // Update cookies
    for (const c of this.cookies) {
      c.life -= dt;
      if (c.vy !== 0) {
        c.vy += GRAVITY * dt;
        c.y += c.vy * dt;
        if (c.y >= GROUND_Y) {
          c.y = GROUND_Y;
          c.vy = 0;
        }
      }
      if (Math.abs(c.x - this.px) < 16 && Math.abs(c.y - this.py) < 22) {
        c.life = 0;
        this.addScore(50);
        this.sound.playCookie();
        this.spawnParticles(c.x, c.y - 6, PAL.paper, 6);
        this.emit();
      }
    }
    this.cookies = this.cookies.filter((c) => c.life > 0);

    // Update particles
    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 280 * dt;
      pt.life -= dt;
    }
    this.particles = this.particles.filter((pt) => pt.life > 0);

    // Stage clear / victory check
    if (this.remainingToSpawn === 0 && this.enemies.length === 0) {
      if (this.stage < 4) {
        this.mode = 'stage-clear';
        this.stageClearTimer = 1.6;
        this.pHp = Math.min(this.pMaxHp, this.pHp + 1);
        this.sound.playStageClear();
        this.emit();
      } else {
        saveHighScore(this.score);
        this.mode = 'victory';
        this.sound.playVictory();
        this.emit();
      }
    }
  }

  private render(): void {
    const ctx = this.ctx;
    ctx.save();

    // Screen shake offset
    if (this.shakeTimer > 0 && !this.isReducedMotion()) {
      const ox = Math.round((Math.random() * 2 - 1) * this.shakeMag);
      const oy = Math.round((Math.random() * 2 - 1) * this.shakeMag);
      ctx.translate(ox, oy);
    }

    const plats = STAGE_PLATFORMS[this.stage] || [];
    drawBengaluruWorld(ctx, this.camX, this.time, this.stage, plats);

    // Cookies
    for (const c of this.cookies) {
      drawCookie(ctx, c.x - this.camX, c.y, this.time);
    }

    // Boss shockwaves
    for (const sw of this.shockwaves) {
      px(ctx, sw.x - this.camX - 6, sw.y - 10, 12, 10, PAL.accentBright);
      px(ctx, sw.x - this.camX - 3, sw.y - 8, 6, 6, PAL.paper);
    }

    // Enemies
    for (const en of this.enemies) {
      const sx = en.x - this.camX;
      if (en.kind === 'blob') drawGlitchBlob(ctx, sx, en.y, this.time, en.hurt);
      else if (en.kind === 'null') drawNullPointer(ctx, sx, en.y, en.facing, en.hurt);
      else if (en.kind === 'ghost') drawGhost404(ctx, sx, en.y, this.time, en.hurt);
      else drawDeadlineBoss(ctx, sx, en.y, en.hp, en.maxHp, this.time, en.hurt, en.slamming);
    }

    // Player (Byte)
    const blink = Math.floor(this.time * 0.4) % 4 === 0 && (this.time * 10) % 10 < 0.8;
    drawByte(ctx, this.px - this.camX, this.py, {
      facing: this.pFacing,
      walkPhase: this.pWalk,
      attacking: this.pAttackTimer,
      zapping: this.pZapTimer,
      hurtFlash: this.pHurtTimer,
      scaleX: this.pScaleX,
      scaleY: this.pScaleY,
      blink,
      grounded: this.pGrounded,
    });

    // Particles
    for (const pt of this.particles) {
      px(ctx, pt.x - this.camX, pt.y, pt.size, pt.size, pt.color);
    }

    // HUD (Hearts, Score, High Score, Combo, Zap meter)
    for (let i = 0; i < this.pMaxHp; i++) {
      drawHeart(ctx, 8 + i * 11, 7, i < this.pHp);
    }
    ctx.fillStyle = PAL.paper;
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`SCORE ${String(this.score).padStart(5, '0')}`, 72, 13);
    ctx.fillStyle = PAL.muted;
    ctx.fillText(`HI ${String(this.highScore).padStart(5, '0')}`, 144, 13);

    if (this.combo >= 2) {
      ctx.fillStyle = PAL.accentBright;
      ctx.fillText(`${this.combo}x COMBO`, 8, 26);
    }

    // Zap ready pill
    const zapReady = this.pZapCooldown <= 0;
    px(ctx, 8, GAME_H - 12, 46, 7, PAL.night);
    px(ctx, 9, GAME_H - 11, zapReady ? 44 : Math.round(44 * (1 - this.pZapCooldown / 1.6)), 5, zapReady ? PAL.accentBright : PAL.mid);
    ctx.fillStyle = PAL.paper;
    ctx.font = 'bold 6px monospace';
    ctx.fillText(zapReady ? 'ZAP O+P' : 'CHARGE', 11, GAME_H - 7);

    // Overlays
    if (this.mode === 'title') {
      this.drawOverlay(
        'BYTE: ONE SHOT',
        'BENGALURU NIGHT BUG-BRAWLER',
        [
          'WASD / ARROWS: MOVE   ·   O: HIT   ·   P: JUMP',
          'O + P: ANTENNA ZAP    ·   M: MUTE  ·   ESC: PAUSE',
        ],
        Math.floor(this.time * 2) % 2 === 0 ? 'PRESS ENTER TO START' : ''
      );
    } else if (this.mode === 'paused') {
      this.drawOverlay('PAUSED', 'PRESS ENTER OR ESC TO RESUME', ['M: TOGGLE SOUND'], '');
    } else if (this.mode === 'stage-clear') {
      this.drawOverlay(`STAGE 0${this.stage} CLEAR`, '+1 HEART RESTORED', ['NEXT DISTRICT LOADING...'], '');
    } else if (this.mode === 'gameover') {
      this.drawOverlay(
        'SYSTEM CRASHED',
        `FINAL SCORE ${this.score}  ·  HIGH SCORE ${this.highScore}`,
        ['THE BUGS WON THIS SHIFT.'],
        'PRESS ENTER TO RETRY'
      );
    } else if (this.mode === 'victory') {
      this.drawOverlay(
        'DEADLINE SHIPPED!',
        `FINAL SCORE ${this.score}  ·  HIGH SCORE ${this.highScore}`,
        ['ALL BUGS SQUASHED ACROSS BENGALURU.'],
        'PRESS ENTER TO PLAY AGAIN'
      );
    }

    ctx.restore();
  }

  private drawOverlay(title: string, sub: string, lines: string[], prompt: string): void {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(20, 18, 14, 0.82)';
    ctx.fillRect(0, 0, GAME_W, GAME_H);

    // Hairline specimen frame
    ctx.strokeStyle = PAL.accentBright;
    ctx.lineWidth = 1;
    ctx.strokeRect(24.5, 24.5, GAME_W - 49, GAME_H - 49);

    ctx.textAlign = 'center';
    ctx.fillStyle = PAL.accentBright;
    ctx.font = 'bold 20px monospace';
    ctx.fillText(title, GAME_W / 2, 74);

    ctx.fillStyle = PAL.paper;
    ctx.font = 'bold 8px monospace';
    ctx.fillText(sub, GAME_W / 2, 92);

    ctx.fillStyle = PAL.paper3;
    ctx.font = '7px monospace';
    lines.forEach((l, i) => ctx.fillText(l, GAME_W / 2, 118 + i * 13));

    if (prompt) {
      ctx.fillStyle = PAL.accentBright;
      ctx.font = 'bold 9px monospace';
      ctx.fillText(prompt, GAME_W / 2, 166);
    }
  }

  private loop(ts: number): void {
    if (this.destroyed) return;
    const rawDt = Math.min(0.1, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    this.accum += rawDt;

    while (this.accum >= FIXED_DT) {
      this.step(FIXED_DT);
      this.accum -= FIXED_DT;
    }

    this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
}
