import { Defs, Standing, Profile, Seated, POV, Meridians, Chakras, Kundalini, Tree, Aura, Torus, Merkaba } from '../scene/layers.jsx';
import { profile, seated } from '../lib/poses.js';

const pfx = 's-';
const rand = (i) => { const x = Math.sin(i * 999.13) * 10000; return x - Math.floor(x); };

// What You Think: a few tight jagged loops vs. slow open rings around the head
function ThinkFX() {
  const jag = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2, r = 150 + rand(i) * 25, cx = 500 + Math.cos(a) * r, cy = 150 + Math.sin(a) * r * 0.75;
    let d = `M${(cx - 26).toFixed(0)} ${cy.toFixed(0)}`; for (let k = 1; k <= 6; k++) d += ` l9 ${k % 2 ? -11 : 11}`;
    return d;
  });
  return (
    <g id="think" opacity="0">
      <g id="think-tense" className="jitter" stroke="#FF6B5E" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0">
        <ellipse cx="500" cy="150" rx="128" ry="104" strokeDasharray="6 10" strokeOpacity="0.6" />
        {jag.map((d, i) => <path key={i} d={d} />)}
      </g>
      <g id="think-calm" fill="none" stroke="#36CFD6" strokeWidth="2.4" opacity="0">
        {[0, 1, 2].map((i) => <ellipse key={i} className="ripple" style={{ animationDelay: `${-i * 1.4}s` }} cx="500" cy="150" rx={120} ry={96} />)}
      </g>
    </g>
  );
}

function arcs(x, y, n, step, jag, dir = 1) {
  return Array.from({ length: n }, (_, i) => {
    const r = 36 + i * step, pts = [];
    for (let k = 0; k <= 16; k++) { const a = -0.6 + 1.2 * (k / 16), rr = r + (jag ? (k % 2 ? jag : -jag) : 0); pts.push(`${(x + dir * Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`); }
    return 'M' + pts.join(' L');
  });
}
function SayFX({ id, dir }) {
  const [mx, my] = profile.mouth, x = dir === 1 ? mx : 1000 - mx;
  return (
    <g id={id} opacity="0">
      <g className="say-harsh wavesOut" stroke="#FF6B5E" strokeWidth="3.4" fill="none" strokeLinejoin="round" opacity="0">{arcs(x, my, 6, 40, 10, dir).map((d, i) => <path key={i} d={d} style={{ animationDelay: `${-i * 0.12}s` }} />)}</g>
      <g className="say-soft wavesOut slow" stroke="#36CFD6" strokeWidth="2.8" fill="none" opacity="0">{arcs(x, my, 5, 52, 0, dir).map((d, i) => <path key={i} d={d} style={{ animationDelay: `${-i * 0.5}s` }} />)}</g>
    </g>
  );
}

function PracticeFX() {
  const c = seated.chakras;
  return (
    <g id="practice">
      <circle id="spine-light" cx="500" cy={c.root} r="16" fill="#fff" opacity="0" filter={`url(#${pfx}glow)`} />
      <g id="focus-chakra" opacity="0" transform={`translate(500 ${c.heart})`}>
        <circle r="60" fill="#5BD45B" opacity="0.2" /><image href="/art/chakra-heart.webp" x="-28" y="-28" width="56" height="56" />
      </g>
      <g id="mantra" opacity="0" fill="none" stroke="#B98BF5" strokeWidth="2.4">
        {[0, 1, 2].map((i) => <circle key={i} className="ripple" style={{ animationDelay: `${-i * 1.2}s` }} cx="500" cy="530" r="70" />)}
      </g>
      <g id="breath-waves" opacity="0" fill="none" stroke="#36CFD6" strokeWidth="2.2">
        {[0, 1, 2].map((i) => <ellipse key={i} className="ripple slow" style={{ animationDelay: `${-i * 2.6}s` }} cx="500" cy="860" rx="300" ry="340" />)}
      </g>
      <g id="bowl" opacity="0">
        <g id="bowl-waves" fill="none" stroke="#36CFD6" strokeWidth="3">
          {[0, 1, 2, 3].map((i) => <ellipse key={i} className="bw" cx="500" cy="1420" rx="130" ry="38" opacity="0" />)}
        </g>
        <path d="M392 1380 L608 1380 Q598 1472 500 1480 Q402 1472 392 1380 Z" fill="#36CFD6" fillOpacity="0.16" stroke="#F4F1EA" strokeWidth="3" />
        <ellipse cx="500" cy="1380" rx="108" ry="17" fill="none" stroke="#F4F1EA" strokeWidth="2.6" />
        <g id="mallet"><rect x="660" y="1200" width="14" height="170" rx="7" fill="#C3CBEA" transform="rotate(28 667 1370)" /><rect x="652" y="1355" width="30" height="40" rx="14" fill="#F4F1EA" transform="rotate(28 667 1370)" /></g>
      </g>
    </g>
  );
}

// Moving meditation: ribbons of qi sweeping around the standing figure's arms
function MoveFX() {
  return (
    <g id="move" opacity="0" fill="none" strokeLinecap="round">
      {[['#B8F05A', 'M240 900 C260 600 420 380 500 330 C580 380 740 600 760 900'], ['#7FD4FF', 'M300 1000 C200 760 300 460 500 420 C700 460 800 760 700 1000'], ['#C77DFF', 'M360 1200 C220 980 260 700 500 640 C740 700 780 980 640 1200']].map(([c, d], i) => (
        <path key={i} className="ribbon" d={d} stroke={c} strokeWidth="5" pathLength="1" style={{ animationDelay: `${-i * 1.3}s` }} />
      ))}
    </g>
  );
}

export default function Stage() {
  return (
    <svg id="scene" className="scene" aria-hidden="true">
      <Defs pfx={pfx} /><Defs pfx="sl-" />
      <g id="cam">
        <Aura pose="standing" pfx={pfx} />
        <Torus pose="standing" pfx={pfx} />
        <g id="poses">
          <Standing view="back" pfx={pfx} />
          <Standing view="front" pfx={pfx} />
          <g id="profR"><Profile pfx={pfx} /></g>
          <g id="profL" transform="matrix(-1 0 0 1 1000 0)"><Profile pfx="sl-" /></g>
          <g id="seatedWrap" opacity="0"><g id="breathe"><Seated pfx={pfx} /></g></g>
          <g id="povWrap" transform="translate(3000 0)" opacity="0"><POV pfx={pfx} /></g>
        </g>
        <MoveFX />
        <g id="heartfield" fill="none" stroke="#FF7AD9" strokeWidth="2.4">
          {[0, 1, 2, 3].map((i) => <circle key={i} className="ripple" style={{ animationDelay: `${-i * 0.9}s` }} cx="500" cy="441" r="150" />)}
          <circle cx="500" cy="441" r="16" fill="#FF7AD9" stroke="none" className="beat-dot" />
        </g>
        <Meridians pfx={pfx} />
        <Tree pose="standing" pfx={pfx} />
        <Chakras pose="standing" pfx={pfx} />
        <Kundalini pose="standing" pfx={pfx} />
        <Merkaba pose="standing" pfx={pfx} />
        <ThinkFX />
        <SayFX id="sayR" dir={1} /><SayFX id="sayL" dir={-1} />
        <PracticeFX />
      </g>
    </svg>
  );
}
