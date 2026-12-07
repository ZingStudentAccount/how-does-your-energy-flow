// Hero + intro visuals.
import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { site, intro, COLORS, CHAPTER_COLORS, groups, nw } from '../content.js';
import { director, goId, next } from '../engine/director.js';
import { sound } from '../engine/sound.js';
import { loop, reduceMotion } from '../scene/layers.jsx';
import { smooth } from '../lib/geom.js';
import { GroupSymbol } from './ui.jsx';
import Figure from '../scene/Figure.jsx';
import { Wave } from '../scene/scenes2.jsx';

export const heroCtl = { buzz: () => {} };
const RAINBOW = [COLORS.root, COLORS.sacral, COLORS.solar, COLORS.heart, COLORS.throat, COLORS.thirdEye, COLORS.crown];

/* ---------- The title ----------
   • A thin rainbow outline + glow appears only where the cursor is (a soft spotlight mask).
   • "Energy" is outline-only. Hover: it buzzes like a phone, then fills with a rainbow. */
export function HeroTitle() {
  const svg = useRef(), spot = useRef(), en = useRef(), enFill = useRef(), l2a = useRef(), l2b = useRef(), l2c = useRef(), l2d = useRef();
  useLayoutEffect(() => {
    const place = () => {
      const s = svg.current; if (!s) return;
      const eW = en.current.getComputedTextLength(), fW = l2b.current.getComputedTextLength(), gap = 34;
      const start = 500 - (eW + gap + fW) / 2;
      [en.current, enFill.current, l2c.current].forEach((t) => t.setAttribute('x', start));
      [l2b.current, l2d.current, l2a.current].forEach((t) => t.setAttribute('x', start + eW + gap));
    };
    place(); document.fonts?.ready.then(place);
  }, []);
  useEffect(() => {
    const s = svg.current, pt = s.createSVGPoint(), reduce = reduceMotion();
    const move = (e) => {
      pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(s.getScreenCTM().inverse());
      gsap.to(spot.current, { attr: { cx: p.x, cy: p.y }, duration: 0.25, overwrite: 'auto' });
    };
    const leave = () => gsap.to(spot.current, { attr: { cx: -400, cy: -400 }, duration: 0.6 });
    s.addEventListener('pointermove', move); s.addEventListener('pointerleave', leave);
    const g = s.querySelector('.energy');
    const buzz = () => {
      if (reduce) return;
      gsap.killTweensOf(g);
      const tl = gsap.timeline();
      for (let k = 0; k < 16; k++) tl.to(g, { x: (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 4, duration: 0.035, ease: 'none' });
      tl.to(g, { x: 0, y: 0, duration: 0.06 });
    };
    heroCtl.buzz = buzz;
    const over = () => { buzz(); g.classList.add('lit'); };
    const out = () => g.classList.remove('lit');
    g.addEventListener('pointerenter', over); g.addEventListener('pointerleave', out);
    // hold the starry sky a beat, then wipe each line in, left to right
    const d = reduce ? 0 : 1;
    gsap.timeline({ delay: reduce ? 0 : 1.1 })
      .to(s.querySelector('.wipe-r1'), { attr: { x: 0 }, duration: 0.9 * d + 0.01, ease: 'power2.out' })
      .to(s.querySelector('.wipe-r2'), { attr: { x: 0 }, duration: 0.9 * d + 0.01, ease: 'power2.out' }, '-=0.45');
    const t = setTimeout(buzz, 2700);
    return () => { clearTimeout(t); s.removeEventListener('pointermove', move); s.removeEventListener('pointerleave', leave); };
  }, []);
  const T = { fontFamily: 'Cinzel, serif', fontWeight: 700, fontSize: 104, textAnchor: 'middle' };
  const Ts = { ...T, textAnchor: 'start' };
  return (
    <svg ref={svg} className="hero-title" viewBox="0 -20 1000 320" role="img" aria-label="How Does Your Energy Flow?">
      <defs>
        <linearGradient id="rbw" x1="0" y1="0" x2="1" y2="0">{RAINBOW.map((c, i) => <stop key={i} offset={i / 6} stopColor={c} />)}</linearGradient>
        <linearGradient id="rbwFill" x1="0" y1="0" x2="1" y2="1">{RAINBOW.map((c, i) => <stop key={i} offset={i / 6} stopColor={c} />)}</linearGradient>
        <radialGradient id="spotG"><stop offset="0" stopColor="#fff" /><stop offset="0.55" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <mask id="spotM" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1200" height="500"><circle ref={spot} cx="-400" cy="-400" r="95" fill="url(#spotG)" /></mask>
        <filter id="tglow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <filter id="softglow" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b" /><feFlood floodColor="#B9C4FF" floodOpacity="0.55" /><feComposite in2="b" operator="in" result="g" /><feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <linearGradient id="wipeG" x1="0" x2="1" y1="0" y2="0"><stop offset="0.82" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id="wipe1" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1400" height="500"><rect className="wipe-r1" x="-1400" y="-60" width="1300" height="230" fill="url(#wipeG)" /></mask>
        <mask id="wipe2" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1400" height="500"><rect className="wipe-r2" x="-1400" y="150" width="1300" height="200" fill="url(#wipeG)" /></mask>
      </defs>
      {/* line 1 + "Flow?": spotlight rainbow stroke drawn UNDER the cream fill, so only the outer edge shows */}
      <g className="t-line l1" mask="url(#wipe1)" filter="url(#softglow)">
        <g mask="url(#spotM)" filter="url(#tglow)"><text x="500" y="110" style={T} fill="none" stroke="url(#rbw)" strokeWidth="5" strokeLinejoin="round">How Does Your</text></g>
        <text x="500" y="110" style={T} fill="#F4F1EA">How Does Your</text>
      </g>
      <g className="t-line l2" mask="url(#wipe2)">
        <g mask="url(#spotM)" filter="url(#tglow)"><text ref={l2a} x="560" y="250" style={Ts} fill="none" stroke="url(#rbw)" strokeWidth="5" strokeLinejoin="round">Flow?</text></g>
        <text ref={l2b} x="560" y="250" style={Ts} fill="#F4F1EA" filter="url(#softglow)">Flow?</text>
        <text ref={l2d} x="560" y="250" style={Ts} fill="none" opacity="0">Flow?</text>
        <g className="energy clickable">
          <text ref={en} x="200" y="250" style={Ts} fill="none" stroke="#E6EBFF" strokeWidth="5" strokeLinejoin="round" filter="url(#tglow)" className="en-stroke">Energy</text>
          <text ref={enFill} x="200" y="250" style={Ts} fill="#0C1240" className="en-fill">Energy</text>
          <text ref={l2c} x="200" y="250" style={Ts} fill="url(#rbwFill)" className="en-rainbow">Energy</text>
        </g>
      </g>
    </svg>
  );
}

/* ---------- Systems line along the bottom of the hero ---------- */
const ICONS = [
  ['chakras', 'Chakras', (c) => <g><circle r="13" fill="none" stroke={c} strokeWidth="2.5" /><circle r="5" fill={c} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.047) * 13} cy={Math.sin(i * 1.047) * 13} r="3.4" fill={c} />)}</g>],
  ['tree', 'Tree of Life', (c) => <g stroke={c} strokeWidth="2" fill="none"><path d="M0 -18 L-9 -10 L-9 4 L0 18 L9 4 L9 -10 Z M0 -18 V18 M-9 -10 L9 -10 M-9 4 L9 4" />{[[0, -18], [-9, -10], [9, -10], [-9, 4], [9, 4], [0, 18], [0, -2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={c} stroke="none" />)}</g>],
  ['meridians', 'Qi & Meridians', (c) => <path d="M-16 14 C-8 -16 8 16 16 -14" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />],
  ['kundalini', 'Kundalini', (c) => <path d="M0 18 C-14 10 14 2 0 -6 C-12 -12 8 -18 2 -20" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />],
  ['aura', 'Aura', (c) => <g><ellipse rx="14" ry="19" fill={c} opacity="0.28" /><ellipse rx="14" ry="19" fill="none" stroke={c} strokeWidth="2" /><circle r="4" fill={c} /></g>],
  ['torus', 'Torus', (c) => <g fill="none" stroke={c} strokeWidth="2"><ellipse rx="18" ry="11" /><ellipse rx="6" ry="11" /><path d="M-18 0 Q0 -14 18 0" /></g>],
  ['merkaba', 'Mer-Ka-Ba', (c) => <g fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round"><path d="M0 -19 L16 9 L-16 9 Z" /><path d="M0 19 L-16 -9 L16 -9 Z" /></g>],
];
export function HeroSystems() {
  const svg = useRef();
  useEffect(() => {
    const s = svg.current, wv = s.querySelector('.hs-wave'), wv2 = s.querySelector('.hs-wave2'), dot = s.querySelector('.hs-dot'), trail = s.querySelector('.hs-trail'), icons = [...s.querySelectorAll('.hs-icon')], reduce = reduceMotion();
    const xs = ICONS.map((_, i) => 120 + i * 160);
    const draw = (t) => {
      if (director.cur.s !== 0) return;
      const T = reduce ? 0 : t / 1000, lvl = sound.on ? sound.level() : 0, amp = 18 + lvl * 120;
      const pts = []; for (let x = 0; x <= 1200; x += 12) pts.push([x, 80 + Math.sin(x / 80 + T * 1.6) * amp * Math.sin((x / 1200) * Math.PI) * 0.6 + Math.sin(x / 31 + T * 4) * lvl * 30]);
      wv.setAttribute('d', smooth(pts));
      wv2.setAttribute('d', smooth(pts.map(([x, y]) => [x, 160 - y])));
      icons.forEach((ic, i) => { const x = xs[i], y = 80 + Math.sin(x / 80 + T * 1.6) * amp * Math.sin((x / 1200) * Math.PI) * 0.6; ic.setAttribute('transform', `translate(${x} ${y.toFixed(1)})`); });
      const u = (T * 0.07) % 1, L = wv.getTotalLength(), p = wv.getPointAtLength(u * L);
      dot.setAttribute('cx', p.x.toFixed(1)); dot.setAttribute('cy', p.y.toFixed(1));
      trail.setAttribute('stroke-dasharray', `0 ${Math.max(0, u * L - 140)} 140 ${L}`);
      trail.setAttribute('d', wv.getAttribute('d'));
    };
    return loop.add(draw);
  }, []);
  return (
    <svg ref={svg} className="hero-systems" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMid meet" aria-label="The seven systems in this story">
      <path className="hs-wave2" fill="none" stroke="#B98BF5" strokeOpacity="0.3" strokeWidth="1.4" />
      <path className="hs-wave" fill="none" stroke="#9FB0FF" strokeOpacity="0.55" strokeWidth="2" />
      <path className="hs-trail" fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="2.6" strokeLinecap="round" />
      {ICONS.map(([k, label, draw]) => (
        <g key={k} className="hs-icon clickable" role="button" tabIndex="0" aria-label={`Go to ${label}`} onClick={() => goId(k)} onKeyDown={(e) => e.key === 'Enter' && goId(k)}>
          <circle r="30" fill="#0B1033" fillOpacity="0.7" stroke={CHAPTER_COLORS[k]} strokeOpacity="0.4" />
          {draw(CHAPTER_COLORS[k])}
          <title>{label}</title>
        </g>
      ))}
      <circle className="hs-dot" r="6" fill="#FFFFFF" />
    </svg>
  );
}

export function Hero() {
  return (
    <div className="hero">
      <h1 className="sr-only">How Does Your Energy Flow?</h1>
      <div className="hero-copy anim">
        <HeroTitle />
        <p className="lede">{nw(site.lede)}</p>
      </div>
      <div className="hero-bottom anim">
        <HeroSystems />
        <button type="button" className="scroll-hint" onClick={() => next()}>
          <span>Scroll to begin</span><span className="hint-line" aria-hidden="true"><i /></span>
        </button>
      </div>
    </div>
  );
}

/* ---------- Intro visuals ---------- */
const forms = (() => {
  const N = 56, F = [[], [], [], []];
  for (let i = 0; i < N; i++) {
    const u = i / N, a = u * Math.PI * 2;
    F[0].push([200 + Math.cos(a) * 120, 200 + Math.sin(a) * 120]); // ring (light)
    F[1].push([40 + u * 320, 200 + Math.sin(u * Math.PI * 4) * 70]); // wave (sound)
    F[2].push([200 + Math.cos(a * 3) * (20 + u * 140), 200 + Math.sin(a * 3) * (20 + u * 140)]); // spiral (motion)
    F[3].push([200 + Math.cos(a) * (u % 0.25 < 0.125 ? 150 : 60), 200 + Math.sin(a) * (u % 0.25 < 0.125 ? 150 : 60)]); // burst (heat)
  }
  return F;
})();
export const introCtl = {};
export function EnergyForms() {
  const ref = useRef();
  useEffect(() => {
    const dots = [...ref.current.querySelectorAll('circle')], labels = [...ref.current.parentElement.querySelectorAll('.form-lbl')];
    const tl = gsap.timeline({ repeat: -1, paused: true });
    [1, 2, 3, 0].forEach((f, k) => {
      tl.to(dots, { attr: { cx: (i) => forms[f][i][0], cy: (i) => forms[f][i][1] }, duration: 1.6, ease: 'power2.inOut', stagger: 0.008 }, k * 3);
      tl.to(labels, { autoAlpha: (i) => (i === f ? 1 : 0), duration: 0.6 }, k * 3 + 0.6);
    });
    introCtl.energy = { set active(v) { v && !reduceMotion() ? tl.play() : tl.pause(); } };
    gsap.set(labels, { autoAlpha: (i) => (i === 0 ? 1 : 0) });
  }, []);
  return (
    <div className="viz energy-viz">
      <svg ref={ref} viewBox="0 0 400 400" aria-hidden="true">
        <defs><radialGradient id="dotG"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={COLORS.frequency} stopOpacity="0" /></radialGradient></defs>
        {forms[0].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 6 : 4} fill={i % 3 ? '#E6EBFF' : COLORS.frequency} />)}
      </svg>
      <div className="form-lbls" aria-hidden="true">{['Light', 'Sound', 'Motion', 'Heat'].map((l) => <span key={l} className="form-lbl">{l}</span>)}</div>
    </div>
  );
}

export function Vibration() {
  return (
    <div className="viz vib-viz" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="atom">
        <circle cx="100" cy="100" r="12" fill={COLORS.frequency} className="nucleus" />
        {[0, 60, 120].map((r, i) => (
          <g key={r} transform={`rotate(${r} 100 100)`}>
            <ellipse cx="100" cy="100" rx="80" ry="26" fill="none" stroke="#C9D2FF" strokeOpacity="0.5" strokeWidth="1.6" />
            <g className="orbit" style={{ animationDuration: `${2.4 + i * 0.7}s` }}><circle cx="180" cy="100" r="6" fill="#FFFFFF" /></g>
          </g>
        ))}
      </svg>
      <div className="vib-waves">
        <div><Wave mood={0} w={300} h={60} color={COLORS.frequency} /><small>Low frequency · slow vibration</small></div>
        <div><WaveFast /><small>High frequency · fast vibration</small></div>
      </div>
    </div>
  );
}
function WaveFast() {
  const ref = useRef();
  useEffect(() => { const p = ref.current, r = reduceMotion(); return loop.add((t) => { if (!p.closest('.step.active')) return; const pts = []; for (let x = 0; x <= 300; x += 4) pts.push([x, 30 + Math.sin(x / 9 + (r ? 0 : t / 120)) * 18 * Math.sin((x / 300) * Math.PI)]); p.setAttribute('d', smooth(pts)); }); }, []);
  return <svg className="wave" viewBox="0 0 300 60" aria-hidden="true"><path ref={ref} fill="none" stroke={COLORS.crown} strokeWidth="3" style={{ filter: `drop-shadow(0 0 6px ${COLORS.crown})` }} /></svg>;
}

export function LifeForce() {
  return (
    <div className="viz lf-viz">
      <svg viewBox="200 -40 600 1560" className="lf-fig" aria-hidden="true">
        <defs><radialGradient id="lfG"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" /><stop offset="1" stopColor={COLORS.frequency} stopOpacity="0" /></radialGradient></defs>
        <ellipse cx="500" cy="760" rx="420" ry="820" fill="url(#lfG)" className="lf-glow" />
        <Figure id="lf-fig" pose="stand" face="calm" />
      </svg>
      <ul className="lf-names">
        {intro.lifeforce.names.map(([n, c, m], i) => (
          <li key={n} className={`lf-name n${i}`} style={{ animationDelay: `${i * 0.5}s` }}><strong>{n}</strong><span>{c}</span><em>{m}</em></li>
        ))}
      </ul>
    </div>
  );
}

export function WaysRow({ items, color }) {
  return (
    <ul className="three">
      {items.map(([k, name, tag]) => (
        <li key={k}>
          <button type="button" className="three-btn" onClick={() => goId(k)}>
            <GroupSymbol kind={k} colors={[color]} size={130} />
            <strong>{name}</strong>
            <span>{tag}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function ThreeWays() {
  return (
    <ul className="three">
      {['centers', 'flows', 'fields'].map((k) => (
        <li key={k}>
          <button type="button" className="three-btn" onClick={() => goId(`group-${k}`)}>
            <GroupSymbol kind={k} size={130} />
            <strong>{groups[k].name}</strong>
            <span>{groups[k].tag}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
