// Local server: npm start, then open http://localhost:3000

import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { simulate } from './lib/simulate.js';

// Only this folder is public, so the server's own code and .env can never be downloaded.
const PUBLIC = fileURLToPath(new URL('./public', import.meta.url));
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

async function readJson(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 10_000) return null;
  }
  try { return JSON.parse(text); } catch { return null; }
}

export const server = createServer(async (req, res) => {
  const send = (status, type, body) => res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8` }).end(body);
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/api/simulate') {
      if (req.method !== 'POST') return send(405, 'application/json', '{"error":"Use POST."}');
      const { status, body } = await simulate(await readJson(req), req.socket.remoteAddress);
      return send(status, 'application/json', JSON.stringify(body));
    }
    const file = join(PUBLIC, path === '/' ? 'index.html' : path);
    if (!file.startsWith(PUBLIC + sep) || !TYPES[extname(file)]) return send(404, 'text/plain', 'Not found');
    return send(200, TYPES[extname(file)], await readFile(file));
  } catch {
    return send(404, 'text/plain', 'Not found');
  }
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  server.listen(port, '127.0.0.1', () => console.log(`WHAT IF? is running at http://localhost:${port}`));
}
