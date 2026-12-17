// Share images, one per language (public/og/<lang>.png, 1200 × 630): the headline and the app's sample measure on its
// real photo (src/lib/angle.ts), as the hero of the home page shows it.
// Run: node scripts/og.mjs
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const { ANGLE, BONES, PHOTO: PH, POINTS, POSE } = await import('../src/lib/angle.ts');

GlobalFonts.registerFromPath(new URL('./Unbounded_800ExtraBold.ttf', import.meta.url).pathname, 'Unbounded');

const titles = {
  fr: 'mesure ton grand écart. gagne des degrés.',
  en: 'measure your split. gain degrees.',
  de: 'miss deinen Spagat. hol dir mehr Grad.',
  it: 'misura la tua spaccata. guadagna gradi.',
  'pt-br': 'meça seu espacate. ganhe graus.',
};

const W = 1200,
  H = 630;
const BG = '#f2f2f7',
  ACCENT = '#e8692a';
const photo = await loadImage(new URL('../src/assets/split.jpg', import.meta.url).pathname);

function wrap(ctx, text, max) {
  const words = text.split(' '),
    lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  lines.push(line);
  return lines;
}

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });

for (const [lang, title] of Object.entries(titles)) {
  const c = createCanvas(W, H),
    ctx = c.getContext('2d');
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);

  // the wordmark: the name, then the degree sign as a full orange disc
  ctx.fillStyle = '#000';
  ctx.font = '800 34px Unbounded';
  ctx.letterSpacing = '-1.5px';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('splitlab', 64, 96);
  const wm = ctx.measureText('splitlab').width;
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(64 + wm + 2.7 + 5.1, 96 - 34 * 0.72 + 5.1, 5.1, 0, Math.PI * 2);
  ctx.fill();

  // the headline, as large as fits in the left half
  ctx.fillStyle = '#000';
  let size = 66,
    lines;
  do {
    ctx.font = `800 ${size}px Unbounded`;
    ctx.letterSpacing = `${-size * 0.04}px`;
    lines = wrap(ctx, title, 480);
    size -= 2;
  } while (lines.length * size * 1.04 > 380 && size > 36);
  const lh = (size + 2) * 1.04;
  lines.forEach((l, i) => ctx.fillText(l, 64, 210 + i * lh));

  // the app's sample measure on its real photo: a rounded crop, the two measured legs and the angle
  const box = { x: 596, y: 105, w: 560, h: 420, r: 28 };
  const sw = PH.height * (box.w / box.h),
    sx = Math.max(0, Math.min(PH.width - sw, PH.width * 0.48 - sw / 2));
  const k = box.w / sw;
  const at = (p) => [box.x + (p.x * PH.width - sx) * k, box.y + p.y * PH.height * k];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, box.r);
  ctx.clip();
  ctx.drawImage(photo, sx, 0, sw, PH.height, box.x, box.y, box.w, box.h);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 2;
  for (const [a, b] of BONES) {
    ctx.beginPath();
    ctx.moveTo(...at(POSE[a]));
    ctx.lineTo(...at(POSE[b]));
    ctx.stroke();
  }
  ctx.strokeStyle = '#ffa552';
  ctx.lineWidth = 6;
  for (const end of [POINTS.left, POINTS.right]) {
    ctx.beginPath();
    ctx.moveTo(...at(POINTS.pelvis));
    ctx.lineTo(...at(end));
    ctx.stroke();
  }
  for (const p of [POINTS.pelvis, POINTS.left, POINTS.right]) {
    ctx.beginPath();
    ctx.arc(...at(p), 8, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // the readout card, top left of the photo
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  ctx.beginPath();
  ctx.roundRect(box.x + 20, box.y + 20, 172, 92, 18);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.font = '800 62px Unbounded';
  ctx.letterSpacing = '-3px';
  const n = String(ANGLE),
    nw = ctx.measureText(n).width;
  ctx.fillText(n, box.x + 36, box.y + 92);
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(box.x + 36 + nw + 9, box.y + 50, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  await writeFile(new URL(`../public/og/${lang}.png`, import.meta.url), await c.encode('png'));
  console.log('og', lang);
}
