// Geometry kit: everything is emitted into buckets (level | part | material) and merged,
// so a whole furnished floor costs a few dozen draw calls. Units are feet, y is up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TILE, GRAIN, ALONG_X, MATS } from './matdefs.js';

export const CUT = 4.2, FH = 10, WH = 9.5;
let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const reseed = s => { seed = s; };
export const rr = (a, b) => a + (b - a) * rnd();

export const buckets = new Map();
export const items = [];      // furniture bounds, for the overlap checks
export const clear = [];      // zones that must stay free: door swings, stairs, walkways
export const lamps = [];      // every light fitting, for the light bake: world position, strength, optional cone
export const ctx = { level: 0, part: 'base', dyn: -1, dens: 10, chart: 1 };
export const charts = [], solids = [], treads = [], uses = [], dyns = [], insts = [];
let rec = null;

export const withPart = (p, fn) => { const o = ctx.part; ctx.part = p; fn(); ctx.part = o; };
const stack = [new THREE.Matrix4()];
export const top = () => stack[stack.length - 1];
export function at(x, y, z, ry, fn, s = 1) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(Array.isArray(ry) ? new THREE.Euler(...ry) : new THREE.Euler(0, ry || 0, 0)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));
  stack.push(top().clone().multiply(m)); fn(); stack.pop();
}
export function item(name, opts, fn) {
  const o = { name, level: ctx.level, box: new THREE.Box3(), ...opts };
  const prev = rec; rec = o; fn(); rec = prev;
  if (prev) prev.box.union(o.box); else items.push(o);
}
export function lamp(x, y, z, I, { dir = null, cone = 0, range = 16, g = null, rad = .16, col = null } = {}) {
  const p = new THREE.Vector3(x, y, z).applyMatrix4(top()); if (ctx.level < 6) p.y += ctx.level * FH;
  const d = dir ? new THREE.Vector3(...dir).transformDirection(top()).toArray() : null; lamps.push({ p: p.toArray(), I, d, cone, range, level: ctx.level, g: g || null, r: rad, c: col || [1, .74, .46] });
}
function bucket(mat) {
  if (!MATS[mat]) throw new Error('no material ' + mat);
  const k = ctx.level + '|' + ctx.part + '|' + mat + '|' + ctx.dyn;
  let b = buckets.get(k);
  if (!b) buckets.set(k, b = { level: ctx.level, part: ctx.part, mat, dyn: ctx.dyn, pos: [], nor: [], uv: [], idx: [], lm: [], st: [] });
  return b;
}
const v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
export function geo(mat, g, { uv = false, m = null, long = null, yc = 0 } = {}) {
  if (!g.index && !uv) g = weldN(g); // loose triangles share their corners, so splitting them later leaves no pinholes
  const b = bucket(mat), M = m ? top().clone().multiply(m) : top(), base = b.pos.length / 3;
  const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, t = 1 / (TILE[mat] || 4);
  for (const A of [P, N]) for (let i = 0; i < A.array.length; i++) if (!Number.isFinite(A.array[i])) throw new Error('broken geometry in ' + mat); // a missing number here would show as a black speck
  nm.getNormalMatrix(M);
  let ax = long;
  if (GRAIN.has(mat) && ax === null) { if (!g.boundingBox) g.computeBoundingBox(); const s = g.boundingBox.getSize(new THREE.Vector3()); ax = s.x >= s.y && s.x >= s.z ? 0 : s.y >= s.z ? 1 : 2; }
  const flip = M.determinant() < 0;
  let jx = GRAIN.has(mat) ? rnd() * 3 : 0, jy = GRAIN.has(mat) ? rnd() * 3 : 0; const J = ctx.pair; if (J) { if (GRAIN.has(mat)) ax = J.ax; if (J.j) [jx, jy] = J.j; else J.j = [jx, jy]; }
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i);
    if (uv && U) b.uv.push(U.getX(i), U.getY(i));
    else {
      const a = Math.abs(nx), c = Math.abs(ny), d = Math.abs(nz), Y = J ? y + yc : y;
      let p, q, pa;
      if (a >= c && a >= d) { p = z; q = Y; pa = [2, 1]; } else if (c >= d) { p = x; q = z; pa = [0, 2]; } else { p = x; q = Y; pa = [0, 1]; }
      if (ax !== null && ax !== undefined) { const along = pa[1] === ax ? 1 : 0, want = ALONG_X.has(mat) ? 0 : 1; if (along !== want && pa.includes(ax)) { const s = p; p = q; q = s; } }
      b.uv.push((p + jx) * t, (q + jy) * t);
    }
    v.set(x, y, z).applyMatrix4(M); b.pos.push(v.x, v.y, v.z); b.lm.push(-1); b.st.push(0, 0);
    n.set(nx, ny, nz).applyMatrix3(nm).normalize(); b.nor.push(n.x, n.y, n.z);
    if (rec) rec.box.expandByPoint(v);
  }
  const I = g.index, cnt = I ? I.count : P.count;
  for (let i = 0; i < cnt; i += 3) {
    const A = base + (I ? I.getX(i) : i), B = base + (I ? I.getX(i + 1) : i + 1), C = base + (I ? I.getX(i + 2) : i + 2);
    flip ? b.idx.push(A, C, B) : b.idx.push(A, B, C);
  }
}
// bilinear patch with one normal, for mouldings and mitred corners
export function patch(mat, a, b, c, d, nrm, nu = 1, nv = 1) { // a-b along u, a-c along v
  const pos = [], nor = [], idx = [], L = (p, q, t) => [0, 1, 2].map(i => p[i] + (q[i] - p[i]) * t);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...L(L(a, b, i / nu), L(c, d, i / nu), j / nv)); nor.push(...nrm); }
  const e = L(a, b, 1).map((q, i) => q - a[i]), f = c.map((q, i) => q - a[i]), k = (e[1] * f[2] - e[2] * f[1]) * nrm[0] + (e[2] * f[0] - e[0] * f[2]) * nrm[1] + (e[0] * f[1] - e[1] * f[0]) * nrm[2] > 0;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * (nu + 1) + i, q = p + nu + 1; k ? idx.push(p, p + 1, q, p + 1, q + 1, q) : idx.push(p, q, p + 1, p + 1, q, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); geo(mat, g);
}
// convex plan polygon pulled up between two heights (stair treads, plinths)
export function prism(mat, pts, y0, y1) {
  const pos = [], nor = [], idx = []; let ar = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; } if (ar < 0) pts = [...pts].reverse(); // clockwise seen from above
  const add = (v3, n3) => { pos.push(...v3); nor.push(...n3); return pos.length / 3 - 1; };
  for (const [y, s] of [[y1, 1], [y0, -1]]) { const id = pts.map(p => add([p[0], y, p[1]], [0, s, 0])); for (let i = 1; i < id.length - 1; i++) s > 0 ? idx.push(id[0], id[i + 1], id[i]) : idx.push(id[0], id[i], id[i + 1]); }
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = [(q[1] - p[1]) / l, 0, -(q[0] - p[0]) / l], a = add([p[0], y0, p[1]], m), b = add([q[0], y0, q[1]], m), c = add([p[0], y1, p[1]], m), d = add([q[0], y1, q[1]], m); idx.push(a, c, b, b, c, d); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); geo(mat, g);
}
// a rectangle that gets its own patch in the light map
const xf = (o, du, dv) => { const M = top(), O = new THREE.Vector3(...o).applyMatrix4(M), A = new THREE.Vector3(o[0] + du[0], o[1] + du[1], o[2] + du[2]).applyMatrix4(M).sub(O), B = new THREE.Vector3(o[0] + dv[0], o[1] + dv[1], o[2] + dv[2]).applyMatrix4(M).sub(O); return [O, A, B]; };
export function chart(o, du, dv, nrm, dens = ctx.dens) {
  const [O, A, B] = xf(o, du, dv); nm.getNormalMatrix(top()); const N = new THREE.Vector3(...nrm).applyMatrix3(nm).normalize(), px = l => Math.max(2, Math.min(700, Math.ceil(l * dens) + 1));
  charts.push({ level: ctx.level, part: ctx.part, o: O.toArray(), du: A.toArray(), dv: B.toArray(), n: N.toArray(), w: px(A.length()), h: px(B.length()) }); return charts.length - 1;
}
// one cell of a wall face; neighbouring cells share their corner points through the cache
export function facet(cache, face, mat, vs, nrm, lm = null) {
  const b = bucket(mat), t = 1 / (TILE[mat] || 4), key = ctx.part + mat + face, M = top(); nm.getNormalMatrix(M);
  const id = vs.map(([k, x, y, z]) => { const kk = key + k; let i = cache.get(kk); if (i === undefined) { i = b.pos.length / 3; cache.set(kk, i); v.set(x, y, z).applyMatrix4(M); b.pos.push(v.x, v.y, v.z); n.set(...nrm).applyMatrix3(nm).normalize(); b.nor.push(n.x, n.y, n.z); b.uv.push((Math.abs(nrm[0]) > .5 ? z : x) * t, (Math.abs(nrm[1]) > .5 ? z : y) * t); if (lm) { const q = lm(x, y, z); b.lm.push(q[0]); b.st.push(q[1], q[2]); } else { b.lm.push(-1); b.st.push(0, 0); } } return i; });
  const e = [1, 2, 3].map(i => vs[1][i] - vs[0][i]), f = [1, 2, 3].map(i => vs[2][i] - vs[0][i]), k = (e[1] * f[2] - e[2] * f[1]) * nrm[0] + (e[2] * f[0] - e[0] * f[2]) * nrm[1] + (e[0] * f[1] - e[1] * f[0]) * nrm[2] > 0;
  k ? b.idx.push(id[0], id[1], id[2], id[1], id[3], id[2]) : b.idx.push(id[0], id[2], id[1], id[1], id[2], id[3]);
}
// axis-aligned quad in world feet, subdivided so baked shading has points to live on
export function quad(mat, o, du, dv, nrm, cell = 0.8, uvAx = null, long = null) {
  const b = bucket(mat), t = 1 / (TILE[mat] || 4), X = MATS[mat][6] || {};
  const lu = Math.hypot(...du), lv = Math.hypot(...dv), C = ctx.chart && ctx.dyn < 0 && lu * lv >= 1.5 && Math.min(lu, lv) >= .42 && !X.glass && !X.glow && !X.decal && !X.cloth && !X.screen && !X.mirror ? chart(o, du, dv, nrm) : -1, nu = C >= 0 ? 1 : Math.max(1, Math.ceil(lu / cell)), nv = C >= 0 ? 1 : Math.max(1, Math.ceil(lv / cell)); if (uvAx === null && X.fit) uvAx = 'fit';
  const base = b.pos.length / 3, M = top();
  nm.getNormalMatrix(M);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const x = o[0] + du[0] * i / nu + dv[0] * j / nv, y = o[1] + du[1] * i / nu + dv[1] * j / nv, z = o[2] + du[2] * i / nu + dv[2] * j / nv;
    v.set(x, y, z).applyMatrix4(M); b.pos.push(v.x, v.y, v.z); b.lm.push(C); b.st.push(i / nu, j / nv); if (rec) rec.box.expandByPoint(v);
    n.set(...nrm).applyMatrix3(nm).normalize(); b.nor.push(n.x, n.y, n.z);
    if (uvAx === 'fit') b.uv.push(i / nu, j / nv);
    else { const a = Math.abs(nrm[0]) > .5, c = Math.abs(nrm[1]) > .5; let p = a ? z : x, q = c ? z : y; if (GRAIN.has(mat)) { const pa = a ? [2, 1] : c ? [0, 2] : [0, 1]; let ax = long; if (ax === null) { const d = [0, 1, 2].map(k => Math.abs(du[k]) + Math.abs(dv[k])); ax = d.indexOf(Math.max(...d)); } const al = pa[1] === ax ? 1 : 0, want = ALONG_X.has(mat) ? 0 : 1; if (pa.includes(ax) && al !== want) { const s = p; p = q; q = s; } } b.uv.push(p * t, q * t); }
  }
  const cx = du[1] * dv[2] - du[2] * dv[1], cy = du[2] * dv[0] - du[0] * dv[2], cz = du[0] * dv[1] - du[1] * dv[0];
  const f = cx * nrm[0] + cy * nrm[1] + cz * nrm[2] > 0;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = base + j * (nu + 1) + i, c = a + nu + 1;
    f ? b.idx.push(a, a + 1, c, a + 1, c + 1, c) : b.idx.push(a, c, a + 1, a + 1, c, c + 1);
  }
}
const cache = new Map();
export const cached = (k, f) => { let g = cache.get(k); if (!g) cache.set(k, g = f()); return g; };
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
// box by centre x,z and bottom y
export function box(mat, x, y, z, w, h, d, r = 0) {
  r = Math.min(r, w / 2.02, h / 2.02, d / 2.02);
  if (r <= .004 && ctx.dyn < 0 && ctx.chart && [w * h, h * d, w * d].some((a, i) => a >= 4 && [Math.min(w, h), Math.min(h, d), Math.min(w, d)][i] >= .5)) { const a = x - w / 2, c = z - d / 2, L = ctx.pair ? ctx.pair.ax : [w, h, d].indexOf(Math.max(w, h, d)); quad(mat, [a, y, c + d], [w, 0, 0], [0, h, 0], [0, 0, 1], .7, null, L); quad(mat, [a, y, c], [w, 0, 0], [0, h, 0], [0, 0, -1], .7, null, L); quad(mat, [a + w, y, c], [0, 0, d], [0, h, 0], [1, 0, 0], .7, null, L); quad(mat, [a, y, c], [0, 0, d], [0, h, 0], [-1, 0, 0], .7, null, L); quad(mat, [a, y + h, c], [w, 0, 0], [0, 0, d], [0, 1, 0], .7, null, L); quad(mat, [a, y, c], [w, 0, 0], [0, 0, d], [0, -1, 0], .7, null, L); return; }
  const g = cached(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`, () => r > 0.004 ? weldN(new RoundedBoxGeometry(w, h, d, r > .12 ? 3 : 1, r)) : new THREE.BoxGeometry(w, h, d));
  geo(mat, g, { m: T(x, y + h / 2, z), yc: y + h / 2 });
}
export const bx = (mat, x0, x1, y0, y1, z0, z1, r = 0) => box(mat, (x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, r);
export function cyl(mat, x, y, z, r, h, { r2 = r, seg = 14, ax = 'y', open = false } = {}) {
  const g = cached(`c${r},${r2},${h},${seg},${open}`, () => new THREE.CylinderGeometry(r2, r, h, seg, 1, open));
  const m = T(x, y, z);
  if (ax === 'y') m.multiply(T(0, h / 2, 0)); else m.multiply(ax === 'x' ? new THREE.Matrix4().makeRotationZ(Math.PI / 2) : new THREE.Matrix4().makeRotationX(Math.PI / 2));
  geo(mat, g, { m });
}
export function sph(mat, x, y, z, rx, ry = rx, rz = rx, seg = 14) {
  geo(mat, cached('s' + seg, () => new THREE.SphereGeometry(1, seg, Math.ceil(seg * .7))), { m: T(x, y, z).multiply(new THREE.Matrix4().makeScale(rx, ry, rz)) });
}
export function lathe(mat, x, y, z, pts, seg = 18) {
  geo(mat, new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), { m: T(x, y, z) });
}
export function tube(mat, pts, r, seg = 24, rs = 6, closed = false) {
  geo(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), seg, r, rs, closed));
}
export function rod(mat, a, b, r, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length();
  const m = new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1));
  geo(mat, new THREE.CylinderGeometry(r, r, l, seg), { m });
}
// profile in XY, extruded along +z and centred on z=0
export function extr(mat, pts, depth, { bevel = 0, holes = null, curve = 6, seg = 2 } = {}) {
  const s = pts instanceof THREE.Shape ? pts : new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  if (holes) s.holes = holes;
  const g = new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: seg, curveSegments: curve });
  geo(mat, g, { m: T(0, 0, -depth / 2 + bevel) });
}
// soft cushion: box pushed towards a pillow shape
export function pillow(mat, x, y, z, w, h, d, pinch = .5) {
  const g = cached(`p${w},${h},${d},${pinch}`, () => {
    const q = new THREE.BoxGeometry(2, 2, 2, 8, 4, 8), p = q.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i), b = p.getY(i), c = p.getZ(i), e = Math.pow(Math.max(0, (1 - Math.pow(Math.abs(a), 4)) * (1 - Math.pow(Math.abs(c), 4))), .5);
      p.setXYZ(i, a * (1 - .06 * c * c) * w / 2, b * (1 - pinch + pinch * e) * h / 2, c * (1 - .06 * a * a) * d / 2);
    }
    const k = weld(q); k.computeVertexNormals(); return k;
  });
  geo(mat, g, { m: T(x, y + h / 2, z) });
}
// scatter cushion: two bulging faces that meet in a seam, sides drawn in, corners standing out, a few creases
export function plump(mat, x, y, z, w, h, d, seedN = 0) {
  const g = cached(`q${w.toFixed(2)},${h.toFixed(2)},${d.toFixed(2)},${seedN}`, () => { const N = 12, pos = [], idx = []; for (const s of [1, -1]) { const b = pos.length / 3; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const q = t => Math.sin((t / N * 2 - 1) * Math.PI / 2), u = q(i), v = q(j), e = Math.pow(Math.max(0, (1 - u ** 4) * (1 - v ** 4)), .46), px = w / 2 * u * (1 - .075 * (1 - v * v) * u * u), pz = d / 2 * v * (1 - .075 * (1 - u * u) * v * v), cr = Math.sin(u * 7 + v * 3 + seedN * 2) * Math.sin(v * 6 - u * 2 + seedN) * .035 * e * (1 - e * .6); pos.push(px, s * h / 2 * (e + cr), pz); } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = b + j * (N + 1) + i, c = a + N + 1; s > 0 ? idx.push(a, c, a + 1, a + 1, c, c + 1) : idx.push(a, a + 1, c, a + 1, c + 1, c); } } const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); k.setIndex(idx); k.computeVertexNormals(); return k; });
  geo(mat, g, { m: T(x, y + h / 2, z) });
}
function weldN(g) { // merge points that share position and normal
  const p = g.attributes.position, q = g.attributes.normal, map = new Map(), pos = [], nor = [], idx = [];
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i), q.getX(i), q.getY(i), q.getZ(i)].map(a => Math.round(a * 1e3)).join(); let j = map.get(k); if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(q.getX(i), q.getY(i), q.getZ(i)); } idx.push(j); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); o.setIndex(idx); return o;
}
export function weld(g) {
  const p = g.attributes.position, map = new Map(), pos = [], re = [], idx = [];
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(q => Math.round(q * 1e4)).join(); let j = map.get(k); if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } re.push(j); }
  const I = g.index; if (I) for (let i = 0; i < I.count; i++) idx.push(re[I.getX(i)]); else idx.push(...re);
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); return o;
}
// organic shapes: smooth-blended capsules/ellipsoids -> surface nets
export function organic(mat, parts, bounds, res, k = .12, fn = null) {
  const [x0, x1, y0, y1, z0, z1] = bounds, h = res, X = Math.ceil((x1 - x0) / h) + 1, Y = Math.ceil((y1 - y0) / h) + 1, Z = Math.ceil((z1 - z0) / h) + 1;
  const d = (x, y, z) => {
    let r = 9;
    for (const p of parts) {
      const [ax, ay, az, ra, bx, by, bz, rb] = p; let px = x - ax, py = y - ay, pz = z - az, t = 0, R = ra;
      if (bx !== undefined) { const ux = bx - ax, uy = by - ay, uz = bz - az; t = Math.max(0, Math.min(1, (px * ux + py * uy + pz * uz) / (ux * ux + uy * uy + uz * uz))); px -= ux * t; py -= uy * t; pz -= uz * t; R = ra + (rb - ra) * t; }
      const s = Math.sqrt(px * px + py * py + pz * pz) - R, q = Math.max(k - Math.abs(r - s), 0) / k; r = Math.min(r, s) - q * q * k * .25;
    } return r;
  };
  const f = new Float32Array(X * Y * Z), id = (i, j, l) => i + X * (j + Y * l);
  for (let l = 0; l < Z; l++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) f[id(i, j, l)] = d(x0 + i * h, y0 + j * h, z0 + l * h);
  const vi = new Int32Array(X * Y * Z).fill(-1), pos = [], idx = [];
  for (let l = 0; l < Z - 1; l++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let c = 0, sx = 0, sy = 0, sz = 0; const V = [];
    for (let a = 0; a < 8; a++) V.push(f[id(i + (a & 1), j + (a >> 1 & 1), l + (a >> 2))]);
    for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) if ((V[a] < 0) !== (V[b] < 0)) { const t = V[a] / (V[a] - V[b]); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; c++; }
    if (c) { vi[id(i, j, l)] = pos.length / 3; pos.push(x0 + (i + sx / c) * h, y0 + (j + sy / c) * h, z0 + (l + sz / c) * h); }
  }
  const q = (a, b, c, e, s) => { if (a < 0 || b < 0 || c < 0 || e < 0) return; s ? idx.push(a, b, c, a, c, e) : idx.push(a, c, b, a, e, c); };
  for (let l = 1; l < Z - 1; l++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const a = f[id(i, j, l)] < 0;
    if (a !== f[id(i + 1, j, l)] < 0) q(vi[id(i, j - 1, l - 1)], vi[id(i, j, l - 1)], vi[id(i, j, l)], vi[id(i, j - 1, l)], a);
    if (a !== f[id(i, j + 1, l)] < 0) q(vi[id(i - 1, j, l - 1)], vi[id(i - 1, j, l)], vi[id(i, j, l)], vi[id(i, j, l - 1)], a);
    if (a !== f[id(i, j, l + 1)] < 0) q(vi[id(i - 1, j - 1, l)], vi[id(i, j - 1, l)], vi[id(i, j, l)], vi[id(i - 1, j, l)], a);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  geo(mat, g);
}

/* ---------- things you can bump into, step on, move or use ---------- */
const yawOf = M => Math.atan2(-M.elements[2], M.elements[0]);
const obb = (x0, x1, y0, y1, z0, z1) => { const M = top(), c = new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).applyMatrix4(M), s = new THREE.Vector3().setFromMatrixScale(M); return { c: c.toArray(), h: [Math.abs(x1 - x0) / 2 * s.x, Math.abs(y1 - y0) / 2 * s.y, Math.abs(z1 - z0) / 2 * s.z], ry: yawOf(M), level: ctx.level, dyn: ctx.dyn }; };
export const solid = (x0, x1, y0, y1, z0, z1, o = {}) => { solids.push({ ...obb(x0, x1, y0, y1, z0, z1), ...o }); };
export const use = (kind, label, b, o = {}) => { if (o.eye) { const e = new THREE.Vector3(...o.eye).applyMatrix4(top()); o = { ...o, eye: e.toArray().map(q => +q.toFixed(3)), yaw: o.yaw + yawOf(top()) }; } uses.push({ kind, label, ...obb(...b), ...o }); return uses.length - 1; };
export const tread = (pts, y) => { treads.push({ level: ctx.level, pts, y }); };
// a moving part: everything drawn inside fn belongs to it, and the current origin is its pivot
export function dyn(kind, o, fn) { const id = dyns.length; dyns.push({ id, kind, level: ctx.level, part: ctx.part, m: top().toArray(), ...o }); const p = ctx.dyn; ctx.dyn = id; fn(id); ctx.dyn = p; return id; }
export const LIB = {}; // sizes of the real models, filled by the build
export function mdl(id, x = 0, z = 0, ry = 0, { y = 0, s = 1, solid: sol = true, pad = 0, name = null, group = null, tint = null, rx = 0, rz = 0, swap = null, nocast = 0 } = {}) {
  const J = LIB[id]; if (!J) throw new Error('no model ' + id); let i = -1;
  at(x, y, z, [rx, ry, rz], () => { insts.push({ id, m: top().toArray(), level: ctx.level, part: ctx.part, dyn: ctx.dyn, name, group, tint, swap, nocast }); i = insts.length - 1; const [a, b] = J.bb; if (rec) for (const q of [[a[0], a[1], a[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]], [b[0], a[1], a[2]]]) rec.box.expandByPoint(v.set(...q).applyMatrix4(top())); const y0 = y + a[1] * s, y1 = y + b[1] * s; if (sol && ctx.dyn < 0 && !rx && !rz && y0 < 5.6 && y1 - y0 > .45 && y1 > .7) { const w = (b[0] - a[0]) / 2 - pad, d = (b[2] - a[2]) / 2 - pad, cx = (a[0] + b[0]) / 2, cz = (a[2] + b[2]) / 2; solid(cx - w, cx + w, a[1], b[1], cz - d, cz + d, { n: id }); } }, s); return i;
}
