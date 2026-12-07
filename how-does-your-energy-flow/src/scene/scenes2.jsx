// Scenes for Parts Two and Three: brain, voice, room, movement, meditation, breath, bowl.
import { useEffect, useRef } from 'react';
import { smooth } from '../lib/geom.js';
import { loop, reduceMotion, CREAM, Feather } from './layers.jsx';
import { BODY } from './Figure.jsx';
import { COLORS } from '../content.js';
import { Art, ART_META } from './Art.jsx';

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
      neg.forEach((p, i) => p.setAttribute('d', ring(500, 142, 170 + i * 46 + ((T * 30) % 46), 0.9, T * 5 + i)));
      pos.forEach((p, i) => p.setAttribute('d', ring(500, 142, 170 + i * 46 + ((T * 18) % 46), 0, T + i)));
    };
    draw(0);
    return loop.add(draw);
  }, []);
  return (
    <g ref={ref} id="L-thoughts">
      <g className="tw-neg" fill="none" stroke="#FF6B5E" strokeWidth="2.6" strokeLinejoin="round">{[0, 1, 2, 3].map((i) => <path key={i} strokeOpacity={0.8 - i * 0.18} />)}</g>
      <g className="tw-pos" fill="none" stroke={COLORS.practice} strokeWidth="2.6">{[0, 1, 2, 3].map((i) => <path key={i} strokeOpacity={0.8 - i * 0.18} />)}</g>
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

/* ---------- Profile (What You Say), facing right: Zing's three traced drawings ---------- */
export const profileCtl = { mood: 0, talk: 1, fast: 0 };
const MOUTH = (() => { const n = ART_META.profCalm.nose; return [n[0] + 4, n[1] + 52]; })();
export function Profile() {
  const ref = useRef();
  useEffect(() => {
    const g = ref.current, waves = g.querySelectorAll('.say-w'), reduce = reduceMotion();
    const calm = g.querySelector('.pf-calm'), talk = g.querySelector('.pf-talk'), angry = g.querySelector('.pf-angry');
    const at = (m) => { const lo = Math.max(-2, Math.min(1, Math.floor(m))), t = m - lo, A = WAVE_MOODS[lo].ring, B = WAVE_MOODS[lo + 1].ring; return { gap: A.gap + (B.gap - A.gap) * t, speed: A.speed + (B.speed - A.speed) * t, wob: A.wob + (B.wob - A.wob) * t, width: A.width + (B.width - A.width) * t, color: mixHex(WAVE_MOODS[lo].color, WAVE_MOODS[lo + 1].color, t) }; };
    const draw = (time) => {
      const T = reduce ? 0 : time / 1000, m = Math.max(-2, Math.min(2, profileCtl.mood)), talking = profileCtl.talk, P = at(m);
      // mouth: flick between the closed and speaking drawings; harsh words use the angry drawing
      const rate = m < 0 ? 9 : 5;
      const open = talking > 0.5 && Math.sin(T * rate) > 0;
      const angryOn = m < -0.5;
      angry.style.opacity = angryOn ? 1 : 0;
      talk.style.opacity = !angryOn && open ? 1 : 0;
      calm.style.opacity = !angryOn && !open ? 1 : 0;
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
  return (
    <g id="L-profile" ref={ref} className="profile" strokeLinecap="round" strokeLinejoin="round">
      <g fill="none" className="say-waves">{Array.from({ length: 6 }, (_, i) => <path key={i} className="say-w" stroke={COLORS.frequency} />)}</g>
      <Art k="profCalm" className="pf-calm" />
      <Art k="profTalk" className="pf-talk" style={{ opacity: 0 }} />
      <Art k="profAngry" className="pf-angry" style={{ opacity: 0 }} />
    </g>
  );
}

/* ---------- POV room (What Surrounds You) — world y offset 2000 ----------
   Zing's traced pieces. Door on the RIGHT wall; clutter and plant on the LEFT. */
export const roomCtl = {};
export function Room() {
  const Y = 2000;
  return (
    <g id="L-room" className="room" strokeLinecap="round" strokeLinejoin="round">
      {/* room shell */}
      <g fill="none" stroke={CREAM} strokeOpacity="0.55" strokeWidth="2">
        <rect x="240" y={180 + Y} width="520" height="380" />
        <path d={`M240 ${180 + Y} L-200 ${-200 + Y} M760 ${180 + Y} L1200 ${-200 + Y} M240 ${560 + Y} L-200 ${1000 + Y} M760 ${560 + Y} L1200 ${1000 + Y}`} />
      </g>
      {/* window (the view outside appears when the room is calm) and a straight, empty picture frame */}
      <rect x="330" y={240 + Y} width="140" height="110" fill="#0B1033" stroke={CREAM} strokeWidth="3" />
      <g className="calm-view"><Art k="roomView" line={COLORS.practice} glow={false} /></g>
      <rect x="560" y={250 + Y} width="80" height="64" fill="none" stroke={CREAM} strokeWidth="4" />
      {/* doorway on the right wall */}
      <path className="doorway" d={`M793 ${222 + Y} L900 ${160 + Y} L900 ${700 + Y} L793 ${640 + Y} Z`} fill="#05081F" stroke={CREAM} strokeOpacity="0.7" strokeWidth="2" />
      {/* clutter (left) */}
      <g className="clutter"><Art k="roomClutter" line="#FFAA3D" glow={false} /></g>
      {/* door swung open, and the angry person stepping out of the doorway */}
      <g className="door-open"><Art k="roomDoorOpen" glow={false} /></g>
      <g className="angry">
        <g className="angry-down"><Art k="roomAngryDown" line="#FF6B5E" glowColor="#FF6B5E" /></g>
        <g className="angry-up" style={{ opacity: 0 }}><Art k="roomAngryUp" line="#FF6B5E" glowColor="#FF6B5E" /></g>
      </g>
      {/* tense people (right) */}
      <g className="tense"><Art k="roomTense" line="#FF6B5E" glowColor="#FF6B5E" /></g>
      {/* calm: door closed, plant on the left */}
      <g className="door-shut" style={{ opacity: 0 }}><Art k="roomDoorShut" glow={false} /></g>
      <g className="calm">
        <Art k="roomPlant" line={COLORS.practice} glowColor={COLORS.practice} />
        <g className="soft" fill="none" stroke={COLORS.practice} strokeWidth="2.4">{[0, 1, 2].map((i) => <path key={i} d={`M${440 - i * 40} ${470 - i * 24 + Y} Q500 ${420 - i * 36 + Y} ${560 + i * 40} ${470 - i * 24 + Y}`} strokeOpacity={0.6 - i * 0.15} />)}</g>
      </g>
      {/* the viewer: back of the head */}
      <g className="pov-person"><Art k="pov" /></g>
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
