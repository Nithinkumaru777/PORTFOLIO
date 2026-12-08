/**
 * Crisp pixel-art sprites & Bengaluru night parallax renderer for BYTE: ONE SHOT.
 * Strictly uses the portfolio's warm paper, ink and vermilion tokens.
 */

export const PAL = {
  night: '#14120e',
  night2: '#1d1a15',
  night3: '#2a261f',
  mid: '#4d463b',
  muted: '#9c9382',
  paper3: '#dfd6c4',
  paper2: '#ebe4d6',
  paper: '#f4efe6',
  accent: '#e8481f',
  accentBright: '#f04e27',
  accentSoft: '#f6b39f',
} as const;

export const GAME_W = 384;
export const GAME_H = 216;
export const GROUND_Y = 180;

/** Draw a crisp integer-aligned pixel rectangle. */
export function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

/**
 * Draw Byte in pixel art derived directly from scripts/lib/byte.ts:
 * rounded capsule chassis, dark visor screen, expressive blinking eyes,
 * vermilion cheek blushes, chest core light, and glowing vermilion antenna orb.
 */
export function drawByte(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: {
    facing: 1 | -1;
    walkPhase: number;
    attacking: number;
    zapping: number;
    hurtFlash: number;
    scaleX: number;
    scaleY: number;
    blink: boolean;
    grounded: boolean;
  }
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(opts.facing * opts.scaleX, opts.scaleY);

  const shell = opts.hurtFlash > 0 && Math.floor(opts.hurtFlash * 20) % 2 === 0 ? PAL.accentBright : PAL.paper;
  const shade = PAL.paper3;
  const ink = PAL.night;

  // Ground shadow
  if (opts.grounded) {
    px(ctx, -10, -1, 20, 3, 'rgba(20,18,14,0.45)');
  }

  // Feet (animated walk stride)
  const stride = Math.sin(opts.walkPhase) * 3;
  px(ctx, -8 + stride, -4, 6, 4, shade);
  px(ctx, 2 - stride, -4, 6, 4, shade);
  px(ctx, -8 + stride, -1, 6, 1, ink);
  px(ctx, 2 - stride, -1, 6, 1, ink);

  // Back arm
  px(ctx, -13, -17, 4, 8, shade);

  // Antenna stem + glowing vermilion orb
  const antWob = Math.round(Math.sin(opts.walkPhase * 0.6));
  px(ctx, -1 + antWob, -30, 2, 5, ink);
  px(ctx, -3 + antWob, -34, 6, 5, opts.zapping > 0 ? PAL.paper : PAL.accentBright);
  px(ctx, -2 + antWob, -33, 2, 2, PAL.accentSoft);

  // Capsule body (22x22)
  px(ctx, -11, -24, 22, 19, ink); // outline
  px(ctx, -10, -25, 20, 21, ink);
  px(ctx, -10, -24, 20, 19, shell);
  px(ctx, -9, -9, 18, 4, shade); // lower body shade
  // Chest core light (stage 2 Byte detail)
  px(ctx, -3, -8, 6, 2, PAL.accentBright);

  // Dark visor screen
  px(ctx, -8, -22, 16, 11, ink);

  // Eyes inside visor
  if (opts.blink) {
    px(ctx, -5, -17, 3, 1, PAL.paper);
    px(ctx, 3, -17, 3, 1, PAL.paper);
  } else {
    px(ctx, -5, -20, 3, 5, PAL.paper);
    px(ctx, 3, -20, 3, 5, PAL.paper);
    // Catchlights
    px(ctx, -4, -19, 1, 1, ink);
    px(ctx, 4, -19, 1, 1, ink);
  }

  // Blush + mouth
  px(ctx, -7, -14, 2, 1, PAL.accent);
  px(ctx, 6, -14, 2, 1, PAL.accent);
  if (opts.attacking > 0 || opts.zapping > 0) {
    px(ctx, -2, -14, 5, 2, PAL.accentBright);
  } else {
    px(ctx, -1, -13, 3, 1, PAL.paper);
  }

  // Front arm (punches forward when attacking)
  if (opts.attacking > 0) {
    px(ctx, 9, -18, 12, 5, shell);
    px(ctx, 18, -19, 6, 7, PAL.accentBright);
    // Punch spark lines
    px(ctx, 25, -21, 3, 1, PAL.paper);
    px(ctx, 26, -16, 4, 1, PAL.accentSoft);
    px(ctx, 25, -12, 3, 1, PAL.paper);
  } else {
    px(ctx, 9, -17, 4, 8, shell);
  }

  // Antenna zap shockwave visual
  if (opts.zapping > 0) {
    const r = Math.round((1 - opts.zapping / 0.35) * 62) + 14;
    ctx.strokeStyle = PAL.accentBright;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -18, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = PAL.paper;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, -18, Math.max(4, r - 6), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawGlitchBlob(ctx: CanvasRenderingContext2D, x: number, y: number, t: number, hurt: number): void {
  const jitter = Math.floor(Math.sin(t * 18) * 1.5);
  const squish = Math.round(Math.sin(t * 8) * 2);
  const body = hurt > 0 ? PAL.paper : PAL.mid;
  px(ctx, x - 9, y - 14 + squish, 18, 14 - squish, PAL.night);
  px(ctx, x - 8 + jitter, y - 13 + squish, 16, 12 - squish, body);
  // Glitch slice bar
  px(ctx, x - 10 - jitter, y - 9, 20, 2, PAL.accentBright);
  // Angry pixel eyes
  px(ctx, x - 5, y - 11 + squish, 3, 3, PAL.paper);
  px(ctx, x + 2, y - 11 + squish, 3, 3, PAL.paper);
  px(ctx, x - 4, y - 10 + squish, 1, 1, PAL.night);
  px(ctx, x + 3, y - 10 + squish, 1, 1, PAL.night);
}

export function drawNullPointer(ctx: CanvasRenderingContext2D, x: number, y: number, facing: 1 | -1, hurt: number): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y - 12));
  ctx.scale(facing, 1);
  const c = hurt > 0 ? PAL.paper : PAL.paper3;
  // Spear body
  px(ctx, -12, -3, 18, 6, PAL.night);
  px(ctx, -11, -2, 16, 4, c);
  // Arrow tip in vermilion
  px(ctx, 5, -5, 4, 10, PAL.accentBright);
  px(ctx, 9, -3, 3, 6, PAL.accentBright);
  px(ctx, 12, -1, 2, 2, PAL.paper);
  // Tail fins
  px(ctx, -14, -5, 4, 2, PAL.accent);
  px(ctx, -14, 3, 4, 2, PAL.accent);
  ctx.restore();
}

export function drawGhost404(ctx: CanvasRenderingContext2D, x: number, y: number, t: number, hurt: number): void {
  const bob = Math.round(Math.sin(t * 5) * 4);
  const gy = y - 22 + bob;
  const body = hurt > 0 ? PAL.accentBright : PAL.paper2;
  px(ctx, x - 9, gy - 10, 18, 18, body);
  px(ctx, x - 7, gy - 12, 14, 2, body);
  // Wavy ghost hem
  const wave = Math.floor(t * 6) % 2;
  px(ctx, x - 9, gy + 8, 4, 3 + wave, body);
  px(ctx, x - 2, gy + 8, 4, 4 - wave, body);
  px(ctx, x + 5, gy + 8, 4, 3 + wave, body);
  // 404 visor eyes
  px(ctx, x - 6, gy - 5, 4, 4, PAL.night);
  px(ctx, x + 2, gy - 5, 4, 4, PAL.night);
  px(ctx, x - 5, gy - 4, 2, 2, PAL.accentBright);
  px(ctx, x + 3, gy - 4, 2, 2, PAL.accentBright);
  // Mouth
  px(ctx, x - 3, gy + 2, 6, 2, PAL.night);
}

export function drawDeadlineBoss(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  hp: number,
  maxHp: number,
  t: number,
  hurt: number,
  slamming: boolean
): void {
  const shake = slamming ? Math.round(Math.sin(t * 45) * 2) : 0;
  const bx = Math.round(x + shake);
  const by = Math.round(y);
  const shell = hurt > 0 ? PAL.paper : PAL.night3;

  // Monolith body (calendar + ticking clock)
  px(ctx, bx - 22, by - 56, 44, 56, PAL.night);
  px(ctx, bx - 20, by - 54, 40, 52, shell);
  // Calendar vermilion top header bar
  px(ctx, bx - 20, by - 54, 40, 11, PAL.accentBright);
  // Binding rings
  px(ctx, bx - 14, by - 58, 4, 6, PAL.paper);
  px(ctx, bx - 2, by - 58, 4, 6, PAL.paper);
  px(ctx, bx + 10, by - 58, 4, 6, PAL.paper);

  // Clock face
  px(ctx, bx - 13, by - 38, 26, 24, PAL.paper);
  px(ctx, bx - 11, by - 36, 22, 20, PAL.night);
  // Glowing angry eyes / clock hands
  const angle = t * (slamming ? 12 : 4);
  const hx = Math.round(Math.cos(angle) * 7);
  const hy = Math.round(Math.sin(angle) * 7);
  ctx.strokeStyle = PAL.accentBright;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx, by - 26);
  ctx.lineTo(bx + hx, by - 26 + hy);
  ctx.stroke();
  px(ctx, bx - 2, by - 28, 4, 4, PAL.paper);

  // Boss HP bar above monolith
  const barW = 48;
  const fillW = Math.max(0, Math.round((hp / maxHp) * (barW - 2)));
  px(ctx, bx - barW / 2, by - 66, barW, 5, PAL.night);
  px(ctx, bx - barW / 2 + 1, by - 65, fillW, 3, PAL.accentBright);
}

export function drawCookie(ctx: CanvasRenderingContext2D, x: number, y: number, t: number): void {
  const bob = Math.round(Math.sin(t * 6 + x * 0.1) * 2);
  px(ctx, x - 4, y - 8 + bob, 8, 8, PAL.night);
  px(ctx, x - 3, y - 7 + bob, 6, 6, PAL.paper3);
  px(ctx, x - 2, y - 6 + bob, 1, 1, PAL.night);
  px(ctx, x + 1, y - 5 + bob, 1, 1, PAL.night);
  px(ctx, x - 1, y - 3 + bob, 1, 1, PAL.accent);
}

export function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, filled: boolean): void {
  const c = filled ? PAL.accentBright : PAL.night3;
  px(ctx, x + 1, y, 2, 1, c);
  px(ctx, x + 5, y, 2, 1, c);
  px(ctx, x, y + 1, 8, 2, c);
  px(ctx, x + 1, y + 3, 6, 2, c);
  px(ctx, x + 2, y + 5, 4, 1, c);
  px(ctx, x + 3, y + 6, 2, 1, c);
}

/**
 * Draw the stylised Bengaluru night world:
 * - Sky, pixel stars, crescent moon
 * - Skyline silhouettes (domes & towers)
 * - Elevated Namma Metro viaduct + passing metro train
 * - Roadside Chai Stall with warm lantern glow & steaming kettle
 * - Tiled street floor & platforms
 */
export function drawBengaluruWorld(
  ctx: CanvasRenderingContext2D,
  camX: number,
  t: number,
  stage: number,
  platforms: { x: number; y: number; w: number }[]
): void {
  // Night sky
  px(ctx, 0, 0, GAME_W, GAME_H, PAL.night);

  // Subtle stars (parallax 0.08)
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 53 - camX * 0.08) % GAME_W + GAME_W) % GAME_W;
    const sy = 10 + ((i * 29) % 72);
    const twinkle = Math.sin(t * 2.5 + i) > 0.35;
    px(ctx, sx, sy, 1, 1, twinkle ? PAL.paper : PAL.mid);
  }

  // Crescent moon
  px(ctx, 326, 18, 12, 12, PAL.paper);
  px(ctx, 330, 16, 10, 10, PAL.night);

  // Distant Bengaluru skyline silhouettes (parallax 0.2)
  const skyScroll = camX * 0.2;
  const buildings = [
    { w: 28, h: 52, dome: false },
    { w: 42, h: 38, dome: true }, // Vidhana Soudha inspired dome
    { w: 24, h: 68, dome: false }, // UB City tower silhouette
    { w: 34, h: 44, dome: false },
    { w: 20, h: 56, dome: false },
    { w: 38, h: 34, dome: false },
    { w: 26, h: 62, dome: false },
  ];
  let bx = -((skyScroll % 260) + 260) % 260;
  let bi = 0;
  while (bx < GAME_W + 60) {
    const b = buildings[bi % buildings.length];
    const top = GROUND_Y - 34 - b.h;
    px(ctx, bx, top, b.w, b.h + 34, PAL.night2);
    if (b.dome) {
      px(ctx, bx + 11, top - 8, 20, 8, PAL.night2);
      px(ctx, bx + 16, top - 12, 10, 4, PAL.night2);
      px(ctx, bx + 20, top - 15, 2, 3, PAL.accent);
    }
    // Lit office windows
    for (let wy = top + 6; wy < GROUND_Y - 40; wy += 8) {
      for (let wx = bx + 4; wx < bx + b.w - 5; wx += 7) {
        if (((wx + wy + bi) % 3) === 0) {
          px(ctx, wx, wy, 3, 3, PAL.mid);
        }
      }
    }
    bx += b.w + 8;
    bi++;
  }

  // Elevated Namma Metro viaduct (parallax 0.45)
  const metroY = 104;
  px(ctx, 0, metroY, GAME_W, 8, PAL.night3);
  px(ctx, 0, metroY, GAME_W, 1, PAL.mid);
  px(ctx, 0, metroY + 7, GAME_W, 1, PAL.night);
  const pillarSpacing = 76;
  const pOff = -((camX * 0.45) % pillarSpacing);
  for (let pxX = pOff; pxX < GAME_W + pillarSpacing; pxX += pillarSpacing) {
    px(ctx, pxX, metroY + 8, 10, GROUND_Y - metroY - 8, PAL.night3);
    px(ctx, pxX - 3, metroY + 8, 16, 4, PAL.mid);
  }

  // Passing Namma Metro train
  const trainX = ((t * 58) % (GAME_W + 220)) - 160;
  px(ctx, trainX, metroY - 12, 128, 12, PAL.paper3);
  px(ctx, trainX, metroY - 5, 128, 2, PAL.accentBright); // vermilion metro stripe
  for (let w = 6; w < 120; w += 14) {
    px(ctx, trainX + w, metroY - 10, 9, 4, PAL.night);
    px(ctx, trainX + w + 1, metroY - 9, 7, 2, PAL.paper);
  }

  // Roadside Chai Stall landmarks (parallax 0.85)
  const stallSpacing = 340;
  const firstStall = Math.floor((camX * 0.85 - 120) / stallSpacing);
  for (let si = firstStall; si <= firstStall + 2; si++) {
    const sx = si * stallSpacing + 110 - camX * 0.85;
    if (sx < -80 || sx > GAME_W + 80) continue;
    // Stall frame
    px(ctx, sx, GROUND_Y - 38, 56, 38, PAL.night3);
    // Warm awning
    px(ctx, sx - 4, GROUND_Y - 42, 64, 6, PAL.accent);
    for (let st = 0; st < 64; st += 8) {
      px(ctx, sx - 4 + st, GROUND_Y - 42, 4, 6, PAL.paper);
    }
    // Warm counter interior
    px(ctx, sx + 5, GROUND_Y - 32, 46, 18, PAL.night2);
    px(ctx, sx + 5, GROUND_Y - 16, 46, 3, PAL.paper3);
    // Glowing bulb
    px(ctx, sx + 26, GROUND_Y - 31, 4, 4, PAL.paper);
    // Steaming kettle
    px(ctx, sx + 12, GROUND_Y - 22, 8, 6, PAL.paper3);
    const steam = Math.round(Math.sin(t * 5 + si) * 2);
    px(ctx, sx + 15 + steam, GROUND_Y - 27, 2, 3, PAL.muted);
    // Tiny "CHAI" pixels on sign
    px(ctx, sx + 18, GROUND_Y - 36, 20, 3, PAL.paper);
  }

  // Platforms (world coordinates)
  for (const pl of platforms) {
    const sx = pl.x - camX;
    if (sx + pl.w < -10 || sx > GAME_W + 10) continue;
    px(ctx, sx, pl.y, pl.w, 6, PAL.night3);
    px(ctx, sx, pl.y, pl.w, 2, PAL.paper3);
    px(ctx, sx + 2, pl.y + 2, pl.w - 4, 1, PAL.accent);
  }

  // Street floor
  px(ctx, 0, GROUND_Y, GAME_W, GAME_H - GROUND_Y, PAL.night2);
  px(ctx, 0, GROUND_Y, GAME_W, 2, PAL.paper3);
  px(ctx, 0, GROUND_Y + 2, GAME_W, 1, PAL.accent);

  // Moving pavement ticks
  const tickOff = -((camX) % 24);
  for (let tx = tickOff; tx < GAME_W + 24; tx += 24) {
    px(ctx, tx, GROUND_Y + 8, 10, 1, PAL.night3);
    px(ctx, tx + 6, GROUND_Y + 18, 12, 1, PAL.night3);
  }

  // Subtle stage watermark in top-right sky
  ctx.fillStyle = PAL.mid;
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'right';
  const stageNames = ['', 'STG 01 · INDIRANAGAR VIADUCT', 'STG 02 · MG ROAD CHAI LANE', 'STG 03 · KORAMANGALA NIGHT', 'BOSS · THE DEADLINE'];
  ctx.fillText(stageNames[stage] || '', GAME_W - 8, 12);
}
