// The one person, in every pose. Everything shares a "world" space (x 0–1000)
// so overlays stay registered to the body when the camera moves.
//
// REPLACING THE ARTWORK: the standing outline comes from the meridian chart
// (src/lib/figure-outline.json, chart coordinates mapped by STANDING_XFORM).
// The seated figure is /public/art/seated.webp placed by SEATED_IMG.
// Keep the landmark numbers below in sync with any new drawing.
import { smooth } from './geom.js';

const K = 1.81;
export const STANDING_XFORM = {
  front: `matrix(${K} 0 0 ${K} ${500 - 222 * K} ${70 - 80 * K})`,
  back: `matrix(${K} 0 0 ${K} ${500 - 1059.5 * K} ${70 - 80 * K})`,
};

export const standing = {
  chakras: { crown: 58, thirdEye: 146, throat: 300, heart: 441, solar: 622, sacral: 731, root: 812 },
  axisX: 500, top: 64, feet: 1470,
  eyes: { l: [469, 163], r: [531, 163] },
};

// Faces (front). Brows and mouth morph between states; eyes swap open/closed.
export const faces = {
  calm: { browL: 'M452 146 Q468 140 485 144', browR: 'M548 146 Q532 140 515 144', mouth: 'M486 226 Q500 233 514 226' },
  tense: { browL: 'M454 150 Q470 145 488 153', browR: 'M546 150 Q530 145 512 153', mouth: 'M487 230 Q500 223 513 230' },
  smile: { browL: 'M452 144 Q468 137 485 142', browR: 'M548 144 Q532 137 515 142', mouth: 'M484 224 Q500 236 516 224' },
};

/* ---------- Seated meditation (placeholder art: /art/seated.webp) ---------- */
const S = 1.815, PAD = 40;
export const SEATED_IMG = { href: '/art/seated.webp', x: 500 - (259 + PAD) * S, y: 300 - PAD * S, w: 598 * S, h: 686 * S };
export const seated = {
  chakras: { crown: 312, thirdEye: 413, throat: 600, heart: 763, solar: 899, sacral: 1026, root: 1150 },
  axisX: 500,
  face: { eyeL: 'M455 455 Q467 462 480 455', eyeR: 'M545 455 Q533 462 520 455', mouth: 'M488 520 Q500 526 512 520' },
};

/* ---------- Profile bust, facing right (What You Say) ---------- */
export const profile = {
  outline: smooth([
    [320, 560], [338, 470], [400, 425], [436, 388], [440, 335], [428, 285], [416, 232], [418, 176], [436, 128], [470, 96], [512, 82],
    [556, 90], [586, 115], [600, 148], [604, 176], [600, 188], [604, 200], [616, 222], [628, 244], [619, 251], [606, 254], [608, 262],
  ]) + ' ' + smooth([[606, 282], [602, 292], [604, 304], [594, 316], [568, 323], [548, 326], [546, 356], [556, 386], [606, 414], [656, 446], [684, 560]]).replace('M', 'M'),
  lipTop: 'M608 262 Q611 266 606 270',
  lipBot: 'M606 274 Q611 278 606 282',
  lipBotOpen: 'M604 280 Q614 290 606 296',
  mouthGap: 'M606 270 Q600 272 606 274',
  mouthGapOpen: 'M606 270 Q596 280 604 290',
  ear: smooth([[478, 182], [466, 196], [468, 220], [482, 226]]),
  eye: 'M570 190 Q580 186 588 192 Q580 196 570 190',
  pupil: [583, 191],
  brow: { soft: 'M566 174 Q578 168 592 174', angry: 'M566 170 Q580 174 594 184' },
  mouth: [612, 272],
};

/* ---------- POV: behind the head, looking into a room (What Surrounds You) ---------- */
export const pov = {
  head: smooth([[372, 1000], [380, 880], [400, 800], [440, 752], [500, 735], [560, 752], [600, 800], [620, 880], [628, 1000]]),
  shoulders: smooth([[60, 1000], [130, 950], [270, 920], [372, 905]]) + ' ' + smooth([[628, 905], [730, 920], [870, 950], [940, 1000]]),
  ear: [smooth([[382, 860], [366, 870], [368, 900], [384, 905]]), smooth([[618, 860], [634, 870], [632, 900], [616, 905]])],
};

export const CHAKRA_ORDER = ['root', 'sacral', 'solar', 'heart', 'throat', 'thirdEye', 'crown'];
export const CHAKRA_COLORS = { root: '#FF4D4D', sacral: '#FF9A2E', solar: '#FFE04D', heart: '#5BD45B', throat: '#3EC8F0', thirdEye: '#5F7BFF', crown: '#C266E8' };

// Tree of Life: three straight pillars, aligned with the chakra axis.
const tree = (c, dx) => {
  const u = (c.heart - c.crown) / 4;
  return {
    keter: [500, c.crown], chokhmah: [500 + dx, c.crown + u], binah: [500 - dx, c.crown + u],
    chesed: [500 + dx, c.heart - u], gevurah: [500 - dx, c.heart - u], tiferet: [500, c.heart],
    netzach: [500 + dx, (c.heart + c.sacral) / 2], hod: [500 - dx, (c.heart + c.sacral) / 2],
    yesod: [500, c.sacral], malkhut: [500, c.root],
  };
};
export const sefirot = { standing: tree(standing.chakras, 98), seated: tree(seated.chakras, 108) };
export const SEFIROT_PATHS = [['keter', 'chokhmah'], ['keter', 'binah'], ['keter', 'tiferet'], ['chokhmah', 'binah'], ['chokhmah', 'chesed'], ['binah', 'gevurah'], ['chokhmah', 'tiferet'], ['binah', 'tiferet'], ['chesed', 'gevurah'], ['chesed', 'tiferet'], ['gevurah', 'tiferet'], ['chesed', 'netzach'], ['gevurah', 'hod'], ['tiferet', 'netzach'], ['tiferet', 'hod'], ['tiferet', 'yesod'], ['netzach', 'hod'], ['netzach', 'yesod'], ['hod', 'yesod'], ['yesod', 'malkhut'], ['netzach', 'malkhut'], ['hod', 'malkhut']];

// Fields per pose. Torus: spindle torus whose inner dimples sit at crown and feet.
export const fields = {
  standing: { aura: { cx: 500, cy: 770, rx: 470, ry: 830 }, torus: { cx: 500, cy: 765, R: 390, r: 800 }, merkaba: { cx: 500, cy: 765, size: 1720 }, seed: { cx: 500, cy: 500 } },
  seated: { aura: { cx: 500, cy: 860, rx: 560, ry: 600 }, torus: { cx: 500, cy: 840, R: 260, r: 560 }, merkaba: { cx: 500, cy: 850, size: 1280 }, seed: { cx: 500, cy: 800 } },
};
