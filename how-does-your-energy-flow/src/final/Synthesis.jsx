import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Defs, Seated, MeridiansSeated, Chakras, Kundalini, Tree, Aura, Torus, Merkaba, BreathWaves } from '../scene/layers.jsx';
import { synthesis, sources } from '../content.js';

const pfx = 'f-';
const ALL = synthesis.layers.map((l) => l.id);
const LAYER_EL = { meridians: 'meridians', chakras: 'chakras', kundalini: 'kundalini', tree: 'tree', aura: 'aura', torus: 'torus', merkaba: 'merkaba', breath: 'breath' };

export default function Synthesis() {
  const [sel, setSel] = useState(['chakras', 'kundalini']);
  const svg = useRef();
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const id of ALL) {
      const el = svg.current.querySelector(`#${pfx}${LAYER_EL[id]}`);
      if (el) gsap.to(el, { opacity: sel.includes(id) ? 1 : 0, duration: reduce ? 0 : 0.6, overwrite: true });
    }
    const breath = svg.current.querySelector('#f-breathe');
    gsap.killTweensOf(breath);
    if (sel.includes('breath') && !reduce) gsap.to(breath, { scale: 1.025, svgOrigin: '500 1200', duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    else gsap.to(breath, { scale: 1, duration: 0.6 });
  }, [sel]);

  const copy = useMemo(() => {
    if (!sel.length) return [synthesis.empty];
    const lines = synthesis.layers.filter((l) => sel.includes(l.id)).map((l) => l.line);
    const rel = synthesis.relations.filter(([pair]) => pair.every((p) => sel.includes(p))).map(([, t]) => t);
    return [...rel, ...(rel.length ? [] : lines)].slice(0, 4);
  }, [sel]);

  return (
    <section className="synthesis" id="synthesis" aria-labelledby="syn-title">
      <div className="syn-head">
        <p className="kicker">Part Four · {synthesis.kicker}</p>
        <h2 id="syn-title">{synthesis.title}</h2>
        <p className="lede">{synthesis.intro}</p>
      </div>
      <div className="syn-grid">
        <div className="syn-figure">
          <svg ref={svg} viewBox="-60 330 1120 1120" role="img" aria-label={`Seated figure showing: ${sel.length ? sel.join(', ') : 'no layers'}`}>
            <Defs pfx={pfx} />
            <Aura pose="seated" pfx={pfx} on />
            <Torus pose="seated" pfx={pfx} on />
            <BreathWaves pfx={pfx} on />
            <g id="f-breathe"><Seated pfx={pfx} /></g>
            <MeridiansSeated pfx={pfx} />
            <Tree pose="seated" pfx={pfx} on />
            <Chakras pose="seated" pfx={pfx} lit />
            <Kundalini pose="seated" pfx={pfx} on />
            <Merkaba pose="seated" pfx={pfx} on />
          </svg>
        </div>
        <div className="syn-panel">
          <fieldset className="cards">
            <legend className="sr-only">Energy layers</legend>
            {synthesis.layers.map((l) => (
              <label key={l.id} className={`card ${sel.includes(l.id) ? 'on' : ''} ${l.optional ? 'optional' : ''}`}>
                <input type="checkbox" checked={sel.includes(l.id)} onChange={() => toggle(l.id)} />
                <span className="box" aria-hidden="true" />
                <span className="card-text"><strong>{l.name}</strong><small>{l.origin}</small></span>
              </label>
            ))}
          </fieldset>
          <div className="syn-actions">
            <button type="button" onClick={() => setSel(ALL)}>Show all</button>
            <button type="button" onClick={() => setSel([])}>Clear</button>
          </div>
          <div className="syn-copy" aria-live="polite">{copy.map((t, i) => <p key={i}>{t}</p>)}</div>
        </div>
      </div>
      <p className="closing">{synthesis.closing}</p>
      <footer className="sources">
        <h3>Sources</h3>
        <ul>{sources.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="fine">Spiritual energy systems are presented here as cultural teachings and practices. Physical terms such as electrical signals, sound waves, and hertz are used in their scientific sense.</p>
      </footer>
    </section>
  );
}
