// Small local server for the site folder. Run "npm start" and open http://localhost:8080/pahadi-camper/
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const BASE = '/pahadi-camper/'; // same sub-folder address as GitHub Pages
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

export const serve = (port = 0) => new Promise((done) => {
  const server = http.createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path.join(ROOT, url === BASE ? 'index.html' : url.slice(BASE.length));
    if (!url.startsWith(BASE) || !file.startsWith(ROOT)) { res.writeHead(404).end(); return; }
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  server.listen(port, '127.0.0.1', () => done({ server, url: `http://127.0.0.1:${server.address().port}${BASE}` }));
});

if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log('Game:', (await serve(8080)).url);
