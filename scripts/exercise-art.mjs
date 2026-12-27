// One still per exercise of the front and middle split guides, drawn by the site's own figure code (src/chibi) at the held
// moment, the stretched muscle glowing. No text, so the five languages share them.
// Reads the clips in public/motion, or scripts/motion for those the site does not animate (copied from the app's
// assets/motion). Writes src/assets/exercises/<clip>.png (960 × 720). Run: node scripts/exercise-art.mjs
import { createCanvas, Path2D } from '@napi-rs/canvas';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

globalThis.Path2D = Path2D;
const { drawFrame } = await import('../src/chibi/draw.ts');
const { parseMotion, frameAt } = await import('../src/chibi/motion.ts');

const here = (p) => new URL(p, import.meta.url).pathname;
const W = 960,
  H = 720,
  PAD = 60;
// the clip, and the moment of it that shows the stretch, as a share of its length
const STILLS = {
  frog_A: 0.45,
  horseStance_A: 0.3,
  sideLunge_A: 0.25,
  straddleFold_A: 0.45,
  supportedSplit_middle_handsNear: 0.2,
  lowLunge_A: 0.45,
  halfSplit_A: 0.45,
  supineHamstring_A: 0.45,
  supportedSplit_front_handsNear: 0.2,
};

await mkdir(here('../src/assets/exercises/'), { recursive: true });
for (const [name, at] of Object.entries(STILLS)) {
  const file = [`../public/motion/${name}.bin`, `./motion/${name}.bin`].map(here).find((f) => existsSync(f));
  if (!file) throw new Error(`no clip for ${name}`);
  const m = parseMotion(new Uint8Array(await readFile(file)));
  const [x0, y0, x1, floor] = m.header.bbox;
  const c = createCanvas(W, H),
    ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f2f7';
  ctx.fillRect(0, 0, W, H);
  const k = Math.min((W - PAD * 2) / (x1 - x0), (H - PAD * 2) / (floor - y0));
  if (m.header.rightLeg === false) {
    ctx.translate(W, 0);
    ctx.scale(-1, 1);
  }
  ctx.translate(W / 2 - ((x0 + x1) / 2) * k, H / 2 - ((y0 + floor) / 2) * k);
  ctx.scale(k, k);
  drawFrame(ctx, m.header, frameAt(m, m.header.dur * at), true);
  await writeFile(here(`../src/assets/exercises/${name}.png`), await c.encode('png'));
  console.log('still', name);
}
