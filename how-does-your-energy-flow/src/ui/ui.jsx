// Interface pieces: group symbols, globe card, side nav, slide arrows, sound toggle, cursor.
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopo from '../lib/land-110m.json';
import { regions, nav, GROUP_COLORS } from '../content.js';
import { director, go, goId, slide, next, prev } from '../engine/director.js';
import { sound } from '../engine/sound.js';
import { loop } from '../scene/layers.jsx';

/* ---------- Group symbols: Centers / Flows / Fields ----------
   Two colors = the symbol slowly shifts between them (used on the overview screens).
   One color = the chapter's own color. */
export function GroupSymbol({ kind, colors = GROUP_COLORS[kind] || ['#7FE3FF'], size = 120, className = '' }) {
  const id = useRef(`gs${Math.random().toString(36).slice(2, 8)}`).current;
  const [c1, c2 = c1] = colors;
  const anim = c1 !== c2 ? <animate attributeName="stop-color" values={`${c1};${c2};${c1}`} dur="7s" repeatCount="indefinite" /> : null;
  const anim2 = c1 !== c2 ? <animate attributeName="stop-color" values={`${c2};${c1};${c2}`} dur="7s" repeatCount="indefinite" /> : null;
  return (
    <svg className={`gsym gsym-${kind} ${className}`} viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c1}>{anim}</stop><stop offset="1" stopColor={c2}>{anim2}</stop></linearGradient>
        <radialGradient id={id + 'r'}><stop offset="0" stopColor={c1} stopOpacity="0.55">{anim}</stop><stop offset="1" stopColor={c1} stopOpacity="0" /></radialGradient>
      </defs>
      {kind === 'centers' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3">
        <circle cx="60" cy="60" r="34" fill={`url(#${id}r)`} stroke="none" className="gs-glow" />
        <circle cx="60" cy="60" r="10" fill={`url(#${id})`} stroke="none" />
        {[0, 1, 2].map((i) => <circle key={i} className="gs-ring" cx="60" cy="60" r="18" style={{ animationDelay: `${-i * 1.2}s` }} />)}
      </g>}
      {kind === 'flows' && <g fill="none" stroke={`url(#${id})`} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Zing's corrected arrow (from her Figma file), scaled 2.4x */}
        <path className="gs-wave" d="M18 80 C32.4 46.4 46.8 46.4 58.8 60.8 C70.8 75.2 82.8 80 99.6 41.6" pathLength="1" />
        <path d="M82.8 45.2 L103.2 38 L105.6 58.4" />
        {/* the echo underneath: the same curve, smaller, so both lines share one angle */}
        <path className="gs-wave2" d="M18 80 C32.4 46.4 46.8 46.4 58.8 60.8 C70.8 75.2 82.8 80 99.6 41.6" transform="translate(26 56) scale(0.5)" strokeWidth="5.2" strokeOpacity="0.45" pathLength="1" />
      </g>}
      {kind === 'fields' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.4" strokeLinecap="round">
        <circle cx="60" cy="60" r="34" fill={`url(#${id}r)`} stroke="none" className="gs-glow" />
        <g className="gs-ring-v"><ellipse cx="60" cy="60" rx="24" ry="42" /></g>
        <g className="gs-ring-h"><ellipse cx="60" cy="60" rx="44" ry="13" strokeOpacity="0.75" /></g>
        <circle cx="60" cy="60" r="7" fill={`url(#${id})`} stroke="none" />
      </g>}
      {kind === 'think' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.6" strokeLinecap="round">
        <circle cx="38" cy="82" r="24" fill={`url(#${id}r)`} stroke="none" className="gs-glow" />
        <circle cx="38" cy="82" r="8" fill={`url(#${id})`} stroke="none" />
        {[0, 1, 2].map((i) => <path key={i} className="gs-arc" d={`M${38 + 22 + i * 15} 82 A${22 + i * 15} ${22 + i * 15} 0 0 0 38 ${82 - 22 - i * 15}`} style={{ animationDelay: `${i * 0.35}s` }} />)}
      </g>}
      {kind === 'say' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        {/* a speech bubble with a voice wave inside */}
        <path d="M30 30 H90 Q102 30 102 42 V68 Q102 80 90 80 H58 L40 96 L43 80 H30 Q18 80 18 68 V42 Q18 30 30 30 Z" />
        <path className="gs-wave" d="M30 55 Q37 41 44 55 T58 55 T72 55 T86 55 T92 55" strokeWidth="3" pathLength="1" />
      </g>}
      {kind === 'surround' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <defs><clipPath id={id + 'c'}><rect x="34" y="34" width="52" height="52" rx="8" /></clipPath></defs>
        <circle cx="60" cy="60" r="24" fill={`url(#${id}r)`} stroke="none" className="gs-glow" clipPath={`url(#${id}c)`} />
        <rect x="34" y="34" width="52" height="52" rx="8" />
        <g clipPath={`url(#${id}c)`}>{[0, 1].map((i) => <circle key={i} className="gs-ring" cx="60" cy="60" r="12" strokeWidth="2.6" style={{ animationDelay: `${-i * 1.6}s` }} />)}</g>
        <circle cx="60" cy="60" r="6" fill={`url(#${id})`} stroke="none" />
      </g>}
      {kind === 'mindfulness' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 86 Q44 66 60 42 Q76 66 60 86 Z" />
        {/* the two side petals open and close slowly, like breathing */}
        <path className="gs-petal-l" d="M60 86 Q34 82 28 60 Q50 62 60 86 Z" strokeOpacity="0.8" />
        <path className="gs-petal-r" d="M60 86 Q86 82 92 60 Q70 62 60 86 Z" strokeOpacity="0.8" />
      </g>}
      {kind === 'movement' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.4" strokeLinecap="round">
        <path className="gs-wave" d="M60 60 C76 40 102 44 102 60 C102 76 76 80 60 60 C44 40 18 44 18 60 C18 76 44 80 60 60 Z" pathLength="1" />
      </g>}
      {kind === 'sound' && <g fill="none" stroke={`url(#${id})`} strokeWidth="3.4" strokeLinecap="round">
        <ellipse cx="60" cy="70" rx="30" ry="8" />
        <path d="M30 70 Q32 94 60 94 Q88 94 90 70" />
        {[0, 1].map((i) => <path key={i} className="gs-arc" d={`M${44 - i * 10} ${54 - i * 12} Q60 ${42 - i * 14} ${76 + i * 10} ${54 - i * 12}`} style={{ animationDelay: `${i * 0.5}s` }} />)}
      </g>}
    </svg>
  );
}

/* ---------- Globe card (bottom right) ---------- */
const land = feature(landTopo, landTopo.objects.land);
const grat = geoGraticule10();
export const globeCtl = { lon: 105, lat: 30, region: null, spin: false };

export function GlobeCard() {
  const svg = useRef(), card = useRef();
  const [region, setRegion] = useState(null);
  useEffect(() => {
    const proj = geoOrthographic().scale(46).translate([50, 50]).clipAngle(90), path = geoPath(proj);
    const el = svg.current, landEl = el.querySelector('.g-land'), gratEl = el.querySelector('.g-grat'), pin = el.querySelector('.g-pin');
    let key = '';
    const draw = () => {
      if (globeCtl.spin) globeCtl.lon += 0.12;
      const k = globeCtl.lon.toFixed(2) + globeCtl.lat.toFixed(2);
      if (k === key) return; key = k;
      proj.rotate([-globeCtl.lon, -globeCtl.lat]);
      landEl.setAttribute('d', path(land)); gratEl.setAttribute('d', path(grat));
      const r = regions[globeCtl.region];
      if (r?.pin) { const xy = proj(r.pin); pin.setAttribute('transform', `translate(${xy[0]} ${xy[1]})`); pin.style.visibility = path({ type: 'Point', coordinates: r.pin }) ? 'visible' : 'hidden'; }
      else pin.style.visibility = 'hidden';
    };
    draw();
    let off = null;
    const update = ({ s }) => {
      const st = director.steps[s], rk = st.region || null;
      if (rk && regions[rk]) {
        const r = regions[rk], prev = globeCtl.region;
        if (!off) off = loop.add(draw);
        if (prev !== rk) {
          globeCtl.region = rk; globeCtl.spin = false; setRegion(rk);
          gsap.killTweensOf(globeCtl);
          gsap.to(globeCtl, { lon: r.lon, lat: r.lat, duration: director.reduce ? 0 : 2.2, ease: 'power2.inOut', delay: 0.5, onComplete: () => { globeCtl.spin = !!r.spin; } });
        }
        gsap.to(card.current, { autoAlpha: 1, x: 0, y: 0, duration: 0.8, delay: 0.35, ease: 'power3.out', overwrite: 'auto' });
      } else {
        gsap.to(card.current, { autoAlpha: 0, x: 40, y: 40, duration: 0.45, overwrite: 'auto', onComplete: () => { off?.(); off = null; } });
      }
    };
    gsap.set(card.current, { autoAlpha: 0, x: 40, y: 40 });
    return director.subscribe(update);
  }, []);
  const r = region ? regions[region] : null;
  return (
    <aside className="globe-card glass" ref={card} aria-label={r ? `Origin: ${r.label}, ${r.sub}` : undefined}>
      <svg ref={svg} viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#141B4A" stroke="#C3CBEA" strokeOpacity="0.5" />
        <path className="g-grat" fill="none" stroke="#C3CBEA" strokeOpacity="0.16" strokeWidth="0.6" />
        <path className="g-land" fill="#C3CBEA" fillOpacity="0.34" stroke="#C3CBEA" strokeOpacity="0.5" strokeWidth="0.5" />
        <g className="g-pin"><circle r="8" fill={r?.color} opacity="0.35" /><circle r="4" fill={r?.color} stroke="#0B1033" strokeWidth="1.4" /></g>
      </svg>
      <p><strong style={{ color: r?.color }}>{r?.label}</strong><span>{r?.sub}</span></p>
    </aside>
  );
}

/* ---------- Side nav ----------
   Part → group → chapter. The current spot's dot glows in that chapter's own color. */
export function SideNav() {
  const [cur, setCur] = useState(director.cur);
  const [edge, setEdge] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navRef = useRef();
  useEffect(() => director.subscribe(setCur), []);
  useEffect(() => {
    const m = (e) => setEdge(e.clientX < 30);
    addEventListener('pointermove', m, { passive: true }); return () => removeEventListener('pointermove', m);
  }, []);
  const st = director.steps[cur.s] || {};
  const onHero = cur.s === 0;
  const activeTop = st.navTop, activeSub = st.navSub, activeCh = (st.id || '').replace(/-close$/, '');
  const col = st.color || (activeSub && GROUP_COLORS[activeSub]?.[0]) || '#DCE4FF';
  // after you jump somewhere, the menu tucks itself away (and lets go of focus so it can't stay stuck open)
  const fold = () => {
    clearTimeout(SideNav.t);
    SideNav.t = setTimeout(() => { if (navRef.current?.contains(document.activeElement)) document.activeElement.blur(); setCollapsed(true); }, 3000);
  };
  const jump = (k) => { fold(); const target = director.steps.findIndex((x) => x.navTarget === k); if (target >= 0) go(target); };
  const jumpCh = (k) => { fold(); goId(k); };
  return (
    <nav className={`sidenav ${onHero && !edge ? 'hidden' : ''} ${collapsed ? 'collapsed' : ''}`} aria-label="Sections" style={{ '--c': col }} ref={navRef} onPointerLeave={() => { setCollapsed(false); if (navRef.current?.contains(document.activeElement)) document.activeElement.blur(); }}>
      <ol>
        {nav.map((n) => (
          <li key={n.key} className={activeTop === n.key ? 'active' : ''}>
            <button type="button" onClick={() => jump(n.key)} aria-current={activeTop === n.key && !activeSub ? 'true' : undefined}>
              <span className="dot" /><span className="lbl">{n.label}</span>
            </button>
            {n.subs && <ol className="subs">{n.subs.map(([k, l, chs]) => {
              const subOn = activeSub === k;
              return (
                <li key={k} className={`${subOn ? 'active' : ''} ${chs ? 'has-ch' : ''}`}>
                  <button type="button" onClick={() => jump(k)} aria-current={subOn && (!chs || !chs.some(([c]) => c === activeCh)) ? 'true' : undefined}><span className="dot sm" /><span className="lbl">{l}</span></button>
                  {chs && <ol className="chs">{chs.map(([c, cl]) => (
                    <li key={c} className={activeCh === c ? 'active' : ''}><button type="button" onClick={() => jumpCh(c)} aria-current={activeCh === c ? 'true' : undefined}><span className="dot xs" /><span className="lbl">{cl}</span></button></li>
                  ))}</ol>}
                </li>
              );
            })}</ol>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Slide arrows (right side) ---------- */
export function SlideControl() {
  const [cur, setCur] = useState(director.cur);
  const [seen, setSeen] = useState(false);
  useEffect(() => director.subscribe((c) => { setCur(c); if (c.i > 0) setSeen(true); }), []);
  const st = director.steps[cur.s] || {}, n = st.slides || 1;
  if (n < 2) return <div className="slide-ctl off" aria-hidden="true" />;
  const label = st.slideLabels?.[cur.i + 1];
  const nx = director.steps[cur.s + 1] || {};
  const nextTitle = nx.title || (nx.id?.endsWith('-close') ? 'Wrap-up' : 'Next section');
  return (
    <div className="slide-ctl glass" role="group" aria-label={`${st.title || 'Chapter'} slides`} style={{ '--c': st.color }}>
      <button type="button" className="arrow" onClick={() => (cur.i === 0 ? prev() : slide(-1))} aria-label={cur.i === 0 ? 'Previous section' : 'Previous slide'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <div className="slide-mid">
        <div className="dots" aria-hidden="true">{Array.from({ length: n }, (_, k) => <span key={k} className={k === cur.i ? 'on' : ''} onClick={() => go(cur.s, k)} />)}</div>
        <p className="next-lbl">{label ? <>Next: <strong>{label}</strong></> : <>Next: <strong>{nextTitle}</strong></>}</p>
      </div>
      <button type="button" className={`arrow next ${!seen ? 'nudge' : ''} ${cur.i === n - 1 ? 'onward' : ''}`} onClick={() => (cur.i === n - 1 ? next() : slide(1))} aria-label={cur.i === n - 1 ? 'Next section' : 'Next slide'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <span className="sr-only" aria-live="polite">{`Slide ${cur.i + 1} of ${n}`}</span>
    </div>
  );
}

/* ---------- Sound toggle ---------- */
export function SoundToggle() {
  const [on, setOn] = useState(sound.on);
  useEffect(() => sound.subscribe(setOn), []);
  return (
    <button type="button" className={`sound-btn glass ${on ? 'on' : ''}`} onClick={() => sound.toggle()} aria-pressed={on} aria-label={on ? 'Turn sound off' : 'Turn sound on'}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none" />{on ? <><path d="M16 9q2 3 0 6" /><path d="M18.5 6.5q4.5 5.5 0 11" /></> : <path d="M16 9l5 6M21 9l-5 6" />}</svg>
      <span>{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  );
}

/* ---------- Shooting-star cursor ---------- */
export function StarCursor() {
  const cv = useRef();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    document.documentElement.classList.add('star-cursor');
    const c = cv.current, ctx = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    let W, H; const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; };
    size(); addEventListener('resize', size);
    const p = { x: -100, y: -100, tx: -100, ty: -100, hot: 0, hotT: 0, down: 0 }, trail = [];
    const mv = (e) => {
      p.tx = e.clientX * dpr; p.ty = e.clientY * dpr;
      const t = e.target; p.hotT = t.closest?.('a, button, [role=button], label, input, .mer, .sef, .chakra, .clickable') ? 1 : 0;
      document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px');
    };
    const dn = () => { p.down = 1; }; const up = () => { p.down = 0; };
    addEventListener('pointermove', mv, { passive: true }); addEventListener('pointerdown', dn); addEventListener('pointerup', up);
    const star = (x, y, r, a) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath();
      for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.28 : r, an = (i * Math.PI) / 4; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    };
    let raf, t0 = performance.now();
    const tick = (now) => {
      const T = (now - t0) / 1000;
      const px = p.x, py = p.y;
      p.x += (p.tx - p.x) * 0.45; p.y += (p.ty - p.y) * 0.45; p.hot += (p.hotT - p.hot) * 0.2;
      const sp = Math.hypot(p.x - px, p.y - py);
      if (sp > 0.6) trail.push({ x: p.x, y: p.y, life: 1, w: Math.min(1, sp / (14 * dpr)) });
      ctx.clearRect(0, 0, W, H);
      for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= 0.045; if (trail[i].life <= 0) trail.splice(i, 1); }
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1], b = trail[i];
        ctx.strokeStyle = `rgba(214,222,255,${b.life * 0.75})`; ctx.lineWidth = (0.6 + b.life * 3.2 * (0.4 + b.w)) * dpr; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const R = (9 + p.hot * 5 - p.down * 2) * dpr;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 3.2);
      g.addColorStop(0, 'rgba(230,236,255,0.55)'); g.addColorStop(1, 'rgba(143,160,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R * 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; star(p.x, p.y, R, T * 0.8);
      if (p.hot > 0.05) { ctx.strokeStyle = `rgba(245,197,66,${p.hot * 0.8})`; ctx.lineWidth = 1.5 * dpr; ctx.beginPath(); ctx.arc(p.x, p.y, R * 1.9, 0, Math.PI * 2); ctx.stroke(); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv); removeEventListener('resize', size); document.documentElement.classList.remove('star-cursor'); };
  }, []);
  return <canvas ref={cv} className="star-canvas" aria-hidden="true" />;
}

export { goId, go };
