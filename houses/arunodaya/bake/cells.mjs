// cells of space: 4 ft squares inside the house at every half storey, bigger ones on the street, one set for looking from far away
import fs from 'fs'; const C = [], K = {}; const add = (k, x0, x1, y0, y1, z0, z1, n) => { K[k] = C.length; C.push([x0, x1, y0, y1, z0, z1, n]); };
for (let h = 0; h < 11; h++) for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) { const x = -15 + i * 4, z = -10 + j * 4, y = h * 5 + 2.4; add(`h${h},${i},${j}`, x - .4, Math.min(17.4, x + 4.4), y - .2, y + 5.2, z - .4, z + 4.4, 420000); }
for (let i = 0; i < 5; i++) for (let j = 0; j < 30; j++) add(`s${i},${j}`, 15 + i * 8 - .5, 23.5 + i * 8, 2, 7, -120 + j * 8 - .5, -111.5 + j * 8, 700000);
for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; for (const [r, y0, y1] of [[34, 4, 60], [70, 4, 90]]) add(`f${i},${r}`, Math.cos(a) * r - 9, Math.cos(a) * r + 9, y0, y1, Math.sin(a) * r - 9, Math.sin(a) * r + 9, 400000); }
fs.writeFileSync('./bake/cells.f32', Buffer.from(Float32Array.from(C.flat()).buffer)); fs.writeFileSync('./bake/cells.json', JSON.stringify(K)); console.log('cells', C.length);
