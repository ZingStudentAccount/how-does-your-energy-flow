// Scenes for Parts Two and Three: brain, voice, room, movement, meditation, breath, bowl.
import { useEffect, useRef } from 'react';
import { smooth } from '../lib/geom.js';
import { loop, reduceMotion, CREAM, Feather } from './layers.jsx';
import { BODY } from './Figure.jsx';
import { COLORS } from '../content.js';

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

// A self-animating wave (HTML-embeddable SVG). mood: -2..2
export function Wave({ mood = 0, w = 320, h = 70, color, className = '' }) {
  const ref = useRef();
  useEffect(() => {
    const p = ref.current, reduce = reduceMotion();
    const jag = mood < 0 ? Math.min(1, -mood * 0.5) : 0, cycles = mood < 0 ? 5 + -mood * 2 : mood > 0 ? 2.2 : 3.2, amp = mood < 0 ? 0.42 : mood > 0 ? 0.3 + mood * 0.04 : 0.3, speed = mood < 0 ? 4 : 1.4;
    const draw = (t) => p.setAttribute('d', wavePath(w, h, { cycles, amp, jag, phase: reduce ? 0 : (t / 1000) * speed }));
    draw(0);
    const gate = (t) => { if (p.closest('.step.active')) draw(t); };
    return loop.add(gate);
  }, [mood, w, h]);
  const col = color || (mood < 0 ? '#FF6B5E' : mood > 0 ? COLORS.practice : COLORS.frequency);
  return (
    <svg className={`wave ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path ref={ref} fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${col})` }} />
    </svg>
  );
}

/* ---------- Brain (What You Think) ---------- */
export function Brain() {
  const lobe = (s) => smooth([[500, 96], [470 + s * 0, 92], [440 - s * 0, 104], [424, 132], [428, 166], [452, 186], [490, 190], [500, 184]].map(([x, y]) => [s < 0 ? 1000 - x : x, y]));
  const gyri = ['M446 120 Q462 112 476 124 Q486 136 474 146', 'M436 150 Q456 140 470 156 Q478 170 462 176', 'M480 104 Q492 116 486 132', 'M488 150 Q496 164 488 178'];
  return (
    <g id="L-brain" className="brain">
      <defs><Feather id="brainG" color={COLORS.frequency} inner={0.6} /></defs>
      <circle className="brain-glow" cx="500" cy="142" r="140" fill="url(#brainG)" />
      <g fill="none" stroke={COLORS.frequency} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={lobe(1)} /><path d={lobe(-1)} />
        {gyri.map((d, i) => <path key={i} d={d} />)}
        {gyri.map((d, i) => <path key={'m' + i} d={d} transform="translate(1000 0) scale(-1 1)" />)}
        <path d="M500 96 V186" strokeOpacity="0.6" />
      </g>
      <g className="sparks" fill={COLORS.frequency}>{[[452, 130], [540, 120], [470, 170], [530, 168], [500, 140]].map(([x, y], i) => <circle key={i} className="spark" cx={x} cy={y} r="3.5" style={{ animationDelay: `${i * 0.37}s` }} />)}</g>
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

/* ---------- Profile (What You Say), facing right ---------- */
export const profileCtl = { mood: 0, talk: 1, fast: 0 };
const PROFILE = smooth([
  [300, 640], [318, 540], [380, 492], [422, 462], [432, 420], [424, 372], [404, 330], [392, 272], [396, 212], [420, 158], [462, 118], [516, 100], [568, 108], [606, 136], [626, 174], [632, 210], [628, 226], [636, 246], [652, 270], [664, 296], [654, 304], [640, 308],
]);
const CHIN = smooth([[638, 352], [632, 366], [612, 378], [584, 384], [560, 388], [556, 420], [566, 456], [616, 486], [680, 520], [716, 640]]);
export function Profile() {
  const ref = useRef();
  useEffect(() => {
    const g = ref.current, lip = g.querySelector('.plip'), gap = g.querySelector('.pgap'), brow = g.querySelector('.pbrow'), waves = g.querySelectorAll('.say-w'), reduce = reduceMotion();
    const draw = (t) => {
      const T = reduce ? 0 : t / 1000, m = profileCtl.mood, talk = profileCtl.talk;
      const rate = m < 0 ? 9 : 5.5, open = talk * (0.5 + 0.5 * Math.sin(T * rate)) * (m < 0 ? 16 : 11);
      lip.setAttribute('d', `M640 ${326 + open * 0.3} Q650 ${334 + open} 638 ${344 + open}`);
      gap.setAttribute('d', `M640 324 Q${634 - open * 0.4} ${330 + open * 0.6} 638 ${336 + open}`);
      const ang = Math.max(0, -m) * 5;
      brow.setAttribute('d', `M584 ${206 - ang * 0.2} Q600 ${200 + ang * 0.6} 616 ${206 + ang * 1.4}`);
      const jag = m < 0 ? Math.min(1, -m * 0.55) : 0;
      waves.forEach((p, i) => {
        const r = 40 + ((T * (m < 0 ? 70 : 45) + i * 52) % 260), op = Math.max(0, 1 - r / 300) * talk;
        const N = 30, pts = [];
        for (let k = 0; k <= N; k++) { const a = -0.62 + (k / N) * 1.24; const rr = r * (1 + (jag ? (rnd(k + i * 9 + Math.floor(T * 6)) - 0.5) * 0.22 * jag : Math.sin(k * 0.5 + T * 2) * 0.012)); pts.push([660 + Math.cos(a) * rr, 332 + Math.sin(a) * rr]); }
        p.setAttribute('d', jag ? 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') : smooth(pts));
        p.setAttribute('stroke-opacity', op.toFixed(2));
        p.setAttribute('stroke', m < 0 ? '#FF6B5E' : m > 0 ? COLORS.practice : COLORS.frequency);
      });
    };
    draw(0);
    const ctl = profileCtl; ctl.draw = draw;
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, []);
  return (
    <g id="L-profile" ref={ref} className="profile" strokeLinecap="round" strokeLinejoin="round">
      <g fill="none" strokeWidth="3" className="say-waves">{Array.from({ length: 5 }, (_, i) => <path key={i} className="say-w" stroke={COLORS.frequency} />)}</g>
      <path d={`${PROFILE} L640 308 L640 352 ${CHIN.replace('M', 'L')} L300 640 Z`} fill={BODY} stroke="none" />
      <path d={PROFILE} fill="none" stroke="#9FB0FF" strokeOpacity="0.16" strokeWidth="12" />
      <path d={CHIN} fill="none" stroke="#9FB0FF" strokeOpacity="0.16" strokeWidth="12" />
      <path d={PROFILE} fill="none" stroke={CREAM} strokeWidth="3.4" />
      <path d={CHIN} fill="none" stroke={CREAM} strokeWidth="3.4" />
      <path d="M640 308 Q646 314 640 324" fill="none" stroke={CREAM} strokeWidth="3" />
      <path className="plip" fill="none" stroke={CREAM} strokeWidth="3" />
      <path className="pgap" fill="none" stroke={CREAM} strokeWidth="2.2" opacity="0.8" />
      <path d="M638 344 Q644 350 638 352" fill="none" stroke={CREAM} strokeWidth="3" />
      <path d="M592 222 Q604 216 616 224 Q604 230 592 222 Z" fill="#0B1033" stroke={CREAM} strokeWidth="2.4" />
      <circle cx="608" cy="223" r="3" fill={CREAM} />
      <path className="pbrow" fill="none" stroke={CREAM} strokeWidth="3" />
      <path d="M484 226 Q468 240 472 266 Q478 282 492 280" fill="none" stroke={CREAM} strokeWidth="2.6" opacity="0.85" />
    </g>
  );
}

/* ---------- POV room (What Surrounds You) — world y offset 2000 ---------- */
export const roomCtl = {};
export function Room() {
  const Y = 2000;
  const person = (x, y, s, kind, cls = '') => (
    <g className={cls} transform={`translate(${x} ${y + Y}) scale(${s})`}>
      <path d="M-44 60 Q-46 -30 0 -40 Q46 -30 44 60 Z" fill={BODY} />
      <circle cx="0" cy="-74" r="28" fill={BODY} />
      {kind === 'angry'
        ? <><path d="M-16 -84 L-5 -77 M16 -84 L5 -77" /><path d="M-10 -58 Q0 -66 10 -58" /><circle cx="-8" cy="-74" r="2.4" fill={CREAM} /><circle cx="8" cy="-74" r="2.4" fill={CREAM} /></>
        : <><path d="M-13 -78 Q-8 -81 -3 -78 M13 -78 Q8 -81 3 -78" /><path d="M-10 -62 Q0 -54 10 -62" /></>}
    </g>
  );
  const rect = (x, y, w, h, extra = {}) => <rect x={x} y={y + Y} width={w} height={h} {...extra} />;
  return (
    <g id="L-room" className="room" fill="none" stroke={CREAM} strokeLinecap="round" strokeLinejoin="round">
      {/* room shell */}
      <g strokeOpacity="0.55" strokeWidth="2">
        {rect(240, 180, 520, 380)}
        <path d={`M240 ${180 + Y} L-200 ${-200 + Y} M760 ${180 + Y} L1200 ${-200 + Y} M240 ${560 + Y} L-200 ${1000 + Y} M760 ${560 + Y} L1200 ${1000 + Y}`} />
      </g>
      {/* door on the left wall */}
      <path className="door-frame" d={`M40 ${300 + Y} L150 ${370 + Y} L150 ${640 + Y} L40 ${720 + Y}`} strokeWidth="2.4" strokeOpacity="0.8" />
      <path className="door-open" d={`M150 ${370 + Y} L60 ${320 + Y} L60 ${700 + Y} L150 ${640 + Y}`} strokeWidth="2.4" />
      <path className="door-shut" d={`M40 ${300 + Y} L150 ${370 + Y} L150 ${640 + Y} L40 ${720 + Y} Z`} strokeWidth="2.4" fill={BODY} opacity="0" />
      {/* clutter (left) */}
      <g className="clutter" stroke="#FFAA3D" strokeWidth="2.4">
        {Array.from({ length: 11 }, (_, i) => rect(170 + rnd(i) * 300, 560 + rnd(i + 9) * 200, 40 + rnd(i + 2) * 60, 22 + rnd(i + 4) * 20, { transform: `rotate(${(rnd(i + 5) - 0.5) * 60} ${200 + rnd(i) * 300} ${570 + rnd(i + 9) * 200 + Y})` }))}
        {rect(280, 240, 120, 80, { transform: `rotate(-6 340 ${280 + Y})` })}
        <path className="jag" d={`M290 ${210 + Y} l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14`} stroke="#FF6B5E" />
        <path className="jag" d={`M200 ${520 + Y} l10 -12 l10 12 l10 -12 l10 12 l10 -12`} stroke="#FF6B5E" />
      </g>
      {/* tense people (right) */}
      <g className="tense" stroke="#FF6B5E" strokeWidth="2.6">
        {person(560, 470, 1, 'angry')}{person(660, 480, 0.9, 'angry')}
        <g className="angry-lean">
          {person(820, 560, 1.4, 'angry')}
          <g className="fist"><path d={`M770 ${470 + Y} L736 ${400 + Y}`} strokeWidth="14" stroke={CREAM} /><circle cx="732" cy={392 + Y} r="16" fill={BODY} stroke="#FF6B5E" /></g>
          <path className="jag" d={`M700 ${340 + Y} l10 -12 l10 12 l10 -12 l10 12 l10 -12`} />
        </g>
      </g>
      {/* calm room: window to the outdoors, plant */}
      <g className="calm" stroke={COLORS.practice} strokeWidth="2.4">
        {rect(520, 230, 190, 150)}
        <path d={`M615 ${230 + Y} V${380 + Y} M520 ${305 + Y} H710`} strokeOpacity="0.6" />
        <g stroke={COLORS.heart}><path d={`M560 ${375 + Y} q12 -60 26 0 M600 ${375 + Y} q16 -84 34 0 M650 ${375 + Y} q10 -50 22 0`} /><circle cx="680" cy={262 + Y} r="14" stroke={COLORS.solar} /></g>
        <g stroke={COLORS.heart}><path d={`M330 ${560 + Y} V${470 + Y}`} /><path d={`M330 ${520 + Y} Q300 ${500 + Y} 296 ${470 + Y} Q322 ${486 + Y} 330 ${520 + Y} M330 ${500 + Y} Q356 ${474 + Y} 364 ${450 + Y} Q340 ${470 + Y} 330 ${500 + Y}`} /><path d={`M306 ${560 + Y} H354 L346 ${600 + Y} H314 Z`} stroke={CREAM} /></g>
        <g className="soft">{[0, 1, 2].map((i) => <path key={i} d={`M${440 - i * 40} ${470 - i * 24 + Y} Q500 ${420 - i * 36 + Y} ${560 + i * 40} ${470 - i * 24 + Y}`} strokeOpacity={0.6 - i * 0.15} />)}</g>
      </g>
      {/* the viewer: back of head and shoulders */}
      <g className="pov-person">
        <path d={smooth([[60, 1000 + Y], [130, 950 + Y], [270, 915 + Y], [380, 900 + Y], [620, 900 + Y], [730, 915 + Y], [870, 950 + Y], [940, 1000 + Y]])} fill={BODY} strokeWidth="3.4" />
        <ellipse cx="500" cy={820 + Y} rx="118" ry="140" fill={BODY} strokeWidth="3.4" />
        <path d={`M384 ${800 + Y} q-18 10 -14 40 q4 20 18 22 M616 ${800 + Y} q18 10 14 40 q-4 20 -18 22`} strokeWidth="2.6" />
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

/* ---------- Singing bowl ---------- */
export function Bowl({ onStrike }) {
  const D = 152, Y = 1060 + D * 0.2;
  return (
    <g id="L-bowl">
      <g className="bowl-waves" fill="none" stroke={COLORS.practice} strokeWidth="2.6">{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} className="bw" cx="500" cy={Y} rx="80" ry="20" opacity="0" />)}</g>
      <g className="bowl-hit" role="button" tabIndex="0" aria-label="Strike the singing bowl" onClick={onStrike} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onStrike()}>
        <ellipse cx="500" cy={Y} rx="110" ry="30" fill="#0B1033" stroke={CREAM} strokeWidth="3" />
        <path d={`M390 ${Y} Q400 ${Y + 90} 500 ${Y + 96} Q600 ${Y + 90} 610 ${Y}`} fill={BODY} stroke={CREAM} strokeWidth="3" />
        <ellipse cx="500" cy={Y} rx="88" ry="20" fill="none" stroke={CREAM} strokeOpacity="0.4" strokeWidth="2" />
        <rect x="380" y={Y - 40} width="240" height="160" fill="transparent" />
      </g>
      <g className="mallet"><line x1="660" y1={Y - 80} x2="600" y2={Y - 6} stroke={CREAM} strokeWidth="9" strokeLinecap="round" /><circle cx="598" cy={Y - 4} r="12" fill={COLORS.practice} /></g>
    </g>
  );
}
