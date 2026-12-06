import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import Stage from './scene/Stage.jsx';
import steps from './engine/steps.jsx';
import { director, go, bindInput, applyCam } from './engine/director.js';
import { SideNav, SlideControl, GlobeCard, SoundToggle, StarCursor } from './ui/ui.jsx';
import { snakeCtl, torusCtl, merkabaCtl, auraCtl } from './scene/layers.jsx';
import { profileCtl } from './scene/scenes2.jsx';
import { introCtl } from './ui/hero.jsx';

director.steps = steps;
if (typeof window !== 'undefined') window.__story = { director, go };
director.ctls = {
  get snake() { return snakeCtl['']; }, get torus() { return torusCtl['']; }, get merkaba() { return merkabaCtl['']; },
  get profile() { return profileCtl; }, get introEnergy() { return introCtl.energy; },
  get 'f-snake'() { return snakeCtl['f-']; }, get 'f-torus'() { return torusCtl['f-']; }, get 'f-merkaba'() { return merkabaCtl['f-']; },
};

// Complementary-color glow that follows the cursor over the aura.
const COMP = (hex) => { const n = parseInt(hex.slice(1), 16); return `rgb(${255 - (n >> 16)},${255 - ((n >> 8) & 255)},${255 - (n & 255)})`; };
function useAuraSpot() {
  useEffect(() => {
    const mv = (e) => {
      const st = director.steps[director.cur.s]; const spot = document.querySelector('#aura .aura-spot');
      if (!spot) return;
      if (st.id !== 'aura') { spot.setAttribute('opacity', 0); return; }
      const cam = document.getElementById('cam'), m = cam.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
      const inside = ((p.x - 500) / 470) ** 2 + ((p.y - 770) / 840) ** 2 < 1 && Math.abs(p.x - 500) > 120;
      gsap.to(spot, { attr: { cx: p.x, cy: p.y }, opacity: inside ? 1 : 0, duration: 0.3, overwrite: 'auto' });
      const col = COMP(auraCtl.color || '#C266E8');
      document.querySelectorAll('#aura .spot-stop').forEach((s) => s.setAttribute('stop-color', col));
    };
    addEventListener('pointermove', mv, { passive: true }); return () => removeEventListener('pointermove', mv);
  }, []);
}

export default function App() {
  useLayoutEffect(() => {
    director.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    director.mobile = innerWidth <= 760;
    document.querySelectorAll('.step').forEach((s) => { gsap.set(s, { autoAlpha: 0 }); s.inert = true; s.setAttribute('aria-hidden', 'true'); });
    const h = location.hash.slice(1);
    const s = Math.max(0, steps.findIndex((x) => (x.hash || x.id) === h));
    director.cur = { s: -1, i: 0 };
    director.cur = { s, i: 0 };
    go(s, 0, { instant: true });
    applyCam();
    return bindInput();
  }, []);
  useAuraSpot();
  return (
    <>
      <a className="skip" href="#connected" onClick={(e) => { e.preventDefault(); go(steps.length - 1); }}>Skip to the interactive model</a>
      <div className="sky" aria-hidden="true" />
      <Stage />
      <main className="steps">
        {steps.map((st) => <section key={st.id} className={`step step-${st.id}`} data-step={st.id} aria-label={st.title || st.id}>{st.html}</section>)}
      </main>
      <SideNav />
      <SlideControl />
      <GlobeCard />
      <SoundToggle />
      <StarCursor />
    </>
  );
}
