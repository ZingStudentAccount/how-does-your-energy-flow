// Reduced-motion version: the same story as a readable sequence of still figures.
import { Defs, StandingFront, MeridiansStanding, Chakras, Kundalini, Tree, Aura, Torus, Merkaba } from '../scene/layers.jsx';
import { site, parts, chapters, shapes, practice, regions } from '../content.js';
import { MERIDIAN_ORDER, MERIDIAN_COLORS } from '../lib/meridians.js';
import { CHAKRA_ORDER, CHAKRA_COLORS } from '../lib/poses.js';

const Fig = ({ id, children }) => (
  <svg className="r-fig" viewBox="-100 20 1200 1480" role="img" aria-label={`Illustration: ${id}`}>
    <Defs pfx={`r${id}-`} />{children(`r${id}-`)}
  </svg>
);

export default function Reduced() {
  const c = chapters;
  const Origin = ({ k }) => <p className="kicker">Origin · {regions[k].label}</p>;
  return (
    <div className="reduced">
      <section className="r-sec r-hero">
        <h1 className="title"><span>{site.title[0]} </span><span className="t-energy">{site.title[1]}</span><span> {site.title[2]}</span></h1>
        <p className="lede">{site.opening}</p><p>{site.passage1}</p><p>{site.passage2}</p>
      </section>
      <h2 className="part">{parts.one.title}</h2>
      <section className="r-sec"><Fig id="m">{(p) => <><StandingFront pfx={p} /><g className="r-mer"><MeridiansStanding pfx={p} /></g></>}</Fig>
        <div><Origin k="china" /><h2>{c.meridians.title}</h2><p>{c.meridians.intro}</p><p className="kicker">{c.meridians.listTitle}</p>
          <ul className="sef">{MERIDIAN_ORDER.map((id) => <li key={id}><strong style={{ color: MERIDIAN_COLORS[id] }}>{c.meridians.items[id][0]}</strong> — {c.meridians.items[id][1]}</li>)}</ul></div></section>
      <section className="r-sec"><Fig id="c">{(p) => <><StandingFront pfx={p} /><Chakras pose="standing" pfx={p} lit /></>}</Fig>
        <div><Origin k="india" /><h2>{c.chakras.title}</h2><p>{c.chakras.intro}</p><p className="kicker">{c.chakras.listTitle}</p>
          <ul className="sef">{CHAKRA_ORDER.map((k) => <li key={k}><strong style={{ color: CHAKRA_COLORS[k] }}>{c.chakras.items[k][0]}</strong> · {c.chakras.items[k][1]}. {c.chakras.items[k][2]}</li>)}</ul></div></section>
      <section className="r-sec"><Fig id="k">{(p) => <><StandingFront pfx={p} /><Chakras pose="standing" pfx={p} lit /><Kundalini pose="standing" pfx={p} on /></>}</Fig>
        <div><Origin k="india" /><h2>{c.kundalini.title}</h2><p>{c.kundalini.intro}</p>
          <ul className="sef">{Object.values(c.kundalini.labels).map(([n, d]) => <li key={n}><strong>{n}</strong> — {d}</li>)}</ul><p>{c.kundalini.support}</p></div></section>
      <section className="r-sec"><Fig id="t">{(p) => <><StandingFront pfx={p} /><Tree pose="standing" pfx={p} on /><Chakras pose="standing" pfx={p} lit /></>}</Fig>
        <div><Origin k="kabbalah" /><h2>{c.tree.title}</h2><p>{c.tree.intro}</p>
          <ul className="sef">{Object.values(c.tree.items).map(([n, d]) => <li key={n}><strong>{n}</strong> — {d}</li>)}</ul><p className="fine">{c.tree.note}</p></div></section>
      <section className="r-sec"><Fig id="a">{(p) => <><Aura pose="standing" pfx={p} on /><StandingFront pfx={p} /></>}</Fig>
        <div><Origin k="theosophy" /><h2>{c.aura.title}</h2><p>{c.aura.intro}</p><p className="kicker">{c.aura.listTitle}</p>
          <ul className="sef">{c.aura.colors.map(([n, col, d]) => <li key={n}><strong style={{ color: col }}>{n}</strong> — {d}</li>)}</ul><p className="fine">{c.aura.caveat} {c.aura.source}</p></div></section>
      <section className="r-sec"><Fig id="o">{(p) => <><Aura pose="standing" pfx={p} on /><Torus pose="standing" pfx={p} on /><StandingFront pfx={p} /></>}</Fig>
        <div><Origin k="contemporary" /><h2>{c.torus.title}</h2><p>{c.torus.intro}</p><p>{c.torus.connect}</p></div></section>
      <section className="r-sec"><Fig id="e">{(p) => <><Aura pose="standing" pfx={p} on /><StandingFront pfx={p} /><Merkaba pose="standing" pfx={p} on spin={false} /></>}</Fig>
        <div><Origin k="contemporary" /><h2>{c.merkaba.title}</h2><p>{c.merkaba.intro}</p><p className="fine">{c.merkaba.source}</p></div></section>
      <section className="r-sec r-text"><h2 className="part">{parts.two.title}</h2><p>{parts.two.copy}</p>
        {Object.values(shapes).map((s) => <div key={s.title}><h3>{s.title}</h3>{s.intro && <p>{s.intro}</p>}<p>{s.a}</p><p>{s.b}</p></div>)}</section>
      <section className="r-sec r-text"><h2 className="part">{parts.three.title}</h2><p>{parts.three.copy}</p>
        {[practice.meditation, practice.breathing].map((s) => <div key={s.title}><h3>{s.title}</h3><p>{s.copy}</p></div>)}
        <h3>{practice.sound.title}</h3><p>{practice.sound.copy}</p><p>{practice.sound.freq}</p></section>
    </div>
  );
}
