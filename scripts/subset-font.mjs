// Unbounded ExtraBold, cut to Latin + the accents of fr/de/it/pt-BR, as woff2.
import subsetFont from 'subset-font';
import { readFile, writeFile } from 'node:fs/promises';
const src = await readFile(new URL('./Unbounded_800ExtraBold.ttf', import.meta.url));
let text = '';
for (let c = 0x20; c <= 0x7e; c++) text += String.fromCharCode(c);
for (let c = 0xa0; c <= 0x17f; c++) text += String.fromCharCode(c);
text += '‘’“”«»–—…°·€→←↓↑×';
const out = await subsetFont(src, text, { targetFormat: 'woff2' });
await writeFile(new URL('../public/fonts/unbounded-800.woff2', import.meta.url), out);
console.log('unbounded-800.woff2', out.length, 'bytes');
