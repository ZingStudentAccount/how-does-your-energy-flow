import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Defs, Seated, MeridiansSeated, Chakras, Kundalini, Tree, Aura, Torus, Merkaba, snakeCtl, torusCtl, merkabaCtl } from '../scene/layers.jsx';
import { synthesis, nw } from '../content.js';

const pfx = 'f-';
const ALL = synthesis.layers.map((l) => l.id);
const COLORS = { meridians: '#FF6B5E', chakras: '#FFE04D', kundalini: '#5BD45B', tree: '#F5C542', aura: '#B98BF5', torus: '#8FA0FF', merkaba: '#DCE4FF', breath: '#36CFD6' };

export default function Synthesis() {
  const [sel, setSel] = useState(['chakras', 'kundalini']);
  const svg = useRef(), sec = useRef();
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  // only animate the live layers while this section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      const on = e.isIntersecting;
      [snakeCtl, torusCtl, merkabaCtl].forEach((c) => { if (c[pfx]) c[pfx].active = on; });
    }, { rootMargin: '200px' });
    io.observe(sec.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const id of ALL) {
      const el = svg.current.querySelector(`#${pfx}${id}`);
      if (el) gsap.to(el, { autoAlpha: sel.includes(id) ? 1 : 0, duration: reduce ? 0 : 0.6, overwrite: true });
    }
  }, [sel]);

  const copy = useMemo(() => {
    if (!sel.length) return [synthesis.empty];
    const rel = synthesis.relations.filter(([pair]) => pair.every((p) => sel.includes(p))).map(([, t]) => t);
    const lines = synthesis.layers.filter((l) => sel.includes(l.id)).map((l) => l.line);
    return (rel.length ? rel : lines).slice(0, 3);
  }, [sel]);

  return (
    <section className="synthesis" id="synthesis" ref={sec} aria-labelledby="syn-title">
      <div className="syn-head">
        <p className="kicker">{synthesis.kicker}</p>
        <h2 id="syn-title">{synthesis.title}</h2>
        <p className="lede">{nw(synthesis.intro)}</p>
      </div>
      <div className="syn-grid">
        <div className="syn-figure">
          <svg ref={svg} viewBox="-120 230 1240 1240" role="img" aria-label={`Seated figure showing: ${sel.length ? sel.join(', ') : 'no layers'}`}>
            <Defs pfx={pfx} />
            <Aura pose="seated" pfx={pfx} on />
            <Torus pose="seated" pfx={pfx} on />
            <g id={`${pfx}breath`} fill="none" stroke="#36CFD6" strokeWidth="2.4">
              {[0, 1, 2].map((i) => <ellipse key={i} className="ripple slow" style={{ animationDelay: `${-i * 2.6}s` }} cx="500" cy="860" rx="320" ry="360" />)}
            </g>
            <g className={sel.includes('breath') ? 'breathing' : ''} id={`${pfx}body`}><Seated pfx={pfx} /></g>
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
              <label key={l.id} className={`lcard ${sel.includes(l.id) ? 'on' : ''}`} style={{ '--c': COLORS[l.id] }}>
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
          <div className="syn-copy" aria-live="polite">{copy.map((t, i) => <p key={i}>{nw(t)}</p>)}</div>
        </div>
      </div>
      <p className="closing">{nw(synthesis.closing)}</p>
    </section>
  );
}
