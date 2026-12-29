import fs from 'node:fs';
import crypto from 'node:crypto';
import { build } from 'esbuild';
import { compile } from './template.mjs';
const r = new URL('..', import.meta.url).pathname, out = r + 'dist/';
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(r + 'public', out, { recursive: true });
const tpl = { name: 'template', setup(b) { b.onLoad({ filter: /template\.html$/ }, (a) => ({ contents: compile(fs.readFileSync(a.path, 'utf8')), loader: 'js', resolveDir: r }));
  // В прототипе шрифт называется просто Inter
  b.onLoad({ filter: /inter[\\/]index\.css$/ }, (a) => ({ contents: fs.readFileSync(a.path, 'utf8').replaceAll('Inter Variable', 'Inter'), loader: 'css' })); } };
await build({ entryPoints: { app: r + 'src/main.js' }, bundle: true, minify: true, outdir: out, target: 'es2020', charset: 'utf8', define: { 'process.env.NODE_ENV': '"production"' }, loader: { '.woff2': 'file' }, assetNames: 'assets/[name]', plugins: [tpl], legalComments: 'none' });
// Версия в адресе, чтобы после обновления браузер не показывал старые файлы
const v = (f) => f + '?v=' + crypto.createHash('sha256').update(fs.readFileSync(out + f)).digest('hex').slice(0, 10);
fs.writeFileSync(out + 'index.html', fs.readFileSync(r + 'src/index.html', 'utf8').replace('app.css', v('app.css')).replace('app.js', v('app.js')));
fs.writeFileSync(out + '.nojekyll', '');
