// Zing's traced drawings (from her ChatGPT line art, vectorized with potrace).
// Each piece has a `line` path (the ink, filled cream) and most have a `fill` path (the body silhouette).
import data from '../lib/art.json';

export const ART = data.art;
export const ART_META = data.meta;
const CREAM = '#F4F1EA';
const BODY = '#0E1546';
const mtx = (p) => `matrix(${p.m.join(' ')})`;
export const GLOW = [[34, 0.018], [24, 0.03], [15, 0.045], [8, 0.07]];

export function Art({ k, id, className, fill = BODY, line = CREAM, glow = true, glowColor = '#9FB0FF', noFill = false, style }) {
  const a = ART[k];
  if (!a) return null;
  const sc = Math.abs(a.line.m[0]) || 1;
  return (
    <g id={id} className={className} style={style}>
      {glow && <g className="art-glow" fill="none" stroke={glowColor} strokeLinejoin="round">
        {/* a soft falloff: several wide, faint strokes stacked so the glow fades out instead of ending in an edge */}
        {GLOW.map(([w, o]) => <path key={w} d={a.line.d} transform={mtx(a.line)} strokeWidth={w / sc} strokeOpacity={o} />)}
      </g>}
      {a.fill && !noFill && <path className="art-fill" d={a.fill.d} transform={mtx(a.fill)} fill={fill} />}
      <path className="art-line" d={a.line.d} transform={mtx(a.line)} fill={line} />
    </g>
  );
}
