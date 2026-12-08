import { useEffect, useMemo, useRef } from 'react';
import { POSES, shapesFor, LANDMARKS } from '../lib/figure.js';
import { Art, GLOW } from './Art.jsx';
import FRAMES from '../lib/move-frames.json';

export const CREAM = '#F4F1EA';
export const BODY = '#0E1546';

const Shape = ({ s }) => {
  if (s[0] === 'c') return <circle cx={s[1]} cy={s[2]} r={s[3]} />;
  if (s[0] === 'e') return <ellipse cx={s[1]} cy={s[2]} rx={s[3]} ry={s[4]} />;
  return <path d={s[1]} />;
};

// Write a pose straight into existing DOM nodes (for tweening without React).
export function applyPose(group, pose) {
  const sh = shapesFor(pose), kids = group.children;
  for (let i = 0; i < sh.length && i < kids.length; i++) {
    const s = sh[i], el = kids[i];
    if (s[0] === 'c') { el.setAttribute('cx', s[1]); el.setAttribute('cy', s[2]); el.setAttribute('r', s[3]); }
    else if (s[0] === 'e') { el.setAttribute('cx', s[1]); el.setAttribute('cy', s[2]); el.setAttribute('rx', s[3]); el.setAttribute('ry', s[4]); }
    else el.setAttribute('d', s[1]);
  }
}

// The glowing outline person. `face`: draws simple features (front view only).
export default function Figure({ id, pose = 'stand', face = 'calm', fill = BODY, glow = true }) {
  const p = typeof pose === 'string' ? POSES[pose] : pose;
  const shapes = useMemo(() => shapesFor(p), [p]);
  const sid = `${id}-shape`;
  const lm = LANDMARKS[pose === 'seated' ? 'seated' : 'stand'];
  // Zing's traced drawings replace the old rig wherever there is one
  const artKey = pose === 'seated' ? 'seated' : pose === 'stand' ? (/back/.test(id) ? 'standBack' : 'standFront') : null;
  if (artKey) return (
    <g id={id} className="figure">
      <Art k={artKey} glow={glow} noFill />
      {face && <Face id={id} lm={lm} mood={face} />}
    </g>
  );
  return (
    <g id={id} className="figure">
      <defs><g id={sid}>{shapes.map((s, i) => <Shape key={i} s={s} />)}</g></defs>
      {glow && GLOW.map(([w, o]) => <use key={w} href={`#${sid}`} fill="none" stroke="#9FB0FF" strokeOpacity={o} strokeWidth={w + 4} />)}
      <use href={`#${sid}`} fill="none" stroke={CREAM} strokeWidth="3.6" />
      <use href={`#${sid}`} fill={fill} stroke="none" />
      {face && <Face id={id} lm={lm} mood={face} />}
    </g>
  );
}

export const MOODS = {
  calm: { brow: 0, mouth: 4, eyes: 'closed' },
  open: { brow: 0, mouth: 5, eyes: 'open' },
  tense: { brow: 6, mouth: -5, eyes: 'open' },
  smile: { brow: -2, mouth: 9, eyes: 'open' },
};

export function Face({ id, lm, mood = 'calm' }) {
  // Real-face proportions on this head: brows just above the eyes, eyes near the middle,
  // mouth about three quarters of the way down to the chin.
  const m = MOODS[mood] || MOODS.calm, [[lx, ly], [rx, ry]] = [lm.eyes.l, lm.eyes.r], my = ly + 70, cx = (lx + rx) / 2;
  return (
    <g className="face" id={`${id}-face`} fill="none" stroke={CREAM} strokeWidth="2.6" strokeLinecap="round">
      <path className="brow" d={`M${lx - 18} ${ly - 18 + m.brow} Q${lx} ${ly - 26} ${lx + 16} ${ly - 20 - m.brow}`} />
      <path className="brow" d={`M${rx + 18} ${ry - 18 + m.brow} Q${rx} ${ry - 26} ${rx - 16} ${ry - 20 - m.brow}`} />
      {[[lx, ly, 'l'], [rx, ry, 'r']].map(([x, y, k]) => (
        <g key={k} className="eye" data-cx={x} data-cy={y}>
          <g className="eye-open" opacity={m.eyes === 'open' ? 1 : 0}>
            <path d={`M${x - 13} ${y} Q${x} ${y - 10} ${x + 13} ${y} Q${x} ${y + 9} ${x - 13} ${y} Z`} fill="#0B1033" strokeWidth="2.2" />
            <circle className="pupil" cx={x} cy={y} r="4.6" fill={CREAM} stroke="none" />
          </g>
          <path className="eye-closed" d={`M${x - 12} ${y} Q${x} ${y + 8} ${x + 12} ${y}`} opacity={m.eyes === 'open' ? 0 : 1} />
        </g>
      ))}
      <path className="mouth" d={`M${cx - 14} ${my} Q${cx} ${my + m.mouth} ${cx + 14} ${my}`} />
    </g>
  );
}

// A figure whose pose is driven from outside: ref.current.set(poseObject)
export function RigFigure({ id, pose = 'stand', rigRef, face = false }) {
  const g = useRef();
  useEffect(() => { if (rigRef) rigRef.current = { set: (p) => applyPose(g.current, p) }; }, [rigRef]);
  const shapes = shapesFor(POSES[pose]);
  const sid = `${id}-shape`;
  return (
    <g id={id} className="figure">
      <defs><g id={sid} ref={g}>{shapes.map((s, i) => <Shape key={i} s={s} />)}</g></defs>
      {GLOW.map(([w, o]) => <use key={w} href={`#${sid}`} fill="none" stroke="#9FB0FF" strokeOpacity={o} strokeWidth={w + 4} />)}
      <use href={`#${sid}`} fill="none" stroke={CREAM} strokeWidth="4.2" />
      <use href={`#${sid}`} fill={BODY} stroke="none" />
      {face && <Face id={id} lm={LANDMARKS.stand} mood="calm" />}
    </g>
  );
}

// Moving meditation: Zing's four pose drawings (line only, no fill), each with its own face.
// eyes: where the eyes sit on that drawing's head (measured from the trace).
export const MOVE_POSES = [['stand', 'standFront', 500, 176], ['tree', 'poseTree', 500, 202], ['clouds', 'poseClouds', 495, 220], ['sky', 'poseSky', 500, 195]];
export function MoveFigure({ id }) {
  return (
    <g id={id} className="figure move-fig">
      {MOVE_POSES.map(([p, k, ex, ey], n) => (
        <g key={p} className={`mpose mp-${p}`} style={{ opacity: n === 0 ? 1 : 0 }}>
          <Art k={k} noFill />
          <Face id={`${id}-${p}`} lm={{ eyes: { l: [ex - 30, ey], r: [ex + 30, ey] } }} mood="calm" />
        </g>
      ))}
    </g>
  );
}

// Moving meditation overview: Zing's 41 drawings played as a flipbook (stand → tree → cloud hands → lifting the sky → stand).
// Each frame is a traced drawing; frames cross-fade for a fraction of a second so the motion reads smoothly.
export const flipCtl = { t: null, n: 0 };
export function FlipFigure({ id }) {
  return (
    <g id={id} className="figure flip-fig">
      <g className="flip-frames">
        {FRAMES.map((f, n) => <path key={n} className="mf" d={f.d} transform={`matrix(${f.m.join(' ')})`} fill={CREAM} style={{ opacity: n === 0 ? 1 : 0 }} />)}
      </g>
      <g className="flip-face"><Face id={`${id}-face`} lm={LANDMARKS.stand} mood="calm" /></g>
    </g>
  );
}
export function playFlip(root, on) {
  clearTimeout(flipCtl.t);
  const frames = root?.querySelectorAll('.mf'), face = root?.querySelector('.flip-face');
  if (!frames?.length) return;
  const show = (n) => {
    frames.forEach((el, i) => { el.style.opacity = i === n ? 1 : 0; });
    const f = FRAMES[n];
    face.setAttribute('transform', `translate(${(f.eye[0] - 500).toFixed(1)} ${(f.eye[1] - 176).toFixed(1)})`);
    face.style.opacity = f.noface ? 0 : 1;
  };
  if (!on) { flipCtl.n = 0; show(0); return; }
  const step = () => { show(flipCtl.n); const hold = FRAMES[flipCtl.n].hold; flipCtl.n = (flipCtl.n + 1) % FRAMES.length; flipCtl.t = setTimeout(step, hold * 1000); };
  step();
}
