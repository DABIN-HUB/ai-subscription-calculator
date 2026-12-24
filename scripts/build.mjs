import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const assets = new URL('assets/', dist);
const readText = async (url) => (await readFile(url, 'utf8')).replace(/\r\n/g, '\n');
await mkdir(assets, { recursive: true });
for (const file of ['index.html', 'calculator.css']) {
  await writeFile(new URL(file, dist), await readText(new URL(`web/${file}`, root)));
}
const source = new URL('src/', root);
for (const file of await readdir(source)) {
  if (!file.endsWith('.ts')) continue;
  const code = stripTypeScriptTypes(await readText(new URL(file, source)));
  const output = code.replace(/(from '\.\/[^']+)\.ts'/g, "$1.js'");
  await writeFile(new URL(file.replace(/\.ts$/, '.js'), assets), output);
}
console.log('Built dist/index.html and local assets.');
