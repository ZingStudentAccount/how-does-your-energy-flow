// Part Four: the interactive model + footer with the Sources drawer.
import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { MeridiansSeated, Chakras, Kundalini, Tree, Aura, Torus, Merkaba, CHAKRA_ORDER } from '../scene/layers.jsx';
import { BreathFX } from '../scene/scenes2.jsx';
import Figure from '../scene/Figure.jsx';
import { synthesis, CHAPTER_COLORS, COLORS, parts, site, sources, nw } from '../content.js';

const pfx = 'f-';
const bold = (t) => t.split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x));
const ALL = synthesis.layers.map((l) => l.id);
const color = (id) => (id === 'breath' ? COLORS.practice : CHAPTER_COLORS[id]);

export default function Connected() {
  const [sel, setSel] = useState(ALL);
  const [drawer, setDrawer] = useState(false);
  const svg = useRef();
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const id of ALL) {
      const el = svg.current.querySelector(`#fl-${id}`);
      if (el) gsap.to(el, { autoAlpha: sel.includes(id) ? 1 : 0, duration: reduce ? 0 : 0.6, overwrite: true });
    }
  }, [sel]);
  useEffect(() => { svg.current.querySelectorAll('.chakra').forEach((c) => c.classList.add('on')); }, []);
  const copy = useMemo(() => {
    if (!sel.length) return [synthesis.empty];
    if (sel.length === ALL.length) return synthesis.all;
    const rel = synthesis.relations.filter(([pair]) => pair.every((p) => sel.includes(p))).map(([, t]) => t);
    return (rel.length ? rel : sel.map((id) => synthesis.lines[id])).slice(0, 2);
  }, [sel]);
  return (
    <div className="connected">
      <div className="conn-head anim">
        <p className="kicker">{parts.four.kicker}</p>
        <h2>{parts.four.title}</h2>
        <p className="lead">{nw(synthesis.intro)}</p>
      </div>
      <div className="conn-fig anim">
        <svg ref={svg} viewBox="-120 160 1240 1080" role="img" aria-label={`Seated figure showing: ${sel.length ? sel.join(', ') : 'no layers'}`}>
          <g id="fl-aura"><Aura pose="seated" pfx={pfx} /></g>
          <g id="fl-torus"><Torus pose="seated" pfx={pfx} /></g>
          <g id="fl-breath"><BreathFX /></g>
          <Figure id="f-fig" pose="seated" face="calm" />
          <g id="fl-meridians"><MeridiansSeated pfx={pfx} /></g>
          <g id="fl-tree"><Tree pose="seated" pfx={pfx} /></g>
          <g id="fl-chakras"><Chakras pose="seated" pfx={pfx} size={48} /></g>
          <g id="fl-kundalini"><Kundalini pose="seated" pfx={pfx} on /></g>
          <g id="fl-merkaba"><Merkaba pose="seated" pfx={pfx} /></g>
        </svg>
      </div>
      <div className="conn-panel anim">
        <fieldset className="lcards">
          <legend className="sr-only">Energy layers</legend>
          {synthesis.layers.map((l) => (
            <label key={l.id} className={`lcard ${sel.includes(l.id) ? 'on' : ''}`} style={{ '--c': color(l.id) }}>
              <input type="checkbox" checked={sel.includes(l.id)} onChange={() => toggle(l.id)} />
              <span className="box" aria-hidden="true" />
              <span className="lc-text"><strong>{l.name}</strong><small>{l.origin}</small></span>
            </label>
          ))}
        </fieldset>
        <div className="lc-actions"><button type="button" onClick={() => setSel(ALL)}>Show all</button><button type="button" onClick={() => setSel([])}>Clear</button></div>
        <div className={`lc-copy glass scrollable ${copy.length > 2 ? 'long' : ''}`} aria-live="polite" tabIndex="0">{copy.map((t, i) => <p key={i}>{bold(nw(t))}</p>)}</div>
        <p className="closing">{nw(synthesis.closing)}</p>
      </div>
      <footer className={`site-footer anim ${drawer ? 'open' : ''}`}>
        <div className="foot-bar">
          <p><strong>Designed and illustrated by {site.author}</strong><span>{site.credit} · A student project. Spiritual teachings are presented as cultural beliefs, not medical advice.</span></p>
          <button type="button" className="src-toggle" aria-expanded={drawer} aria-controls="sources" onClick={() => setDrawer((d) => !d)}>
            Sources <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
          </button>
        </div>
        <div id="sources" className="drawer scrollable" hidden={!drawer} role="region" aria-label="Sources">
          <div className="drawer-head"><h3>Sources</h3><button type="button" className="drawer-x" onClick={() => setDrawer(false)} aria-label="Close sources">×</button></div>
          <ol>{sources.map(([t, pub, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{t}</a> <span>{pub}</span></li>)}</ol>
        </div>
      </footer>
    </div>
  );
}
