// Stylised routes for the twelve principal meridians on the standing figure.
// Drawn on both sides of the body. `view` says which side of the person it is
// traced on: front, back, or both (side channels). Replace points to match
// a supplied reference chart; keep ids stable.
import { smooth, mirrorX } from './geom.js';

const S = [615, 355], W = [848, 468];
const n = [-0.545, 0.838];
// point along right arm: t 0 shoulder -> 1 wrist, f 0 top edge -> 1 under edge
const A = (t, f) => {
  const x = S[0] + t * (W[0] - S[0]), y = S[1] + t * (W[1] - S[1]);
  const h = 36 - 20 * t, k = (2 * f - 1) * h;
  return [x + k * n[0], y + k * n[1]];
};

const routes = {
  lung: { view: 'front', pts: [[585, 336], [606, 330], A(0.08, 0.15), A(0.4, 0.12), A(0.75, 0.12), A(1, 0.15), [875, 474]] },
  largeIntestine: { view: 'front', pts: [[888, 484], A(1, 0.3), A(0.6, 0.22), A(0.2, 0.12), [625, 314], [562, 286], [536, 252], [517, 206]] },
  stomach: { view: 'front', pts: [[522, 182], [523, 215], [531, 246], [539, 292], [550, 334], [554, 420], [548, 520], [541, 600], [549, 700], [558, 800], [560, 900], [552, 1100], [550, 1250], [545, 1420], [540, 1462]] },
  spleen: { view: 'front', pts: [[515, 1462], [520, 1418], [527, 1250], [528, 1100], [523, 950], [531, 820], [561, 720], [581, 620], [593, 500], [598, 402]] },
  heart: { view: 'front', pts: [[612, 393], A(0.1, 0.9), A(0.5, 0.88), A(1, 0.85), [872, 502]] },
  smallIntestine: { view: 'back', pts: [[872, 502], A(1, 0.95), A(0.5, 0.93), A(0.06, 0.86), [598, 372], [574, 350], [590, 330], [560, 302], [541, 270], [548, 212], [556, 176]] },
  bladder: { view: 'back', pts: [[512, 96], [515, 150], [518, 232], [522, 300], [525, 450], [525, 600], [528, 720], [541, 800], [549, 900], [546, 1100], [551, 1250], [561, 1420], [578, 1462]] },
  kidney: { view: 'front', pts: [[525, 1466], [518, 1420], [512, 1250], [512, 1100], [506, 930], [512, 820], [514, 700], [516, 560], [520, 430], [522, 330]] },
  pericardium: { view: 'front', pts: [[566, 410], [600, 400], A(0.15, 0.55), A(0.5, 0.5), A(1, 0.5), [890, 490]] },
  tripleEnergizer: { view: 'back', pts: [[884, 497], A(1, 0.62), A(0.6, 0.5), A(0.2, 0.42), [626, 318], [576, 290], [553, 240], [566, 192], [563, 160], [552, 140]] },
  gallbladder: { view: 'both', pts: [[548, 170], [561, 140], [553, 112], [566, 150], [569, 200], [561, 240], [566, 290], [601, 332], [606, 420], [602, 520], [588, 640], [592, 740], [596, 850], [582, 1000], [568, 1100], [575, 1250], [572, 1420], [575, 1462]] },
  liver: { view: 'front', pts: [[510, 1460], [516, 1400], [520, 1250], [516, 1100], [510, 950], [512, 830], [540, 760], [565, 640], [576, 560]] },
};

export const MERIDIAN_ORDER = ['lung', 'largeIntestine', 'stomach', 'spleen', 'heart', 'smallIntestine', 'bladder', 'kidney', 'pericardium', 'tripleEnergizer', 'gallbladder', 'liver'];
export const MERIDIAN_COLOR = '#FF6B5E';
// Colors follow the supplied meridian reference chart (lightened for contrast on navy).
export const MERIDIAN_COLORS = { lung: '#D9DEE8', largeIntestine: '#AEB6C6', stomach: '#E0A84A', spleen: '#F2C15E', heart: '#FF5A6E', smallIntestine: '#FF8C8C', bladder: '#6FD3F5', kidney: '#5B9BFF', pericardium: '#FF9ED1', tripleEnergizer: '#FF6FB0', gallbladder: '#3DBE7A', liver: '#9BE36B' };

export const meridians = Object.fromEntries(Object.entries(routes).map(([id, r]) => [id, {
  view: r.view,
  right: smooth(r.pts),
  left: smooth(mirrorX(r.pts)),
}]));

// Simplified network for the seated pose (final synthesis)
const SS = (pts) => pts.map(([x, y]) => [500 + (x - 350) * 2.2, 500 + (y - 165) * 2.2]);
const seatedLines = [
  [[412, 240], [500, 458]], [[400, 258], [486, 462]], [[372, 240], [378, 400]], [[400, 420], [536, 486]], [[396, 436], [520, 506]], [[365, 230], [368, 330], [365, 440]],
];
export const seatedMeridians = seatedLines.flatMap((l) => [smooth(SS(l)), smooth(mirrorX(SS(l)))]);
