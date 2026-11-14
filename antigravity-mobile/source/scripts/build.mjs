import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const base = 'https://wpv-chan.github.io/antigravity-mobile';
const css = await readFile(path.join(root, 'src/mobile.css'), 'utf8');
const js = await readFile(path.join(root, 'src/mobile.js'), 'utf8');
const bundled = `(() => {\nconst MOBILE_CSS = ${JSON.stringify(css)};\n${js}\n})();\n`;
const metadata = `// ==UserScript==
// @name         Antigravity Mobile View
// @namespace    https://wpv-chan.github.io/antigravity-mobile/
// @version      0.1.0
// @description  Readable text, larger touch controls and mobile panes for Antigravity Remote Control.
// @match        https://antigravity.google.com/*
// @match        https://antigravity.static.usercontent.goog/web/*
// @run-at       document-start
// @inject-into  content
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @downloadURL  ${base}/antigravity-mobile.user.js
// @updateURL    ${base}/antigravity-mobile.user.js
// @homepageURL  ${base}/
// @license      MIT
// ==/UserScript==

`;
await mkdir(site, { recursive: true });
await mkdir(path.join(root, 'artifacts'), { recursive: true });
await writeFile(path.join(site, 'antigravity-mobile.user.js'), metadata + bundled);
await writeFile(path.join(root, 'extension/content.js'), bundled);

// ZIP generation uses Python's standard library: no build-time downloads.
execFileSync('python3', ['-c', `
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys,base64
root=Path(sys.argv[1])
with ZipFile(root/'artifacts/antigravity-mobile-extension-unsigned.zip','w',ZIP_DEFLATED) as z:
 for f in sorted((root/'extension').rglob('*')):
  if f.is_file():z.write(f,f.relative_to(root/'extension'))
with ZipFile(root/'artifacts/antigravity-mobile-source.zip','w',ZIP_DEFLATED) as z:
 for folder in ['src','extension','scripts','tests','site']:
  for f in sorted((root/folder).rglob('*')):
   if f.is_file() and f.suffix not in ['.b64'] and f.name!='content.js' and f.name!='antigravity-mobile.user.js' and not (folder=='site' and 'source' in f.relative_to(root/'site').parts):
    z.write(f,f.relative_to(root))
 for name in ['package.json','README.md','LICENSE']:
  z.write(root/name,name)
for name in ['extension-unsigned','source']:
 data=(root/f'artifacts/antigravity-mobile-{name}.zip').read_bytes()
 (root/'site'/f'{name}.zip.b64').write_text(base64.b64encode(data).decode()+'\\n')
`, root], { stdio: 'inherit' });

// A self-contained copy of the readable source is available on Pages too.
for (const folder of ['src', 'extension', 'scripts', 'tests']) {
  await mkdir(path.join(site, 'source', folder), { recursive: true });
  for (const entry of await readdir(path.join(root, folder), { withFileTypes: true })) {
    if (entry.isFile() && entry.name !== 'content.js') {
      await copyFile(path.join(root, folder, entry.name), path.join(site, 'source', folder, entry.name));
    }
  }
}
for (const name of ['package.json', 'README.md', 'LICENSE']) {
  await copyFile(path.join(root, name), path.join(site, 'source', name));
}
console.log('Built userscript, Firefox extension source, source archive, and static installer.');
