// Small static server for local development of the room shell. Serves only the folders below.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '127.0.0.1';

const MOUNTS = [
  ['/vendor/three/', path.join(here, 'node_modules', 'three')],
  ['/shared/', path.join(here, '..', 'shared')],
  ['/', path.join(here, 'public')],
];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json' };

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
  for (const [prefix, dir] of MOUNTS) {
    if (!clean.startsWith(prefix)) continue;
    const base = path.resolve(dir);
    const file = path.resolve(base, clean.slice(prefix.length));
    if (file.startsWith(base + path.sep)) return file; // never leave the mounted folder
  }
  return null;
}

http.createServer((req, res) => {
  const file = req.method === 'GET' ? resolveFile(new URL(req.url, 'http://local').pathname) : null;
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, HOST, () => console.log(`Room shell on http://${HOST}:${PORT}/`));
