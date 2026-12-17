/**
 * A baked chibi animation (scripts/bake-motion.mjs → assets/motion/*.bin): the header, then one record per frame.
 * Read once into typed arrays; `frameAt` interpolates the skeleton between the two nearest frames.
 */

export type MotionHeader = {
  v: number;
  exercise: string;
  /** the clip works the right leg (or the right foot is in front); the app's convention, mirrored for the left */
  rightLeg?: boolean;
  fps: number;
  dur: number;
  frames: number;
  joints: number;
  yaw: number;
  pitch: number;
  view: { ox: number; oy: number; scale: number; ol: number; w: number; h: number };
  /** the figure's extent over the whole clip, in the bake's pixels */
  bbox: [number, number, number, number];
  groups: string[];
  tension: { m: string; S: string }[];
  maxSplits: number;
  wall: { x0: number; x1: number; z: number; h: number } | null;
  /** a limb laid across the body keeps its outline closer to its joint (the group's root circle is scaled) */
  rootK?: Record<string, number> | null;
  /** an arm swung across the chest takes the round of the shoulder with it: the cap's radius, by arm */
  shoulderCap?: Record<string, number> | null;
  /** how many motion arrows each frame carries, and the points of each (in the bake's pixels) */
  cues?: number;
  cuePts?: number;
};

/** a motion arrow: its opacity and its path, tail to tip, in the bake's pixels */
export type Cue = { a: number; pts: number[][] };

export type Frame = {
  p: number[][];
  W: number[][];
  breath: number;
  tension: number[];
  order: number[];
  splits: number[][];
  cues: Cue[];
};

export type Motion = { header: MotionHeader; shorts: Int16Array; floats: Float32Array; rec: number; sOff: number[] };

const P_Q = 50, W_Q = 30000;
const cueFloats = (h: MotionHeader) => (h.cues ?? 0) * (1 + 2 * (h.cuePts ?? 0));

export function parseMotion(bytes: Uint8Array): Motion {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const magic = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  if (magic !== 'CHB1') throw new Error('not a chibi motion file');
  const hl = dv.getUint32(4, true);
  let json = '';
  for (let i = 0; i < hl; i++) json += String.fromCharCode(bytes[8 + i]);
  const header = JSON.parse(json) as MotionHeader // ASCII: the bake writes no accents in it;
  const nj = header.joints, nt = header.tension.length;
  const shorts = nj * 12, floats = 1 + nt + 6 + 1 + header.maxSplits * 7 + cueFloats(header), rec = shorts * 2 + floats * 4;
  const start = 8 + hl;
  // copied so the arrays are aligned whatever the file's offset
  const body = bytes.slice(start, start + rec * header.frames);
  const S = new Int16Array(header.frames * shorts), F = new Float32Array(header.frames * floats);
  const bv = new DataView(body.buffer);
  for (let f = 0; f < header.frames; f++) {
    const o = f * rec;
    for (let k = 0; k < shorts; k++) S[f * shorts + k] = bv.getInt16(o + k * 2, true);
    for (let k = 0; k < floats; k++) F[f * floats + k] = bv.getFloat32(o + shorts * 2 + k * 4, true);
  }
  return { header, shorts: S, floats: F, rec, sOff: [shorts, floats] };
}

/** the pose at time t (seconds, looping): the skeleton blended between frames, order and splits from the nearest */
export function frameAt(m: Motion, t: number): Frame {
  const h = m.header, n = h.frames, [ns, nf] = m.sOff, nj = h.joints, nt = h.tension.length;
  const x = (((t * h.fps) % n) + n) % n, i0 = Math.floor(x), i1 = (i0 + 1) % n, u = x - i0;
  const s0 = i0 * ns, s1 = i1 * ns, S = m.shorts;
  const lerp = (k: number) => S[s0 + k] + (S[s1 + k] - S[s0 + k]) * u;
  const p: number[][] = [], W: number[][] = [];
  for (let j = 0; j < nj; j++) p.push([lerp(j * 3) / P_Q, lerp(j * 3 + 1) / P_Q, lerp(j * 3 + 2) / P_Q]);
  for (let j = 0; j < nj; j++) {
    const b = nj * 3 + j * 9, mm: number[] = [];
    for (let k = 0; k < 9; k++) mm.push(lerp(b + k) / W_Q);
    W.push(mm);
  }
  const F = m.floats, f0 = i0 * nf, f1 = i1 * nf, fl = (k: number) => F[f0 + k] + (F[f1 + k] - F[f0 + k]) * u;
  const near = u < 0.5 ? f0 : f1;
  const tension: number[] = [];
  for (let k = 0; k < nt; k++) tension.push(fl(1 + k));
  const order: number[] = [];
  for (let k = 0; k < 6; k++) order.push(F[near + 1 + nt + k]);
  const splits: number[][] = [], ns2 = F[near + 1 + nt + 6];
  for (let s = 0; s < ns2; s++) {
    const b = near + 1 + nt + 7 + s * 7, sp: number[] = [];
    for (let k = 0; k < 7; k++) sp.push(F[b + k]);
    splits.push(sp);
  }
  // the arrows are blended like the skeleton, so they glide with the figure
  const cues: Cue[] = [], nc = h.cues ?? 0, np = h.cuePts ?? 0, c0 = 1 + nt + 7 + h.maxSplits * 7;
  for (let c = 0; c < nc; c++) {
    const b = c0 + c * (1 + 2 * np), pts: number[][] = [];
    for (let k = 0; k < np; k++) pts.push([fl(b + 1 + 2 * k), fl(b + 2 + 2 * k)]);
    cues.push({ a: fl(b), pts });
  }
  return { p, W, breath: fl(0), tension, order, splits, cues };
}

const cache = new Map<string, Promise<Motion>>();

/** fetches and parses a baked animation once per page */
export function loadMotion(url: string): Promise<Motion> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((b) => parseMotion(new Uint8Array(b)));
    cache.set(url, p);
  }
  return p;
}
