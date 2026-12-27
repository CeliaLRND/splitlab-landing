// One illustration per guide and language, composed from what the app really shows: its screens (src/assets/screens),
// the measured sample photo (src/lib/angle.ts) and the exercise figures drawn by the site's own code (src/chibi).
//   how-to       the three moves the guide teaches, next to a session in progress
//   thirty-days  the four weeks of the plan, next to the home screen and its progress curve
//   measure      the measured photo, next to the app's measure screen
//   duration     the months it takes for 10, 30 and 50 missing degrees, next to the home screen
//   middle       three of the middle split's stretches, next to a session in progress
//   front        three of the front split's stretches, next to a session in progress
// Writes src/assets/guides/<lang>/<id>.jpg (1600 × 840, shown on the site) and public/og/guides/<lang>-<id>.jpg
// (1200 × 630, the share image). Run: node scripts/guide-art.mjs [id…]
import { createCanvas, GlobalFonts, loadImage, Path2D } from '@napi-rs/canvas';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

globalThis.Path2D = Path2D;
const { drawFrame } = await import('../src/chibi/draw.ts');
const { parseMotion, frameAt } = await import('../src/chibi/motion.ts');
const { ANGLE, BONES, PHOTO, POINTS, POSE } = await import('../src/lib/angle.ts');
const dicts = {
  fr: (await import('../src/i18n/fr.ts')).fr,
  en: (await import('../src/i18n/en.ts')).en,
  de: (await import('../src/i18n/de.ts')).de,
  it: (await import('../src/i18n/it.ts')).it,
  'pt-br': (await import('../src/i18n/pt-br.ts')).ptBR,
};

const here = (p) => new URL(p, import.meta.url).pathname;
GlobalFonts.registerFromPath(here('./Unbounded_800ExtraBold.ttf'), 'Unbounded');
const SANS = '"SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif';

const W = 1600,
  H = 840;
const BG = '#f2f2f7',
  SURFACE = '#ffffff',
  ACCENT = '#e8692a',
  LEG = '#ffa552',
  MUTED = '#6e6e73',
  TRACK = '#e3e3e8';
// one scale for every figure, from the largest shipped pose (src/chibi/element.ts, fit="unit"), so heads match
const UNIT_W = 240,
  UNIT_H = 225;

// the supported split, named as the guides name it
const SUPPORTED = { fr: 'Grand écart avec appuis', en: 'Supported split', de: 'Spagat mit Stütze', it: 'Spaccata con appoggi', 'pt-br': 'Espacate com apoio' };

const photo = await loadImage(here('../src/assets/split.jpg'));
const clips = {};
// the clips the site animates, then those only drawn as stills
const clipFile = (name) => [`../public/motion/${name}.bin`, `./motion/${name}.bin`].map(here).find((f) => existsSync(f));
const clip = async (name) => (clips[name] ??= parseMotion(new Uint8Array(await readFile(clipFile(name)))));
const screen = (lang, name) => loadImage(here(`../src/assets/screens/${lang}/${name}.png`));

const rr = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

/** a phone: dark frame, the capture inside with its own corners, a soft shadow under it */
function phone(ctx, img, x, y, h) {
  const w = h * (img.width / img.height) + 0; // the capture's own proportions
  const pad = h * 0.012,
    fw = w + pad * 2,
    fh = h + pad * 2,
    r = fw * 0.16;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.22)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 28;
  ctx.fillStyle = '#111';
  rr(ctx, x, y, fw, fh, r);
  ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, x + pad, y + pad, w, h, r - pad);
  ctx.clip();
  ctx.drawImage(img, x + pad, y + pad, w, h);
  ctx.restore();
  return fw;
}

/** an exercise figure on a white tile, at the shared scale, standing on the tile's floor line */
async function figureTile(ctx, name, label, x, y, size, at = 0.45) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.06)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = SURFACE;
  rr(ctx, x, y, size, size + 64, 32);
  ctx.fill();
  ctx.restore();
  const m = await clip(name);
  const [x0, , x1, floor] = m.header.bbox;
  const inner = size - 40,
    k = Math.min(inner / UNIT_W, inner / UNIT_H);
  const mirrored = m.header.rightLeg === false;
  ctx.save();
  ctx.translate(x + size / 2, 0);
  if (mirrored) ctx.scale(-1, 1);
  ctx.translate(-((x0 + x1) / 2) * k, y + 20 + inner / 2 + (UNIT_H / 2) * k - floor * k);
  ctx.scale(k, k);
  drawFrame(ctx, m.header, frameAt(m, m.header.dur * at), true);
  ctx.restore();
  ctx.fillStyle = '#000';
  ctx.font = `600 26px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(label, x + size / 2, y + size + 36, size - 24);
  ctx.textAlign = 'left';
}

/** the sample photo, cropped around the legs, with the app's measure drawn on it */
function measuredPhoto(ctx, x, y, w, h, label) {
  const sw = Math.min(PHOTO.width, PHOTO.height * (w / h)),
    sh = sw * (h / w),
    sx = Math.max(0, Math.min(PHOTO.width - sw, PHOTO.width * 0.46 - sw / 2)),
    sy = Math.max(0, Math.min(PHOTO.height - sh, PHOTO.height * 0.55 - sh / 2)),
    k = w / sw;
  const at = (p) => [x + (p.x * PHOTO.width - sx) * k, y + (p.y * PHOTO.height - sy) * k];
  ctx.save();
  rr(ctx, x, y, w, h, 36);
  ctx.clip();
  ctx.drawImage(photo, sx, sy, sw, sh, x, y, w, h);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 3;
  for (const [a, b] of BONES) {
    ctx.beginPath();
    ctx.moveTo(...at(POSE[a]));
    ctx.lineTo(...at(POSE[b]));
    ctx.stroke();
  }
  ctx.strokeStyle = LEG;
  ctx.lineWidth = 8;
  for (const end of [POINTS.left, POINTS.right]) {
    ctx.beginPath();
    ctx.moveTo(...at(POINTS.pelvis));
    ctx.lineTo(...at(end));
    ctx.stroke();
  }
  for (const p of [POINTS.pelvis, POINTS.left, POINTS.right]) {
    ctx.beginPath();
    ctx.arc(...at(p), 11, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // the readout card
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  rr(ctx, x + 28, y + 28, 250, 128, 24);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.font = '800 76px Unbounded';
  ctx.letterSpacing = '-3.5px';
  const n = String(ANGLE),
    nw = ctx.measureText(n).width;
  ctx.fillText(n, x + 50, y + 112);
  ctx.letterSpacing = '0px';
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(x + 50 + nw + 12, y + 62, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = MUTED;
  ctx.font = `600 22px ${SANS}`;
  ctx.fillText(label, x + 50, y + 142, 210);
  ctx.restore();
}

/** the four weeks of the plan: five session dots a week, filled as they go, each week's focus under it */
function weeks(ctx, d, x, y, w) {
  const colW = w / 4;
  // the three phases under the weeks they cover: week 1, weeks 2-3, week 4
  const spans = [
    [d.plan.phases[0], 0.5, 1],
    [d.plan.phases[1], 2, 2],
    [d.plan.phases[2], 3.5, 1],
  ];
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.06)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = SURFACE;
  rr(ctx, x - 36, y - 40, w + 72, 330, 36);
  ctx.fill();
  ctx.restore();
  // the progress line across the weeks
  ctx.strokeStyle = TRACK;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + colW / 2, y + 40);
  ctx.lineTo(x + w - colW / 2, y + 40);
  ctx.stroke();
  ctx.strokeStyle = ACCENT;
  ctx.beginPath();
  ctx.moveTo(x + colW / 2, y + 40);
  ctx.lineTo(x + colW * 2.5, y + 40);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const cx = x + colW * i + colW / 2;
    const done = i < 2,
      now = i === 2;
    ctx.beginPath();
    ctx.arc(cx, y + 40, 22, 0, Math.PI * 2);
    ctx.fillStyle = done ? ACCENT : '#fff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = done || now ? ACCENT : TRACK;
    ctx.stroke();
    ctx.fillStyle = done ? '#fff' : now ? ACCENT : MUTED;
    ctx.font = '800 24px Unbounded';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), cx, y + 49);
    // five sessions
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.arc(cx - 40 + s * 20, y + 110, 7, 0, Math.PI * 2);
      ctx.fillStyle = done || (now && s < 2) ? ACCENT : TRACK;
      ctx.fill();
    }
    ctx.textAlign = 'left';
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#000';
  ctx.font = `600 24px ${SANS}`;
  for (const [phase, at, cols] of spans) {
    const max = colW * cols - 24;
    const words = phase.what.split(' ');
    const lines = [];
    let line = '';
    for (const wd of words) {
      const next = line ? `${line} ${wd}` : wd;
      if (ctx.measureText(next).width > max && line) {
        lines.push(line);
        line = wd;
      } else line = next;
    }
    lines.push(line);
    lines.forEach((l, j) => ctx.fillText(l, x + colW * at, y + 178 + j * 32));
  }
  ctx.textAlign = 'left';
}

// the duration guide's middle column: 6° gained a month
const PACE = {
  fr: ['6° par mois', 'mois'],
  en: ['6° a month', 'months'],
  de: ['6° im Monat', 'Monate'],
  it: ['6° al mese', 'mesi'],
  'pt-br': ['6° por mês', 'meses'],
};

/** the missing degrees and the months they take at one steady pace, as bars */
function timeline(ctx, lang, x, y, w) {
  const [pace, unit] = PACE[lang];
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.06)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = SURFACE;
  rr(ctx, x, y, w, 520, 36);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = MUTED;
  ctx.font = `600 28px ${SANS}`;
  ctx.fillText(pace, x + 56, y + 76);
  [
    [10, 10 / 6, '2'],
    [30, 5, '5'],
    [50, 50 / 6, '8-9'],
  ].forEach(([deg, months, label], i) => {
    const by = y + 124 + i * 122,
      full = w - 460,
      bw = (full * months) / (50 / 6);
    ctx.fillStyle = '#000';
    ctx.font = '800 52px Unbounded';
    ctx.fillText(`${deg}°`, x + 56, by + 62);
    ctx.fillStyle = ACCENT;
    rr(ctx, x + 230, by + 8, bw, 72, 24);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.font = `600 32px ${SANS}`;
    ctx.fillText(`${label} ${unit}`, x + 230 + bw + 22, by + 55);
  });
}

/** three figures side by side, then a session in progress */
async function threeMoves(ctx, lang, moves) {
  const size = 300;
  for (let i = 0; i < 3; i++) await figureTile(ctx, moves[i][0], moves[i][1], 90 + i * (size + 36), 214, size, moves[i][2]);
  phone(ctx, await screen(lang, 'session'), 1180, 50, 720);
}

const compose = {
  async 'how-to'(ctx, lang, d) {
    // three moves of the guide, picked for poses that read at a glance (the held moment, the stretched muscle glowing)
    const moves = [
      ['lowLunge_A', d.exercises.lowLunge_A, 0.45],
      ['horseStance_A', d.exercises.horseStance_A, 0.3],
      ['supportedSplit_front_handsNear', SUPPORTED[lang], 0.45],
    ];
    const size = 300;
    for (let i = 0; i < 3; i++) await figureTile(ctx, moves[i][0], moves[i][1], 90 + i * (size + 36), 214, size, moves[i][2]);
    phone(ctx, await screen(lang, 'session'), 1180, 50, 720);
  },
  async 'thirty-days'(ctx, lang, d) {
    weeks(ctx, d, 130, 290, 860);
    phone(ctx, await screen(lang, 'home'), 1180, 50, 720);
  },
  async duration(ctx, lang) {
    timeline(ctx, lang, 90, 160, 1000);
    phone(ctx, await screen(lang, 'home'), 1180, 50, 720);
  },
  async middle(ctx, lang, d) {
    await threeMoves(ctx, lang, [
      ['frog_A', d.exercises.frog_A, 0.45],
      ['horseStance_A', d.exercises.horseStance_A, 0.3],
      ['supportedSplit_middle_handsNear', SUPPORTED[lang], 0.2],
    ]);
  },
  async front(ctx, lang, d) {
    await threeMoves(ctx, lang, [
      ['lowLunge_A', d.exercises.lowLunge_A, 0.45],
      ['halfSplit_A', d.exercises.halfSplit_A, 0.45],
      ['supportedSplit_front_handsNear', SUPPORTED[lang], 0.2],
    ]);
  },
  async measure(ctx, lang, d) {
    measuredPhoto(ctx, 80, 130, 1000, 580, d.goals.front.name);
    phone(ctx, await screen(lang, 'measure'), 1180, 50, 720);
  },
};

const only = process.argv.slice(2);
for (const [lang, d] of Object.entries(dicts)) {
  await mkdir(here(`../src/assets/guides/${lang}/`), { recursive: true });
  await mkdir(here('../public/og/guides/'), { recursive: true });
  for (const [id, draw] of Object.entries(compose)) {
    if (only.length && !only.includes(id)) continue;
    const c = createCanvas(W, H),
      ctx = c.getContext('2d');
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);
    // a soft orange halo behind the phone ties the pieces together
    const g = ctx.createRadialGradient(1340, 420, 40, 1340, 420, 520);
    g.addColorStop(0, 'rgba(255,161,94,.28)');
    g.addColorStop(1, 'rgba(255,161,94,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    await draw(ctx, lang, d);
    await writeFile(here(`../src/assets/guides/${lang}/${id}.jpg`), await c.encode('jpeg', 88));
    const og = createCanvas(1200, 630);
    og.getContext('2d').drawImage(c, 0, 0, 1200, 630);
    await writeFile(here(`../public/og/guides/${lang}-${id}.jpg`), await og.encode('jpeg', 85));
    console.log('art', lang, id);
  }
}
