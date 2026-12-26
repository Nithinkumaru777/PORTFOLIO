// run the whole house once in Node and return its geometry
import fs from 'fs'; import * as C from './core.js'; import { MATS } from './matdefs.js'; import * as H from './house.js'; import { tess } from './tess.js'; import { MeshoptEncoder } from 'meshoptimizer'; await MeshoptEncoder.ready;
const order = m => { const nv = m.pos.length / 3, idx = Uint32Array.from(m.idx), [rm, un] = MeshoptEncoder.reorderMesh(idx, true, true), ro = (a, s, K = Float32Array) => { if (!a) return a; const o = new K(un * s); for (let i = 0; i < nv; i++) if (rm[i] < un) for (let c = 0; c < s; c++) o[rm[i] * s + c] = a[i * s + c]; return o; }; return { ...m, pos: ro(m.pos, 3), nrm: ro(m.nrm, 3), uv: ro(m.uv, 2), lm: m.lm && ro(m.lm, 1, Int32Array), st: ro(m.st, 2), idx }; };
export function makeScene() {
  const D = './lib/'; for (const f of fs.readdirSync(D)) if (f.endsWith('.json')) { const j = JSON.parse(fs.readFileSync(D + f)); C.LIB[j.id] = j; }
  H.buildHouse(); const meshes = [];
  for (const b of C.buckets.values()) { // light-map faces stay as they are, everything else gets enough points for smooth light
    const lm = [], vt = []; for (let i = 0; i < b.idx.length; i += 3) (b.lm[b.idx[i]] >= 0 ? lm : vt).push(b.idx[i], b.idx[i + 1], b.idx[i + 2]);
    const take = idx => { const re = new Map(), k = [], I = idx.map(i => { let j = re.get(i); if (j === undefined) { j = k.length; re.set(i, j); k.push(i); } return j; }); const g = (a, s) => { const o = new Float32Array(k.length * s); k.forEach((q, i) => { for (let c = 0; c < s; c++) o[i * s + c] = a[q * s + c]; }); return o; }; return { pos: g(b.pos, 3), nrm: g(b.nor, 3), uv: g(b.uv, 2), lm: Int32Array.from(k, q => b.lm[q]), st: g(b.st, 2), idx: Uint32Array.from(I) }; };
    const o = { level: b.level, part: b.part, mat: b.mat, dyn: b.dyn };
    if (lm.length) meshes.push(order({ ...o, ...take(lm), kind: 'lm' })); if (vt.length) { const T = take(vt), L = b.level === 6 ? 3 : b.level >= 8 ? 2.6 : MATS[b.mat][6]?.glass ? 3 : .62; meshes.push(order({ ...o, ...tess({ ...T, col: null }, L), lm: null, st: null, kind: 'vt' })); } }
  return { meshes, ...C, MATS, H };
}
