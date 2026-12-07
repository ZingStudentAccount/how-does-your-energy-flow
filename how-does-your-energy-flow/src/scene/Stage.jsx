// The one SVG scene. Every layer is wrapped in <g id="L-name"> and faded in/out by the director.
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Figure, { Face, MoveFigure, RigFigure, CREAM } from './Figure.jsx';
import { LANDMARKS } from '../lib/figure.js';
import { Meridians, Chakras, Kundalini, Tree, Aura, Torus, Merkaba, Feather, sefirotFor } from './layers.jsx';
import { Brain, ThoughtWaves, Profile, Room, Ribbons, MeditateFX, BreathFX, Bowl } from './scenes2.jsx';
import { director, applyCam, LAYERS } from '../engine/director.js';
import { COLORS } from '../content.js';
import { practice } from '../content.js';

export const stageApi = { onMeridian: null, onChakra: null, onSef: null, onSefHover: null, onBowl: null, moveRig: { current: null } };

export default function Stage() {
  const svg = useRef();
  useEffect(() => {
    LAYERS.forEach((l) => { const el = document.getElementById(`L-${l}`); if (el) gsap.set(el, { autoAlpha: 0 }); });
    applyCam();
    // eyes follow the pointer and blink
    const eyes = [...svg.current.querySelectorAll('#face-open .eye')];
    let mx = innerWidth / 2, my = innerHeight / 2, raf = 0;
    const upd = () => {
      raf = 0;
      for (const e of eyes) {
        const m = e.getScreenCTM(); if (!m) continue;
        const cx = +e.dataset.cx, cy = +e.dataset.cy, sx = m.a * cx + m.c * cy + m.e, sy = m.b * cx + m.d * cy + m.f;
        const dx = mx - sx, dy = my - sy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300);
        e.querySelector('.pupil')?.setAttribute('transform', `translate(${((dx / d) * 6 * k).toFixed(2)} ${((dy / d) * 3.5 * k).toFixed(2)})`);
      }
    };
    const mv = (ev) => { mx = ev.clientX; my = ev.clientY; if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener('pointermove', mv, { passive: true });
    let bt;
    const blink = () => {
      if (!director.reduce) eyes.forEach((e) => gsap.fromTo(e.querySelector('.eye-open'), { scaleY: 1 }, { scaleY: 0.08, duration: 0.09, yoyo: true, repeat: 1, svgOrigin: `${e.dataset.cx} ${e.dataset.cy}` }));
      bt = setTimeout(blink, 2200 + Math.random() * 3200);
    };
    bt = setTimeout(blink, 2600);
    return () => { removeEventListener('pointermove', mv); clearTimeout(bt); };
  }, []);

  const c = LANDMARKS.stand.chakras;
  return (
    <svg ref={svg} id="scene" className="scene" aria-hidden="true">
      <g id="cam">
        <g id="L-aura"><Aura /></g>
        <g id="L-torus"><Torus /></g>
        <g id="L-room"><Room /></g>
        <g id="L-ribbons"><Ribbons colors={practice.movement.poses.map((p) => p[5])} /></g>
        <g id="L-breath"><BreathFX /></g>
        <g id="L-fig-back"><Figure id="fig-back" pose="stand" face={false} /></g>
        <g id="L-fig-front">
          <Figure id="fig-front" pose="stand" face={false} />
          <g id="faces">
            <g id="face-calm"><Face id="fc" lm={LANDMARKS.stand} mood="calm" /></g>
            <g id="face-open" opacity="0"><Face id="fo" lm={LANDMARKS.stand} mood="open" /></g>
            <g id="face-tense" opacity="0"><Face id="ft" lm={LANDMARKS.stand} mood="tense" /></g>
            <g id="face-smile" opacity="0"><Face id="fs" lm={LANDMARKS.stand} mood="smile" /></g>
          </g>
        </g>
        <g id="L-fig-seated"><Figure id="fig-seated" pose="seated" face="calm" /></g>
        <g id="L-fig-move"><MoveFigure id="fig-move" /></g>
        <g id="L-fig-rig"><RigFigure id="fig-rig" pose="stand" rigRef={stageApi.moveRig} face /></g>
        <g id="L-profile"><Profile /></g>
        <g id="L-brain"><Brain /></g>
        <g id="L-thoughts"><ThoughtWaves /></g>
        <g id="L-meridians"><Meridians onPick={(id) => stageApi.onMeridian?.(id)} /></g>
        <g id="L-tree"><Tree onPick={(k) => stageApi.onSef?.(k)} onHover={(k) => stageApi.onSefHover?.(k)} /></g>
        <g id="L-chakras">
          <g className="balance" opacity="0">
            <defs><linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
              <linearGradient id="earthG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={COLORS.root} stopOpacity="0.8" /><stop offset="1" stopColor={COLORS.root} stopOpacity="0" /></linearGradient></defs>
            <path d={`M470 -700 L530 -700 L520 ${c.crown} L480 ${c.crown} Z`} fill="url(#beamG)" className="beam" />
            <path d={`M380 1560 L620 1560 L520 ${c.root} L480 ${c.root} Z`} fill="url(#earthG)" className="earth" />
            {[0, 1, 2, 3].map((i) => <circle key={i} className="rise-dot" cx="500" r="7" fill="#FFFFFF" style={{ animationDelay: `${-i * 0.9}s` }} />)}
          </g>
          <Chakras onPick={(k) => stageApi.onChakra?.(k)} />
        </g>
        <g id="L-kundalini"><Kundalini /></g>
        <g id="L-merkaba"><Merkaba /></g>
        <g id="L-meditate"><MeditateFX /></g>
        <g id="L-bowl"><Bowl onStrike={() => stageApi.onBowl?.()} /></g>
        <g id="heartbeat-wrap"><g id="heartbeat" opacity="0">
          <defs><Feather id="hbG" color={COLORS.root} inner={0.7} /></defs>
          {[0, 1, 2].map((i) => <circle key={i} className="hb-ring" cx="500" cy={c.heart} r="80" fill="none" stroke={COLORS.root} strokeWidth="2.4" style={{ animationDelay: `${-i * 0.8}s` }} />)}
          <circle className="hb-core" cx="500" cy={c.heart} r="40" fill="url(#hbG)" />
        </g></g>
      </g>
    </svg>
  );
}
