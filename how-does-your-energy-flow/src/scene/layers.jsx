import { useEffect, useRef } from 'react';
import outline from '../lib/figure-outline.json';
import { standing, seated, faces, profile, pov, STANDING_XFORM, SEATED_IMG, CHAKRA_ORDER, CHAKRA_COLORS, sefirot, SEFIROT_PATHS, fields } from '../lib/poses.js';
import { meridians, MERIDIAN_ORDER, MERIDIAN_COLORS } from '../lib/meridians.js';
import { smooth } from '../lib/geom.js';

const CREAM = '#F4F1EA';
const P = { standing, seated };
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A tiny animation loop that only runs while something asks for it.
export const loop = (() => {
  const subs = new Set(); let raf = 0;
  const tick = (t) => { subs.forEach((f) => f(t)); raf = subs.size ? requestAnimationFrame(tick) : 0; };
  return { add(f) { subs.add(f); if (!raf) raf = requestAnimationFrame(tick); return () => subs.delete(f); } };
})();

export function Defs({ pfx }) {
  return (
    <defs>
      <filter id={`${pfx}glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <radialGradient id={`${pfx}auraG`}>
        <stop offset="0.55" stopColor="#B98BF5" stopOpacity="0" /><stop offset="0.75" stopColor="#5F7BFF" stopOpacity="0.28" />
        <stop offset="0.88" stopColor="#36CFD6" stopOpacity="0.22" /><stop offset="1" stopColor="#36CFD6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${pfx}tintG`}><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <linearGradient id={`${pfx}glassUp`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#DCE4FF" stopOpacity="0.16" /><stop offset="1" stopColor="#8FA0FF" stopOpacity="0.04" /></linearGradient>
      <linearGradient id={`${pfx}glassDn`} x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#F0DCFF" stopOpacity="0.16" /><stop offset="1" stopColor="#B98BF5" stopOpacity="0.04" /></linearGradient>
    </defs>
  );
}

/* ---------------- The standing person (from the meridian chart) ---------------- */
export function Standing({ view, pfx, face = true }) {
  const id = `${pfx}fig-${view}`;
  return (
    <g id={`${pfx}${view}`}>
      <defs><g id={id} transform={STANDING_XFORM[view]}>{outline[view].map((d, i) => <path key={i} d={d} />)}</g></defs>
      <use href={`#${id}`} fill="none" stroke="#B9C3FF" strokeOpacity="0.16" strokeWidth="5" />
      <use href={`#${id}`} fill="none" stroke="#DCE4FF" strokeOpacity="0.35" strokeWidth="1.6" />
      <use href={`#${id}`} fill={CREAM} />
      {view === 'front' && face && <Face pfx={pfx} />}
    </g>
  );
}

export function Face({ pfx }) {
  const f = faces.calm, { l, r } = standing.eyes;
  const eye = (side, [x, y]) => (
    <g className="eye" id={`${pfx}eye-${side}`} data-cx={x} data-cy={y}>
      <g className="eye-open" opacity="0">
        <path d={`M${x - 14} ${y} Q${x} ${y - 10} ${x + 14} ${y} Q${x} ${y + 9} ${x - 14} ${y} Z`} fill="#0B1033" stroke={CREAM} strokeWidth="2.2" />
        <g className="pupil"><circle cx={x} cy={y} r="5" fill={CREAM} /><circle cx={x + 1.5} cy={y - 1.5} r="1.3" fill="#0B1033" /></g>
        <path className="lid" d={`M${x - 15} ${y} Q${x} ${y - 11} ${x + 15} ${y}`} fill="#141B4A" stroke={CREAM} strokeWidth="2.2" transform={`translate(0 0)`} opacity="0" />
      </g>
      <path className="eye-closed" d={`M${x - 13} ${y} Q${x} ${y + 8} ${x + 13} ${y}`} fill="none" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
  return (
    <g id={`${pfx}face`} fill="none" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round">
      <path id={`${pfx}browL`} d={f.browL} /><path id={`${pfx}browR`} d={f.browR} />
      {eye('l', l)}{eye('r', r)}
      <path d="M500 172 Q505 192 497 197" strokeWidth="1.8" opacity="0.7" />
      <path id={`${pfx}mouth`} d={f.mouth} />
    </g>
  );
}

/* ---------------- Seated (placeholder raster + face overlay) ---------------- */
export function Seated({ pfx }) {
  const s = seated.face;
  return (
    <g id={`${pfx}seated`}>
      <image href={SEATED_IMG.href} x={SEATED_IMG.x} y={SEATED_IMG.y} width={SEATED_IMG.w} height={SEATED_IMG.h} />
      <g fill="none" stroke={CREAM} strokeWidth="2.6" strokeLinecap="round"><path d={s.eyeL} /><path d={s.eyeR} /><path d={s.mouth} /></g>
    </g>
  );
}

/* ---------------- Profile bust (What You Say) ---------------- */
export function Profile({ pfx }) {
  return (
    <g id={`${pfx}profile`} fill="none" stroke={CREAM} strokeLinecap="round" strokeLinejoin="round">
      <path d={profile.outline} stroke="#B9C3FF" strokeOpacity="0.18" strokeWidth="9" />
      <path d={profile.outline} strokeWidth="3" />
      <path d={profile.ear} strokeWidth="2.4" opacity="0.8" />
      <path d={profile.eye} strokeWidth="2.2" fill="#0B1033" />
      <circle cx={profile.pupil[0]} cy={profile.pupil[1]} r="2.6" fill={CREAM} stroke="none" />
      <path className="pbrow" d={profile.brow.soft} strokeWidth="2.6" />
      <path d={profile.lipTop} strokeWidth="2.6" />
      <path className="plip" d={profile.lipBot} strokeWidth="2.6" />
      <path className="pgap" d={profile.mouthGap} strokeWidth="2" opacity="0.8" />
    </g>
  );
}

/* ---------------- POV: back of the head looking into a room ---------------- */
const rnd = (i) => { const x = Math.sin(i * 912.7) * 4373.1; return x - Math.floor(x); };
export function POV({ pfx }) {
  const wall = { x0: 250, y0: 200, x1: 750, y1: 560 };
  const person = (x, y, s, mood) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-70" r="26" /><path d="M-38 40 Q-40 -28 0 -38 Q40 -28 38 40" />
      {mood === 'angry'
        ? <><path d="M-14 -78 L-4 -72 M14 -78 L4 -72" /><path d="M-9 -56 Q0 -62 9 -56" /></>
        : <><path d="M-12 -74 Q-8 -77 -4 -74 M12 -74 Q8 -77 4 -74" /><path d="M-9 -60 Q0 -52 9 -60" /></>}
    </g>
  );
  return (
    <g id={`${pfx}pov`} fill="none" stroke={CREAM} strokeLinecap="round" strokeLinejoin="round">
      <g className="room" strokeWidth="2" strokeOpacity="0.55">
        <rect x={wall.x0} y={wall.y0} width={wall.x1 - wall.x0} height={wall.y1 - wall.y0} />
        <path d={`M${wall.x0} ${wall.y0} L0 0 M${wall.x1} ${wall.y0} L1000 0 M${wall.x0} ${wall.y1} L0 1000 M${wall.x1} ${wall.y1} L1000 1000`} />
      </g>
      <g id={`${pfx}pov-busy`} strokeWidth="2.4">
        <rect x="300" y="250" width="120" height="80" stroke="#FFAA3D" transform="rotate(-4 360 290)" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${310 + i * 15} ${262 + rnd(i) * 50} l10 ${(rnd(i + 3) - 0.5) * 30}`} stroke="#FFAA3D" />)}
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={200 + rnd(i) * 600} y={600 + rnd(i + 9) * 160} width={40 + rnd(i + 2) * 50} height="26" transform={`rotate(${(rnd(i + 5) - 0.5) * 50} ${220 + rnd(i) * 600} ${612 + rnd(i + 9) * 160})`} strokeOpacity="0.7" />)}
        <g stroke="#FF6B5E">{person(560, 470, 1.1, 'angry')}{person(680, 500, 1, 'angry')}{person(450, 490, 0.9, 'angry')}</g>
        <g className="jag" stroke="#FF6B5E" strokeWidth="2.2">{[[560, 360], [680, 395], [450, 395]].map(([x, y], i) => <path key={i} d={`M${x - 30} ${y} l10 -12 l10 12 l10 -12 l10 12 l10 -12`} />)}</g>
      </g>
      <g id={`${pfx}pov-calm`} strokeWidth="2.4" opacity="0">
        <rect x="560" y="250" width="140" height="120" stroke="#36CFD6" /><path d="M630 250 V370 M560 310 H700" stroke="#36CFD6" strokeOpacity="0.7" />
        <ellipse cx="630" cy="310" rx="110" ry="90" stroke="none" fill="#36CFD6" fillOpacity="0.08" />
        <g stroke="#5BD45B"><path d="M330 560 V470" /><path d="M330 520 Q300 500 296 470 Q322 486 330 520 M330 500 Q356 474 364 450 Q340 470 330 500" /><path d="M306 560 H354 L346 600 H314 Z" stroke={CREAM} /></g>
        <g stroke="#B98BF5">{person(470, 500, 1, 'kind')}{person(560, 505, 1, 'kind')}</g>
        <g className="soft" stroke="#36CFD6" strokeOpacity="0.7">{[0, 1, 2].map((i) => <path key={i} d={`M${440 - i * 30} ${380 - i * 18} Q515 ${340 - i * 30} ${590 + i * 30} ${380 - i * 18}`} />)}</g>
      </g>
      <g className="pov-person" fill="#0B1033">
        <path d={pov.shoulders} strokeWidth="3.2" fill="none" />
        <path d={pov.head} strokeWidth="3.2" />
        {pov.ear.map((d, i) => <path key={i} d={d} strokeWidth="2.6" fill="none" />)}
      </g>
    </g>
  );
}

/* ---------------- Meridians (standing) ---------------- */
export function Meridians({ pfx }) {
  const grp = (view) => (
    <g id={`${pfx}mer-${view}`}>
      {MERIDIAN_ORDER.map((id) => (
        <g key={id} className={`mer mer-${id}`} data-id={id} style={{ '--mc': MERIDIAN_COLORS[id] }}>
          {meridians[id][view].map((d, i) => (
            <g key={i}>
              <path className="route" d={d} pathLength="1" />
              <path className="flow" d={d} pathLength="1" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
  return <g id={`${pfx}meridians`} className="meridians">{grp('front')}{grp('back')}</g>;
}

// Simplified meridian network for the seated pose (Part Four).
export function MeridiansSeated({ pfx }) {
  const L = [[[452, 600], [380, 760], [300, 960], [240, 1100]], [[548, 600], [620, 760], [700, 960], [760, 1100]], [[470, 640], [462, 820], [470, 1000], [440, 1150], [330, 1210]], [[530, 640], [538, 820], [530, 1000], [560, 1150], [670, 1210]], [[490, 470], [488, 600], [480, 760], [476, 980]], [[510, 470], [512, 600], [520, 760], [524, 980]]];
  const cols = Object.values(MERIDIAN_COLORS);
  return <g id={`${pfx}meridians`} className="meridians">{L.map((p, i) => <path key={i} className="route seated" d={smooth(p)} style={{ '--mc': cols[i * 2] }} pathLength="1" />)}</g>;
}

/* ---------------- Chakras (real symbols) ---------------- */
export function Chakras({ pose, pfx, lit = false, size }) {
  const p = P[pose], s = size ?? (pose === 'seated' ? 56 : 50);
  return (
    <g id={`${pfx}chakras`}>
      {CHAKRA_ORDER.map((k) => (
        <g key={k} id={`${pfx}chakra-${k}`} className="chakra" transform={`translate(${p.axisX} ${p.chakras[k]})`}>
          <circle className="ring" r={s * 0.42} fill="none" stroke={CREAM} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 4" />
          <g className="lit" opacity={lit ? 1 : 0}>
            <circle r={s * 0.95} fill={CHAKRA_COLORS[k]} opacity="0.22" className="halo" />
            <image href={`/art/chakra-${k}.webp`} x={-s / 2} y={-s / 2} width={s} height={s} />
          </g>
        </g>
      ))}
    </g>
  );
}

/* ---------------- Kundalini: one serpent + three channels ---------------- */
export const snakeCtl = {};
export function kundaliniPath(pose) {
  const p = P[pose], c = p.chakras, x = p.axisX, base = c.root + (pose === 'seated' ? 30 : 40);
  const pts = [];
  // coil: spiral from inside out (2.6 turns), then up the spine to the crown
  const turns = 2.6, N = 90;
  for (let i = 0; i <= N; i++) { const a = (i / N) * turns * Math.PI * 2, rr = 12 + (i / N) * 44; pts.push([x + Math.cos(a) * rr, base + Math.sin(a) * rr * 0.42]); }
  const last = pts[pts.length - 1];
  const up = [[x + 10, base - 30], [x, c.sacral], [x, c.solar], [x, c.heart], [x, c.throat], [x, c.thirdEye], [x, c.crown - 6]];
  const upS = []; const seq = [last, ...up];
  for (let i = 0; i < seq.length - 1; i++) for (let t = 0; t < 1; t += 0.1) upS.push([seq[i][0] + (seq[i + 1][0] - seq[i][0]) * t, seq[i][1] + (seq[i + 1][1] - seq[i][1]) * t]);
  upS.push(seq[seq.length - 1]);
  const all = [...pts, ...upS.slice(1)];
  const cum = [0]; for (let i = 1; i < all.length; i++) cum.push(cum[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  let coilLen = cum[pts.length - 1];
  return { all, cum, coilLen, total: cum[cum.length - 1] };
}

export function Kundalini({ pose, pfx, on = false, idle = true }) {
  const ref = useRef();
  useEffect(() => {
    const kp = kundaliniPath(pose), c = P[pose].chakras, x = P[pose].axisX;
    const LEN = pose === 'seated' ? 420 : 470;
    const ctl = (snakeCtl[pfx] ||= { p: on ? 1 : 0, awake: on ? 1 : 0, active: on, channels: on ? 1 : 0 });
    const el = ref.current, body = el.querySelector('.sbody'), scales = el.querySelector('.sscale'), head = el.querySelector('.shead'), lids = el.querySelectorAll('.slid'), tongue = el.querySelector('.stongue');
    const ida = el.querySelector('.ida'), pin = el.querySelector('.pin');
    const at = (s) => {
      s = Math.max(0, Math.min(kp.total, s)); let i = 1; while (i < kp.cum.length - 1 && kp.cum[i] < s) i++;
      const t = (s - kp.cum[i - 1]) / (kp.cum[i] - kp.cum[i - 1] || 1), a = kp.all[i - 1], b = kp.all[i];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
    };
    const reduce = reduceMotion();
    const draw = (time = 0) => {
      const T = reduce ? 0 : time / 1000;
      const hs = kp.coilLen + ctl.p * (kp.total - kp.coilLen);
      const N = 70, L = [], R = [], C = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N, s = hs - LEN * (1 - u);
        let [px, py, ang] = at(s);
        const onSpine = s > kp.coilLen;
        const wig = onSpine && idle ? Math.sin(u * 9 - T * 3) * 7 * ctl.awake * (0.3 + 0.7 * u) : 0;
        px += -Math.sin(ang) * wig; py += Math.cos(ang) * wig;
        const w = 2 + 12 * Math.sin(Math.min(1, u * 1.05) * Math.PI * 0.92) * (u < 0.92 ? 1 : 0.75);
        L.push([px - Math.sin(ang) * w, py + Math.cos(ang) * w]); R.push([px + Math.sin(ang) * w, py - Math.cos(ang) * w]); C.push([px, py, ang]);
      }
      body.setAttribute('d', 'M' + [...L, ...R.reverse()].map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z');
      scales.setAttribute('d', 'M' + C.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'));
      const [hx, hy, ha] = C[C.length - 1];
      const lift = ctl.awake * (onSpineHead(hs) ? 0 : 14);
      head.setAttribute('transform', `translate(${hx.toFixed(1)} ${(hy - lift).toFixed(1)}) rotate(${(ha * 180 / Math.PI).toFixed(1)})`);
      lids.forEach((l) => l.setAttribute('opacity', ctl.awake > 0.5 ? 0 : 1));
      tongue.setAttribute('opacity', ctl.awake > 0.5 && Math.sin(T * 5) > 0.6 ? 1 : 0);
      // side channels oscillate gently
      const ys = CHAKRA_ORDER.map((k) => c[k]), amp = (pose === 'seated' ? 48 : 42), ph = Math.sin(T * 1.2) * 0.12;
      const ch = (sgn) => { let d = `M${x} ${c.root}`; for (let i = 0; i < ys.length - 2; i++) { const y1 = ys[i + 1], m = (ys[i] + y1) / 2; d += ` Q${(x + sgn * (i % 2 ? -1 : 1) * amp * (1 + ph)).toFixed(1)} ${m.toFixed(1)} ${x} ${y1}`; } return d; };
      ida.setAttribute('d', ch(1)); pin.setAttribute('d', ch(-1));
    };
    const onSpineHead = (hs) => hs > kp.coilLen + 10;
    ctl.draw = draw; draw(0);
    const stop = loop.add((t) => { if (ctl.active) draw(t); });
    return stop;
  }, [pose, pfx]);
  const g = kundaliniPath(pose), x = P[pose].axisX, c = P[pose].chakras;
  return (
    <g id={`${pfx}kundalini`} ref={ref}>
      <path className="ch-sush" d={`M${x} ${c.root} L${x} ${c.crown}`} stroke="#F4F1EA" strokeWidth="3" strokeOpacity="0.7" strokeDasharray="2 7" strokeLinecap="round" fill="none" opacity={on ? 1 : 0} />
      <path className="ida" stroke="#C9D7FF" strokeWidth="3.2" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />
      <path className="pin" stroke="#FFB45E" strokeWidth="3.2" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />
      <g className="snake" opacity={on ? 1 : 0}>
        <path className="sbody" fill="url(#snakeG)" stroke="#0B1033" strokeWidth="1.5" />
        <path className="sscale" fill="none" stroke="#C8FFD8" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="3 9" />
        <g className="shead">
          <path d="M-4 -10 Q14 -12 22 0 Q14 12 -4 10 Q-10 0 -4 -10 Z" fill="#3DBE7A" stroke="#0B1033" strokeWidth="1.5" />
          <circle cx="10" cy="-5" r="2.4" fill="#0B1033" /><circle cx="10" cy="5" r="2.4" fill="#0B1033" />
          <path className="slid" d="M7 -5 H13 M7 5 H13" stroke="#BFF5CF" strokeWidth="2" />
          <path className="stongue" d="M22 0 L32 0 L36 -4 M32 0 L36 4" stroke="#FF6B5E" strokeWidth="1.6" fill="none" />
        </g>
      </g>
      <defs>
        <linearGradient id="snakeG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1E8A55" /><stop offset="0.5" stopColor="#3DBE7A" /><stop offset="1" stopColor="#8FF0B4" /></linearGradient>
      </defs>
      <path className="khidden" d={smooth(g.all.filter((_, i) => i % 4 === 0))} fill="none" stroke="none" />
    </g>
  );
}

/* ---------------- Tree of Life ---------------- */
export function Tree({ pose, pfx, on = false }) {
  const n = sefirot[pose], r = pose === 'seated' ? 20 : 18;
  return (
    <g id={`${pfx}tree`}>
      {SEFIROT_PATHS.map(([a, b], i) => (
        <line key={i} className={`tpath tp-${a} tp-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke="#F5C542" strokeWidth="2.6" strokeOpacity="0.8" pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />
      ))}
      {Object.entries(n).map(([k, [x, y]]) => (
        <g key={k} id={`${pfx}sef-${k}`} className="sef" transform={`translate(${x} ${y})`}>
          <circle className="sef-glow" r={r * 1.9} fill="#F5C542" opacity={on ? 0.18 : 0} />
          <circle r={r} fill="#0B1033" fillOpacity="0.85" stroke="#F5C542" strokeWidth="3" strokeOpacity={on ? 1 : 0.35} className="sef-ring" />
          <circle className="sef-core" r={r * 0.38} fill="#F5C542" opacity={on ? 1 : 0} />
        </g>
      ))}
    </g>
  );
}

/* ---------------- Aura (gradient bands, no expensive blur) ---------------- */
export function Aura({ pose, pfx, on = false }) {
  const a = fields[pose].aura;
  return (
    <g id={`${pfx}aura`} opacity={on ? 1 : 0}>
      <g className="aura-breathe" style={{ transformOrigin: `${a.cx}px ${a.cy}px` }}>
        <ellipse cx={a.cx} cy={a.cy} rx={a.rx} ry={a.ry} fill={`url(#${pfx}auraG)`} />
        <ellipse id={`${pfx}aura-tint`} cx={a.cx} cy={a.cy} rx={a.rx * 0.86} ry={a.ry * 0.86} fill="#B98BF5" opacity="0.14" />
        <ellipse cx={a.cx} cy={a.cy} rx={a.rx * 0.96} ry={a.ry * 0.96} fill="none" stroke="#DCE4FF" strokeOpacity="0.12" strokeWidth="2" />
      </g>
    </g>
  );
}

/* ---------------- Torus: spindle torus around the body ---------------- */
export const torusCtl = {};
export function torusGeometry(pose) {
  const { cx, cy, R, r } = fields[pose].torus, tilt = 0.18;
  const proj = (X, Y, th) => { const x = X * Math.cos(th), z = X * Math.sin(th); return [cx + x, cy - (Y * Math.cos(tilt) - z * Math.sin(tilt)), z]; };
  const meridian = (th) => { const pts = []; for (let i = 0; i <= 64; i++) { const ph = (i / 64) * Math.PI * 2; pts.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), th)); } return pts; };
  const loops = Array.from({ length: 14 }, (_, k) => smooth(meridian((k / 14) * Math.PI * 2)));
  const rings = [0.45, 1.4, -1.4, -0.45, Math.PI].map((ph) => { const pts = []; for (let i = 0; i <= 64; i++) pts.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), (i / 64) * Math.PI * 2)); return smooth(pts); });
  return { loops, rings, proj, R, r };
}

export function Torus({ pose, pfx, on = false }) {
  const ref = useRef();
  useEffect(() => {
    const g = torusGeometry(pose), ctl = (torusCtl[pfx] ||= { active: on, speed: 1 });
    const dots = [...ref.current.querySelectorAll('.tdot')];
    const ph0 = -Math.acos(-g.R / g.r);
    const reduce = reduceMotion();
    const draw = (time) => {
      const T = reduce ? 0 : time / 1000;
      dots.forEach((d, i) => {
        const th = (i / dots.length) * Math.PI * 2 + 0.3, u = ((T * 0.09 * ctl.speed + i * 0.137) % 1);
        // rise up the centre, out over the crown, down the outside, back in at the feet
        const ph = ph0 - u * Math.PI * 2, [x, y, z] = g.proj(g.R + g.r * Math.cos(ph), g.r * Math.sin(ph), th);
        d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', (0.45 + 0.55 * (z / (g.R + g.r) + 1) / 2).toFixed(2));
      });
    };
    draw(0);
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, [pose, pfx]);
  const g = torusGeometry(pose);
  return (
    <g id={`${pfx}torus`} ref={ref} opacity={on ? 1 : 0}>
      {g.rings.map((d, i) => <path key={'r' + i} className="tloop" d={d} fill="none" stroke="#8FA0FF" strokeWidth="1.4" strokeOpacity="0.3" pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />)}
      {g.loops.map((d, i) => <path key={i} className="tloop" d={d} fill="none" stroke="#9FB0FF" strokeWidth="1.8" strokeOpacity="0.5" pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />)}
      {Array.from({ length: 10 }, (_, i) => <circle key={i} className="tdot" r={pose === 'seated' ? 7 : 9} fill="#fff" />)}
    </g>
  );
}

/* ---------------- Mer-Ka-Ba: counter-rotating star tetrahedron ---------------- */
export const merkabaCtl = {};
const up = [[0, 1, 0], ...[0, 1, 2].map((i) => { const a = (i * 2 * Math.PI) / 3; return [0.943 * Math.cos(a), -1 / 3, 0.943 * Math.sin(a)]; })];
const down = up.map(([x, y, z]) => [x, -y, -z]);
const FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]];

export function Merkaba({ pose, pfx, on = false }) {
  const ref = useRef();
  useEffect(() => {
    const geo = fields[pose].merkaba, seed = fields[pose].seed;
    const ctl = (merkabaCtl[pfx] ||= { scale: on ? 1 : 0.05, spin: on ? 1 : 0, disc: 0, rotU: 0.4, rotD: -0.4, active: on });
    let last = performance.now();
    const el = ref.current, polys = el.querySelectorAll('polygon'), disc = el.querySelector('.disc');
    const reduce = reduceMotion();
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!reduce) { ctl.rotU += dt * 0.45 * ctl.spin; ctl.rotD -= dt * 0.45 * ctl.spin; }
      const s = geo.size * ctl.scale, k = Math.min(1, ctl.scale);
      const cx = seed.cx + (geo.cx - seed.cx) * k, cy = seed.cy + (geo.cy - seed.cy) * k, rx = 0.22;
      const pr = (ry) => ([x, y, z]) => { const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = -x * Math.sin(ry) + z * Math.cos(ry); const y1 = y * Math.cos(rx) - z1 * Math.sin(rx); return [cx + x1 * s * 0.5, cy - y1 * s * 0.5]; };
      let i = 0;
      for (const [T, ry] of [[up, ctl.rotU], [down, ctl.rotD]]) { const v = T.map(pr(ry)); for (const f of FACES) polys[i++].setAttribute('points', f.map((j) => v[j].map((n) => n.toFixed(1)).join(',')).join(' ')); }
      disc.setAttribute('rx', (geo.size * 0.95 * ctl.disc).toFixed(1)); disc.setAttribute('ry', (geo.size * 0.16 * ctl.disc).toFixed(1));
      disc.setAttribute('cx', cx); disc.setAttribute('cy', cy); disc.setAttribute('opacity', (0.5 * ctl.disc).toFixed(2));
    };
    ctl.draw = () => draw(performance.now());
    draw(last);
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, [pose, pfx]);
  return (
    <g id={`${pfx}merkaba`} ref={ref} opacity={on ? 1 : 0}>
      <ellipse className="disc" fill="none" stroke="#DCE4FF" strokeWidth="3" />
      {Array.from({ length: 8 }).map((_, i) => (
        <polygon key={i} className={i < 4 ? 'mk-up' : 'mk-dn'} fill={`url(#${pfx}${i < 4 ? 'glassUp' : 'glassDn'})`} stroke="#FFFFFF" strokeOpacity="0.92" strokeWidth="2.2" strokeLinejoin="round" />
      ))}
    </g>
  );
}
