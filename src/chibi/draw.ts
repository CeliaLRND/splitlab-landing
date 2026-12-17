/**
 * The chibi's drawing, ported line for line from docs/character-board.html (style 1, body A): the same outline, cel
 * shading, orange tension glow and depth splits. Poses and the drawing order come baked (scripts/bake-motion.mjs),
 * so nothing here solves or sorts: it only draws one frame.
 */
type Ctx2D = CanvasRenderingContext2D;
import type { Frame, MotionHeader } from './motion';

type V3 = number[];
type V2 = number[];
type M3 = number[];

/* ---------- math ---------- */
const D2R = Math.PI / 180;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.sqrt(dot(a, a));
const norm = (a: V3) => mul(a, 1 / (len(a) || 1));
const lerp3 = (a: V3, b: V3, t: number) => add(a, mul(sub(b, a), t));
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const mv = (m: M3, v: V3): V3 => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const v2 = {
  add: (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]],
  sub: (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]],
  mul: (a: V2, k: number): V2 => [a[0] * k, a[1] * k],
  dot: (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1],
  len: (a: V2) => Math.hypot(a[0], a[1]),
};

/* ---------- the figure ---------- */
const CH = { T: 0.62, A: 0.53, L: 0.48, R: 90, sh: 1.12, hip: 1.08, waist: 0.96, leg: 1.16, arm: 1.2, dp: 1.02, nk: 1, belly: 0.3, chest: 0.12 };
const JI: Record<string, number> = {};
['root', 'spine', 'chest', 'neck', 'head'].forEach((n, i) => (JI[n] = i));
['L', 'R'].forEach((S, k) => ['sh', 'elbow', 'wrist', 'hand'].forEach((n, i) => (JI[n + S] = 5 + k * 4 + i)));
['L', 'R'].forEach((S, k) => ['hip', 'knee', 'ankle', 'heel', 'toe'].forEach((n, i) => (JI[n + S] = 13 + k * 5 + i)));

type Pose = { p: V3[]; W: M3[]; breath: number };
type Tension = { m: string; S: string; a: number };
type Part = { path: Path2D; pal: string[]; w: number; after?: () => void; noSelfLine?: boolean; ownLine?: boolean };
type Group = { name: string; parts: Part[]; root?: number; rootR?: number; selfOutline?: boolean };

const PAL = { out: '#4a3b44', body: ['#fffaf5', '#efdcd6'], strap: ['#E8692A', '#c4521b'] };
const TENSION_RGB = '232,105,42';
const TORSO_M = new Set(['back', 'belly', 'side', 'glute']);
const LIGHT = norm([-0.45, 0.78, 0.45]);
type Prof = { f: number[][]; b: number[][] };
const interp = (prof: number[][], t: number) => {
  for (let i = 1; i < prof.length; i++) {
    const [t0, w0] = prof[i - 1], [t1, w1] = prof[i];
    if (t <= t1) return w0 + ((w1 - w0) * (t - t0)) / (t1 - t0);
  }
  return prof[prof.length - 1][1];
};
const THIGH: Prof = { f: [[0, 30], [0.35, 28], [0.85, 19.5], [1, 18]], b: [[0, 32], [0.3, 30], [0.85, 19.5], [1, 18]] };
const SHIN: Prof = { f: [[0, 18], [0.15, 17.5], [0.5, 16], [1, 12]], b: [[0, 18], [0.3, 19.5], [1, 12]] };
const UARM: Prof = { f: [[0, 12.5], [0.25, 13.5], [1, 11.8]], b: [[0, 12.5], [0.25, 13.5], [1, 11.8]] };
const FARM: Prof = { f: [[0, 11.8], [0.3, 11.8], [1, 9.6]], b: [[0, 11.8], [0.3, 12.2], [1, 9.6]] };
const HAND: Prof = { f: [[0, 10], [0.5, 12.5], [1, 11.5]], b: [[0, 10], [0.5, 12.5], [1, 11.5]] };
const FOOT: Prof = { f: [[0, 13], [0.45, 13.5], [1, 12]], b: [[0, 13], [0.5, 11.5], [1, 11]] };
const NECK: Prof = { f: [[0, 20], [0.4, 17], [1, 16]], b: [[0, 20], [0.4, 17], [1, 16]] };
const TS = [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1];
const TORSO_KEYS = [[0, 44, 28, 32], [0.12, 50, 32, 40], [0.3, 49, 36, 36], [0.5, 45, 37, 31], [0.62, 46, 35, 30], [0.73, 43, 32, 28], [0.83, 36, 28, 25], [0.91, 27, 22, 20], [0.96, 21, 18, 16], [1, 17, 15, 13]];
const TORSO = Array.from({ length: 21 }, (_, k) => {
  const t = k / 20, K = TORSO_KEYS;
  let i = 0;
  while (i < K.length - 2 && K[i + 1][0] < t) i++;
  const f = (t - K[i][0]) / (K[i + 1][0] - K[i][0]), g = (j: number) => K[clamp(j, 0, K.length - 1)];
  return [t, ...[1, 2, 3].map((c) => {
    const p0 = g(i - 1)[c], p1 = g(i)[c], p2 = g(i + 1)[c], p3 = g(i + 2)[c];
    return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
  })];
});

/* ---------- camera (as the board's: the baked view) ---------- */
let ctx: Ctx2D;
let VW = 0, VH = 0;
let curTension: Tension[] = [];
const st = { yaw: 0, pitch: 6 };
const view = { scale: 1, ox: 0, oy: 0, ol: 2 };
function P(p: V3): V3 {
  const x = p[0], y = p[1], z = p[2];
  const cy = Math.cos(st.yaw * D2R), sy = Math.sin(st.yaw * D2R), cp = Math.cos(st.pitch * D2R), sp = Math.sin(st.pitch * D2R);
  const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, d = z1 * cp + y * sp;
  return [view.ox + x1 * view.scale, view.oy - y2 * view.scale, d];
}
function PD(v: V3): V3 {
  const x = v[0], y = v[1], z = v[2];
  const cy = Math.cos(st.yaw * D2R), sy = Math.sin(st.yaw * D2R), cp = Math.cos(st.pitch * D2R), sp = Math.sin(st.pitch * D2R);
  const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
  return [x1, -(y * cp - z1 * sp), z1 * cp + y * sp];
}

/* ---------- shapes ---------- */
function roundCap(c: V2, u: V2, n: V2, r: number): V2[] {
  return [1, 2, 3, 4, 5].map((k) => {
    const a = (k / 6) * Math.PI;
    return v2.add(c, v2.add(v2.mul(n, r * Math.cos(a)), v2.mul(u, r * Math.sin(a))));
  });
}
function musclePts(p1: V2, p2: V2, prof: Prof, front: V2, k: number) {
  const d = v2.sub(p2, p1);
  let L = v2.len(d);
  const u = L > 1e-3 ? v2.mul(d, 1 / L) : [0, 1];
  if (L <= 1e-3) L = 0;
  const n = [-u[1], u[0]], fl = v2.len(front), sc = view.scale;
  const s = fl > 1e-6 ? clamp(v2.dot(n, front) / fl / 0.35, -1, 1) : 0;
  const wf = (t: number) => interp(prof.f, t) * k * sc, wb = (t: number) => interp(prof.b, t) * k * sc;
  const wp = (t: number) => (wf(t) + wb(t) + s * (wf(t) - wb(t))) / 2, wm = (t: number) => (wf(t) + wb(t) - s * (wf(t) - wb(t))) / 2;
  const at = (t: number, w: number) => v2.add(v2.add(p1, v2.mul(u, L * t)), v2.mul(n, w));
  const fr = TS.map((t) => at(t, wp(t))), bk = TS.map((t) => at(t, -wm(t)));
  const r2 = (wp(1) + wm(1)) / 2, r1 = (wp(0) + wm(0)) / 2;
  const c2 = roundCap(v2.add(p2, v2.mul(n, (wp(1) - wm(1)) / 2)), u, n, r2), c1 = roundCap(v2.add(p1, v2.mul(n, (wp(0) - wm(0)) / 2)), v2.mul(u, -1), v2.mul(n, -1), r1);
  return { pts: [...fr, ...c2, ...bk.reverse(), ...c1], u, n, L, s, w: (r1 + r2) / 2 + 0.25 * (wf(0.4) + wb(0.4)) };
}
function blobPath(pts: V2[]) {
  const n = pts.length, p = new Path2D();
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    p.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  p.closePath();
  return p;
}
const polyPath = (pts: V2[]) => {
  const p = new Path2D();
  pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])));
  p.closePath();
  return p;
};
const front2 = (W: M3, v: V3 = [1, 0, 0]): V2 => {
  const d = PD(mv(W, v));
  return [d[0], d[1]];
};

/** flat cel shading: the shadow tone, then the same shape shifted towards the light on top, clipped to itself */
function cel(path: Path2D, pal: string[], w: number) {
  const ls = PD(LIGHT), k = 0.55 * w;
  ctx.save();
  ctx.fillStyle = pal[1];
  ctx.fill(path);
  ctx.clip(path);
  ctx.translate(ls[0] * k, ls[1] * k);
  ctx.fillStyle = pal[0];
  ctx.fill(path);
  ctx.restore();
}
function strokeParts(parts: Part[], w: number) {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = PAL.out;
  ctx.lineWidth = w;
  for (const p of parts) ctx.stroke(p.path);
}
function fillPart(p: Part) {
  if (p.ownLine) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = PAL.out;
    ctx.lineWidth = view.ol * 1.4;
    ctx.stroke(p.path);
  }
  cel(p.path, p.pal, p.w);
  if (p.after) p.after();
}
type Split = { a: Group; b: Group; f: { gx: number; gy: number; c: number; mx: number; my: number } };
function halfPlanePath(f: Split['f'], s: number) {
  const val = (p: V2) => s * (f.gx * (p[0] - f.mx) + f.gy * (p[1] - f.my) + f.c);
  const box = [[-20, -20], [VW + 20, -20], [VW + 20, VH + 20], [-20, VH + 20]], out: V2[] = [];
  box.forEach((p, i) => {
    const q = box[(i + 1) % 4], vp = val(p), vq = val(q);
    if (vp >= 0) out.push(p);
    if (vp >= 0 !== vq >= 0) {
      const t = vp / (vp - vq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return out.length >= 3 ? polyPath(out) : null;
}
/** one outline for the whole figure: everything is stroked first, then filled in depth order; a limb in front of the
 *  body gets a fine line of its own, faded out round its shoulder or hip */
function drawFigure(groups: Group[], splits: Split[], pose: Pose) {
  const body = groups.find((g) => g.name === 'body')!;
  strokeParts(groups.flatMap((g) => g.parts), view.ol * 2);
  groups.forEach((g, i) => {
    if (g.root !== undefined && i > groups.indexOf(body)) {
      const r = P(pose.p[g.root]), m = new Path2D();
      m.rect(-10, -10, VW + 20, VH + 20);
      m.arc(r[0], r[1], g.rootR!, 0, Math.PI * 2);
      ctx.save();
      ctx.clip(m, 'evenodd');
      strokeParts(g.parts.filter((p) => !p.noSelfLine), view.ol * 0.75);
      ctx.restore();
    }
    if (g.selfOutline) strokeParts(g.parts.filter((p) => !p.noSelfLine), view.ol * 2);
    for (const p of g.parts) fillPart(p);
    for (const sp of splits) {
      if (sp.a !== g && sp.b !== g) continue;
      const lo = sp.a === g ? sp.b : sp.a;
      if (groups.indexOf(lo) > i) continue;
      const half = halfPlanePath(sp.f, lo === sp.a ? 1 : -1);
      if (!half) continue;
      const mine = new Path2D();
      for (const p of g.parts) mine.addPath(p.path);
      ctx.save();
      ctx.clip(half);
      ctx.clip(mine);
      strokeParts(lo.parts.filter((p) => !p.noSelfLine), view.ol * 2);
      for (const p of lo.parts) fillPart(p);
      ctx.restore();
    }
  });
}
function limb(pose: Pose, a: number, b: number, prof: Prof, pal: string[], k: number, frontW: M3, frontV?: V3): Part {
  const p1 = P(pose.p[a]), p2 = P(pose.p[b]);
  const m = musclePts(p1, p2, prof, front2(frontW, frontV), k);
  return { path: blobPath(m.pts), pal, w: m.w };
}
/** a whole limb as one soft tube through its three joints, the middle corner filleted, half-circle ends */
function limbTube(pose: Pose, ids: number[], profs: Prof[], k: number, frontWs: M3[], pal: string[]): Part {
  const sc = view.scale, [A, B, C] = ids.map((j) => P(pose.p[j]));
  const l1 = len(sub(pose.p[ids[1]], pose.p[ids[0]])), l2 = len(sub(pose.p[ids[2]], pose.p[ids[1]])), sk = l1 / (l1 + l2);
  const prof = (s: number, side: 'f' | 'b') => (s < sk ? interp(profs[0][side], s / sk) : interp(profs[1][side], (s - sk) / (1 - sk))) * k * sc;
  const d1 = v2.sub(B, A), d2 = v2.sub(C, B), L1 = v2.len(d1) || 1e-3, L2 = v2.len(d2) || 1e-3;
  const u1 = v2.mul(d1, 1 / L1), u2 = v2.mul(d2, 1 / L2);
  const turn = Math.acos(clamp(v2.dot(u1, u2), -1, 1)), wj = Math.max(prof(sk, 'f'), prof(sk, 'b'));
  const dd = Math.min(wj * 1.15 * Math.tan(Math.min(turn, 2.6) / 2) + wj * 0.35, L1 * 0.48, L2 * 0.48);
  const Pa = v2.sub(B, v2.mul(u1, dd)), Pb = v2.add(B, v2.mul(u2, dd));
  const N1 = 10, NQ = 12, N2 = 10, C2: [V2, number][] = [];
  for (let i = 0; i < N1; i++) {
    const f = i / N1;
    C2.push([v2.add(A, v2.mul(v2.sub(Pa, A), f)), ((f * (L1 - dd)) / L1) * sk]);
  }
  for (let i = 0; i <= NQ; i++) {
    const f = i / NQ, q = v2.add(v2.add(v2.mul(Pa, (1 - f) * (1 - f)), v2.mul(B, 2 * f * (1 - f))), v2.mul(Pb, f * f));
    const s = f < 0.5 ? ((L1 - dd + dd * 2 * f) / L1) * sk : sk + ((dd * (2 * f - 1)) / L2) * (1 - sk);
    C2.push([q, s]);
  }
  for (let i = 1; i <= N2; i++) {
    const f = i / N2;
    C2.push([v2.add(Pb, v2.mul(v2.sub(C, Pb), f)), sk + ((dd + f * (L2 - dd)) / L2) * (1 - sk)]);
  }
  const sideOf = (W: M3, u: V2) => {
    const fr = front2(W), fl = v2.len(fr), n = [-u[1], u[0]];
    return fl > 1e-6 ? clamp(v2.dot(n, fr) / fl / 0.35, -1, 1) : 0;
  };
  const g1 = sideOf(frontWs[0], u1), g2 = sideOf(frontWs[1], u2);
  const L: V2[] = [], R: V2[] = [], NS: { p: V2; n: V2; t: V2; s: number; wp: number; wm: number }[] = [];
  C2.forEach(([p, s], i) => {
    const a = C2[Math.max(0, i - 1)][0], b = C2[Math.min(C2.length - 1, i + 1)][0];
    let t = v2.sub(b, a);
    t = v2.mul(t, 1 / (v2.len(t) || 1));
    const n = [-t[1], t[0]];
    const g = g1 + (g2 - g1) * smooth(sk - 0.08, sk + 0.08, s), wf = prof(s, 'f'), wb = prof(s, 'b');
    const wp = (wf + wb + g * (wf - wb)) / 2, wm = (wf + wb - g * (wf - wb)) / 2;
    L.push(v2.add(p, v2.mul(n, wp)));
    R.push(v2.sub(p, v2.mul(n, wm)));
    NS.push({ p, n, t, s, wp, wm });
  });
  const e = NS[NS.length - 1], b0 = NS[0];
  const capE = roundCap(v2.add(e.p, v2.mul(e.n, (e.wp - e.wm) / 2)), e.t, e.n, (e.wp + e.wm) / 2);
  const capB = roundCap(v2.add(b0.p, v2.mul(b0.n, (b0.wp - b0.wm) / 2)), v2.mul(b0.t, -1), v2.mul(b0.n, -1), (b0.wp + b0.wm) / 2);
  const path = blobPath([...L, ...capE, ...R.reverse(), ...capB]);
  const wAvg = NS.reduce((acc, x) => acc + x.wp + x.wm, 0) / NS.length / 2;
  return { path, pal, w: wAvg * 1.6 };
}

/* ---------- tension (the board's orange) ---------- */
function tensionGlow(pose: Pose, S: string, m: string, a: number) {
  const ch = CH, hip = pose.p[JI['hip' + S]], knee = pose.p[JI['knee' + S]], th = sub(knee, hip), L = len(th), u = mul(th, 1 / L);
  let f = mv(pose.W[JI['hip' + S]], [1, 0, 0]);
  f = norm(sub(f, mul(u, dot(f, u))));
  let inner = mv(pose.W[0], [0, 0, S === 'R' ? -1 : 1]);
  inner = norm(sub(inner, mul(u, dot(inner, u))));
  const G = ({
    ham: [mul(f, -1), 0.58, 0.55],
    flexor: [f, 0.42, 0.45],
    quad: [f, 0.55, 0.62],
    add: [norm(add(inner, mul(f, 0.25))), 0.42, 0.55],
    hipOut: [norm(add(mul(f, -1), mul(inner, -0.8))), 0.16, 0.4],
  } as Record<string, [V3, number, number]>)[m];
  if (!G) return () => {};
  const side = G[0], along = G[1], r = 20 * ch.leg;
  const c = add(add(hip, mul(u, L * along)), mul(side, r * 0.55));
  const pc = P(c), pa = P(add(c, mul(u, L * G[2]))), facing = clamp((P(add(c, mul(side, 10)))[2] - pc[2]) / 10, -1, 1);
  const alpha = a * (0.72 + 0.28 * Math.max(0, facing));
  const ang = Math.atan2(pa[1] - pc[1], pa[0] - pc[0]), rx = Math.max(Math.hypot(pa[0] - pc[0], pa[1] - pc[1]) * 1.1, r * 0.8 * view.scale), ry = r * 0.8 * view.scale;
  return () => {
    ctx.save();
    ctx.translate(pc[0], pc[1]);
    ctx.rotate(ang);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(${TENSION_RGB},${alpha})`);
    g.addColorStop(0.55, `rgba(${TENSION_RGB},${0.85 * alpha})`);
    g.addColorStop(1, `rgba(${TENSION_RGB},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,178,120,${0.6 * alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.42, rx * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
}
type Sec = { t: number; c: V3; tan: V3; lat: V3; fwd: V3; wd: number; df: number; db: number };
function torsoGlow(secs: Sec[], q: Tension) {
  const R = q.S === 'R' ? 1 : -1;
  const spots = ({ back: [[0.33, Math.PI - 0.55], [0.33, Math.PI + 0.55]], belly: [[0.38, 0]], side: [[0.55, (R * Math.PI) / 2]], glute: [[0.07, Math.PI - R * 0.85]] } as Record<string, number[][]>)[q.m];
  for (const [t, a] of spots || []) {
    let i = 0;
    while (i < secs.length - 2 && secs[i + 1].t < t) i++;
    const s_ = secs[i], dep = Math.cos(a) > 0 ? s_.df : s_.db;
    const p = add(add(s_.c, mul(s_.lat, s_.wd * Math.sin(a))), mul(s_.fwd, dep * Math.cos(a)));
    const n = norm(add(mul(s_.lat, Math.sin(a) / s_.wd), mul(s_.fwd, Math.cos(a) / dep)));
    const facing = clamp(0.15 + PD(n)[2] * 1.6, 0, 1), alpha = q.a * facing;
    if (alpha < 0.02) continue;
    const pc = P(p), pa = P(add(p, mul(s_.tan, 30 * CH.T))), r = (q.m === 'glute' ? 0.5 : 0.42) * s_.wd * view.scale;
    const ang = Math.atan2(pa[1] - pc[1], pa[0] - pc[0]), rx = r * 1.5, ry = r;
    ctx.save();
    ctx.translate(pc[0], pc[1]);
    ctx.rotate(ang);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(${TENSION_RGB},${alpha})`);
    g.addColorStop(0.55, `rgba(${TENSION_RGB},${0.8 * alpha})`);
    g.addColorStop(1, `rgba(${TENSION_RGB},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/* ---------- groups ---------- */
function legGroup(pose: Pose, S: string): Group {
  const i = (n: string) => JI[n + S];
  const foot = limb(pose, i('heel'), i('toe'), FOOT, PAL.body, CH.leg, pose.W[i('ankle')], [0, 1, 0]);
  const leg = limbTube(pose, [i('hip'), i('knee'), i('ankle')], [THIGH, SHIN], CH.leg, [pose.W[i('hip')], pose.W[i('knee')]], PAL.body);
  const glows = curTension.filter((q) => q.S === S && !TORSO_M.has(q.m)).map((q) => tensionGlow(pose, S, q.m, q.a));
  if (glows.length)
    leg.after = () => {
      ctx.save();
      ctx.clip(leg.path);
      glows.forEach((g) => g());
      ctx.restore();
    };
  return { parts: [foot, leg], name: 'leg' + S, root: i('hip'), rootR: 30 * CH.leg * view.scale * 1.6 };
}
function armGroup(pose: Pose, S: string): Group {
  const i = (n: string) => JI[n + S];
  const hand = limb(pose, i('wrist'), i('hand'), HAND, PAL.body, CH.arm, pose.W[i('wrist')]);
  const arm = limbTube(pose, [i('sh'), i('elbow'), i('wrist')], [UARM, FARM], CH.arm, [pose.W[i('sh')], pose.W[i('elbow')]], PAL.body);
  return { parts: [hand, arm], name: 'arm' + S, root: i('sh'), rootR: 15 * CH.arm * view.scale * 1.9 };
}
function torsoSections(pose: Pose): Sec[] {
  const ch = CH, r0 = pose.p[0], W0 = pose.W[0], W2 = pose.W[2];
  const A = add(r0, mv(W0, [0, -24 * ch.T, 0])), Cc = pose.p[2], N = pose.p[3];
  return TORSO.map(([t, Wd, Df, Db]) => {
    const c = add(add(mul(A, (1 - t) * (1 - t)), mul(Cc, 2 * (1 - t) * t)), mul(N, t * t));
    const tan = norm(add(mul(sub(Cc, A), 2 * (1 - t)), mul(sub(N, Cc), 2 * t)));
    const bl = clamp((t - 0.25) / 0.5, 0, 1), fw0 = lerp3(mv(W0, [1, 0, 0]), mv(W2, [1, 0, 0]), bl);
    const lat = norm(cross(fw0, tan)), fwd = cross(tan, lat);
    return {
      t, c, tan, lat, fwd,
      wd: Wd * (t < 0.3 ? ch.hip : t < 0.6 ? ch.waist : ch.sh),
      df: Df * ch.dp * (1 - ch.belly * Math.exp(-(((t - 0.42) / 0.13) ** 2)) + ch.chest * Math.exp(-(((t - 0.72) / 0.1) ** 2))) + (pose.breath || 0) * 9 * Math.exp(-(((t - 0.4) / 0.14) ** 2)),
      db: Db * ch.dp,
    };
  });
}
function bodyGroup(pose: Pose): Group {
  const A = add(pose.p[0], mv(pose.W[0], [0, -24 * CH.T, 0])), N = pose.p[3], sc = view.scale;
  const secs = torsoSections(pose);
  const right: V2[] = [], left: V2[] = [];
  for (const { c, tan, lat, fwd, wd, df, db } of secs) {
    const t2 = PD(tan);
    let n2: V2 = [-t2[1], t2[0]];
    const nl = v2.len(n2);
    n2 = nl > 1e-3 ? v2.mul(n2, 1 / nl) : [1, 0];
    let mx = -1e9, mn = 1e9, pmx: V2 = [0, 0], pmn: V2 = [0, 0];
    for (let k = 0; k < 24; k++) {
      const th = (k / 24) * Math.PI * 2, s = Math.sin(th);
      const pp = P(add(add(c, mul(lat, wd * Math.cos(th))), mul(fwd, (s > 0 ? df : db) * s))), pr = v2.dot(pp, n2);
      if (pr > mx) {
        mx = pr;
        pmx = pp;
      }
      if (pr < mn) {
        mn = pr;
        pmn = pp;
      }
    }
    right.push(pmx);
    left.push(pmn);
  }
  const t2 = PD(sub(N, A)), ul = v2.len(t2) || 1, u2 = [t2[0] / ul, t2[1] / ul];
  const l0 = left[0], r0 = right[0], mid = v2.mul(v2.add(l0, r0), 0.5), half = v2.mul(v2.sub(r0, l0), 0.5), drop = 20 * CH.T * sc;
  const seat = [0.8, 0.6, 0.4, 0.2].map((q) => {
    const a = Math.PI * q;
    return v2.sub(v2.add(mid, v2.mul(half, Math.cos(a))), v2.mul(u2, drop * Math.sin(a)));
  });
  const torsoPath = blobPath([...seat, ...right, ...left.slice().reverse()]);
  const torso: Part = { path: torsoPath, pal: PAL.body, w: 22 * sc };
  const tg = curTension.filter((q) => TORSO_M.has(q.m));
  if (tg.length)
    torso.after = () => {
      ctx.save();
      ctx.clip(torsoPath);
      for (const q of tg) torsoGlow(secs, q);
      ctx.restore();
    };
  return { parts: [torso], name: 'body' };
}
function headGroup(pose: Pose): Group {
  const neckM = musclePts(P(pose.p[3]), P(lerp3(pose.p[3], pose.p[4], 0.6)), NECK, front2(pose.W[3]), CH.nk);
  const neck: Part = { path: blobPath(neckM.pts), pal: PAL.body, w: neckM.w, noSelfLine: true };
  return { parts: [neck, headPart(pose)], name: 'head', selfOutline: true };
}
/** the bare head (style 1): an ellipsoid with its light sheen */
function headPart(pose: Pose): Part {
  const W = pose.W[4], sc = view.scale, Rh = CH.R, Hc = pose.p[4];
  const f = mv(W, [1, 0, 0]), u = mv(W, [0, 1, 0]), lat = mv(W, [0, 0, 1]);
  const rad = [0.94 * Rh, 0.9 * Rh, Rh], axes = [f, u, lat];
  const c = P(Hc), ax = axes.map((v, i) => {
    const d = PD(v);
    return [d[0] * rad[i] * sc, d[1] * rad[i] * sc];
  });
  const pts: V2[] = [];
  for (let k = 0; k < 36; k++) {
    const th = (k / 36) * Math.PI * 2, n = [Math.cos(th), Math.sin(th)], cs = ax.map((a) => v2.dot(a, n)), m = Math.hypot(...cs) || 1;
    pts.push(ax.reduce((acc, a, i) => v2.add(acc, v2.mul(a, cs[i] / m)), [c[0], c[1]]));
  }
  const headPath = blobPath(pts);
  const surf = (n: V3, k = 1): [V3, number] => {
    const q = norm(n), w = axes.reduce((acc, v, i) => add(acc, mul(v, q[i] * rad[i] * k)), [0, 0, 0]);
    const nw = norm(axes.reduce((acc, v, i) => add(acc, mul(v, q[i] / rad[i])), [0, 0, 0]));
    return [P(add(Hc, w)), PD(nw)[2]];
  };
  return {
    path: headPath, pal: PAL.body, w: Rh * sc * 0.9,
    after: () => {
      const [q, vis] = surf([dot(LIGHT, f) + 0.3, dot(LIGHT, u) + 0.9, dot(LIGHT, lat)], 0.8);
      if (vis > 0.2) {
        const r = Rh * sc * 0.28, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
        g.addColorStop(0, 'rgba(255,255,255,.9)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save();
        ctx.clip(headPath);
        ctx.fillStyle = g;
        ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r);
        ctx.restore();
      }
    },
  };
}
function drawWall(w: { x0: number; x1: number; z: number; h: number }, alpha: number) {
  const q = [[w.x0, 0, w.z], [w.x1, 0, w.z], [w.x1, w.h, w.z], [w.x0, w.h, w.z]].map(P);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#e4e2e6';
  ctx.strokeStyle = '#c7c7cc';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/** draws one baked frame into `c` (in the bake's own pixel space: view.w × view.h) */
/** `bare`: the figure alone, without the leg guide and the arrows (small thumbnails, where they are only noise). */
export function drawFrame(c: Ctx2D, h: MotionHeader, fr: Frame, bare = false) {
  ctx = c;
  VW = h.view.w;
  VH = h.view.h;
  st.yaw = h.yaw;
  st.pitch = h.pitch;
  Object.assign(view, { scale: h.view.scale, ox: h.view.ox, oy: h.view.oy, ol: h.view.ol });
  const pose: Pose = { p: fr.p, W: fr.W, breath: fr.breath };
  // soft contact shadow on the floor
  for (const n of ['heelL', 'toeL', 'heelR', 'toeR', 'kneeL', 'kneeR', 'handL', 'handR', 'root', 'chest', 'head']) {
    const p = pose.p[JI[n]];
    if (p[1] > 70) continue;
    const g = P([p[0], 0, p[2]]), rx = 34 * view.scale, a = 0.07 * (1 - p[1] / 70);
    ctx.fillStyle = `rgba(90,60,70,${a})`;
    ctx.beginPath();
    ctx.ellipse(g[0], g[1], rx, rx * 0.2, 0, 0, 7);
    ctx.fill();
  }
  const wallSeen = !!h.wall && Math.cos(st.yaw * D2R) > 0;
  if (h.wall && wallSeen) drawWall(h.wall, 1);
  curTension = h.tension.map((q, i) => ({ m: q.m, S: q.S, a: fr.tension[i] }));
  const raw: Record<string, Group> = { legL: legGroup(pose, 'L'), legR: legGroup(pose, 'R'), armL: armGroup(pose, 'L'), armR: armGroup(pose, 'R'), body: bodyGroup(pose), head: headGroup(pose) };
  const groups = fr.order.map((k) => raw[h.groups[k]]);
  const splits: Split[] = fr.splits.map(([a, b, gx, gy, cc, mx, my]) => ({ a: raw[h.groups[a]], b: raw[h.groups[b]], f: { gx, gy, c: cc, mx, my } }));
  // a limb laid across or along the body keeps its outline up to the joint (the usual gap round the joint would make
  // the line start in the middle of the chest)
  if (h.rootK) for (const g of groups) if (h.rootK[g.name] && g.rootR) g.rootR *= h.rootK[g.name];
  // an arm swung across the chest takes the round of the shoulder with it (a deltoid cap under the arm), so the
  // corner of the torso it has left does not poke out under the top of the arm
  if (h.shoulderCap)
    for (const g of groups) {
      const k = h.shoulderCap[g.name];
      if (!k) continue;
      const S = g.name.slice(3), c = P(lerp3(pose.p[JI['sh' + S]], pose.p[JI['elbow' + S]], 0.14)), R = k * CH.arm * view.scale, cap = new Path2D();
      cap.arc(c[0], c[1], R, 0, Math.PI * 2);
      g.parts.unshift({ path: cap, pal: PAL.body, w: R, noSelfLine: true });
    }
  drawFigure(groups, splits, pose);
  if (!bare) {
    drawLegLines(pose);
    drawCues(fr.cues);
  }
  if (h.wall && !wallSeen) drawWall(h.wall, 0.35);
}

/** the measuring guide of the app's drawings: a dark line along the legs, ankle, knee, pelvis, knee, ankle, with a
 *  white dot on each joint. The pelvis is the middle of the two hips, where the app measures the split's angle. It is
 *  a guide, not a body part: drawn over the figure, always seen. */
function drawLegLines(pose: Pose) {
  const q = (n: string) => pose.p[JI[n]], hip = mul(add(q('hipL'), q('hipR')), 0.5);
  const pts = [q('ankleL'), q('kneeL'), hip, q('kneeR'), q('ankleR')].map(P), s_ = view.scale;
  ctx.save();
  ctx.strokeStyle = '#1d1d1f';
  ctx.lineWidth = Math.max(1.6, 6.5 * s_);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.lineWidth = Math.max(1.2, 4.4 * s_);
  for (const p of pts) {
    ctx.beginPath();
    ctx.arc(p[0], p[1], Math.max(2.8, 12 * s_), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

const CUE_RGB = '232,105,42';
/** the motion arrows (baked as paths): a small orange stroke, transparent at its tail, with an open chevron at the tip */
function drawCues(cues: { a: number; pts: number[][] }[]) {
  const s_ = view.scale, lw = Math.max(1.6, 6 * s_), head = Math.max(4, 15 * s_);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const c of cues) {
    if (c.a < 0.02 || c.pts.length < 2) continue;
    const pts = c.pts, tail = pts[0], tip = pts[pts.length - 1];
    let back = pts[pts.length - 2];
    for (let i = pts.length - 2; i >= 0 && v2.len(v2.sub(tip, back)) < 0.5; i--) back = pts[i];
    if (v2.len(v2.sub(tip, tail)) < 4) continue;
    const g = ctx.createLinearGradient(tail[0], tail[1], tip[0], tip[1]);
    g.addColorStop(0, `rgba(${CUE_RGB},0)`);
    g.addColorStop(0.55, `rgba(${CUE_RGB},${0.55 * c.a})`);
    g.addColorStop(1, `rgba(${CUE_RGB},${0.95 * c.a})`);
    ctx.strokeStyle = g;
    ctx.lineWidth = lw;
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    let d = v2.sub(tip, back);
    d = v2.mul(d, 1 / (v2.len(d) || 1));
    const wing = (sgn: number) => {
      const co = Math.cos(2.6 * sgn), si = Math.sin(2.6 * sgn);
      return v2.add(tip, v2.mul([d[0] * co - d[1] * si, d[0] * si + d[1] * co], head));
    };
    ctx.strokeStyle = `rgba(${CUE_RGB},${0.95 * c.a})`;
    ctx.beginPath();
    const w1 = wing(1), w2 = wing(-1);
    ctx.moveTo(w1[0], w1[1]);
    ctx.lineTo(tip[0], tip[1]);
    ctx.lineTo(w2[0], w2[1]);
    ctx.stroke();
  }
  ctx.restore();
}
