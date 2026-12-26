// 打包到 ../docs：node tools/build.mjs
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path';
const S = path.resolve(import.meta.dirname, '..'), O = path.resolve(S, '../docs');
fs.mkdirSync(O, { recursive: true });
for (const f of fs.readdirSync(O)) if (/^(film-.*|app)\.js/.test(f)) fs.unlinkSync(path.join(O, f));
const r = await build({ entryPoints: { app: S + '/web/app.js' }, bundle: true, splitting: true, format: 'esm', outdir: O, target: ['chrome94', 'safari15.4', 'firefox100'], minify: true, legalComments: 'linked', metafile: true, chunkNames: 'film-[hash]' });
fs.cpSync(S + '/public', O, { recursive: true });
for (const f of ['index.html', 'style.css']) fs.copyFileSync(S + '/web/' + f, O + '/' + f);
for (const [k, v] of Object.entries(r.metafile.outputs)) console.log(path.basename(k), (v.bytes / 1024).toFixed(0) + ' KB');
