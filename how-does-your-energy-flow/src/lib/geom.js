// Geometry helpers shared by every pose and overlay.
export const r1 = (n) => Math.round(n * 10) / 10;

// Catmull-Rom spline through points -> SVG cubic path.
export function smooth(pts, closed = false, tension = 0.5) {
  if (pts.length < 2) return '';
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${r1(p[1][0])} ${r1(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[i + 2];
    const t = tension / 3;
    const c1x = x1 + (x2 - x0) * t, c1y = y1 + (y2 - y0) * t;
    const c2x = x2 - (x3 - x1) * t, c2y = y2 - (y3 - y1) * t;
    d += ` C${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${r1(x2)} ${r1(y2)}`;
  }
  return closed ? d + 'Z' : d;
}

export const mirrorX = (pts, cx = 500) => pts.map(([x, y]) => [2 * cx - x, y]);

// Symmetric closed outline from the right half (top -> bottom centre).
export function symmetric(rightHalf, cx = 500) {
  const left = mirrorX(rightHalf.slice(0, -1), cx).reverse();
  return smooth([...rightHalf, ...left], true);
}

export function polyLen(pts) {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return l;
}
