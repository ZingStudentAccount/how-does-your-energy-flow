import { useEffect, useRef } from 'react';
import { standing, seated, profile, faces, CHAKRA_ORDER, CHAKRA_COLORS, sefirot, SEFIROT_PATHS, fields } from '../lib/poses.js';
import { meridians, MERIDIAN_ORDER, MERIDIAN_COLOR, MERIDIAN_COLORS, seatedMeridians } from '../lib/meridians.js';
import { smooth } from '../lib/geom.js';

const CREAM = '#F4F1EA';
const P = { standing, seated };

export function Defs({ pfx }) {
  return (
    <defs>
      <filter id={`${pfx}glow`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id={`${pfx}soft`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34" /></filter>
      <radialGradient id={`${pfx}bodyFill`} cx="50%" cy="35%" r="70%">
        <stop offset="0" stopColor="#8FA0FF" stopOpacity="0.16" /><stop offset="1" stopColor="#0B1033" stopOpacity="0.05" />
      </radialGradient>
    </defs>
  );
}

/* ---------------- The person ---------------- */
const line = { fill: 'none', stroke: CREAM, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function StandingFront({ pfx }) {
  const f = faces.calm;
  return (
    <g id={`${pfx}front`}>
      <path d={standing.body} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      <path d={standing.head} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      {standing.ears.map((d, i) => <path key={i} d={d} {...line} strokeWidth={2} opacity={0.7} />)}
      {standing.detailFront.map((d, i) => <path key={i} d={d} {...line} strokeWidth={1.6} opacity={0.45} />)}
      <g id={`${pfx}face`} {...line} strokeWidth={2.4}>
        <path id={`${pfx}browL`} d={f.browL} /><path id={`${pfx}browR`} d={f.browR} />
        <path id={`${pfx}eyeL`} d={f.eyeL} /><path id={`${pfx}eyeR`} d={f.eyeR} />
        <path d={f.nose} opacity={0.6} /><path id={`${pfx}mouth`} d={f.mouth} />
      </g>
    </g>
  );
}

export function StandingBack({ pfx }) {
  return (
    <g id={`${pfx}back`}>
      <path d={standing.body} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      <path d={standing.head} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      {standing.ears.map((d, i) => <path key={i} d={d} {...line} strokeWidth={2} opacity={0.7} />)}
      {standing.detailBack.map((d, i) => <path key={i} d={d} {...line} strokeWidth={1.6} opacity={0.45} />)}
    </g>
  );
}

export function Profile({ pfx }) {
  return (
    <g id={`${pfx}profile`}>
      <path d={profile.outline} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      <path d={profile.ear} {...line} strokeWidth={2} opacity={0.7} />
      <path d={profile.arm} {...line} strokeWidth={1.8} opacity={0.5} />
      <path d={profile.eye} {...line} strokeWidth={2.4} />
      <path id={`${pfx}pbrow`} d={profile.brow} {...line} strokeWidth={2.2} />
      <path d={profile.mouth} {...line} strokeWidth={2.2} />
    </g>
  );
}

export function Seated({ pfx }) {
  const f = seated.face;
  return (
    <g id={`${pfx}seated`}>
      <path d={seated.body} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      <path d={seated.head} fill={`url(#${pfx}bodyFill)`} {...line} filter={`url(#${pfx}glow)`} />
      {seated.detail.map((d, i) => <path key={i} d={d} {...line} strokeWidth={1.6} opacity={0.45} />)}
      <g {...line} strokeWidth={2.4}>
        <path d={f.browL} /><path d={f.browR} /><path d={f.eyeL} /><path d={f.eyeR} /><path d={f.mouth} />
      </g>
    </g>
  );
}

/* ---------------- Meridians (standing, story) ---------------- */
export function MeridiansStanding({ pfx }) {
  const grp = (view) => (
    <g id={`${pfx}mer-${view}`}>
      {MERIDIAN_ORDER.filter((id) => meridians[id].view === view || meridians[id].view === 'both').map((id) => (
        <g key={id} className={`${pfx}mer ${pfx}mer-${id}`} data-id={id}>
          {['right', 'left'].map((side) => (
            <g key={side}>
              <path className="route" d={meridians[id][side]} fill="none" stroke={MERIDIAN_COLORS[id]} strokeWidth={2.4} strokeLinecap="round" opacity={0.85} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              <path className="spark" d={meridians[id][side]} fill="none" stroke="#FFE3D6" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="0.06 1" strokeDashoffset="1.06" filter={`url(#${pfx}glow)`} opacity={0} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
  return <g id={`${pfx}meridians`}>{grp('front')}{grp('back')}</g>;
}

export function MeridiansSeated({ pfx }) {
  return (
    <g id={`${pfx}meridians`} filter={`url(#${pfx}glow)`}>
      {seatedMeridians.map((d, i) => <path key={i} d={d} fill="none" stroke={MERIDIAN_COLOR} strokeWidth={2} opacity={0.85} />)}
    </g>
  );
}

/* ---------------- Chakras ---------------- */
export function Chakras({ pose, pfx, lit = false }) {
  const p = P[pose], r = pose === 'seated' ? 17 : 15;
  return (
    <g id={`${pfx}chakras`}>
      {CHAKRA_ORDER.map((k) => (
        <g key={k} id={`${pfx}chakra-${k}`} transform={`translate(${p.axisX} ${p.chakras[k]})`}>
          <circle r={r} fill="none" stroke={CREAM} strokeOpacity={0.45} strokeWidth={1.5} />
          <g className="lit" opacity={lit ? 1 : 0}>
            <circle r={r * 2.4} fill={CHAKRA_COLORS[k]} opacity={0.28} filter={`url(#${pfx}glow)`} />
            <circle r={r} fill={CHAKRA_COLORS[k]} stroke="#0B1033" strokeWidth={2} />
            <circle r={r * 0.35} fill="#fff" opacity={0.6} />
          </g>
        </g>
      ))}
    </g>
  );
}

/* ---------------- Kundalini ---------------- */
export function kundaliniGeometry(pose) {
  const p = P[pose], c = p.chakras, x = p.axisX;
  const ys = CHAKRA_ORDER.map((k) => c[k]);
  const coilPts = [];
  for (let a = 0; a <= Math.PI * 5; a += 0.25) { const rr = 8 + a * 3.2; coilPts.push([x + Math.cos(a) * rr, c.root + 18 + Math.sin(a) * rr * 0.45]); }
  let ida = `M${x} ${c.root}`, pin = `M${x} ${c.root}`;
  for (let i = 0; i < ys.length - 2; i++) { const y1 = ys[i + 1], m = (ys[i] + y1) / 2, d = (i % 2 ? -1 : 1) * (pose === 'seated' ? 46 : 40); ida += ` Q${x + d} ${m} ${x} ${y1}`; pin += ` Q${x - d} ${m} ${x} ${y1}`; }
  const ascent = smooth(ys.map((y, i) => [x + (i % 2 ? 7 : -7), y]).concat([[x, c.crown - 10]]));
  return { coil: smooth(coilPts.reverse()), ida, pin, ascent, sushumna: `M${x} ${c.root} L${x} ${c.crown}` };
}

export function Kundalini({ pose, pfx, on = false }) {
  const g = kundaliniGeometry(pose);
  return (
    <g id={`${pfx}kundalini`}>
      <path id={`${pfx}k-sush`} d={g.sushumna} stroke={CREAM} strokeWidth={2} strokeOpacity={0.5} strokeDasharray="4 6" fill="none" opacity={on ? 1 : 0} />
      <path id={`${pfx}k-ida`} d={g.ida} stroke="#C9D2FF" strokeWidth={3} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} filter={`url(#${pfx}glow)`} />
      <path id={`${pfx}k-pin`} d={g.pin} stroke="#FFB45E" strokeWidth={3} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} filter={`url(#${pfx}glow)`} />
      <path id={`${pfx}k-coil`} d={g.coil} stroke="#3DBE7A" strokeWidth={6} strokeLinecap="round" fill="none" opacity={on ? 0 : 0} filter={`url(#${pfx}glow)`} />
      <path id={`${pfx}k-rise`} d={g.ascent} stroke="#3DBE7A" strokeWidth={7} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} filter={`url(#${pfx}glow)`} />
      <g id={`${pfx}k-head`} opacity={0}>
        <ellipse rx={11} ry={15} fill="#3DBE7A" stroke="#0B1033" strokeWidth={2} />
        <circle cx={-4} cy={-5} r={2} fill="#0B1033" /><circle cx={4} cy={-5} r={2} fill="#0B1033" />
      </g>
    </g>
  );
}

/* ---------------- Tree of Life ---------------- */
export function Tree({ pose, pfx, on = false }) {
  const n = sefirot[pose], r = pose === 'seated' ? 19 : 17;
  return (
    <g id={`${pfx}tree`}>
      {SEFIROT_PATHS.map(([a, b], i) => (
        <line key={i} className="tpath" x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke="#F5C542" strokeWidth={2.4} strokeOpacity={0.75} pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />
      ))}
      {Object.entries(n).map(([k, [x, y]]) => (
        <g key={k} id={`${pfx}sef-${k}`} transform={`translate(${x} ${y})`} opacity={on ? 1 : 0}>
          <circle r={r} fill="#0B1033" fillOpacity={0.7} stroke="#F5C542" strokeWidth={3} />
          <circle className="glowring" r={r + 9} fill="none" stroke="#F5C542" strokeWidth={2} opacity={on ? 0.35 : 0} filter={`url(#${pfx}glow)`} />
        </g>
      ))}
    </g>
  );
}

/* ---------------- Aura ---------------- */
export function Aura({ pose, pfx, on = false }) {
  const a = fields[pose].aura;
  const bands = [['#A86BE8', 1], ['#5B6CFF', 0.9], ['#36CFD6', 0.8], ['#3DBE7A', 0.7]];
  return (
    <g id={`${pfx}aura`} opacity={on ? 1 : 0}>
      {bands.map(([c, k], i) => (
        <ellipse key={i} className="band" cx={a.cx} cy={a.cy} rx={a.rx * k} ry={a.ry * k} fill="none" stroke={c} strokeWidth={46} strokeOpacity={0.32} filter={`url(#${pfx}soft)`} />
      ))}
      <ellipse id={`${pfx}aura-tint`} cx={a.cx} cy={a.cy} rx={a.rx * 0.74} ry={a.ry * 0.9} fill="#A86BE8" opacity={0.16} filter={`url(#${pfx}soft)`} />
    </g>
  );
}

/* ---------------- Torus (spindle torus, projected) ---------------- */
export function torusGeometry(pose) {
  const { cx, cy, R, r } = fields[pose].torus, tilt = 0.22;
  const proj = (X, Y, th) => { const x = X * Math.cos(th), z = X * Math.sin(th); return [cx + x, cy - (Y * Math.cos(tilt) - z * Math.sin(tilt))]; };
  const loops = [];
  for (let k = 0; k < 12; k++) {
    const th = (k / 12) * Math.PI * 2, pts = [];
    for (let i = 0; i <= 48; i++) { const ph = (i / 48) * Math.PI * 2; pts.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), th)); }
    loops.push(smooth(pts));
  }
  const rings = [0, 0.9, -0.9].map((ph) => { const pts = []; for (let i = 0; i <= 48; i++) { const th = (i / 48) * Math.PI * 2; pts.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), th)); } return smooth(pts); });
  // particle loop: start at lower axis crossing, rise up the centre, out over the top, down the outside, back in at the base
  const ph0 = -Math.acos(-R / r), flow = [];
  for (let i = 0; i <= 80; i++) { const ph = ph0 - (i / 80) * Math.PI * 2; flow.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), 0.35)); }
  return { loops, rings, flow: smooth(flow) };
}

export function Torus({ pose, pfx, on = false }) {
  const g = torusGeometry(pose);
  const t = fields[pose].torus, w = (t.R + t.r) * 2.15;
  return (
    <g id={`${pfx}torus`} opacity={on ? 1 : 0}>
      <defs><radialGradient id={`${pfx}tmaskg`}><stop offset="0.55" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
        <mask id={`${pfx}tmask`}><ellipse cx={t.cx} cy={t.cy} rx={w * 0.5} ry={w * 0.25} fill={`url(#${pfx}tmaskg)`} /></mask></defs>
      <image mask={`url(#${pfx}tmask)`} className="torus-img" href="/assets/torus.jpg" x={t.cx - w / 2} y={t.cy - w / 4} width={w} height={w / 2} preserveAspectRatio="xMidYMid meet" opacity={0.55} style={{ mixBlendMode: 'screen' }} />
      {g.loops.map((d, i) => <path key={i} className="tloop" d={d} fill="none" stroke="#8FA0FF" strokeWidth={1.6} strokeOpacity={0.55} pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />)}
      {g.rings.map((d, i) => <path key={i} className="tloop" d={d} fill="none" stroke="#8FA0FF" strokeWidth={1.2} strokeOpacity={0.35} pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} />)}
      <path id={`${pfx}t-flow`} d={g.flow} fill="none" stroke="#DCE4FF" strokeWidth={3} pathLength={1} strokeDasharray="0.12 1" strokeDashoffset="1.12" opacity={0} filter={`url(#${pfx}glow)`} />
      <circle id={`${pfx}t-dot`} r={9} fill="#fff" opacity={0} filter={`url(#${pfx}glow)`} />
    </g>
  );
}

/* ---------------- Mer-Ka-Ba: rotating star tetrahedron ---------------- */
export const merkabaCtl = {};
const up = [[0, 1, 0], ...[0, 1, 2].map((i) => { const a = (i * 2 * Math.PI) / 3; return [0.943 * Math.cos(a), -1 / 3, 0.943 * Math.sin(a)]; })];
const down = up.map(([x, y, z]) => [-x, -y, -z]);
const FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]];

export function Merkaba({ pose, pfx, on = false, spin = true }) {
  const ref = useRef();
  const ctl = (merkabaCtl[pfx] ||= { scale: on ? 1 : 0.08, rot: 0, spin: on ? 1 : 0, cx: null, cy: null });
  useEffect(() => {
    const geo = fields[pose].merkaba, seed = fields[pose].merkabaSeed;
    let raf, last = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (now) => {
      const dt = (now - last) / 1000; last = now;
      if (spin && !reduce) ctl.rot += dt * 0.35 * ctl.spin;
      const s = geo.size * ctl.scale, k = Math.min(1, ctl.scale);
      const cx = seed.cx + (geo.cx - seed.cx) * k, cy = seed.cy + (geo.cy - seed.cy) * k;
      const ry = ctl.rot, rx = 0.32;
      const pr = ([x, y, z]) => { const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = -x * Math.sin(ry) + z * Math.cos(ry); const y1 = y * Math.cos(rx) - z1 * Math.sin(rx); return [cx + x1 * s * 0.5, cy - y1 * s * 0.5]; };
      const el = ref.current; if (!el) return;
      const polys = el.querySelectorAll('polygon');
      let i = 0;
      for (const T of [up, down]) { const v = T.map(pr); for (const f of FACES) { polys[i++].setAttribute('points', f.map((j) => v[j].join(',')).join(' ')); } }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [pose, pfx, spin]);
  return (
    <g id={`${pfx}merkaba`} ref={ref} opacity={on ? 1 : 0}>
      {Array.from({ length: 8 }).map((_, i) => (
        <polygon key={i} fill={i < 4 ? '#C9D2FF' : '#E9D8FF'} fillOpacity={0.07} stroke="#FFFFFF" strokeOpacity={0.95} strokeWidth={2} strokeLinejoin="round" filter={`url(#${pfx}glow)`} />
      ))}
    </g>
  );
}

/* ---------------- Breathing & sound helpers (seated) ---------------- */
export function BreathWaves({ pfx, on = false }) {
  return (
    <g id={`${pfx}breath`} opacity={on ? 1 : 0}>
      {[0, 1, 2].map((i) => <circle key={i} className="bwave" cx={500} cy={860} r={300 + i * 90} fill="none" stroke="#36CFD6" strokeWidth={2} strokeOpacity={0.35} />)}
    </g>
  );
}
