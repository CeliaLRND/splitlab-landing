// The app's sample measure (splits-tracker/src/features/onboarding/splitPhoto.ts): the photo of a front split, side on,
// its joints placed in 0-1 coordinates, and the angle worked out the way the app does (core angleFromPoints).
type P = { x: number; y: number };

export const PHOTO = { width: 1376, height: 768 };

export const POSE: Record<string, P> = {
  nose: { x: 0.618, y: 0.3 },
  neck: { x: 0.556, y: 0.362 },
  leftShoulder: { x: 0.512, y: 0.385 },
  rightShoulder: { x: 0.568, y: 0.4 },
  root: { x: 0.44, y: 0.59 },
  leftHip: { x: 0.425, y: 0.585 },
  rightHip: { x: 0.47, y: 0.605 },
  leftKnee: { x: 0.305, y: 0.65 },
  leftAnkle: { x: 0.19, y: 0.682 },
  rightKnee: { x: 0.58, y: 0.6 },
  rightAnkle: { x: 0.695, y: 0.755 },
};

export const BONES: [string, string][] = [
  ['nose', 'neck'],
  ['neck', 'leftShoulder'],
  ['neck', 'rightShoulder'],
  ['neck', 'root'],
  ['root', 'leftHip'],
  ['root', 'rightHip'],
  ['leftHip', 'rightHip'],
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
];

export const POINTS = { pelvis: { x: 0.44, y: 0.59 }, left: { x: 0.19, y: 0.682 }, right: { x: 0.695, y: 0.755 } };
/** where the measuring phone stands against the wall */
export const PHONE = { x: 0.759, y: 0.607, r: 0.034 };

export const px = (p: P) => ({ x: p.x * PHOTO.width, y: p.y * PHOTO.height });

function angleBetween(c: P, a: P, b: P) {
  const u = { x: a.x - c.x, y: a.y - c.y };
  const v = { x: b.x - c.x, y: b.y - c.y };
  const n = Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y);
  if (n === 0) return 0;
  return (Math.acos(Math.min(1, Math.max(-1, (u.x * v.x + u.y * v.y) / n))) * 180) / Math.PI;
}

export const ANGLE = Math.min(180, Math.round(angleBetween(px(POINTS.pelvis), px(POINTS.left), px(POINTS.right))));

/** the dotted arc between both legs, as the app's legArc draws it */
export function arcPath(radius: number) {
  const c = px(POINTS.pelvis),
    a = px(POINTS.left),
    b = px(POINTS.right);
  const start = Math.atan2(a.y - c.y, a.x - c.x);
  const end = Math.atan2(b.y - c.y, b.x - c.x);
  let sweep = end - start;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep < -Math.PI) sweep += 2 * Math.PI;
  const p = (t: number) => `${(c.x + radius * Math.cos(t)).toFixed(1)} ${(c.y + radius * Math.sin(t)).toFixed(1)}`;
  return `M ${p(start)} A ${radius} ${radius} 0 0 ${sweep > 0 ? 1 : 0} ${p(start + sweep)}`;
}
