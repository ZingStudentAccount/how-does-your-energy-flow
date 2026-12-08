// Zing's traced drawings (from her ChatGPT line art, vectorized with potrace).
// Each piece has a `line` path (the ink, filled cream) and most have a `fill` path (the body silhouette).
import { useId } from 'react';
import data from '../lib/art.json';

export const ART = data.art;
export const ART_META = data.meta;
const CREAM = '#F4F1EA';
const BODY = '#0E1546';
const mtx = (p) => `matrix(${p.m.join(' ')})`;
export const GLOW = [[34, 0.018], [24, 0.03], [15, 0.045], [8, 0.07]];

// A real soft glow: the line, thickened and blurred, so it fades out smoothly (no visible rings).
export function SoftGlow({ d, transform, color, width = 4, blur = 7, opacity = 0.38, fill = true }) {
  const id = 'sg' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g className="art-glow" filter={`url(#${id})`} opacity={opacity} style={{ pointerEvents: 'none' }}>
      <defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={blur} /></filter></defs>
      <path d={d} transform={transform} fill={fill ? color : 'none'} stroke={color} strokeWidth={width} strokeLinejoin="round" />
    </g>
  );
}

export function Art({ k, id, className, fill = BODY, line = CREAM, glow = true, glowColor = '#9FB0FF', noFill = false, style }) {
  const a = ART[k];
  if (!a) return null;
  const sc = Math.abs(a.line.m[0]) || 1;
  return (
    <g id={id} className={className} style={style}>
      {glow && <SoftGlow d={a.line.d} transform={mtx(a.line)} color={glowColor} width={4 / sc} />}
      {a.fill && !noFill && <path className="art-fill" d={a.fill.d} transform={mtx(a.fill)} fill={fill} />}
      <path className="art-line" d={a.line.d} transform={mtx(a.line)} fill={line} />
    </g>
  );
}
