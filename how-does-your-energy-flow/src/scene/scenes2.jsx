// Scenes for Parts Two and Three: brain, voice, room, movement, meditation, breath, bowl.
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { smooth } from '../lib/geom.js';
import { loop, reduceMotion, CREAM, Feather } from './layers.jsx';
import { BODY } from './Figure.jsx';
import { COLORS } from '../content.js';
import { Art, ART, ART_META, GLOW } from './Art.jsx';

/* ---------- One wave style for the whole site ----------
   jag 0 = smooth, resonant sine; jag 1 = sharp, erratic, "ugly" spikes. */
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export function wavePath(w, h, { cycles = 3, amp = 0.35, jag = 0, phase = 0, x0 = 0, y0 = 0 } = {}) {
  const N = Math.round(40 + cycles * 10), pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, a = u * cycles * Math.PI * 2 + phase;
    const smoothV = Math.sin(a);
    const spike = (rnd(i + Math.floor(phase * 3)) - 0.5) * 2;
    const tri = (2 / Math.PI) * Math.asin(Math.sin(a * 1.7));
    const v = smoothV * (1 - jag) + (tri * 0.6 + spike * 0.7) * jag;
    pts.push([x0 + u * w, y0 + h / 2 - v * amp * h * (0.5 + 0.5 * Math.sin(u * Math.PI))]);
  }
  return jag > 0.4 ? 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : smooth(pts);
}

// Each mood has its own clearly different wave: harsh = fast, spiky, red; kind = slow, wide, smooth, teal.
export const WAVE_MOODS = {
  '-2': { jag: 1, cycles: 10, amp: 0.46, speed: 6, color: '#FF4D4D', ring: { gap: 30, speed: 110, wob: 0.34, width: 3.4 } },
  '-1': { jag: 0.55, cycles: 6.5, amp: 0.34, speed: 3.2, color: '#FFAA3D', ring: { gap: 46, speed: 70, wob: 0.16, width: 3 } },
  '0': { jag: 0, cycles: 3.2, amp: 0.3, speed: 1.4, color: COLORS.frequency, ring: { gap: 54, speed: 48, wob: 0, width: 3 } },
  '1': { jag: 0, cycles: 2.4, amp: 0.26, speed: 1.1, color: '#9BF0D8', ring: { gap: 66, speed: 38, wob: 0, width: 3.2 } },
  '2': { jag: 0, cycles: 1.4, amp: 0.4, speed: 0.7, color: '#36D6B4', ring: { gap: 84, speed: 30, wob: 0, width: 4.4 } },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixHex = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
// A self-animating wave (HTML-embeddable SVG). mood: -2..2
export function Wave({ mood = 0, w = 320, h = 70, color, className = '' }) {
  const ref = useRef();
  useEffect(() => {
    const p = ref.current, reduce = reduceMotion();
    const P = WAVE_MOODS[Math.max(-2, Math.min(2, Math.round(mood)))];
    const { jag, cycles, amp, speed } = P;
    const draw = (t) => p.setAttribute('d', wavePath(w, h, { cycles, amp, jag, phase: reduce ? 0 : (t / 1000) * speed }));
    draw(0);
    const gate = (t) => { if (p.closest('.step.active')) draw(t); };
    return loop.add(gate);
  }, [mood, w, h]);
  const col = color || WAVE_MOODS[Math.max(-2, Math.min(2, Math.round(mood)))].color;
  return (
    <svg className={`wave ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path ref={ref} fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${col})` }} />
    </svg>
  );
}

/* ---------- Brain (What You Think): Zing's traced brain inside the head ---------- */
export function Brain() {
  const [bx, by, bw, bh] = ART_META.brain.box, cx = bx + bw / 2, cy = by + bh / 2;
  return (
    <g id="L-brain" className="brain">
      <defs><Feather id="brainG" color={COLORS.frequency} inner={0.6} /></defs>
      <circle className="brain-glow" cx={cx} cy={cy} r="120" fill="url(#brainG)" />
      <g className="brain-art"><Art k="brain" line="currentColor" glow={false} /></g>
      <g className="sparks" fill="currentColor">{[[-0.3, -0.2], [0.28, -0.26], [-0.18, 0.24], [0.22, 0.22], [0, 0]].map(([x, y], i) => <circle key={i} className="spark" cx={cx + x * bw} cy={cy + y * bh} r="3.5" style={{ animationDelay: `${i * 0.37}s` }} />)}</g>
    </g>
  );
}

// Thought waves radiating from the head: jagged (neg) or smooth (pos)
export function ThoughtWaves() {
  const ref = useRef();
  useEffect(() => {
    const g = ref.current, neg = g.querySelectorAll('.tw-neg path'), pos = g.querySelectorAll('.tw-pos path'), reduce = reduceMotion();
    const draw = (t) => {
      const T = reduce ? 0 : t / 1000;
      neg.forEach((p, i) => p.setAttribute('d', ring(500, 160, 118 + i * 26 + ((T * 30) % 26), 0.9, T * 5 + i)));
      pos.forEach((p, i) => p.setAttribute('d', ring(500, 160, 118 + i * 26 + ((T * 18) % 26), 0, T + i)));
    };
    draw(0);
    return loop.add(draw);
  }, []);
  return (
    <g ref={ref} id="L-thoughts">
      <g className="tw-neg" fill="none" stroke="#FF6B5E" strokeWidth="2" strokeLinejoin="round">{[0, 1, 2, 3].map((i) => <path key={i} strokeOpacity={0.8 - i * 0.18} />)}</g>
      <g className="tw-pos" fill="none" stroke={COLORS.practice} strokeWidth="2">{[0, 1, 2, 3].map((i) => <path key={i} strokeOpacity={0.8 - i * 0.18} />)}</g>
    </g>
  );
}
function ring(cx, cy, r, jag, ph) {
  const N = 90, pts = [];
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI * 0.95 + (i / N) * Math.PI * 0.9;
    const k = jag ? 1 + (Math.sin(i * 1.9 + ph) * 0.5 + (rnd(i + Math.floor(ph * 2)) - 0.5)) * 0.09 * jag : 1 + Math.sin(i * 0.35 + ph) * 0.018;
    pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.85]);
  }
  return jag ? 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : smooth(pts);
}

/* ---------- Profile (What You Say), facing right ----------
   Redrawn as one smooth outline traced from the ChatGPT profile, so the mouth is real geometry:
   the lower lip, chin and jaw swing open around the jaw hinge and the lips part at the mouth corner.
   Harsh words: the brow tilts down into a frown and the mouth opens wider and faster. */
export const profileCtl = { mood: 0, talk: 1, fast: 0 };
const PD = ART.profDraw, PTS = PD.pts;
// the point where the lips meet at the front, and where the mouth corner sits inside the face
const STOMION = PTS.reduce((best, p, i) => (p[1] > 372 && p[1] < 382 && p[0] > 760 && (best < 0 || Math.abs(p[1] - 377) < Math.abs(PTS[best][1] - 377)) ? i : best), -1);
const CORNER = [751, 380.5], HINGE = [652, 332], MOUTH = [790, 380];
const sstep = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
function curveD(P) {
  const f = (v) => v.toFixed(1);
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
// rotate the lower face open by `ang`; the effect fades out down the front of the neck
function openFace(ang) {
  const [hx, hy] = HINGE, c = Math.cos(ang), s = Math.sin(ang);
  const lower = PTS.slice(STOMION).map(([x, y], k) => {
    const w = (1 - sstep((y - 425) / 45)) * sstep((x - 640) / 50) * (k === 0 ? 1 : 1);
    const a = ang * w, dx = x - hx, dy = y - hy;
    return [hx + dx * Math.cos(a) - dy * Math.sin(a), hy + dx * Math.sin(a) + dy * Math.cos(a)];
  });
  void c; void s;
  return lower;
}
export function Profile() {
  const ref = useRef();
  useEffect(() => {
    const g = ref.current, waves = g.querySelectorAll('.say-w'), reduce = reduceMotion();
    const line = g.querySelector('.pd-line'), glow = g.querySelector('.pd-glow'), fill = g.querySelector('.pd-fill'), brow = g.querySelector('.pd-brow');
    const upper = PTS.slice(0, STOMION);
    let browT = 0;
    const at = (m) => { const lo = Math.max(-2, Math.min(1, Math.floor(m))), t = m - lo, A = WAVE_MOODS[lo].ring, B = WAVE_MOODS[lo + 1].ring; return { gap: A.gap + (B.gap - A.gap) * t, speed: A.speed + (B.speed - A.speed) * t, wob: A.wob + (B.wob - A.wob) * t, width: A.width + (B.width - A.width) * t, color: mixHex(WAVE_MOODS[lo].color, WAVE_MOODS[lo + 1].color, t) }; };
    const draw = (time) => {
      const T = reduce ? 0 : time / 1000, m = Math.max(-2, Math.min(2, profileCtl.mood)), talking = profileCtl.talk, P = at(m);
      const harsh = Math.max(0, Math.min(1, -m / 1.5));
      // speech rhythm: overlapping beats; harsh words are faster and open wider
      const rate = 1 + harsh * 0.6;
      const beat = Math.max(0, 0.6 * Math.sin(T * 7.5 * rate) + 0.4 * Math.sin(T * 4.3 * rate + 1));
      const open = reduce ? 0 : talking * beat;
      const ang = open * (0.11 + harsh * 0.05) + harsh * 0.03;
      const lower = openFace(ang);
      // outline: upper face → in along the upper lip to the mouth corner → back out along the lower lip → chin and neck
      const u = upper[upper.length - 1], l0 = lower[0], mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const out = [...upper, mid(u, CORNER, 0.5), mid(u, CORNER, 0.85), CORNER, mid(CORNER, l0, 0.15), mid(CORNER, l0, 0.5), ...lower];
      const d = curveD(out);
      line.setAttribute('d', d); glow.setAttribute('d', d);
      // fill: the same face with the mouth closed across the front (so the inside of the mouth stays dark), then off-screen
      fill.setAttribute('d', curveD([...upper, ...lower]) + ` L${PTS[PTS.length - 1][0]} 900 L${PTS[0][0]} 900 Z`);
      // brow: eases into a frown for harsh words
      browT += (harsh - browT) * 0.08;
      brow.setAttribute('transform', `rotate(${(browT * 14).toFixed(2)} 742 228) translate(0 ${(browT * 5).toFixed(2)})`);
      waves.forEach((p, i) => {
        const span = P.gap * waves.length, r = 30 + ((T * P.speed + i * P.gap) % span), op = Math.max(0, 1 - r / (span + 20)) * talking;
        const N = 34, pts = [];
        for (let k = 0; k <= N; k++) {
          const a = -0.66 + (k / N) * 1.32;
          const rr = r * (1 + (P.wob ? (rnd(k + i * 9 + Math.floor(T * (m < -1 ? 9 : 5))) - 0.5) * P.wob : Math.sin(k * 0.45 + T * 1.5) * 0.012));
          pts.push([MOUTH[0] + Math.cos(a) * rr, MOUTH[1] + Math.sin(a) * rr]);
        }
        p.setAttribute('d', P.wob > 0.05 ? 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') : smooth(pts));
        p.setAttribute('stroke-opacity', op.toFixed(2)); p.setAttribute('stroke', P.color); p.setAttribute('stroke-width', P.width.toFixed(1));
      });
    };
    draw(0);
    const ctl = profileCtl; ctl.draw = draw;
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, []);
  const mt = (o) => `matrix(${o.m.join(' ')})`;
  return (
    <g id="L-profile" ref={ref} className="profile" strokeLinecap="round" strokeLinejoin="round">
      <defs><filter id="profGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter></defs>
      <g fill="none" className="say-waves">{Array.from({ length: 6 }, (_, i) => <path key={i} className="say-w" stroke={COLORS.frequency} />)}</g>
      <path className="pd-fill" fill={BODY} />
      <g filter="url(#profGlow)" opacity="0.45"><path className="pd-glow" fill="none" stroke="#9FB0FF" strokeWidth="6" /></g>
      <path className="pd-line" fill="none" stroke={CREAM} strokeWidth="3.6" />
      <path d={PD.feat.d} transform={mt(PD.feat)} fill={CREAM} />
      <g className="pd-brow"><path d={PD.brow.d} transform={mt(PD.brow)} fill={CREAM} /></g>
    </g>
  );
}

/* ---------- POV room (What Surrounds You) — world y offset 2000 ----------
   Built on Zing's empty-room drawing (flipped): door on the RIGHT wall, window on the back wall at left.
   Walls, floor and ceiling are outline only (the starry sky shows through). The people, clutter, door and
   curtains are filled so they hide the lines behind them. */
export const ROOM_FILL = '#0C1342';
export function Room() {
  const Y = 2000, L = (x1, y1, x2, y2) => <line x1={x1} y1={y1 + Y} x2={x2} y2={y2 + Y} />;
  return (
    <g id="L-room" className="room" strokeLinecap="round" strokeLinejoin="round">
      {/* room shell: back wall and the four corner lines running off-screen */}
      <g fill="none" stroke={CREAM} strokeOpacity="0.7" strokeWidth="2.4">
        <rect x="240" y={180 + Y} width="520" height="290" />
        {L(240, 180, 240 - 2400, 180 - 0.642 * 2400)}{L(760, 180, 760 + 2400, 180 - 0.642 * 2400)}
        {L(240, 470, 240 - 2400, 470 + 0.867 * 2400)}{L(760, 470, 760 + 2400, 470 + 0.867 * 2400)}
      </g>
      {/* window (back wall, left), from Zing's overlays: curtains shut when tense, tied back when calm */}
      <g className="calm-view"><WindowView Y={Y} /></g>
      <g className="curtains-open"><Art k="roomCurtOpen" fill="none" glow={false} /></g>
      <g className="curtains-shut"><Art k="roomCurtShut" fill={ROOM_FILL} glow={false} /></g>
      {/* the family picture: crooked when tense, straight when calm */}
      <g transform={`translate(576 ${2308 - 34}) scale(1.4) translate(-576 -2308)`}>
        <g className="pic-tilt"><Art k="roomPicTilt" fill={ROOM_FILL} glow={false} /></g>
        <g className="pic-straight"><Art k="roomPicStraight" fill={ROOM_FILL} glow={false} /></g>
      </g>
      {/* doorway on the right wall */}
      <path className="doorway" d={`M813 ${276 + Y} L894 ${236 + Y} L894 ${587 + Y} L813 ${517 + Y} Z`} fill="#050820" stroke={CREAM} strokeOpacity="0.8" strokeWidth="2.4" />
      {/* the two tense people (centre-right) */}
      <g className="tense"><Art k="roomTense" fill={ROOM_FILL} line="#FF8A7A" glowColor="#FF6B5E" /></g>
      {/* the angry person stands in the doorway, behind the open door, leaning out to shake a fist */}
      <g className="angry"><g transform={`rotate(-6 740 ${590 + Y})`}>
        <g className="angry-down"><Art k="roomAngryDown" fill={ROOM_FILL} line="#FF8A7A" glowColor="#FF6B5E" /></g>
        <g className="angry-up" style={{ opacity: 0 }}><Art k="roomAngryUp" fill={ROOM_FILL} line="#FF8A7A" glowColor="#FF6B5E" /></g>
      </g></g>
      <g className="door-open"><Art k="roomDoorOpen" fill={ROOM_FILL} glow={false} /></g>
      <g className="door-shut" style={{ opacity: 0 }}><Art k="roomDoorShut" fill={ROOM_FILL} glow={false} /></g>
      {/* clutter (left foreground) */}
      <g className="clutter"><Art k="roomClutter" fill={ROOM_FILL} line="#FFAA3D" glow={false} /></g>
      {/* calm: plant on the left, a soft settled air */}
      <g className="calm">
        <Art k="roomPlant" fill={ROOM_FILL} line={COLORS.practice} glowColor={COLORS.practice} />
      </g>
      {/* the viewer: back of the head */}
      <g className="pov-person"><Art k="pov" fill={ROOM_FILL} /></g>
    </g>
  );
}

// The view through the window when the room is calm: hills, three trees and a low sun, in the same line style.
function WindowView({ Y }) {
  const x0 = 293, x1 = 420, y0 = 2222 - 2000 + Y, y1 = 2410 - 2000 + Y;
  const tree = (x, base, h) => (
    <g key={x}>
      <path d={`M${x} ${base} L${x} ${base - h * 0.35}`} />
      <path d={`M${x} ${base - h} C${x + h * 0.42} ${base - h * 0.62} ${x + h * 0.36} ${base - h * 0.3} ${x} ${base - h * 0.32} C${x - h * 0.36} ${base - h * 0.3} ${x - h * 0.42} ${base - h * 0.62} ${x} ${base - h} Z`} fill="rgba(54,214,180,0.10)" />
    </g>
  );
  return (
    <g>
      <defs><clipPath id="winClip"><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} /></clipPath></defs>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#0E1A4A" opacity="0.65" />
      <g clipPath="url(#winClip)" fill="none" stroke={COLORS.practice} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx={x0 + 92} cy={y0 + 62} r="13" fill="rgba(255,212,59,0.18)" stroke="#FFD43B" />
        <path d={`M${x0 - 10} ${y1 - 55} Q${x0 + 40} ${y1 - 92} ${x0 + 85} ${y1 - 62} T${x1 + 10} ${y1 - 70}`} />
        <path d={`M${x0 - 10} ${y1 - 25} Q${x0 + 55} ${y1 - 55} ${x1 + 10} ${y1 - 32}`} strokeOpacity="0.7" />
        {tree(x0 + 28, y1 - 60, 56)}{tree(x0 + 52, y1 - 66, 42)}{tree(x0 + 104, y1 - 58, 50)}
      </g>
    </g>
  );
}

/* ---------- Moving meditation ribbons ---------- */
export function Ribbons({ colors }) {
  const paths = [
    smooth([[200, 1400], [340, 1100], [260, 800], [380, 520], [300, 240], [420, 40]]),
    smooth([[800, 1400], [660, 1120], [760, 820], [620, 540], [720, 260], [580, 40]]),
    smooth([[160, 900], [380, 760], [620, 820], [840, 660], [660, 420], [400, 360], [200, 220]]),
  ];
  return <g id="L-ribbons" className="ribbons">{paths.map((d, i) => <path key={i} className="ribbon" d={d} pathLength="1" stroke={colors[i]} style={{ animationDelay: `${-i * 1.3}s` }} />)}</g>;
}

/* ---------- Meditation overlays (seated) ---------- */
export function MeditateFX() {
  const D = 152;
  return (
    <g id="L-meditate">
      <defs><Feather id="medG" color={COLORS.practice} inner={0.8} /><Feather id="medW" color="#FFFFFF" inner={0.8} /></defs>
      <g className="m-spine"><line x1="500" y1={812 + D} x2="500" y2={70 + D} stroke={COLORS.practice} strokeOpacity="0.35" strokeWidth="3" strokeDasharray="2 8" /><circle className="m-dot" cx="500" cy={812 + D} r="34" fill="url(#medW)" /></g>
      <g className="m-center"><circle className="pulse" cx="500" cy={441 + D} r="90" fill="url(#medG)" /></g>
      <g className="m-mantra" fill="none" stroke={COLORS.practice} strokeWidth="2.4">{[0, 1, 2].map((i) => <ellipse key={i} className="mring" cx="500" cy={228 + D} rx="40" ry="26" style={{ animationDelay: `${-i * 1}s` }} />)}</g>
    </g>
  );
}

export function BreathFX() {
  const D = 152;
  return (
    <g id="L-breath" fill="none" stroke={COLORS.practice} strokeWidth="2.4">
      {[0, 1, 2].map((i) => <ellipse key={i} className="bring" cx="500" cy={560 + D} rx={220 + i * 90} ry={260 + i * 100} strokeOpacity={0.5 - i * 0.14} />)}
    </g>
  );
}

/* ---------- Singing bowl: Zing's traced bowl + mallet ---------- */
export function Bowl({ onStrike }) {
  const [bx, by, bw, bh] = ART_META.bowl.box, Y = by + bh * 0.12;
  return (
    <g id="L-bowl">
      <g className="bowl-waves" fill="none" stroke={COLORS.practice} strokeWidth="2.6">{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} className="bw" cx="500" cy={Y} rx="80" ry="20" opacity="0" />)}</g>
      <g className="bowl-hit" role="button" tabIndex="0" aria-label="Strike the singing bowl" onClick={onStrike} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onStrike()}>
        <Art k="bowl" />
        <rect x={bx - 20} y={by - 40} width={bw + 40} height={bh + 60} fill="transparent" />
      </g>
      <g className="mallet"><Art k="mallet" /></g>
    </g>
  );
}
