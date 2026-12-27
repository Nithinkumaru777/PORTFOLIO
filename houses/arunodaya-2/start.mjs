// npm start: bundles run/main.js and serves the walk-through on http://localhost:5173
// The 3D data and pictures come from ../../public/house-2/, or from dist/ after a full rebuild.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { build } from 'esbuild';
const HERE = import.meta.dirname, PAGE = path.resolve(HERE, '../../public/house-2'), DIST = path.join(HERE, 'dist'), PORT = +(process.env.PORT || 5173);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const bundle = async () => (await build({ entryPoints: [path.join(HERE, 'run/main.js')], bundle: true, minify: true, write: false, define: { DEV: 'false' }, logLevel: 'warning' })).outputFiles[0].contents;
await bundle(); // stop here if the code has an error
http.createServer(async (req, res) => {
  const name = path.basename(decodeURIComponent(req.url.split('?')[0])) || 'index.html';
  try {
    // the script is bundled again on every load, so a refresh shows your change
    const body = name === 'house.js' ? await bundle() : fs.readFileSync([path.join(DIST, name), path.join(PAGE, name)].find(fs.existsSync) ?? PAGE + '/missing');
    res.setHeader('content-type', TYPES[path.extname(name)] || 'application/octet-stream'); res.end(body);
  } catch { res.statusCode = 404; res.end('Not found'); }
}).listen(PORT, '127.0.0.1', () => console.log(`Arunodaya Residence 2.0: http://localhost:${PORT}`));
