// Reduced-motion version: the same story as a readable sequence of still figures.
import { Defs, Standing, Meridians, Chakras, Kundalini, Tree, Aura, Torus, Merkaba } from '../scene/layers.jsx';
import { site, parts, chapters, shapes, practice, regions, nw } from '../content.js';
import { CHAKRA_ORDER, CHAKRA_COLORS } from '../lib/poses.js';
import { MERIDIAN_COLORS } from '../lib/meridians.js';

const Fig = ({ id, vb = '-200 -80 1400 1640', children }) => (
  <svg className="r-fig" viewBox={vb} role="img" aria-label={`Illustration: ${id}`}><Defs pfx={`r${id}-`} />{children(`r${id}-`)}</svg>
);
const Origin = ({ k }) => <p className="kicker" style={{ '--c': regions[k].color }}>{regions[k].label} · {regions[k].sub}</p>;

export default function Reduced() {
  const c = chapters;
  return (
    <div className="reduced">
      <section className="r-sec r-text"><h1 className="title">{site.title.join(' ')}</h1><p className="lede">{nw(site.opening)}</p><p>{site.p1} {site.p2}</p></section>
      <h2 className="part">{parts.one.title}</h2>
      <section className="r-sec"><Fig id="m">{(p) => <><Standing view="front" pfx={p} face={false} /><Meridians pfx={p} /></>}</Fig>
        <div><Origin k="china" /><h2>{c.meridians.title}</h2><p>{c.meridians.intro}</p>
          <ul className="sef">{c.meridians.pairs.flatMap((pr) => [pr.yin, pr.yang]).map(([id, n, t]) => <li key={id}><strong style={{ color: MERIDIAN_COLORS[id] }}>{n}</strong><span>{t}</span></li>)}</ul></div></section>
      <section className="r-sec"><Fig id="c">{(p) => <><Standing view="front" pfx={p} face={false} /><Chakras pose="standing" pfx={p} lit /></>}</Fig>
        <div><Origin k="india" /><h2>{c.chakras.title}</h2><p>{c.chakras.intro}</p>
          <ul className="sef">{CHAKRA_ORDER.map((k) => <li key={k}><strong style={{ color: CHAKRA_COLORS[k] }}>{c.chakras.items[k][0]}</strong><span>{c.chakras.items[k][3]}</span></li>)}</ul><p>{c.chakras.outro}</p></div></section>
      <section className="r-sec"><Fig id="k">{(p) => <><Standing view="back" pfx={p} /><Kundalini pose="standing" pfx={p} on idle={false} /></>}</Fig>
        <div><Origin k="india" /><h2>{c.kundalini.title}</h2><p>{c.kundalini.intro} {c.kundalini.rise}</p>
          <ul className="sef">{Object.values(c.kundalini.labels).map(([n, d]) => <li key={n}><strong>{n}</strong><span>{d}</span></li>)}</ul><p>{c.kundalini.outro}</p></div></section>
      <section className="r-sec"><Fig id="t">{(p) => <><Standing view="front" pfx={p} face={false} /><Tree pose="standing" pfx={p} on /></>}</Fig>
        <div><Origin k="kabbalah" /><h2>{c.tree.title}</h2><p>{c.tree.intro}</p>
          <ul className="sef">{c.tree.groups.flatMap((g) => g.items).map(([k, n, t]) => <li key={k}><strong>{n}</strong><span>{t}</span></li>)}</ul></div></section>
      <section className="r-sec"><Fig id="a" vb="-300 -150 1600 1840">{(p) => <><Aura pose="standing" pfx={p} on /><Standing view="front" pfx={p} face={false} /></>}</Fig>
        <div><Origin k="theosophy" /><h2>{c.aura.title}</h2><p>{c.aura.intro}</p>
          <ul className="sef">{c.aura.colors.map(([n, col, d]) => <li key={n}><strong style={{ color: col }}>{n}</strong><span>{d}</span></li>)}</ul></div></section>
      <section className="r-sec"><Fig id="o" vb="-800 -150 2600 1840">{(p) => <><Torus pose="standing" pfx={p} on /><Standing view="front" pfx={p} face={false} /></>}</Fig>
        <div><Origin k="contemporary" /><h2>{c.torus.title}</h2><p>{c.torus.intro}</p>{c.torus.beats.map(([k, t]) => <p key={k}><strong>{k}.</strong> {t}</p>)}</div></section>
      <section className="r-sec"><Fig id="e" vb="-600 -200 2200 1940">{(p) => <><Standing view="front" pfx={p} face={false} /><Merkaba pose="standing" pfx={p} on /></>}</Fig>
        <div><Origin k="contemporary" /><h2>{c.merkaba.title}</h2><p>{c.merkaba.intro}</p>{c.merkaba.beats.map(([k, t]) => <p key={k}><strong>{k}.</strong> {t}</p>)}<p>{c.merkaba.outro}</p></div></section>
      <section className="r-sec r-text"><h2 className="part">{parts.two.title}</h2>
        <h3>{shapes.think.title}</h3><p>{shapes.think.a.lead} {shapes.think.b.lead}</p>
        <h3>{shapes.say.title}</h3><p>{shapes.say.intro} {shapes.say.a.text} {shapes.say.b.text}</p>
        <h3>{shapes.surround.title}</h3><p>{shapes.surround.intro} {shapes.surround.a} {shapes.surround.b}</p></section>
      <section className="r-sec r-text"><h2 className="part">{parts.three.title}</h2>
        {[practice.meditation, practice.breathing, practice.movement].map((s) => <div key={s.title}><h3>{s.title}</h3><p>{s.lead} {s.follow.join(' ')}</p></div>)}
        <h3>{practice.sound.title}</h3><p>{practice.sound.lead} {practice.sound.freq}</p></section>
    </div>
  );
}
