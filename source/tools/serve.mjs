// 本地预览：node tools/serve.mjs [端口]，默认 3501
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const dir = path.resolve(import.meta.dirname, '../../docs');
const port = +(process.argv[2] || 3501);
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.json': 'application/json', '.m4a': 'audio/mp4' };
http.createServer((q, s) => {
  let f = path.normalize(path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!f.startsWith(dir)) { s.writeHead(403); return s.end(); }
  if (f.endsWith(path.sep) || f === dir) f = path.join(f, 'index.html');
  fs.readFile(f, (e, b) => {
    if (e) { s.writeHead(404); return s.end('没有这个文件'); }
    const x = path.extname(f), h = { 'content-type': T[x] || 'application/octet-stream', 'cache-control': 'no-store' };
    if (/js|css|html|svg/.test(x) && /gzip/.test(q.headers['accept-encoding'] || '')) { h['content-encoding'] = 'gzip'; b = zlib.gzipSync(b); }
    s.writeHead(200, h); s.end(b);
  });
}).listen(port, () => console.log('http://localhost:' + port));
