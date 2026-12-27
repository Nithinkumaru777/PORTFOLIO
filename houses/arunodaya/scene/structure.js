// Walls with real openings, windows, doors, slabs, stairs, railings.
import * as THREE from 'three';
import { facet, patch, prism, lamp, ctx, withPart, at, box, bx, cyl, rod, tube, extr, geo, lathe, quad, CUT, WH, FH, clear, rnd, item, chart, solid, solid as stop, tread, use, dyn, sph } from './core.js';

// a box that is split at the cut height, so the top half can drop away with its wall
export function sbx(side, mat, x0, x1, y0, y1, z0, z1, r = 0) {
  if (y1 <= CUT) return bx(mat, x0, x1, y0, y1, z0, z1, r);
  const up = () => withPart('up' + side, () => bx(mat, x0, x1, Math.max(y0, CUT), y1, z0, z1, y0 >= CUT ? r : 0));
  if (y0 >= CUT) return up();
  const s = [x1 - x0, y1 - y0, z1 - z0]; ctx.pair = { ax: s.indexOf(Math.max(...s)) }; bx(mat, x0, x1, y0, CUT, z0, z1); up(); ctx.pair = null; // one board: the grain runs on across the cut
}
export const upper = (side, y, fn) => y >= CUT ? withPart('up' + side, fn) : fn();
// map (along, y, across) to the wall's axis
export const mapped = (ax, side) => (mat, u0, u1, y0, y1, v0, v1, r) => ax === 'x' ? sbx(side, mat, u0, u1, y0, y1, v0, v1, r) : sbx(side, mat, v0, v1, y0, y1, u0, u1, r);

export const walls = [];
/* w: {ax, at:[c0,c1], from, to, side, neg, pos, h, op:[{a,b,y0,y1}], fin:[{f,a,b,mat,h}], ends:[m0,m1], skirt:'-+'} */
export function wall(w) {
  const { ax, at: [c0, c1], from, to, side = 'I', neg, pos, h = WH, op = [], fin = [], ends = [null, null], skirt = '', cap = 'cap' } = w;
  walls.push({ ...w, h, level: ctx.level });
  const cuts = (list, lo, hi, step) => { const s = [...new Set(list.filter(q => q > lo + 1e-4 && q < hi - 1e-4).concat([lo, hi]).map(q => +q.toFixed(4)))].sort((p, q) => p - q), o = []; for (let i = 0; i < s.length - 1; i++) { const n = Math.max(1, Math.ceil((s[i + 1] - s[i]) / step)); for (let k = 0; k < n; k++) o.push(s[i] + (s[i + 1] - s[i]) * k / n); } o.push(hi); return o; };
  const U = cuts([...op.flatMap(o => [o.a, o.b]), ...fin.flatMap(f => [f.a, f.b])], from, to, 99), Y = cuts([CUT, ...op.flatMap(o => [o.y0, o.y1]), ...fin.map(f => f.h || h)], 0, h, 99);
  const solid = (i, j) => { if (i < 0 || j < 0 || i >= U.length - 1 || j >= Y.length - 1) return false; const u = (U[i] + U[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2; return !op.some(o => u > o.a && u < o.b && y > o.y0 && y < o.y1); };
  const P = (u, y, c) => ax === 'x' ? [u, y, c] : [c, y, u], D = (u, y, c) => ax === 'x' ? [u, y, c] : [c, y, u];
  const mat = (f, u, y) => { const q = fin.find(k => k.f === f && u > k.a && u < k.b && y < (k.h || h)); return q ? q.mat : f === '-' ? neg : pos; };
  const K = new Map(), CH = {}, outF = { N: '-', W: '-', S: '+', E: '+' }[side];
  const lmOf = (f, c, up) => (x, y, z) => { const lo = up ? Math.min(CUT, h) : 0, hi = up ? h : Math.min(CUT, h), k = f + up, u = ax === 'x' ? x : z; CH[k] ??= chart(P(from, lo, c), D(to - from, 0, 0), [0, hi - lo, 0], D(0, 0, f === '-' ? -1 : 1), side === 'P' || f === outF ? 4 : ctx.dens); return [CH[k], (u - from) / (to - from), (y - lo) / (hi - lo)]; };
  { const lvl = [...op.filter(o => o.y0 < .05 && o.y1 > 5.8)].sort((p, q) => p.a - q.a); let u = from; const seg = (a, b) => { if (b - a > .02) ax === 'x' ? stop(a, b, 0, h, c0, c1) : stop(c0, c1, 0, h, a, b); }; for (const o of lvl) { seg(u, o.a); u = o.b; } seg(u, to); }
  for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < U.length - 1; i++) {
    if (!solid(i, j)) continue;
    const u0 = U[i], u1 = U[i + 1], y0 = Y[j], y1 = Y[j + 1], um = (u0 + u1) / 2, ym = (y0 + y1) / 2, lo = y1 <= CUT + 1e-4;
    const V = (k, u, y, c) => [k, ...P(u, y, c)];
    const run = () => {
      const f = c => [V(i + ',' + j, u0, y0, c), V(i + 1 + ',' + j, u1, y0, c), V(i + ',' + (j + 1), u0, y1, c), V(i + 1 + ',' + (j + 1), u1, y1, c)];
      facet(K, '-', mat('-', um, ym), f(c0), D(0, 0, -1), lmOf('-', c0, lo ? 0 : 1)); facet(K, '+', mat('+', um, ym), f(c1), D(0, 0, 1), lmOf('+', c1, lo ? 0 : 1));
      const rv = side === 'I' || side === 'P' ? mat('+', um, ym) : w.reveal || 'trim';
      const sd = (u, m, s) => facet(K, 's' + u.toFixed(3) + s, m, [V(j + 'a', u, y0, c0), V(j + 'b', u, y0, c1), V(j + 1 + 'a', u, y1, c0), V(j + 1 + 'b', u, y1, c1)], D(s, 0, 0));
      const hz = (y, m, s) => facet(K, 'h' + y.toFixed(3) + s, m, [V(i + 'a', u0, y, c0), V(i + 1 + 'a', u1, y, c0), V(i + 'b', u0, y, c1), V(i + 1 + 'b', u1, y, c1)], [0, s, 0]);
      if (!solid(i - 1, j)) { const m = i ? rv : ends[0]; if (m) sd(u0, m, -1); }
      if (!solid(i + 1, j)) { const m = i < U.length - 2 ? rv : ends[1]; if (m) sd(u1, m, 1); }
      if (j === Y.length - 2) hz(y1, cap, 1); else if (!solid(i, j + 1)) hz(y1, rv, 1); else if (Math.abs(y1 - CUT) < 1e-4) hz(y1, 'cap', 1);
      if (j > 0 && !solid(i, j - 1)) hz(y0, rv, -1);
    };
    lo ? run() : withPart('up' + side, run);
  }
  // skirting on the room faces, stopping at doorways and tiled areas
  for (const f of skirt) {
    const bad = [...op.filter(o => o.y0 < .1), ...fin.filter(k => k.f === f && k.mat.startsWith('tile')), ...(w.noSkirt || [])].sort((p, q) => p.a - q.a); let u = from;
    const seg = (a, b) => { if (b - a > .15) f === '-' ? mapped(ax, side)('skirt', a, b, 0, .32, c0 - .06, c0) : mapped(ax, side)('skirt', a, b, 0, .32, c1, c1 + .06); };
    for (const o of bad) { seg(u, Math.min(o.a, to)); u = Math.max(u, o.b); } seg(u, to);
  }
}
/* Window: recessed frame, mullions, transom, panes, sill, outer surround. out = direction of outdoors */
export function win({ ax, at: [c0, c1], side, a, b, y0, y1, out, n = 2, transom = true, frame = 'alu', trim = 'trim', curtain = null, glass = 'glass', surround = true }) {
  const B = mapped(ax, side), m = (c0 + c1) / 2 + out * .06, F = .13, D = .15, tr = y1 - (y1 - y0) * .26;
  const f = (u0, u1, p, q, d = D) => B(frame, u0, u1, p, q, m - d, m + d);
  f(a, a + F, y0, y1); f(b - F, b, y0, y1); f(a + F, b - F, y0, y0 + F); f(a + F, b - F, y1 - F, y1);
  for (let i = 1; i < n; i++) { const u = a + (b - a) * i / n; f(u - .06, u + .06, y0 + F, y1 - F, .11); }
  if (transom) for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n + (i ? .06 : F), q = a + (b - a) * (i + 1) / n - (i < n - 1 ? .06 : F); f(p, q, tr - .05, tr + .05, .1); }
  B(glass, a + F, b - F, y0 + F, y1 - F, m - .02, m + .02);
  const o = out > 0 ? c1 : c0, i = out > 0 ? c0 : c1, s = (p, q) => p < q ? [p, q] : [q, p];
  if (surround) { const [p, q] = s(o, o + out * .14), S = .24; B(trim, a - S, a, y0, y1 + S, p, q); B(trim, b, b + S, y0, y1 + S, p, q); B(trim, a, b, y1, y1 + S, p, q); const [e, g] = s(o - out * .2, o + out * .32); B(trim, a - S, b + S, y0 - .2, y0 + .035, e, g); }
  { const [p, q] = s(i + out * .2, i - out * .2); B('marbleW', a - .1, b + .1, y0 - .12, y0 + .03, p, q); }
  if (curtain) drapes({ ax, side, a: a - .5, b: b + .5, y0: Math.max(.12, y0 < 1 ? .12 : y0 - 1.2), y1: Math.min(9, y1 + .7), c: i - out * .3, mat: curtain });
}
export function drapes({ ax, side, a, b, y0, y1, c, mat, open = .24 }) {
  const W = (b - a) * open;
  const sheet = (u0, u1, p, q, ph) => {
    const N = Math.round((u1 - u0) * 26), V = Math.max(2, Math.round((q - p) / .55)), pos = [], idx = [], uv = [], T = 1 / 1.8; let run = 0, px = 0, pz = 0;
    for (let i = 0; i <= N; i++) { const t = i / N; for (let j = 0; j <= V; j++) { const y = p + (q - p) * j / V, top = (y - y0) / (y1 - y0), amp = .085 + .05 * (1 - top) ** 1.5, w = Math.sin(t * (u1 - u0) * 11.4 + ph + Math.sin(t * 7 + ph) * .7) * amp + Math.sin(t * (u1 - u0) * 4.1 + ph * 2 + top * 1.3) * .035 * (1.2 - top), g = (t - .5) * (u1 - u0) * (.93 + .07 * Math.abs(top - .45) * 2), u = (u0 + u1) / 2 + g; if (j === 0) { if (i) run += Math.hypot(u - px, w - pz); px = u; pz = w; } ax === 'x' ? pos.push(u, y, c + w) : pos.push(c + w, y, u); uv.push(run * T, y * T); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < V; j++) { const k = i * (V + 1) + j; idx.push(k, k + 1, k + V + 1, k + 1, k + V + 2, k + V + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); geo(mat, g, { uv: true });
  };
  for (const [u0, u1, ph] of [[a, a + W, 0], [b - W, b, 2.3]]) { if (y0 < CUT) sheet(u0, u1, y0, Math.min(CUT, y1), ph); if (y1 > CUT) withPart('up' + side, () => sheet(u0, u1, Math.max(CUT, y0), y1, ph)); }
  withPart('up' + side, () => { const p = ax === 'x' ? [[a - .3, y1 + .06, c], [b + .3, y1 + .06, c]] : [[c, y1 + .06, a - .3], [c, y1 + .06, b + .3]]; rod('brass', p[0], p[1], .045, 12); for (const q of p) sph('brass', ...q, .085, .085, .085, 12); });
}
/* Door: jambs, architrave, panelled leaf hung ajar, lever handle */
export function door({ ax, at: [c0, c1], side = 'I', a, b, h = 7, hinge = 'a', swing = 1, mat = 'teak', frame = 'teak', style = 'panel', name = 'door', main = 0, lock = 0, ang = 1.5 }) {
  const B = mapped(ax, side), J = .16;
  B(frame, a, a + J, 0, h, c0 - .03, c1 + .03); B(frame, b - J, b, 0, h, c0 - .03, c1 + .03); B(frame, a + J, b - J, h - J, h, c0 - .03, c1 + .03);
  for (const [p, q] of [[c0 - .09, c0 - .03], [c1 + .03, c1 + .09]]) { B(frame, a - .2, a + .04, 0, h + .2, p, q, .02); B(frame, b - .04, b + .2, 0, h + .2, p, q, .02); B(frame, a + .04, b - .04, h - .04, h + .2, p, q, .02); }
  if (style === 'open') return;
  { const f = swing > 0 ? c1 : c0, p = f - swing * .15, q = f - swing * .24, lo = Math.min(p, q), hi = Math.max(p, q); B(frame, a + J, a + J + .07, 0, h - J, lo, hi); B(frame, b - J - .07, b - J, 0, h - J, lo, hi); B(frame, a + J + .07, b - J - .07, h - J - .07, h - J, lo, hi); }
  const W = b - a - 2 * J - .04, face = swing > 0 ? c1 : c0, u = hinge === 'a' ? a + J + .02 : b - J - .02, dir = hinge === 'a' ? 1 : -1, th = .14, ry = ax === 'x' ? 0 : -Math.PI / 2;
  const px = ax === 'x' ? u : face, pz = ax === 'x' ? face : u, sg = ax === 'x' ? 1 : -1, sw = swing * sg;
  at(px, 0, pz, ry, () => dyn('door', { open: -dir * sw * Math.max(1.5, ang), name }, () => { // in this frame x runs along the leaf from the hinge, z across it
    const L = (m, x0, x1, y0, y1, z0, z1, r) => { const [p, q] = dir > 0 ? [x0, x1] : [-x1, -x0]; sbx(side, m, p, q, y0, y1, z0, z1, r); }, z0 = sw > 0 ? -th : 0, z1 = z0 + th, H = h - J - .03, S = W < 2.3 ? .34 : .42;
    L(mat, 0, S, .05, H, z0, z1, .012); L(mat, W - S, W, .05, H, z0, z1, .012); // stiles, rails and sunk panels
    const R = main ? [[.05, .8], [2.5, 2.95], [4.75, 5.15], [H - .5, H]] : [[.05, .75], [2.75, 3.35], [H - .45, H]]; for (const [p, q] of R) L(mat, S, W - S, p, q, z0, z1);
    for (let i = 0; i < R.length - 1; i++) { const p = R[i][1], q = R[i + 1][0]; L(mat, S, W - S, p, q, z0 + .045, z1 - .045); for (const f of [0, 1]) { const zz = f ? z1 - .045 : z0, E = .05; L(mat, S, S + E, p, q, zz, zz + .045); L(mat, W - S - E, W - S, p, q, zz, zz + .045); L(mat, S + E, W - S - E, p, p + E, zz, zz + .045); L(mat, S + E, W - S - E, q - E, q, zz, zz + .045); L(mat, S + .16, W - S - .16, p + .16, q - .16, f ? z1 - .05 : z0 + .012, f ? z1 - .012 : z0 + .05, .012); } }
    if (main) { for (const x of [S / 2, W - S / 2]) for (const y of [1.2, 2.1, 5.6, 6.3]) for (const f of [-1, 1]) sph('brass', dir * x, y, f > 0 ? z1 : z0, .055, .055, .03, 12); }
    for (const f of [-1, 1]) { const z = f > 0 ? z1 : z0, M = main ? 'brass' : 'steel'; at(dir * (W - .2), 3.3, z, 0, () => { box(M, 0, -.32, f * .012, .16, .74, .024, .01); if (main) { for (const y of [-.55, .75]) cyl(M, 0, y, f * .1, .035, .2, { ax: 'z', seg: 12 }); tube(M, [[0, -.62, f * .2], [0, -.55, f * .22], [0, .1, f * .24], [0, .75, f * .22], [0, .82, f * .2]], .04, 14, 8); } else { cyl(M, 0, .1, f * .07, .035, .14, { ax: 'z', seg: 12 }); tube(M, [[0, .1, f * .13], [-dir * .06, .1, f * .15], [-dir * .4, .09, f * .14]], .03, 10, 8); } cyl('black', 0, -.18, f * .025, .022, .01, { ax: 'z', seg: 8 }); }); }
    for (const y of [.7, 3.5, H - .6]) cyl('steel', 0, y, sw > 0 ? 0 : th, .03, .3, { seg: 8 });
    const X = dir > 0 ? [0, W] : [-W, 0]; solid(X[0], X[1], 0, H, z0, z1); use('door', name, [X[0], X[1], 0, H, z0 - .12, z1 + .12]);
  }));
  const s = Math.min(face, face + swing * W), e = Math.max(face, face + swing * W);
  clear.push({ level: ctx.level, why: 'door swing', hx: px, hz: pz, R: W, x0: ax === 'x' ? a : s, x1: ax === 'x' ? b : e, z0: ax === 'x' ? s : a, z1: ax === 'x' ? e : b });
  const o0 = swing > 0 ? c0 - 1.8 : c1, o1 = swing > 0 ? c0 : c1 + 1.8; clear.push({ level: ctx.level, why: 'way to a door', x0: ax === 'x' ? a + .2 : o0, x1: ax === 'x' ? b - .2 : o1, z0: ax === 'x' ? o0 : a + .2, z1: ax === 'x' ? o1 : b - .2 });
}
/* Sliding glass door */
export function slider({ ax, at: [c0, c1], side, a, b, h = 7.6, n = 2, curtain = null, out = 1, frame = 'alu', name = 'glass door' }) {
  const B = mapped(ax, side), m = (c0 + c1) / 2, F = .15;
  B(frame, a, a + F, 0, h, m - .2, m + .2); B(frame, b - F, b, 0, h, m - .2, m + .2); B(frame, a + F, b - F, h - F, h, m - .2, m + .2); B(frame, a + F, b - F, 0, .04, m - .2, m + .2);
  const w = (b - a - 2 * F) / n, S = .13;
  for (let i = 0; i < n; i++) { const v = m + (i % 2 ? .09 : -.09), p = a + F + i * w - .03, q = p + w + .06, one = () => {
      B(frame, p, p + S, .05, h - F, v - .05, v + .05, .01); B(frame, q - S, q, .05, h - F, v - .05, v + .05, .01); B(frame, p + S, q - S, .05, .05 + S * 1.6, v - .05, v + .05); B(frame, p + S, q - S, h - F - S, h - F, v - .05, v + .05); B('glass', p + S, q - S, .05 + S * 1.6, h - F - S, v - .015, v + .015);
      ax === 'x' ? solid(p, q, 0, h, v - .06, v + .06) : solid(v - .06, v + .06, 0, h, p, q); if (i === n - 1) for (const f of [-1, 1]) B('steel', p + .02, p + .1, 3, 4, v + (f > 0 ? .05 : -.13), v + (f > 0 ? .13 : -.05), .02); };
    if (i === n - 1) dyn('slide', { by: ax === 'x' ? [-(w - .05), 0, 0] : [0, 0, -(w - .05)], name }, () => { one(); use('door', name, ax === 'x' ? [p, q, 0, h, v - .2, v + .2] : [v - .2, v + .2, 0, h, p, q]); }); else one(); }
  if (curtain) drapes({ ax, side, a: a - .5, b: b + .5, y0: .12, y1: h + .8, c: (out > 0 ? c0 : c1) - out * .3, mat: curtain, open: .15 });
  const s = out > 0 ? c0 - 1.8 : c1, e = out > 0 ? c0 : c1 + 1.8, ao = b - F - w + .1; clear.push({ level: ctx.level, why: 'balcony door', x0: ax === 'x' ? ao : s, x1: ax === 'x' ? b - F : e, z0: ax === 'x' ? s : ao, z1: ax === 'x' ? e : b - F });
}
export const minus = (r, h) => { const [x0, x1, z0, z1] = r, a = Math.max(x0, h[0]), b = Math.min(x1, h[1]), c = Math.max(z0, h[2]), d = Math.min(z1, h[3]); if (a >= b || c >= d) return [r]; return [[x0, x1, z0, c], [x0, x1, d, z1], [x0, a, c, d], [b, x1, c, d]].filter(q => q[1] - q[0] > 1e-4 && q[3] - q[2] > 1e-4); };
export const floors = [];
/* finishes: [mat, x0,x1,z0,z1]; one non-overlapping tile of the slab each */
export function slab(rects, holes, under = 'ceiling', y0 = -.5) {
  let list = rects.map(([m, ...r]) => [m, r]);
  for (const h of holes) list = list.flatMap(([m, r]) => minus(r, h).map(q => [m, q]));
  for (const [m, r] of list) {
    floors.push({ level: ctx.level, r, m });
    quad(m, [r[0], 0, r[2]], [r[1] - r[0], 0, 0], [0, 0, r[3] - r[2]], [0, 1, 0], .5);
    const u = typeof under === 'function' ? under(r) : under; if (u) quad(u, [r[0], y0, r[2]], [r[1] - r[0], 0, 0], [0, 0, r[3] - r[2]], [0, -1, 0], 2);
  }
  for (const [a, b, c, d] of holes) { quad('trim', [a, y0, c], [b - a, 0, 0], [0, -y0, 0], [0, 0, 1], 2); quad('trim', [a, y0, d], [b - a, 0, 0], [0, -y0, 0], [0, 0, -1], 2); quad('trim', [a, y0, c], [0, 0, d - c], [0, -y0, 0], [1, 0, 0], 2); quad('trim', [b, y0, c], [0, 0, d - c], [0, -y0, 0], [-1, 0, 0], 2); }
}
export const edge = (mat, x0, x1, z0, z1, nrm, y0 = -.5, y1 = 0) => x0 === x1 ? quad(mat, [x0, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], nrm, 2) : quad(mat, [x0, y0, z0], [x1 - x0, 0, 0], [0, y1 - y0, 0], nrm, 2);

export function barRail(p, q, { y = 0, h = 3.4, mat = 'alu', top = 'teak', gap = .38 } = {}) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / gap)), P = (t, h) => [p[0] + (q[0] - p[0]) * t, y + h, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i <= n; i++) rod(mat, P(i / n, 0), P(i / n, h - .05), i % 6 === 0 || i === n ? .06 : .028, 6);
  rod(mat, P(0, .3), P(1, .3), .03, 6);
  const ang = -Math.atan2(q[1] - p[1], q[0] - p[0]);
  at((p[0] + q[0]) / 2, y + h - .05, (p[1] + q[1]) / 2, ang, () => box(top, 0, 0, 0, L + .15, .13, .24, .05));
}
export function glassRail(p, q, { y = 0, h = 3.4, post = 'alu', top = 'alu' } = {}) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ang = -Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.max(1, Math.round(L / 3.2));
  at((p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2, ang, () => {
    solid(-L / 2, L / 2, 0, h, -.06, .06); for (let i = 0; i < n; i++) { const w = L / n, x = -L / 2 + (i + .5) * w; box('glass', x, .15, 0, w - .24, h - .3, .05); }
    for (let i = 0; i <= n; i++) box(post, -L / 2 + i * L / n, 0, 0, .1, h - .1, .1, .02);
    box(top, 0, h - .1, 0, L + .1, .11, .17, .03);
  });
}

/* ---- classical façade parts ---- */
const inPart = (side, fn) => side ? withPart('up' + side, fn) : fn();
const raw = (mat, pos, nor, idx) => { // triangles are turned to face their normals
  for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], e = [0, 1, 2].map(k => pos[b + k] - pos[a + k]), f = [0, 1, 2].map(k => pos[c + k] - pos[a + k]); if ((e[1] * f[2] - e[2] * f[1]) * (nor[a] + nor[b] + nor[c]) + (e[2] * f[0] - e[0] * f[2]) * (nor[a + 1] + nor[b + 1] + nor[c + 1]) + (e[0] * f[1] - e[1] * f[0]) * (nor[a + 2] + nor[b + 2] + nor[c + 2]) < 0) { const q = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = q; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); geo(mat, g); };
const arcPts = (c, w, ys, rise, N) => Array.from({ length: N + 1 }, (_, i) => { const t = Math.PI * (1 - i / N), a = w / 2, nx = Math.cos(t) / a, ny = Math.sin(t) / rise, l = Math.hypot(nx, ny); return { u: c + a * Math.cos(t), y: ys + rise * Math.sin(t), n: [nx / l, ny / l] }; });
// solid between a rectangular opening and the arch inside it, with a smooth soffit
export function archFill({ ax, at: [c0, c1], side, c, w, ys, rise, y1, neg, pos, soffit = 'mould', N = 26 }) {
  const P = arcPts(c, w, ys, rise, N), X = (u, y, d) => ax === 'x' ? [u, y, d] : [d, y, u], O = (a, b, d) => ax === 'x' ? [a, b, d] : [d, b, a], ty = y1 ?? ys + rise;
  inPart(side, () => {
    for (let i = 0; i < N; i++) { const p = P[i], q = P[i + 1]; if (ty - Math.min(p.y, q.y) < .004) continue; for (const [d, m, s] of [[c0, neg, -1], [c1, pos, 1]]) patch(m, X(p.u, p.y, d), X(q.u, q.y, d), X(p.u, ty, d), X(q.u, ty, d), O(0, 0, s)); }
    const ps = [], nr = [], ix = []; P.forEach((p, i) => { for (const d of [c0, c1]) { ps.push(...X(p.u, p.y, d)); nr.push(...O(-p.n[0], -p.n[1], 0)); } if (i < N) { const a = i * 2; ax === 'x' ? ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
    raw(soffit, ps, nr, ix);
  });
}
// moulding swept round an arch (and down its legs). profile: [outward from the opening, out of the wall]
export function archTrim(mat, { ax, side, c, w, ys, rise, face, out, legs = null, N = 26, profile }) {
  let P = arcPts(c, w, ys, rise, N); if (legs !== null) P = [{ u: c - w / 2, y: legs, n: [-1, 0] }, { u: c - w / 2, y: Math.min(CUT, ys), n: [-1, 0] }, ...P, { u: c + w / 2, y: Math.min(CUT, ys), n: [1, 0] }, { u: c + w / 2, y: legs, n: [1, 0] }];
  const X = (u, y, d) => ax === 'x' ? [u, y, d] : [d, y, u], pt = (p, [r, d]) => X(p.u + p.n[0] * r, p.y + p.n[1] * r, face + out * d);
  for (let i = 0; i < P.length - 1; i++) { const p = P[i], q = P[i + 1], hi = Math.min(p.y, q.y) >= CUT - .001; const f = () => { for (let k = 0; k < profile.length - 1; k++) { const a = profile[k], b = profile[k + 1], dr = b[0] - a[0], dd = b[1] - a[1], l = Math.hypot(dr, dd) || 1, m = [(p.n[0] + q.n[0]) / 2, (p.n[1] + q.n[1]) / 2], ps = [pt(p, a), pt(q, a), pt(p, b), pt(q, b)], N1 = o => ax === 'x' ? [-dd / l * o[0], -dd / l * o[1], dr / l * out] : [dr / l * out, -dd / l * o[1], -dd / l * o[0]], ns = [N1(p.n), N1(q.n), N1(p.n), N1(q.n)]; const e = ps[1].map((v, j) => v - ps[0][j]), g = ps[2].map((v, j) => v - ps[0][j]), r = N1(m), s = (e[1] * g[2] - e[2] * g[1]) * r[0] + (e[2] * g[0] - e[0] * g[2]) * r[1] + (e[0] * g[1] - e[1] * g[0]) * r[2] > 0; raw(mat, ps.flat(), ns.flat(), s ? [0, 1, 2, 1, 3, 2] : [0, 2, 1, 1, 2, 3]); } }; hi ? withPart('up' + side, f) : f(); }
}
export const ARCHIVOLT = [[0, 0], [0, .12], [.07, .2], [.2, .2], [.24, .15], [.36, .15], [.42, .08], [.46, .08], [.46, 0]];
export const keystone = (mat, { ax, side, c, y, face, out, h = .95 }) => withPart('up' + side, () => { const pts = [[-.15, 0], [.15, 0], [.27, h], [-.27, h]]; ax === 'z' ? at(face + out * .16, y, c, Math.PI / 2, () => extr(mat, pts, .34, { bevel: .03 })) : at(c, y, face + out * .16, 0, () => extr(mat, pts, .34, { bevel: .03 })); });
// moulded cornice along a plan polyline, mitred at the corners. pts run so that the outside is on the left of travel
export const CORNICE = [[0, -1.15], [.1, -1.15], [.1, -1.02], [.16, -.98], [.16, -.74], [.24, -.7], [.36, -.56], [.44, -.38], [.62, -.33], [.62, -.13], [.7, -.09], [.7, .1], [0, .16]];
export function cornice(mat, pts, y, profile = CORNICE, k = 1) {
  const n = pts.length, eN = []; for (let i = 0; i < n - 1; i++) { const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dz); eN.push([dz / l, -dx / l]); }
  const mv = pts.map((_, i) => { const a = eN[Math.max(0, i - 1)], b = eN[Math.min(n - 2, i)], d = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / d, (a[1] + b[1]) / d]; });
  const P = (i, [d, h]) => [pts[i][0] + mv[i][0] * d * k, y + h * k, pts[i][1] + mv[i][1] * d * k];
  for (let i = 0; i < n - 1; i++) { const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); for (let j = 0; j < profile.length - 1; j++) { const a = profile[j], b = profile[j + 1], dd = b[0] - a[0], dh = b[1] - a[1], l = Math.hypot(dd, dh); patch(mat, P(i, a), P(i + 1, a), P(i, b), P(i + 1, b), [eN[i][0] * dh / l, -dd / l, eN[i][1] * dh / l], Math.max(1, Math.round(len / .8))); } }
  for (const [i, s] of [[0, -1], [n - 1, 1]]) { const e = eN[i ? n - 2 : 0], d = [-e[1] * s, 0, e[0] * s]; for (let j = 1; j < profile.length - 2; j++) { const o = [pts[i][0], y + profile[0][1] * k, pts[i][1]]; const a = P(i, profile[j]), b = P(i, profile[j + 1]); const e1 = a.map((v, q) => v - o[q]), e2 = b.map((v, q) => v - o[q]), nr = [e1[1] * e2[2] - e1[2] * e2[1], 0, e1[0] * e2[1] - e1[1] * e2[0]], f = nr[0] * d[0] + nr[2] * d[2] > 0; raw(mat, [...o, ...a, ...b], [...d, ...d, ...d], f ? [0, 1, 2] : [0, 2, 1]); } }
}
// wrought-iron railing with interlaced pointed loops
export function ironRail(p, q, { y = 0, h = 3.3, gap = .4, mat = 'iron' } = {}) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.round(L / gap)), ang = -Math.atan2(q[1] - p[1], q[0] - p[0]), g = L / n;
  at((p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2, ang, () => {
    solid(-L / 2, L / 2, 0, h, -.06, .06); box(mat, 0, h - .09, 0, L, .1, .16, .03); box(mat, 0, h - .5, 0, L, .05, .07); box(mat, 0, .22, 0, L, .06, .08); box(mat, 0, .62, 0, L, .04, .06);
    for (let i = 0; i <= n; i++) { const x = -L / 2 + i * g; box(mat, x, 0, 0, i % n === 0 ? .12 : .045, h - (i % n === 0 ? .05 : .5), i % n === 0 ? .12 : .045); if (i < n) { const m = x + g / 2; cyl(mat, m, h - .3, 0, .11, .04, { ax: 'z', seg: 10 }); cyl(mat, m, .42, 0, .1, .04, { ax: 'z', seg: 10 }); } }
    for (let i = 0; i < n - 1; i++) { const x = -L / 2 + i * g; tube(mat, [[x, h - 1.25, 0], [x + g * .3, h - .8, 0], [x + g, h - .52, 0], [x + g * 1.7, h - .8, 0], [x + g * 2, h - 1.25, 0]], .022, 8, 4); }
  });
}
// vertical timber battens on a wall face, leaving the openings free
export function battens({ ax, side, face, out, from, to, y0 = 0, y1 = 9.4, holes = [], mat = 'slat', step = .3, w = .17, d = .1 }) {
  const B = mapped(ax, side), n = Math.floor((to - from) / step);
  for (let i = 0; i < n; i++) { const u = from + (to - from) * (i + .5) / n; let seg = [[y0, y1]]; for (const h of holes) if (u + w / 2 > h.a && u - w / 2 < h.b) seg = seg.flatMap(([a, b]) => [[a, Math.min(b, h.y0)], [Math.max(a, h.y1), b]].filter(k => k[1] - k[0] > .1)); for (const [a, b] of seg) B(mat, u - w / 2, u + w / 2, a, b, Math.min(face, face + out * d), Math.max(face, face + out * d)); }
}
/* Arched window: steel frame, fanlight bars, panes and sheer curtains */
export function archWin({ ax, at: [c0, c1], side, c, w, ys, rise, y0 = .1, out, curtain = 'sheer' }) {
  const B = mapped(ax, side), m = (c0 + c1) / 2 - out * .02, a = c - w / 2, b = c + w / 2, F = .13, D = .11, X = (u, y, d) => ax === 'x' ? [u, y, d] : [d, y, u];
  B('iron', a, a + F, y0, ys, m - D, m + D); B('iron', b - F, b, y0, ys, m - D, m + D); B('iron', a + F, b - F, y0, y0 + F, m - D, m + D); B('iron', a + F, b - F, ys - .1, ys + .06, m - D, m + D); B('iron', c - .07, c + .07, y0 + F, ys - .1, m - .09, m + .09); B('iron', a + F, b - F, 2.95, 3.07, m - .08, m + .08);
  B('glass', a + F, b - F, y0 + F, ys - .1, m - .015, m + .015);
  withPart('up' + side, () => {
    const arc = arcPts(c, w - F, ys, rise - F / 2, 20); tube('iron', arc.map(p => X(p.u, p.y, m)), .075, 22, 5); const r = w * .27, ir = arcPts(c, r * 2, ys, r * rise / (w / 2), 12); tube('iron', ir.map(p => X(p.u, p.y, m)), .045, 14, 5);
    for (let i = 0; i <= 4; i++) { const t = Math.PI * i / 4; if (i === 0 || i === 4) continue; const e = (k, l) => X(c + Math.cos(t) * k, ys + Math.sin(t) * l, m); rod('iron', i === 2 ? e(0, 0) : e(r, r * rise / (w / 2)), e(w / 2 - F / 2, rise - F / 2), .045, 6); }
    const P = arcPts(c, w - .06, ys, rise - .03, 18), ps = X(c, ys, m), nr = ax === 'x' ? [0, 0, out] : [out, 0, 0], pos = [...ps], nor = [...nr], ix = []; P.forEach((p, i) => { pos.push(...X(p.u, p.y, m)); nor.push(...nr); if (i) (out > 0) === (ax === 'z') ? ix.push(0, i, i + 1) : ix.push(0, i + 1, i); }); raw('glassD', pos, nor, ix);
  });
  if (curtain) drapes({ ax, side, a: a - .35, b: b + .35, y0: .08, y1: ys + rise + .25, c: (out > 0 ? c0 : c1) - out * .35, mat: curtain, open: .43 });
}
/* ---- stairs ---- */
// upper steps use twin finishes the light bake looks through, because they vanish in the cut-away
const step = (pts, y, r, top) => { tread(pts, y); const up = y > CUT + .05, f = () => { prism(up ? 'trimX' : 'trim', pts, y - r - .32, y - .1); prism(up ? 'graniteX' : top, pts, y - .1, y); }; up ? withPart('upI', f) : f(); };
const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
// handrail on an inclined line with balusters; ends given as [x, y of the nosing line, z]
export function stairRail(a, b, { h = 2.95, part = null, mat = 'iron', top = 'teak', gap = .42 } = {}) {
  const f = () => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) { const t = i / n, p = a.map((v, k) => v + (b[k] - v) * t); rod(mat, [p[0], p[1] - .35, p[2]], [p[0], p[1] + h, p[2]], i % n === 0 ? .055 : .028, 6); } rod(top, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], .085, 8); };
  part ? withPart(part, f) : f();
}
// typical stair: along the north wall going west, winders at both corners, back along the south side going east. 19 risers of 6.3 in
export const TS = { x0: -12.9, xt: -10.63, xe: -4.83, xs: -6.1, n0: -9.4, n1: -7.3, s0: -5.24, s1: -3.1 };
export function typicalStair(tread = 'graniteS') {
  const { x0, xt, xe, xs, n0, n1, s0, s1 } = TS, r = FH / 19, g = (xe - xt) / 7, k = (xs - xt) / 5; let i = 1;
  for (let q = 0; q < 7; q++) step(rect(xe - (q + 1) * g, xe - q * g, n0, n1), r * i++, r, tread);
  step([[xt, n0], [xt, n1], [x0, n0]], r * i++, r, tread); step([[x0, n0], [xt, n1], [x0, n1]], r * i++, r, tread);
  for (let q = 0; q < 2; q++) step(rect(x0, xt, n1 + (s0 - n1) * q / 2, n1 + (s0 - n1) * (q + 1) / 2), r * i++, r, tread);
  step([[x0, s0], [xt, s0], [x0, s1]], r * i++, r, tread); step([[x0, s1], [xt, s0], [xt, s1]], r * i++, r, tread);
  for (let q = 0; q < 5; q++) step(rect(xt + q * k, xt + (q + 1) * k, s0, s1), r * i++, r, tread);
  withPart('upI', () => bx('trimX', xs, xs + .08, 9.1, 9.52, s0, s1)); // last riser, up to the edge of the floor
  stairRail([xe, r * .6, n1 - .08], [xt + .05, r * 7.4, n1 - .08]); stairRail([xt - .08, r * 9.6, n1], [xt - .08, r * 11.4, s0], { part: 'upI' }); stairRail([xt + .05, r * 13.6, s0 + .08], [xs, r * 18.7, s0 + .08], { part: 'upI' });
  clear.push({ level: ctx.level, why: 'stairs', x0, x1: xe + 2.2, z0: n0, z1: n1 }, { level: ctx.level, why: 'stairs', x0, x1: xs, z0: s0, z1: s1 });
}
// 1st to 2nd floor: starts northwards, runs west, turns above the mandir niche and lands facing east. 17 risers of 7 in
export function firstStair(tread = 'graniteS') {
  const r = FH / 17, px = -6.5, pz = -6.95, w = -8.7, e = -4.3, n = -9.4, s = -4.3, xr = -1.85; let i = 1;
  for (let q = 0; q < 3; q++) step(rect(e, xr, -4.2 - (q + 1) * .917, -4.2 - q * .917), r * i++, r, tread);
  step(rect(e, xr, n, pz), r * i++, r, tread);
  for (let q = 0; q < 3; q++) step(rect(e - (q + 1) * .7333, e - q * .7333, n, pz), r * i++, r, tread);
  const p = [px, pz]; for (const c of [[[px, n], [-7.914, n]], [[-7.914, n], [w, n], [w, -8.22]], [[w, -8.22], [w, pz]], [[w, pz], [w, -5.68]], [[w, -5.68], [w, s], [-8.03, s]], [[-8.03, s], [px, s]]]) step([p, ...c], r * i++, r, tread);
  for (let q = 0; q < 3; q++) step(rect(px + q * .7333, px + (q + 1) * .7333, pz, s), r * i++, r, tread);
  withPart('upI', () => bx('trimX', e, e + .08, 9.05, 9.52, pz, s));
  stairRail([px, r * 13.6, pz + .06], [e, r * 16.7, pz + .06], { part: 'upI' }); stairRail([xr - .1, r * .6, -4.25], [xr - .1, r * 1.9, -5.4]);
  clear.push({ level: ctx.level, why: 'stairs', x0: e, x1: xr, z0: n, z1: -2.2 });
}
/* Round glass lift: one storey of the tube. door: 's' or 'w' */
export const LIFT = { x: .32, z: -7.6, r: 1.72 };
export function liftTube(doorSide) {
  const { x, z, r } = LIFT, d0 = doorSide === 's' ? 0 : -Math.PI / 2, half = .68; // angle 0 faces south
  const glass = (a, len, y0, y1, rr, m = 'glassD') => geo(m, new THREE.CylinderGeometry(rr, rr, y1 - y0, Math.max(4, Math.round(len * 7)), 1, true, a, len), { m: new THREE.Matrix4().makeTranslation(x, (y0 + y1) / 2, z) });
  const ring = (y, h, rr) => cyl('steel', x, y, z, rr, h, { seg: 40 }), post = (a, y0, y1) => rod('steel', [x + Math.sin(a) * r, y0, z + Math.cos(a) * r], [x + Math.sin(a) * r, y1, z + Math.cos(a) * r], .06, 6);
  const hoop = (y, h) => { const pts = [[r - .05, 0], [r + .07, 0], [r + .07, h], [r - .05, h], [r - .05, 0]]; lathe('steel', x, y, z, pts, 40); };
  for (const [y0, y1, up] of [[.3, CUT, 0], [CUT, 9.1, 1]]) { const f = () => { glass(d0 + half, 2 * Math.PI - 2 * half, y0, y1, r); for (let i = 0; i < 6; i++) { const a = d0 + half + (2 * Math.PI - 2 * half) * i / 5; post(a, y0, y1); } at(x, 0, z, 0, () => dyn('liftdoor', { lv: ctx.level, name: 'lift door' }, () => { const Y1 = up ? 6.9 : y1, A0 = d0 - half + .06, LN = half * 2 - .12, R = r + .06, g = new THREE.CylinderGeometry(R, R, Y1 - y0, 12, 1, true, A0, LN); geo('glassD', g, { m: new THREE.Matrix4().makeTranslation(0, (y0 + Y1) / 2, 0) }); for (const q of [A0, A0 + LN]) rod('steel', [Math.sin(q) * R, y0, Math.cos(q) * R], [Math.sin(q) * R, Y1, Math.cos(q) * R], .045, 8); })); }; up ? withPart('upI', f) : f(); }
  hoop(0, .3); withPart('upI', () => { hoop(9.1, .4); hoop(6.9, .18); });
  const a = d0 + half + .2; at(x + Math.sin(a) * (r + .12), 3.2, z + Math.cos(a) * (r + .12), a, () => { box('steel', 0, 0, 0, .28, .8, .05, .02); for (const y of [.22, .5]) cyl('led', 0, y, .04, .06, .03, { ax: 'z', seg: 10 }); });
  const [cx, cz] = doorSide === 's' ? [x, z + r + 1.1] : [x - r - 1.1, z]; at(cx, 0, cz, 0, () => use('liftcall', 'lift', doorSide === 's' ? [-.9, .9, .3, 6.9, -1.25, -.7] : [.7, 1.25, .3, 6.9, -.9, .9], { lv: ctx.level })); clear.push({ level: ctx.level, why: 'lift door', x0: cx - .9, x1: cx + .9, z0: cz - .9, z1: cz + .9 });
}
