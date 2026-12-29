import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ttsHandler from '../api/tts.js';
import translateHandler from '../api/translate.js';
import versionHandler from '../api/version.js';
import authHandler from '../api/auth.js';
import adminHandler from '../api/admin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const PORT = Number(process.env.PORT || 3000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/api/tts') {
    await ttsHandler(req, res);
    return;
  }

  if (url.pathname === '/api/translate') {
    await translateHandler(req, res);
    return;
  }

  if (url.pathname === '/api/version') {
    await versionHandler(req, res);
    return;
  }

  if (url.pathname === '/api/auth') {
    await authHandler(req, res);
    return;
  }

  if (url.pathname === '/api/admin') {
    await adminHandler(req, res);
    return;
  }

  if (url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', app: 'LK Doubbering' }));
    return;
  }

  const filePath = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(fullPath);
    if (stat.isDirectory()) {
      const indexFile = path.join(fullPath, 'index.html');
      const data = await fs.readFile(indexFile);
      res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
      res.end(data);
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const data = await fs.readFile(fullPath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`LK Doubbering Studio running on http://localhost:${PORT}`);
});
