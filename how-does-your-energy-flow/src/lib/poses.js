// The one person, in every pose. All coordinates share a single "world" space
// (x 0–1000, y 0–1600) so overlays stay registered when the camera moves.
// Replace these paths with traced artwork later — keep the landmark numbers in sync.
import { smooth, symmetric, mirrorX } from './geom.js';

/* ---------- Standing, arms extended (front + back share the silhouette) ---------- */
const standingRight = [
  [528, 248], [533, 288], [588, 300], [628, 318], [700, 350], [790, 406], [845, 452], [884, 480],
  [880, 494], [852, 502], [818, 482], [758, 448], [688, 414], [614, 394], [602, 470], [572, 600],
  [588, 700], [592, 820], [566, 1100], [572, 1230], [546, 1418], [578, 1458], [532, 1470],
  [519, 1420], [523, 1230], [520, 1100], [512, 860], [500, 806],
];
export const standing = {
  body: symmetric(standingRight),
  head: symmetric([[500, 92], [548, 112], [561, 160], [556, 205], [538, 236], [500, 252]]),
  ears: [smooth([[559, 158], [570, 166], [568, 190], [557, 196]]), smooth(mirrorX([[559, 158], [570, 166], [568, 190], [557, 196]]))],
  // subtle anatomy lines (front)
  detailFront: [
    smooth([[470, 330], [500, 342], [530, 330]]),
    smooth([[455, 600], [500, 612], [545, 600]]),
    smooth([[540, 1100], [545, 1110]]), smooth([[460, 1100], [455, 1110]]),
  ],
  detailBack: [
    smooth([[500, 290], [502, 420], [499, 560], [500, 700]]),
    smooth([[545, 360], [575, 395], [560, 450]]), smooth([[455, 360], [425, 395], [440, 450]]),
    smooth([[452, 760], [500, 790], [548, 760]]),
  ],
  chakras: { crown: 95, thirdEye: 160, throat: 275, heart: 450, solar: 585, sacral: 690, root: 780 },
  axisX: 500,
};

/* Faces: same number of points in each state so GSAP can morph them. */
export const faces = {
  calm: {
    browL: 'M456 150 Q472 143 489 148', browR: 'M544 150 Q528 143 511 148',
    eyeL: 'M462 172 Q474 179 487 172', eyeR: 'M538 172 Q526 179 513 172',
    mouth: 'M483 214 Q500 222 517 214', nose: 'M500 176 Q505 195 497 200',
  },
  tense: {
    browL: 'M458 156 Q474 148 492 158', browR: 'M542 156 Q526 148 508 158',
    eyeL: 'M463 171 Q475 174 487 172', eyeR: 'M537 171 Q525 174 513 172',
    mouth: 'M486 218 Q500 211 514 218', nose: 'M500 176 Q505 195 497 200',
  },
};

/* ---------- Profile (upper body, facing right) ---------- */
export const profile = {
  outline: smooth([
    [440, 520], [446, 400], [452, 330], [455, 262], [436, 210], [440, 140], [478, 98], [530, 98],
    [560, 128], [568, 162], [574, 176], [592, 200], [576, 210], [580, 222], [576, 230], [579, 238],
    [566, 256], [540, 266], [536, 300], [566, 360], [580, 440], [576, 520],
  ]),
  ear: smooth([[478, 160], [470, 172], [474, 192], [484, 196]]),
  eye: 'M546 165 Q554 170 562 166',
  brow: 'M540 150 Q552 145 565 150',
  mouth: 'M572 226 Q577 228 580 226',
  arm: smooth([[470, 330], [480, 420], [500, 500]]),
  mouthPoint: [588, 226],
};

/* ---------- Seated meditation ---------- */
const S = (x, y) => [500 + (x - 350) * 2.2, 500 + (y - 165) * 2.2];
const seatedRight = [[362, 196], [366, 214], [420, 226], [432, 252], [442, 340], [505, 450], [526, 468], [512, 482],
  [478, 456], [418, 350], [402, 270], [392, 370], [405, 405], [540, 468], [556, 494], [540, 515], [470, 522], [385, 515], [350, 506]].map(([x, y]) => S(x, y));
export const seated = {
  body: symmetric(seatedRight),
  head: symmetric([[500, 432], [546, 450], [566, 495], [560, 540], [540, 566], [500, 578]]),
  face: {
    browL: 'M458 478 Q472 471 489 476', browR: 'M542 478 Q528 471 511 476',
    eyeL: 'M463 498 Q474 505 486 498', eyeR: 'M537 498 Q526 505 514 498',
    mouth: 'M486 540 Q500 547 514 540',
  },
  detail: [smooth([[465, 690], [500, 702], [535, 690]]), smooth([[420, 1160], [500, 1185], [580, 1160]])],
  chakras: { crown: 432, thirdEye: 488, throat: 600, heart: 800, solar: 925, sacral: 1025, root: 1110 },
  axisX: 500,
  // chest / belly regions used for the breathing animation
  chest: smooth([[440, 740], [500, 720], [560, 740]]),
  belly: smooth([[450, 960], [500, 985], [550, 960]]),
};

export const CHAKRA_ORDER = ['root', 'sacral', 'solar', 'heart', 'throat', 'thirdEye', 'crown'];
export const CHAKRA_COLORS = { root: '#E2453C', sacral: '#F2802E', solar: '#F5C542', heart: '#3DBE7A', throat: '#36CFD6', thirdEye: '#5B6CFF', crown: '#A86BE8' };

export const sefirot = {
  standing: { keter: [500, 58], chokhmah: [566, 138], binah: [434, 138], chesed: [604, 360], gevurah: [396, 360], tiferet: [500, 452], netzach: [596, 640], hod: [404, 640], yesod: [500, 760], malkhut: [500, 1438] },
  seated: { keter: [500, 400], chokhmah: [570, 468], binah: [430, 468], chesed: [612, 660], gevurah: [388, 660], tiferet: [500, 800], netzach: [604, 950], hod: [396, 950], yesod: [500, 1062], malkhut: [500, 1262] },
};
export const SEFIROT_PATHS = [['keter', 'chokhmah'], ['keter', 'binah'], ['keter', 'tiferet'], ['chokhmah', 'binah'], ['chokhmah', 'chesed'], ['binah', 'gevurah'], ['chokhmah', 'tiferet'], ['binah', 'tiferet'], ['chesed', 'gevurah'], ['chesed', 'tiferet'], ['gevurah', 'tiferet'], ['chesed', 'netzach'], ['gevurah', 'hod'], ['tiferet', 'netzach'], ['tiferet', 'hod'], ['tiferet', 'yesod'], ['netzach', 'hod'], ['netzach', 'yesod'], ['hod', 'yesod'], ['yesod', 'malkhut'], ['netzach', 'malkhut'], ['hod', 'malkhut']];

// Field geometry per pose
export const fields = {
  standing: { aura: { cx: 500, cy: 760, rx: 430, ry: 790 }, torus: { cx: 500, cy: 430, R: 170, r: 340 }, merkaba: { cx: 500, cy: 760, size: 1260 }, merkabaSeed: { cx: 500, cy: 470 } },
  seated: { aura: { cx: 500, cy: 860, rx: 470, ry: 520 }, torus: { cx: 500, cy: 790, R: 150, r: 330 }, merkaba: { cx: 500, cy: 830, size: 1000 }, merkabaSeed: { cx: 500, cy: 800 } },
};
