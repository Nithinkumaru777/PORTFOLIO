// Walking: what holds you up, what stops you, stairs, the lift. Plain numbers only, so the same code can be tested without a screen.
export const EYE = 5.35, RAD = .5, STEP = .86, DROP = 1.36, LIFT = { x: -4.1, z: -7.9, x0: -5.6, x1: -2.6, z0: -9.4, z1: -6.4, face: -6.1, a: -4.63, b: -2.83 };
const G = -.5, RD = -1.05;
export const street = (x, z) => { if (z < -118 || z > 118 || x < 15 || x > 51) return null; if (x < 19.6) { if (z > -9.5 && z < 2.4 && x < 18) return .02 - .52 * (x - 15) / 3; return G; } if (x < 20.15) return z > -10.5 && z < 2.5 ? -.77 : G + .03; if (x < 45.85) return RD; return G; };
const inPoly = (p, x, z, m = 0) => { let s = 0; for (let i = 0; i < p.length; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % p.length], l = Math.hypot(c - a, d - b) || 1, k = ((c - a) * (z - b) - (d - b) * (x - a)) / l; if (Math.abs(k) <= m) continue; if (!s) s = Math.sign(k); else if (Math.sign(k) !== s) return false; } return true; };
export class World {
  constructor(J) {
    this.J = J; const up = l => l < 6 ? l * 10 : 0; this.solids = J.solids.filter(s => s.lv !== 7).map(s => ({ c0: s.c[0], c2: s.c[2], x: s.c[0], z: s.c[2], hx: s.h[0], hz: s.h[2], y0: up(s.lv) + s.c[1] - s.h[1], y1: up(s.lv) + s.c[1] + s.h[1], ry0: s.ry, ry: s.ry, cs: Math.cos(s.ry), sn: Math.sin(s.ry), dyn: s.dyn ?? -1, off: false, low: s.low, lv: s.lv }));
    this.floors = J.floors.filter(f => f.lv < 6).map(f => ({ r: f.r, y: f.lv * 10, m: f.m, lv: f.lv })); this.treads = J.treads.map(t => ({ p: t.p, y: t.lv * 10 + t.y, lv: t.lv })); this.lift = { y: 10, open: { 1: 0, 2: 0, 3: 0 } };
    this.B = {}; for (const s of this.solids) if (s.dyn >= 0) (this.B[s.dyn] ??= []).push(s);
  }
  pose(dyn, px, pz, rot, tx = 0, tz = 0, off = false) { for (const s of this.B[dyn] || []) { const dx = s.c0 - px, dz = s.c2 - pz, c = Math.cos(rot), n = Math.sin(rot); s.x = px + dx * c + dz * n + tx; s.z = pz - dx * n + dz * c + tz; s.ry = s.ry0 + rot; s.cs = Math.cos(s.ry); s.sn = Math.sin(s.ry); s.off = off; } }
  // the highest surface a foot can reach at this spot, with its material
  ground(x, z, feet, up = STEP) {
    let y = -99, m = 'paver'; const t = (h, k) => { if (h <= feet + up && h > y) { y = h; m = k; } }; for (const f of this.floors) if (f.y <= feet + up && f.y > y && x >= f.r[0] && x <= f.r[1] && z >= f.r[2] && z <= f.r[3]) t(f.y, f.m); for (const q of this.treads) if (q.y <= feet + up && q.y > y && inPoly(q.p, x, z, .02)) t(q.y, 'graniteS'); const s = street(x, z); if (s !== null) t(s, x > 20.1 && x < 45.9 ? 'asphalt' : 'foot');
    for (const b of this.solids) if (b.low && b.y1 <= feet + up && b.y1 > y && this.dist(b, x, z) <= 0) t(b.y1, 'rubber'); if (x > LIFT.x0 && x < LIFT.x1 && z > LIFT.z0 && z < LIFT.face && Math.abs(this.lift.y - feet) < up + .4) t(this.lift.y, 'marble'); return y < -90 ? null : { y, m };
  }
  dist(s, x, z) { const dx = x - s.x, dz = z - s.z, u = dx * s.cs - dz * s.sn, w = dx * s.sn + dz * s.cs, a = Math.abs(u) - s.hx, b = Math.abs(w) - s.hz; return a > 0 || b > 0 ? Math.hypot(Math.max(a, 0), Math.max(b, 0)) : Math.max(a, b); }
  push(p, r, feet) { // move the circle out of every box it touches
    for (let k = 0; k < 4; k++) { let hit = false; for (const s of this.solids) { if (s.off || s.y1 < feet + (s.low ? 9 : STEP) || s.y0 > feet + 5.7) continue; const dx = p.x - s.x, dz = p.z - s.z; if (Math.abs(dx) + Math.abs(dz) > s.hx + s.hz + r + 1) continue; const u = dx * s.cs - dz * s.sn, w = dx * s.sn + dz * s.cs, a = Math.max(-s.hx, Math.min(s.hx, u)), b = Math.max(-s.hz, Math.min(s.hz, w)); let ex = u - a, ez = w - b, d = Math.hypot(ex, ez), m; if (d >= r) continue; if (d > 1e-5) { m = (r - d) / d; ex *= m; ez *= m; } else { const px = s.hx - Math.abs(u), pz = s.hz - Math.abs(w); if (px < pz) { ex = (px + r) * (u < 0 ? -1 : 1); ez = 0; } else { ez = (pz + r) * (w < 0 ? -1 : 1); ex = 0; } } p.x += ex * s.cs + ez * s.sn; p.z += -ex * s.sn + ez * s.cs; hit = true; } if (!hit) return; } }
  over(x, z, feet) { let h = 99; for (const t of this.treads) if (t.y > feet + 2.3 && t.y - .85 < feet + h && t.y < feet + 9 && inPoly(t.p, x, z, .05)) h = t.y - .85 - feet; for (const f of this.floors) if (f.y > feet + 2.3 && f.y - .5 < feet + h && x > f.r[0] && x < f.r[1] && z > f.r[2] && z < f.r[3]) h = f.y - .5 - feet; return h; } // free height above the feet
  low(x, z, feet) { return this.over(x, z, feet) < 4.55; }
  wall(x, z, feet) { for (const t of this.treads) if (t.y > feet + STEP && t.y <= feet + 2.3 && inPoly(t.p, x, z, 0)) return true; return false; }
  stand(x, z, feet) { const g = this.ground(x, z, feet); if (!g || g.y < feet - DROP) return null; if (this.wall(x, z, feet)) return null; const h = g.y; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, X = x + Math.cos(a) * .36, Z = z + Math.sin(a) * .36; if (this.low(X, Z, h)) return null; const q = this.ground(X, Z, h, 1.75); if (!q || q.y < h - DROP - .35) return null; } return g; } // measured from the new step, so that the way down is the same as the way up
  shaft(p, b, feet) { // the lift: its walls are ordinary walls, only the sliding door and the cabin need care
    const L = LIFT, lv = Math.round((feet - .2) / 10); if (feet < 9 || feet > 39 || p.z > L.face + .6 || p.x < L.x0 - .6 || p.x > L.x1 + .6) { b.inLift = false; return; }
    const open = (this.lift.open[lv] || 0) > .75 && Math.abs(this.lift.y - lv * 10) < .06 && Math.abs(feet - this.lift.y) < .5, gate = open && p.x > L.a + .42 && p.x < L.b - .42, clamp = (v, a, c) => Math.min(c, Math.max(a, v));
    if (b.inLift) { p.x = clamp(p.x, L.x0 + .62, L.x1 - .62); p.z = Math.max(p.z, L.z0 + .66); if (!gate) p.z = Math.min(p.z, L.z1 - .62); else if (p.z > L.z1 - .3) { p.x = clamp(p.x, L.a + .5, L.b - .5); if (p.z > L.face + .35) b.inLift = false; } return; }
    if (p.x > L.x0 && p.x < L.x1 && p.z < L.face + .5) { if (gate) { if (p.z < L.z1 - .35) b.inLift = true; return; } p.z = L.face + .5; }
  }
  // 2 in the cabin, 1 in the doorway, 0 elsewhere
  atLift(b) { return b.inLift && b.z < LIFT.z1 - .45 ? 2 : b.x > LIFT.a - .4 && b.x < LIFT.b + .4 && b.z > LIFT.z1 - .7 && b.z < LIFT.face + .75 ? 1 : 0; }
}
export class Body {
  constructor(W) { this.W = W; this.x = 22; this.z = 2; this.feet = RD; this.y = RD; this.vx = this.vz = 0; this.inLift = false; this.walked = 0; this.m = 'asphalt'; this.moving = 0; }
  put(x, z, feet) { this.x = x; this.z = z; const g = this.W.ground(x, z, feet + .3); this.feet = this.y = g ? g.y : feet; this.vx = this.vz = 0; this.inLift = feet > 9 && x > LIFT.x0 && x < LIFT.x1 && z > LIFT.z0 && z < LIFT.z1 - .3; }
  step(dt, wx, wz) { // wx, wz: wanted speed on the ground
    const k = 1 - Math.exp(-dt * 11); this.vx += (wx - this.vx) * k; this.vz += (wz - this.vz) * k; let n = Math.max(1, Math.ceil(Math.hypot(this.vx, this.vz) * dt / .16)); const W = this.W, ox = this.x, oz = this.z;
    for (let i = 0; i < n; i++) { const dx = this.vx * dt / n, dz = this.vz * dt / n; for (const [a, b] of [[dx, dz], [dx, 0], [0, dz]]) { if (!a && !b && (dx || dz)) continue; const p = { x: this.x + a, z: this.z + b }; W.push(p, RAD, this.feet); W.shaft(p, this, this.feet); if (Math.hypot(p.x - this.x, p.z - this.z) > .5) continue; const g = W.stand(p.x, p.z, this.feet); if (g) { this.x = p.x; this.z = p.z; this.feet = g.y; this.m = g.m; break; } } }
    const d = Math.hypot(this.x - ox, this.z - oz); this.moving = d / Math.max(dt, 1e-4); this.walked += d; if (this.inLift) this.feet = W.lift.y; const dy = this.feet - this.y; if (this.inLift && Math.abs(dy) < .4) this.y = this.feet; else this.y += dy * (1 - Math.exp(-dt * (Math.abs(dy) > 1.4 ? 30 : 11))); if (Math.abs(this.feet - this.y) < .002) this.y = this.feet;
  }
}
