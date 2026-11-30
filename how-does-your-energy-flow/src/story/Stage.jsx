import { Defs, StandingFront, StandingBack, Profile, Seated, MeridiansStanding, Chakras, Kundalini, Tree, Aura, Torus, Merkaba } from '../scene/layers.jsx';
import { profile, seated } from '../lib/poses.js';

const pfx = 's-';
const rand = (i) => { const x = Math.sin(i * 999.13) * 10000; return x - Math.floor(x); };

// Busy / calm patterns inside the head (What you think)
function ThinkFX() {
  const tense = Array.from({ length: 26 }, (_, i) => {
    const x = 445 + rand(i) * 110, y = 110 + rand(i + 50) * 70, w = 14 + rand(i + 9) * 22;
    return `M${x} ${y} l${w * 0.25} -6 l${w * 0.25} 12 l${w * 0.25} -12 l${w * 0.25} 6`;
  });
  return (
    <g id="think" opacity="0">
      <g id="think-tense" className="jitter" stroke="#FF6B5E" strokeWidth="2" fill="none" opacity="0">{tense.map((d, i) => <path key={i} d={d} />)}</g>
      <g id="think-calm" className="drift" fill="none" stroke="#36CFD6" strokeWidth="1.8" opacity="0">
        <ellipse cx="500" cy="138" rx="44" ry="16" /><ellipse cx="500" cy="138" rx="26" ry="34" strokeOpacity="0.5" /><circle cx="500" cy="138" r="5" fill="#36CFD6" />
      </g>
    </g>
  );
}

function arcs(x, y, n, step, jag, dir = 1) {
  return Array.from({ length: n }, (_, i) => {
    const r = 30 + i * step, a0 = -0.7, a1 = 0.7, pts = [];
    for (let k = 0; k <= 14; k++) { const a = a0 + (a1 - a0) * (k / 14), rr = r + (jag ? (k % 2 ? jag : -jag) : 0); pts.push(`${(x + dir * Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`); }
    return 'M' + pts.join(' L');
  });
}

function SayFX() {
  const [mx, my] = profile.mouthPoint;
  return (
    <g id="say" opacity="0">
      <g id="say-harsh" className="pulse" stroke="#FF6B5E" strokeWidth="3" fill="none" opacity="0">{arcs(mx, my, 6, 34, 9).map((d, i) => <path key={i} d={d} strokeOpacity={1 - i * 0.13} />)}</g>
      <g id="say-soft" className="pulse slow" stroke="#36CFD6" strokeWidth="2.5" fill="none" opacity="0">{arcs(mx, my, 5, 44, 0).map((d, i) => <path key={i} d={d} strokeOpacity={1 - i * 0.16} />)}</g>
    </g>
  );
}

function SurroundFX() {
  // the person stands on the right facing left; waves arrive from many directions
  const busy = Array.from({ length: 14 }, (_, i) => {
    const y = 40 + rand(i + 3) * 520, x0 = 40 + rand(i + 7) * 240, amp = 6 + rand(i) * 10, len = 140 + rand(i + 1) * 140;
    let d = `M${x0} ${y}`; for (let k = 1; k <= 10; k++) d += ` Q${x0 + (len / 10) * (k - 0.5)} ${y + (k % 2 ? -amp : amp)} ${x0 + (len / 10) * k} ${y}`;
    return d;
  });
  return (
    <g id="surround" opacity="0">
      <g id="sur-busy" className="jitter slow" stroke="#F5C542" strokeWidth="2.2" fill="none" opacity="0">
        {busy.map((d, i) => <path key={i} d={d} stroke={['#F5C542', '#FF6B5E', '#8FA0FF', '#F2802E'][i % 4]} strokeOpacity="0.8" />)}
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={60 + rand(i + 30) * 260} cy={50 + rand(i + 40) * 500} r={6} fill="#FF6B5E" />)}
      </g>
      <g id="sur-calm" className="pulse slow" stroke="#36CFD6" strokeWidth="2" fill="none" opacity="0">
        {arcs(420, 230, 4, 50, 0, -1).map((d, i) => <path key={i} d={d} strokeOpacity={0.7 - i * 0.12} />)}
        <circle cx="180" cy="260" r="46" fill="#36CFD6" fillOpacity="0.08" stroke="#36CFD6" strokeOpacity="0.4" />
      </g>
    </g>
  );
}

function PracticeFX() {
  const c = seated.chakras;
  return (
    <g id="practice">
      <circle id="spine-light" cx="500" cy={c.root} r="14" fill="#fff" opacity="0" filter={`url(#${pfx}glow)`} />
      <g id="bowl" opacity="0" transform="translate(0 300)"><g transform="translate(0 130)">
        <g id="bowl-waves" fill="none" stroke="#36CFD6" strokeWidth="2.5">
          {[0, 1, 2, 3].map((i) => <ellipse key={i} className="bw" cx="500" cy="1330" rx={120 + i * 10} ry={34 + i * 3} opacity="0" />)}
        </g>
        <path d="M400 1300 L600 1300 Q590 1385 500 1392 Q410 1385 400 1300 Z" fill="#36CFD6" fillOpacity="0.18" stroke="#F4F1EA" strokeWidth="3" filter={`url(#${pfx}glow)`} />
        <ellipse cx="500" cy="1300" rx="100" ry="16" fill="none" stroke="#F4F1EA" strokeWidth="2.5" />
        <g id="mallet" transform="translate(220 -80) rotate(-30 640 1260)">
          <rect x="610" y="1150" width="14" height="150" rx="7" fill="#C3CBEA" />
          <rect x="604" y="1288" width="26" height="34" rx="12" fill="#F4F1EA" />
        </g>
      </g></g>
    </g>
  );
}

export default function Stage() {
  return (
    <svg id="scene" className="scene" role="img" aria-label="An illustrated person whose energy layers change as you scroll">
      <Defs pfx={pfx} /><Defs pfx="sl-" /><Defs pfx="ss-" />
      <g id="cam">
        <Aura pose="standing" pfx={pfx} />
        <Torus pose="standing" pfx={pfx} />
        <g id="poses">
          <StandingBack pfx={pfx} />
          <StandingFront pfx={pfx} />
          <Profile pfx={pfx} />
          <g id="profL" transform="matrix(-1 0 0 1 1000 0)"><Profile pfx="sl-" /></g>
          <g id="seatedWrap" opacity="0"><g id="breathe"><Seated pfx={pfx} /></g></g>
        </g>
        <MeridiansStanding pfx={pfx} />
        <Tree pose="standing" pfx={pfx} />
        <Chakras pose="standing" pfx={pfx} />
        <Kundalini pose="standing" pfx={pfx} />
        <Merkaba pose="standing" pfx={pfx} />
        <g id="seatedLayers" opacity="0"><Chakras pose="seated" pfx="ss-" lit /></g>
        <ThinkFX /><SayFX /><SurroundFX /><PracticeFX />
      </g>
    </svg>
  );
}
