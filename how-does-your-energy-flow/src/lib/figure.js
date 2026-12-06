// PLACEHOLDER FIGURE (gender-neutral). Zing will replace with her own drawings.
// The body is built from soft shapes (head, torso, tapered limbs). Drawing every
// shape twice — first stroked, then filled — leaves only the outer silhouette,
// so limbs merge cleanly. Poses are plain numbers, so they can be tweened.
//
// World space: x 0–1000, standing figure from y≈74 (head top) to y≈1470 (feet).
// Landmarks match the meridian chart so the channels stay on the body.
import { smooth } from './geom.js';

const mir = ([x, y, w]) => [1000 - x, y, w];
const mirChain = (c) => c.map(mir);

const TORSO_R = [[500, 316], [578, 320], [640, 336], [668, 366], [662, 420], [628, 472], [612, 540], [605, 610], [612, 680], [630, 740], [646, 792], [640, 832], [580, 852], [500, 858]];
const torso = (dy = 0, sx = 1) => {
  const r = TORSO_R.map(([x, y]) => [500 + (x - 500) * sx, y + dy]);
  const l = r.slice(1, -1).map(([x, y]) => [1000 - x, y]).reverse();
  return [...r, ...l];
};

const armL = [[342, 375, 78], [339, 480, 74], [325, 560, 66], [305, 640, 62], [283, 720, 50], [273, 765, 42]];
const legL = [[424, 822, 150], [421, 950, 120], [424, 1045, 92], [416, 1170, 100], [410, 1290, 68], [410, 1372, 48]];

// hand = [wristX, wristY, tipX, tipY, width, thumbX, thumbY]
const handL = [272, 778, 214, 846, 54, 290, 850];
const footL = [408, 1392, 384, 1452, 58];
const mirHand = ([a, b, c, d, w, e, f]) => [1000 - a, b, 1000 - c, d, w, 1000 - e, f];
const mirFoot = ([a, b, c, d, w]) => [1000 - a, b, 1000 - c, d, w];

export const POSES = {
  stand: {
    head: [500, 178, 86, 104], neck: [[500, 262, 82], [500, 334, 100]], torso: torso(),
    arms: [armL, mirChain(armL)], legs: [legL, mirChain(legL)],
    hands: [handL, mirHand(handL)], feet: [footL, mirFoot(footL)],
  },
};

// Yoga — Tree Pose: hands pressed overhead, one foot on the inner thigh.
POSES.tree = {
  ...POSES.stand,
  arms: [[[342, 375, 78], [322, 300, 70], [330, 220, 62], [380, 150, 56], [440, 100, 48], [480, 74, 42]], mirChain([[342, 375, 78], [322, 300, 70], [330, 220, 62], [380, 150, 56], [440, 100, 48], [480, 74, 42]])],
  hands: [[484, 70, 496, -12, 46, 470, 40], mirHand([484, 70, 496, -12, 46, 470, 40])],
  legs: [legL, [[576, 822, 150], [640, 900, 120], [700, 960, 92], [650, 990, 96], [580, 1000, 66], [530, 990, 48]]],
  feet: [footL, [520, 985, 470, 950, 52]],
};
// Tai chi — Wave Hands Like Clouds: knees soft, one hand at eye level, one low.
POSES.clouds = {
  ...POSES.stand,
  arms: [[[342, 375, 78], [292, 430, 74], [280, 360, 66], [310, 300, 62], [350, 262, 50], [378, 248, 42]], [[658, 375, 78], [690, 470, 74], [700, 560, 66], [680, 630, 62], [640, 680, 50], [610, 700, 42]]],
  hands: [[380, 244, 418, 196, 52, 394, 286], [606, 704, 560, 740, 52, 600, 668]],
  legs: [[[424, 822, 150], [404, 950, 120], [380, 1050, 92], [382, 1170, 100], [378, 1290, 68], [370, 1372, 48]], [[576, 822, 150], [596, 950, 120], [620, 1050, 92], [618, 1170, 100], [622, 1290, 68], [630, 1372, 48]]],
  feet: [[368, 1392, 330, 1452, 58], [632, 1392, 670, 1452, 58]],
};
// Qigong — Lifting the Sky: arms straight up, palms pressing toward the sky.
POSES.sky = {
  ...POSES.stand,
  arms: [[[342, 375, 78], [340, 300, 72], [350, 220, 64], [372, 150, 58], [398, 80, 48], [412, 40, 42]], mirChain([[342, 375, 78], [340, 300, 72], [350, 220, 64], [372, 150, 58], [398, 80, 48], [412, 40, 42]])],
  hands: [[414, 34, 490, 20, 46, 404, 0], mirHand([414, 34, 490, 20, 46, 404, 0])],
};

// Seated (lotus), facing forward. Pelvis on the ground near y≈1010.
const D = 152;
const sArm = [[342, 375 + D, 78], [334, 480 + D, 72], [318, 600 + D, 64], [300, 720 + D, 58], [282, 860 + D, 48], [276, 900 + D, 42]];
POSES.seated = {
  head: [500, 178 + D, 86, 104], neck: [[500, 262 + D, 82], [500, 334 + D, 100]], torso: torso(D),
  arms: [sArm, mirChain(sArm)],
  legs: [[[440, 975, 150], [330, 1030, 124], [240, 1090, 100], [320, 1120, 88], [460, 1134, 74], [560, 1120, 58]], mirChain([[440, 975, 150], [330, 1030, 124], [240, 1090, 100], [320, 1120, 88], [460, 1134, 74], [560, 1120, 58]])],
  hands: [[274, 920 + D, 246, 1010 + D, 54, 300, 980 + D], mirHand([274, 920 + D, 246, 1010 + D, 54, 300, 980 + D])],
  feet: [[566, 1116, 616, 1096, 50], [434, 1116, 384, 1096, 50]],
};

export const LANDMARKS = {
  stand: { chakras: { crown: 66, thirdEye: 160, throat: 300, heart: 441, solar: 622, sacral: 731, root: 812 }, eyes: { l: [470, 176], r: [530, 176] } },
};
LANDMARKS.seated = { chakras: Object.fromEntries(Object.entries(LANDMARKS.stand.chakras).map(([k, y]) => [k, y + D])), eyes: { l: [470, 176 + D], r: [530, 176 + D] } };

/* ---------- geometry ---------- */
const f1 = (n) => Math.round(n * 10) / 10;
function chainShapes(c) {
  const out = [];
  for (let i = 0; i < c.length; i++) {
    const [x, y, w] = c[i];
    out.push(['c', x, y, w / 2]);
    if (i < c.length - 1) {
      const [x2, y2, w2] = c[i + 1], a = Math.atan2(y2 - y, x2 - x), nx = -Math.sin(a), ny = Math.cos(a);
      out.push(['p', `M${f1(x + nx * w / 2)} ${f1(y + ny * w / 2)} L${f1(x2 + nx * w2 / 2)} ${f1(y2 + ny * w2 / 2)} L${f1(x2 - nx * w2 / 2)} ${f1(y2 - ny * w2 / 2)} L${f1(x - nx * w / 2)} ${f1(y - ny * w / 2)}Z`]);
    }
  }
  return out;
}
const capsule = (x1, y1, x2, y2, w, w2 = w) => chainShapes([[x1, y1, w], [x2, y2, w2]]);

export function shapesFor(p) {
  const s = [];
  const [hx, hy, rx, ry] = p.head;
  s.push(['e', hx, hy, rx, ry]);
  s.push(...chainShapes(p.neck));
  s.push(['p', smooth(p.torso, true)]);
  for (const a of p.arms) s.push(...chainShapes(a));
  for (const l of p.legs) s.push(...chainShapes(l));
  for (const [ax, ay, bx, by, w, tx, ty] of p.hands) { s.push(...capsule(ax, ay, bx, by, w, w * 0.8)); s.push(...capsule(ax + (tx - ax) * 0.3, ay + (ty - ay) * 0.3, tx, ty, w * 0.36, w * 0.28)); }
  for (const [ax, ay, bx, by, w] of p.feet) s.push(...capsule(ax, ay, bx, by, w * 0.8, w));
  return s;
}

// Interpolate between two poses with the same structure.
export function lerpPose(a, b, t) {
  const L = (u, v) => (Array.isArray(u) ? u.map((x, i) => L(x, v[i])) : typeof u === 'object' ? Object.fromEntries(Object.keys(u).map((k) => [k, L(u[k], v[k])])) : u + (v - u) * t);
  return L(a, b);
}
