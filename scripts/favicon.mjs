// Favicons from the app's own icon (copied from splits-tracker/assets/icon-{light,dark}.png into scripts/).
// The tab icons crop in on the arc so the dots stay readable at 32 px, on a rounded square that holds on light
// and dark browser chrome; the Apple touch icon keeps the whole square, iOS rounds it.
// Run: node scripts/favicon.mjs
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { writeFile } from 'node:fs/promises';

const here = (p) => new URL(p, import.meta.url).pathname;
const light = await loadImage(here('./app-icon-light.png'));
const dark = await loadImage(here('./app-icon-dark.png'));

// the arc sits around (512, 495) in the 1024 icon, about 820 wide: crop to it with a little air
const CROP = { x: 72, y: 55, s: 880 };

function tab(img, size, bg) {
  const c = createCanvas(size, size),
    ctx = c.getContext('2d');
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * 0.22);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.clip();
  ctx.drawImage(img, CROP.x, CROP.y, CROP.s, CROP.s, 0, 0, size, size);
  return c;
}
function full(img, size) {
  const c = createCanvas(size, size);
  c.getContext('2d').drawImage(img, 0, 0, size, size);
  return c;
}

const out = {
  'favicon.png': tab(light, 64, '#fff'),
  'favicon-dark.png': tab(dark, 64, '#000'),
  'icon-192.png': full(light, 192),
  'icon-512.png': full(light, 512),
  'apple-touch-icon.png': full(light, 180),
};
for (const [name, c] of Object.entries(out)) await writeFile(here(`../public/${name}`), await c.encode('png'));

// favicon.ico for old browsers and crawlers that ask for /favicon.ico: one 32 px PNG inside an ICO header
const png = await tab(light, 32, '#fff').encode('png');
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
await writeFile(here('../public/favicon.ico'), Buffer.concat([head, png]));
console.log('favicons written');
