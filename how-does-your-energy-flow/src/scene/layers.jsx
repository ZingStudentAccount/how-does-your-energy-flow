// Every visual layer of the scene, drawn in "world" space (x 0–1000, figure ~74–1470).
// Layers take a `pfx` so the Part Four model can draw a second, seated copy.
import { useEffect, useRef } from 'react';
import { director, go } from '../engine/director.js';
import { LANDMARKS } from '../lib/figure.js';
import { meridians, MERIDIAN_ORDER, MERIDIAN_COLORS } from '../lib/meridians.js';
import { smooth } from '../lib/geom.js';
import { COLORS } from '../content.js';

import { Art, ART, ART_META } from './Art.jsx';
export const CREAM = '#F4F1EA';
export const CHAKRA_ORDER = ['root', 'sacral', 'solar', 'heart', 'throat', 'thirdEye', 'crown'];
export const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lm = (pose) => LANDMARKS[pose === 'seated' ? 'seated' : 'stand'];

// One shared animation loop; callbacks run only while registered.
export const loop = (() => {
  const subs = new Set(); let raf = 0;
  const tick = (t) => { subs.forEach((f) => f(t)); raf = subs.size ? requestAnimationFrame(tick) : 0; };
  return { add(f) { subs.add(f); if (!raf) raf = requestAnimationFrame(tick); return () => subs.delete(f); } };
})();

// Soft, feathered glow: a radial gradient that fades fully to zero at its edge.
export const Feather = ({ id, color, inner = 0.55 }) => (
  <radialGradient id={id}>
    <stop offset="0" stopColor={color} stopOpacity={inner} />
    <stop offset="0.35" stopColor={color} stopOpacity={inner * 0.55} />
    <stop offset="0.7" stopColor={color} stopOpacity={inner * 0.16} />
    <stop offset="1" stopColor={color} stopOpacity="0" />
  </radialGradient>
);

/* ---------------- Meridians ---------------- */
export function Meridians({ pfx = '', onPick }) {
  const grp = (view) => (
    <g id={`${pfx}mer-${view}`} clipPath={`url(#${pfx}merClip-${view})`}>
      {MERIDIAN_ORDER.map((id) => (
        <g key={id} className={`mer mer-${id}`} data-id={id} style={{ '--mc': MERIDIAN_COLORS[id] }} onClick={onPick ? () => onPick(id) : undefined}>
          {meridians[id][view].map((d, i) => (
            <g key={i}>
              <path className="hit" d={d} />
              <path className="route" d={d} pathLength="1" />
              <path className="flow" d={d} pathLength="1" style={{ animationDelay: `${-((i * 0.7 + id.length) % 3.6)}s` }} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
  const clip = (view, k) => { const a = ART[k].fill; return <clipPath id={`${pfx}merClip-${view}`}><path d={a.d} transform={`matrix(${a.m.join(' ')})`} /></clipPath>; };
  return <g id={`${pfx}meridians`} className="meridians"><defs>{clip('front', 'standFront')}{clip('back', 'standBack')}</defs>{grp('front')}{grp('back')}</g>;
}

// Simplified network for the seated pose (Part Four).
export function MeridiansSeated({ pfx }) {
  // Traced from Zing's own seated infographic figure and fitted to the seated drawing; clipped to the body.
  const a = ART.seated.fill, m = ART.seatedMeridians.line;
  return (
    <g id={`${pfx}meridians`} className="meridians seated-mer">
      <defs><clipPath id={`${pfx}merClipS`}><path d={a.d} transform={`matrix(${a.m.join(' ')})`} /></clipPath></defs>
      <g clipPath={`url(#${pfx}merClipS)`}><path d={m.d} transform={`matrix(${m.m.join(' ')})`} fill="#FF6B5E" opacity="0.9" /></g>
    </g>
  );
}

/* ---------------- Chakras (real symbols, feathered halos) ---------------- */
export function Chakras({ pose = 'stand', pfx = '', size, onPick }) {
  const c = lm(pose).chakras, s = size ?? 54;
  return (
    <g id={`${pfx}chakras`} className="chakras">
      <defs>{CHAKRA_ORDER.map((k) => <Feather key={k} id={`${pfx}cg-${k}`} color={COLORS[k]} inner={0.75} />)}</defs>
      {CHAKRA_ORDER.map((k) => (
        <g key={k} id={`${pfx}chakra-${k}`} className="chakra" data-k={k} transform={`translate(500 ${c[k]})`} onClick={onPick ? () => onPick(k) : undefined}>
          <circle className="halo" r={s * 1.6} fill={`url(#${pfx}cg-${k})`} />
          <circle className="ring" r={s * 0.5} fill="none" stroke={CREAM} strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="3 5" />
          <image className="sym" href={`/art/chakra-${k}.webp`} x={-s / 2} y={-s / 2} width={s} height={s} />
        </g>
      ))}
    </g>
  );
}

/* ---------------- Kundalini: one serpent spiralling up, three channels ---------------- */
export const snakeCtl = {};
function spinePath(pose) {
  const c = lm(pose).chakras, base = c.root + 46, pts = [];
  const N = 70, turns = 2.4;
  for (let i = 0; i <= N; i++) { const a = (i / N) * turns * Math.PI * 2, rr = 10 + (i / N) * 50; pts.push([500 + Math.cos(a) * rr, base + Math.sin(a) * rr * 0.45]); }
  const coilEnd = pts.length;
  // helix up the spine, crossing the centre at every chakra
  const ys = CHAKRA_ORDER.map((k) => c[k]);
  const last = pts[pts.length - 1];
  const H = 160;
  for (let i = 1; i <= H; i++) {
    const u = i / H, y = last[1] + (c.crown - 10 - last[1]) * u;
    // phase so that crossings line up with chakra heights
    let seg = 0; while (seg < ys.length - 2 && y < ys[seg + 1]) seg++;
    const y0 = seg === 0 ? last[1] : ys[seg], y1 = ys[seg + 1] ?? c.crown;
    const t = Math.min(1, Math.max(0, (y0 - y) / (y0 - y1 || 1)));
    const amp = 30 * (1 - u * 0.45) * Math.min(1, u * 6);
    const x = 500 + Math.sin(t * Math.PI) * amp * (seg % 2 ? -1 : 1) + (1 - Math.min(1, u * 6)) * (last[0] - 500);
    pts.push([x, y]);
  }
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, cum, coilLen: cum[coilEnd - 1], total: cum[cum.length - 1] };
}

export function Kundalini({ pose = 'stand', pfx = '', on = false }) {
  const ref = useRef();
  useEffect(() => {
    const kp = spinePath(pose), c = lm(pose).chakras;
    const LEN = 520;
    const ctl = (snakeCtl[pfx] ||= { p: on ? 1 : 0, awake: on ? 1 : 0, active: on, ch: on ? 1 : 0, idaP: on ? 1 : 0, pinP: on ? 1 : 0 });
    const el = ref.current, body = el.querySelector('.sbody'), scales = el.querySelector('.sbody-scales'), bellies = el.querySelectorAll('.sbelly'), belly = { setAttribute: (k, v) => bellies.forEach((b) => b.setAttribute(k, v)) }, head = el.querySelector('.shead'), tongue = el.querySelector('.stongue');
    const ida = el.querySelector('.ida'), pin = el.querySelector('.pin'), idaTip = el.querySelector('.ida-tip'), pinTip = el.querySelector('.pin-tip');
    const at = (s) => {
      s = Math.max(0, Math.min(kp.total, s)); let i = 1; while (i < kp.cum.length - 1 && kp.cum[i] < s) i++;
      const t = (s - kp.cum[i - 1]) / (kp.cum[i] - kp.cum[i - 1] || 1), a = kp.pts[i - 1], b = kp.pts[i];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
    };
    const reduce = reduceMotion();
    const ys = CHAKRA_ORDER.map((k) => c[k]);
    const draw = (time = 0) => {
      const T = reduce ? 0 : time / 1000;
      const hs = kp.coilLen * 0.98 + ctl.p * (kp.total - kp.coilLen);
      const N = 80, L = [], R = [], C = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N, s = hs - LEN * (1 - u);
        let [px, py, ang] = at(s);
        const wig = Math.sin(u * 10 - T * 2.4) * 3.5 * ctl.awake;
        px += -Math.sin(ang) * wig; py += Math.cos(ang) * wig;
        // thin tail, full body, and a neck exactly as wide as the head's neck (half-width 9)
        const w = u < 0.35 ? 1.2 + 9.8 * Math.sin((u / 0.35) * Math.PI / 2) : 11 - 2 * Math.max(0, (u - 0.75) / 0.25);
        L.push([px - Math.sin(ang) * w, py + Math.cos(ang) * w]); R.push([px + Math.sin(ang) * w, py - Math.cos(ang) * w]); C.push([px, py, ang]);
      }
      const f = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      // smooth outline (curves through the points, no corners)
      const bd = closedCurve([...L, ...R.reverse()]);
      body.setAttribute('d', bd); scales.setAttribute('d', bd); belly.setAttribute('d', bd);
      const [hx, hy, ha] = C[C.length - 1];
      head.setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(ha * 180 / Math.PI).toFixed(1)})`);
      tongue.setAttribute('opacity', ctl.awake > 0.5 && Math.sin(T * 4) > 0.55 ? 1 : 0);
      // Ida and Pingala: weave up the spine, crossing at each chakra, oscillating
      // They grow up the back from the root, `prog` (0..1) = how far they have climbed.
      const ph = Math.sin(T * 1.3) * 0.16, amp = 46;
      const ch = (sgn, prog) => {
        if (prog <= 0.001) return '';
        const pts = [[500, c.root]];
        for (let i = 0; i < ys.length - 2; i++) {
          const y0 = ys[i], y1 = ys[i + 1], m = (y0 + y1) / 2, qx = 500 + sgn * (i % 2 ? -1 : 1) * amp * (1 + ph * (i % 2 ? 1 : -1));
          for (let k = 1; k <= 14; k++) { const u = k / 14, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), cc = u * u; pts.push([a * 500 + b * qx + cc * 500, a * y0 + b * m + cc * y1]); }
        }
        pts.push([500, c.thirdEye]);
        const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
        const stop = cum[cum.length - 1] * Math.min(1, prog), out = [pts[0]];
        for (let i = 1; i < pts.length; i++) {
          if (cum[i] <= stop) { out.push(pts[i]); continue; }
          const t = (stop - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]); break;
        }
        return 'M' + out.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L');
      };
      ida.setAttribute('d', ch(-1, ctl.idaP)); pin.setAttribute('d', ch(1, ctl.pinP));
      const tip = (el, d) => { const m = d.match(/([-\d.]+) ([-\d.]+)$/); if (m && d.length > 20) { el.setAttribute('cx', m[1]); el.setAttribute('cy', m[2]); el.setAttribute('opacity', 1); } else el.setAttribute('opacity', 0); };
      tip(idaTip, ida.getAttribute('d')); tip(pinTip, pin.getAttribute('d'));
      idaTip.setAttribute('r', ctl.idaP > 0.02 && ctl.idaP < 0.99 ? 9 : 0); pinTip.setAttribute('r', ctl.pinP > 0.02 && ctl.pinP < 0.99 ? 9 : 0);
    };
    ctl.draw = draw; draw(0);
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, [pose, pfx]);
  const c = lm(pose).chakras;
  return (
    <g id={`${pfx}kundalini`} ref={ref} className="kundalini">
      <defs>
        <filter id={`${pfx}snakeBlur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" /></filter>
        <clipPath id={`${pfx}sushClip`}><rect className="sush-wipe" x="440" y={c.crown - 20} width="120" height={c.root - c.crown + 60} /></clipPath>
        <Feather id={`${pfx}sushG`} color="#FFFFFF" inner={0.5} />
        <pattern id={`${pfx}scalePat`} patternUnits="userSpaceOnUse" width={ART_META.scales.tile[0]} height={ART_META.scales.tile[1]}>
          <path d={ART.scales.line.d} transform={`matrix(${ART.scales.line.m.join(' ')})`} fill="#062A17" />
        </pattern>
      </defs>
      <g className="ch-sush" clipPath={`url(#${pfx}sushClip)`} opacity={on ? 1 : 0}>
        <line x1="500" y1={c.root + 20} x2="500" y2={c.crown} stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="18" strokeLinecap="round" />
        <line x1="500" y1={c.root + 20} x2="500" y2={c.crown} stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path className="ida" stroke="#C9D7FF" strokeWidth="4.6" style={{ filter: 'drop-shadow(0 0 6px #C9D7FF)' }} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path className="pin" stroke="#FFB45E" strokeWidth="4.6" style={{ filter: 'drop-shadow(0 0 6px #FFB45E)' }} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="ida-tip" r="0" fill="#C9D7FF" style={{ filter: 'drop-shadow(0 0 8px #C9D7FF)' }} />
      <circle className="pin-tip" r="0" fill="#FFB45E" style={{ filter: 'drop-shadow(0 0 8px #FFB45E)' }} />
      <g className="snake" opacity={on ? 1 : 0}>
        {/* one soft, blurred glow behind the whole snake */}
        <g className="sglow" filter={`url(#${pfx}snakeBlur)`} opacity="0.55"><path className="sbelly" fill="#5CF08F" stroke="#5CF08F" strokeWidth="10" strokeLinejoin="round" /></g>
        {/* body and head share exactly one green, so the neck joins seamlessly */}
        <path className="sbody" fill={SNAKE} stroke="#0A4A26" strokeWidth="1.4" strokeLinejoin="round" />
        <path className="sbody-scales" fill={`url(#${pfx}scalePat)`} opacity="0.28" />
        <g className="shead">
          <Art k="snakeHead" fill={SNAKE} line="#0A4A26" glow={false} />
          {/* the same scale texture continues over the head */}
          <path d={ART.snakeHead.fill.d} transform={`matrix(${ART.snakeHead.fill.m.join(' ')})`} fill={`url(#${pfx}scalePat)`} opacity="0.28" />
          <path d={ART.snakeHead.line.d} transform={`matrix(${ART.snakeHead.line.m.join(' ')})`} fill="#0A4A26" />
          <path className="stongue" d="M0 0" fill="none" />
        </g>
      </g>
    </g>
  );
}

/* Closed Catmull-Rom curve through points, as smooth cubic Béziers */
export const SNAKE = '#3DCB7E';
export function closedCurve(P) {
  const n = P.length, f = (v) => v.toFixed(1);
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}

/* ---------------- Tree of Life ---------------- */
export function sefirotFor(pose = 'stand') {
  const c = lm(pose).chakras, dx = 104, u = (c.heart - c.crown) / 4;
  return {
    keter: [500, c.crown], chokhmah: [500 + dx, c.crown + u], binah: [500 - dx, c.crown + u],
    chesed: [500 + dx, c.heart - u], gevurah: [500 - dx, c.heart - u], tiferet: [500, c.heart],
    netzach: [500 + dx, (c.heart + c.sacral) / 2], hod: [500 - dx, (c.heart + c.sacral) / 2],
    yesod: [500, c.sacral], malkhut: [500, c.root],
  };
}
export const SEFIROT_PATHS = [['keter', 'chokhmah'], ['keter', 'binah'], ['keter', 'tiferet'], ['chokhmah', 'binah'], ['chokhmah', 'chesed'], ['binah', 'gevurah'], ['chokhmah', 'tiferet'], ['binah', 'tiferet'], ['chesed', 'gevurah'], ['chesed', 'tiferet'], ['gevurah', 'tiferet'], ['chesed', 'netzach'], ['gevurah', 'hod'], ['tiferet', 'netzach'], ['tiferet', 'hod'], ['tiferet', 'yesod'], ['netzach', 'hod'], ['netzach', 'yesod'], ['hod', 'yesod'], ['yesod', 'malkhut'], ['netzach', 'malkhut'], ['hod', 'malkhut']];

export function Tree({ pose = 'stand', pfx = '', onPick, onHover }) {
  const n = sefirotFor(pose), r = 19, gold = COLORS.solar;
  return (
    <g id={`${pfx}tree`} className="tree">
      <defs><Feather id={`${pfx}sefG`} color={gold} inner={0.7} /></defs>
      {SEFIROT_PATHS.map(([a, b], i) => (
        <line key={i} className={`tpath tp-${a} tp-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={gold} strokeWidth="2.6" strokeOpacity="0.75" pathLength="1" strokeDasharray="1" strokeDashoffset="0" />
      ))}
      {Object.entries(n).map(([k, [x, y]]) => (
        <g key={k} id={`${pfx}sef-${k}`} className="sef" data-k={k} transform={`translate(${x} ${y})`}
          onClick={onPick ? () => onPick(k) : undefined} onPointerEnter={onHover ? () => onHover(k) : undefined} onPointerLeave={onHover ? () => onHover(null) : undefined}>
          <circle className="sef-glow" r={r * 3.2} fill={`url(#${pfx}sefG)`} />
          <circle className="sef-ring" r={r} fill="#0B1033" fillOpacity="0.9" stroke={gold} strokeWidth="3" />
          <circle className="sef-core" r={r * 0.4} fill={gold} />
        </g>
      ))}
    </g>
  );
}

/* ---------------- Aura: soft, blended color field ---------------- */
export const auraCtl = {};
export function Aura({ pose = 'stand', pfx = '' }) {
  const seated = pose === 'seated';
  const a = seated ? { cx: 500, cy: 700, rx: 560, ry: 600 } : { cx: 500, cy: 770, rx: 470, ry: 840 };
  const ring = [COLORS.crown, COLORS.thirdEye, COLORS.throat, COLORS.heart, COLORS.solar, COLORS.sacral, COLORS.root];
  return (
    <g id={`${pfx}aura`} className="aura">
      <defs>
        <radialGradient id={`${pfx}auraRainbow`}>
          <stop offset="0.38" stopColor="#FFFFFF" stopOpacity="0.10" />
          {ring.map((c, i) => <stop key={i} offset={0.5 + i * 0.065} stopColor={c} stopOpacity={0.26 - i * 0.02} />)}
          <stop offset="1" stopColor={COLORS.root} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${pfx}auraTint`}>
          <stop offset="0.2" stopColor="#FFFFFF" stopOpacity="0" />
          <stop className="tint-stop" offset="0.62" stopColor={COLORS.crown} stopOpacity="0.5" />
          <stop className="tint-stop" offset="0.85" stopColor={COLORS.crown} stopOpacity="0.2" />
          <stop className="tint-stop" offset="1" stopColor={COLORS.crown} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${pfx}spotG`}><stop className="spot-stop" offset="0" stopColor="#FFFFFF" stopOpacity="0.85" /><stop className="spot-stop" offset="0.5" stopColor="#FFFFFF" stopOpacity="0.3" /><stop className="spot-stop" offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
      </defs>
      <g className="aura-breathe" style={{ transformOrigin: `${a.cx}px ${a.cy}px` }}>
        <ellipse className="aura-rainbow" cx={a.cx} cy={a.cy} rx={a.rx} ry={a.ry} fill={`url(#${pfx}auraRainbow)`} />
        <ellipse className="aura-tint" cx={a.cx} cy={a.cy} rx={a.rx * 0.95} ry={a.ry * 0.95} fill={`url(#${pfx}auraTint)`} opacity="0" />
      </g>
      <circle className="aura-spot" r="110" fill={`url(#${pfx}spotG)`} opacity="0" />
    </g>
  );
}

/* ---------------- Torus: spindle torus with the person in the centre ---------------- */
export const torusCtl = {};
export function torusGeometry(pose = 'stand') {
  const seated = pose === 'seated';
  const cx = 500, cy = seated ? 680 : 770, R = seated ? 210 : 330, r = seated ? 470 : 780, tilt = 0.16;
  const proj = (X, Y, th) => { const x = X * Math.cos(th), z = X * Math.sin(th); return [cx + x, cy - (Y * Math.cos(tilt) - z * Math.sin(tilt)), z]; };
  const meridian = (th) => { const pts = []; for (let i = 0; i <= 72; i++) { const ph = (i / 72) * Math.PI * 2; pts.push(proj(R + r * Math.cos(ph), r * Math.sin(ph), th)); } return pts; };
  const loops = Array.from({ length: 18 }, (_, k) => ({ d: smooth(meridian((k / 18) * Math.PI * 2)), th: (k / 18) * Math.PI * 2 }));
  return { loops, proj, R, r, cx, cy };
}

export function Torus({ pose = 'stand', pfx = '' }) {
  const ref = useRef();
  useEffect(() => {
    const g = torusGeometry(pose), ctl = (torusCtl[pfx] ||= { active: false, speed: 1 });
    const dots = [...ref.current.querySelectorAll('.tdot')];
    const reduce = reduceMotion();
    const ph0 = Math.PI - Math.acos(g.R / g.r); // where a loop crosses the axis at the bottom
    const draw = (time) => {
      const T = reduce ? 0 : time / 1000;
      dots.forEach((d, i) => {
        const th = ((i % 6) / 6) * Math.PI * 2 + (i > 5 ? 0.5 : 0), u = ((T * 0.075 * ctl.speed + i * 0.083) % 1);
        // up through the centre, out over the crown, down the outside, back in at the feet
        const ph = ph0 - u * Math.PI * 2, [x, y, z] = g.proj(g.R + g.r * Math.cos(ph), g.r * Math.sin(ph), th);
        d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', (0.35 + 0.65 * (z / (g.R + g.r) + 1) / 2).toFixed(2));
      });
    };
    draw(0);
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, [pose, pfx]);
  const g = torusGeometry(pose);
  return (
    <g id={`${pfx}torus`} ref={ref} className="torus">
      <defs>
        <linearGradient id={`${pfx}torG`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9B8FF" /><stop offset="0.3" stopColor="#8FA0FF" /><stop offset="0.5" stopColor="#7FE3FF" /><stop offset="0.7" stopColor="#8FA0FF" /><stop offset="1" stopColor="#B98BF5" />
        </linearGradient>
      </defs>
      <g className="tglow">{g.loops.map((l, i) => <path key={i} d={l.d} fill="none" stroke="#8FA0FF" strokeOpacity="0.12" strokeWidth="9" />)}</g>
      <g className="tlines">{g.loops.map((l, i) => <path key={i} className="tloop" d={l.d} fill="none" stroke={`url(#${pfx}torG)`} strokeWidth="2.2" strokeOpacity={0.45 + 0.35 * Math.abs(Math.sin(l.th))} pathLength="1" strokeDasharray="1" />)}</g>
      {Array.from({ length: 12 }, (_, i) => <circle key={i} className="tdot" r={pose === 'seated' ? 6 : 8} fill="#fff" />)}
    </g>
  );
}

/* ---------------- Mer-Ka-Ba: two counter-rotating tetrahedra ---------------- */
export const merkabaCtl = {};
const TUP = [[0, 1, 0], ...[0, 1, 2].map((i) => { const a = (i * 2 * Math.PI) / 3; return [0.943 * Math.cos(a), -1 / 3, 0.943 * Math.sin(a)]; })];
const TDN = TUP.map(([x, y, z]) => [x, -y, -z]); // the original drawing: flipped top-to-bottom, so both bases read level on the body
const EDGES = [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]];
const FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]];

export function Merkaba({ pose = 'stand', pfx = '' }) {
  const ref = useRef();
  useEffect(() => {
    const seated = pose === 'seated';
    const geo = seated ? { cx: 500, cy: 690, size: 1120 } : { cx: 500, cy: 765, size: 1720 };
    const ctl = (merkabaCtl[pfx] ||= { spin: 1, disc: 0, rotU: 0.4, rotD: -0.4, split: 0, upA: 1, dnA: 1, active: false });
    let last = performance.now();
    const el = ref.current, fU = el.querySelectorAll('.mk-up polygon'), fD = el.querySelectorAll('.mk-dn polygon'), eU = el.querySelectorAll('.mk-up line'), eD = el.querySelectorAll('.mk-dn line'), disc = el.querySelector('.disc');
    const gU = el.querySelector('.mk-up'), gD = el.querySelector('.mk-dn');
    const reduce = reduceMotion(), rx = 0.22; // a gentle forward tilt so the prisms wrap around the person
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!reduce) { ctl.rotU += dt * 0.45 * ctl.spin; ctl.rotD -= dt * 0.45 * ctl.spin; }
      const s = geo.size * 0.5;
      const pr = (ry, ox) => ([x, y, z]) => { const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = -x * Math.sin(ry) + z * Math.cos(ry); const y1 = y * Math.cos(rx) - z1 * Math.sin(rx), z2 = y * Math.sin(rx) + z1 * Math.cos(rx); return [geo.cx + ox + x1 * s, geo.cy - y1 * s, z2]; };
      const put = (T, ry, ox, faces, edges) => {
        const v = T.map(pr(ry, ox));
        FACES.forEach((f, i) => faces[i].setAttribute('points', f.map((j) => v[j][0].toFixed(1) + ',' + v[j][1].toFixed(1)).join(' ')));
        EDGES.forEach(([a, b], i) => { const e = edges[i], z = (v[a][2] + v[b][2]) / 2; e.setAttribute('x1', v[a][0].toFixed(1)); e.setAttribute('y1', v[a][1].toFixed(1)); e.setAttribute('x2', v[b][0].toFixed(1)); e.setAttribute('y2', v[b][1].toFixed(1)); e.setAttribute('stroke-opacity', (0.35 + 0.65 * (z + 1) / 2).toFixed(2)); });
      };
      const off = ctl.split * geo.size * 0.42;
      // both prisms spin around the person's own centre line (no re-centring wobble)
      put(TUP, ctl.rotU, -off, fU, eU); put(TDN, ctl.rotD, off, fD, eD);
      gU.setAttribute('opacity', ctl.upA); gD.setAttribute('opacity', ctl.dnA);
      disc.setAttribute('rx', (geo.size * 0.78 * ctl.disc).toFixed(1)); disc.setAttribute('ry', (geo.size * 0.12 * ctl.disc).toFixed(1));
      disc.setAttribute('cx', geo.cx); disc.setAttribute('cy', geo.cy); disc.setAttribute('opacity', (0.6 * ctl.disc).toFixed(2));
    };
    ctl.draw = () => draw(performance.now());
    draw(last);
    return loop.add((t) => { if (ctl.active) draw(t); });
  }, [pose, pfx]);
  // On the sun / earth slides you can click a prism to switch to the other one
  const pick = (n) => () => { const c = director.cur, st = director.steps[c.s]; if (st?.id === 'merkaba' && c.i <= 2 && c.i !== n) go(c.s, n); };
  const tet = (cls, fill, n) => (
    <g className={cls} onClick={pfx ? undefined : pick(n)} style={{ cursor: pfx ? undefined : 'pointer' }}>
      {FACES.map((_, i) => <polygon key={i} fill={fill} />)}
      {EDGES.map((_, i) => <line key={i} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />)}
    </g>
  );
  return (
    <g id={`${pfx}merkaba`} ref={ref} className="merkaba">
      <defs>
        <linearGradient id={`${pfx}glassUp`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.14" /><stop offset="1" stopColor="#FFD43B" stopOpacity="0.03" /></linearGradient>
        <linearGradient id={`${pfx}glassDn`} x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#C9D7FF" stopOpacity="0.14" /><stop offset="1" stopColor="#8FA0FF" stopOpacity="0.03" /></linearGradient>
      </defs>
      <ellipse className="disc" fill="none" stroke="#DCE4FF" strokeWidth="3" />
      {tet('mk-up', `url(#${pfx}glassUp)`, 1)}
      {tet('mk-dn', `url(#${pfx}glassDn)`, 2)}
    </g>
  );
}
