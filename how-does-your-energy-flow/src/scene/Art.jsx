// Zing's traced drawings (from her ChatGPT line art, vectorized with potrace).
// Each piece has a `line` path (the ink, filled cream) and most have a `fill` path (the body silhouette).
import data from '../lib/art.json';

export const ART = data.art;
export const ART_META = data.meta;
const CREAM = '#F4F1EA';
const BODY = '#0E1546';
const mtx = (p) => `matrix(${p.m.join(' ')})`;

export function Art({ k, id, className, fill = BODY, line = CREAM, glow = true, glowColor = '#9FB0FF', noFill = false, style }) {
  const a = ART[k];
  if (!a) return null;
  const sc = a.fill ? Math.abs(a.fill.m[0]) || 1 : 1;
  return (
    <g id={id} className={className} style={style}>
      {glow && a.fill && <path d={a.fill.d} transform={mtx(a.fill)} fill="none" stroke={glowColor} strokeOpacity="0.16" strokeWidth={12 / sc} strokeLinejoin="round" />}
      {a.fill && !noFill && <path className="art-fill" d={a.fill.d} transform={mtx(a.fill)} fill={fill} />}
      <path className="art-line" d={a.line.d} transform={mtx(a.line)} fill={line} />
    </g>
  );
}
