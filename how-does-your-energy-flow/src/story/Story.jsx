import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stage from './Stage.jsx';
import Globe from '../scene/Globe.jsx';
import { buildTimeline } from './timeline.js';
import { site, parts, chapters, shapes, practice } from '../content.js';
import { MERIDIAN_ORDER, MERIDIAN_COLORS } from '../lib/meridians.js';
import { CHAKRA_ORDER, CHAKRA_COLORS } from '../lib/poses.js';

gsap.registerPlugin(ScrollTrigger);

const Beat = ({ id, pos = 'left', className = '', children }) => (
  <section id={id} className={`beat pos-${pos} ${className}`}>{children}</section>
);
const Kicker = ({ n, title }) => <p className="kicker">Chapter {n} · {title}</p>;

export default function Story() {
  const root = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ mobile: '(max-width: 760px)', desktop: '(min-width: 761px)' }, (c) => {
        const { tl, length } = buildTimeline(root.current, c.conditions.mobile);
        root.current.style.setProperty('--track', `${length}px`);
        const st = ScrollTrigger.create({
          trigger: root.current.querySelector('.track'), start: 'top top', end: () => `+=${length}`,
          scrub: 0.8, animation: tl, invalidateOnRefresh: true,
          onUpdate: (self) => { document.documentElement.style.setProperty('--progress', self.progress.toFixed(4)); },
        });
        return () => { st.kill(); tl.kill(); };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const m = chapters.meridians, ch = chapters.chakras, ku = chapters.kundalini, tr = chapters.tree, au = chapters.aura, to = chapters.torus, me = chapters.merkaba;
  return (
    <div ref={root} className="story">
      <div className="track">
        <div className="stage" aria-live="off">
          <Stage />
          <Globe />
          <div className="mer-progress" id="mer-progress" aria-hidden="true">
            {MERIDIAN_ORDER.map((id) => <span key={id} id={`mp-${id}`} />)}
          </div>
          <div className="breath-cue" id="breath-cue" aria-hidden="true"><span>{practice.breathing.cue[0]}</span><span>{practice.breathing.cue[1]}</span></div>

          {/* Opening */}
          <Beat id="b-title" pos="center" className="opening">
            <h1 className="title" aria-label={site.title.join(' ')}>
              <span className="t-line">{site.title[0]} </span>
              <span className="t-energy" data-text={site.title[1]}>{site.title[1]}</span>
              <span className="t-line"> {site.title[2]}</span>
            </h1>
            <p className="lede">{site.opening}</p>
            <p className="scroll-hint" aria-hidden="true">Scroll to begin</p>
          </Beat>
          <Beat id="b-p1"><p className="big">{site.passage1}</p></Beat>
          <Beat id="b-p2"><p className="big">{site.passage2}</p></Beat>
          <Beat id="b-part1" pos="center"><p className="kicker">{parts.one.kicker}</p><h2 className="part">{parts.one.title}</h2></Beat>

          {/* Chapter 1 */}
          <Beat id="b-mer-intro"><Kicker n={m.n} title="China" /><h2>{m.title}</h2><p>{m.intro}</p></Beat>
          <Beat id="b-mer-trace"><p className="kicker">{m.listTitle}</p><p>Twelve principal meridians, traced on the front and back of the body. Watch qi travel along each route.</p></Beat>
          {MERIDIAN_ORDER.map((id, i) => (
            <Beat key={id} id={`b-mer-${id}`} className="label-card"><p className="kicker">{m.listTitle} · {i + 1} / 12</p><h3 className="swatch" style={{ '--c': MERIDIAN_COLORS[id] }}>{m.items[id][0]}</h3><p>{m.items[id][1]}</p></Beat>
          ))}
          <Beat id="b-mer-outro"><p className="big">{m.outro}</p></Beat>

          {/* Chapter 2 */}
          <Beat id="b-ch-intro"><Kicker n={ch.n} title="India" /><h2>{ch.title}</h2><p>{ch.intro}</p></Beat>
          {CHAKRA_ORDER.map((k, i) => (
            <Beat key={k} id={`b-ch-${k}`} className="label-card"><p className="kicker">{ch.listTitle} · {i + 1} / 7</p><h3 style={{ '--c': CHAKRA_COLORS[k] }} className="swatch">{ch.items[k][0]}</h3><p className="meta">{ch.items[k][1]}</p><p>{ch.items[k][2]}</p></Beat>
          ))}

          {/* Chapter 3 */}
          <Beat id="b-ku-intro"><Kicker n={ku.n} title="India" /><h2>{ku.title}</h2><p>{ku.intro}</p></Beat>
          {['sushumna', 'ida', 'pingala'].map((k) => (
            <Beat key={k} id={`b-ku-${k}`} className="label-card"><p className="kicker">The three channels</p><h3>{ku.labels[k][0]}</h3><p>{ku.labels[k][1]}</p></Beat>
          ))}
          <Beat id="b-ku-support"><p className="big">{ku.support}</p></Beat>

          {/* Chapter 4 */}
          <Beat id="b-tr-intro"><Kicker n={tr.n} title="Jewish Kabbalah" /><h2>{tr.title}</h2><p>{tr.intro}</p></Beat>
          {tr.groups.map((g, i) => (
            <Beat key={i} id={`b-tr-g${i}`} className="label-card"><p className="kicker">{tr.groupTitles[i]}</p>
              <ul className="sef">{g.map((k) => <li key={k}><strong>{tr.items[k][0]}</strong> — {tr.items[k][1]}</li>)}</ul></Beat>
          ))}
          <Beat id="b-tr-note"><p>{tr.note}</p></Beat>

          {/* Chapter 5 */}
          <Beat id="b-au-intro"><Kicker n={au.n} title="Theosophy" /><h2>{au.title}</h2><p>{au.intro}</p></Beat>
          {au.colors.map(([name, c, meaning], i) => (
            <Beat key={name} id={`b-au-c${i}`} className="label-card"><p className="kicker">{au.listTitle}</p><h3 className="swatch" style={{ '--c': c }}>{name}</h3><p>{meaning}</p><p className="fine">{au.caveat}</p></Beat>
          ))}
          <Beat id="b-au-source"><p className="fine">Source note: {au.source}</p></Beat>

          {/* Chapter 6 */}
          <Beat id="b-to-intro"><Kicker n={to.n} title={to.tag} /><h2>{to.title}</h2><p>{to.intro}</p></Beat>
          <Beat id="b-to-connect"><p className="big">{to.connect}</p></Beat>

          {/* Chapter 7 */}
          <Beat id="b-me-intro"><Kicker n={me.n} title="Sacred geometry" /><h2>{me.title}</h2><p>{me.intro}</p></Beat>
          <Beat id="b-me-source"><p className="fine">{me.source}</p></Beat>

          {/* Part Two */}
          <Beat id="b-part2"><p className="kicker">{parts.two.kicker}</p><h2 className="part">{parts.two.title}</h2><p className="lede">{parts.two.copy}</p></Beat>
          <Beat id="b-th-a"><p className="kicker">{shapes.think.title}</p><p className="chip tense">{shapes.think.la}</p><p className="big">{shapes.think.a}</p></Beat>
          <Beat id="b-th-b"><p className="kicker">{shapes.think.title}</p><p className="chip calm">{shapes.think.lb}</p><p className="big">{shapes.think.b}</p></Beat>
          <Beat id="b-sa-intro" pos="right"><p className="kicker">{shapes.say.title}</p><p className="big">{shapes.say.intro}</p></Beat>
          <Beat id="b-sa-a" pos="right"><p className="phrase harsh">{shapes.say.pa}</p><p>{shapes.say.a}</p></Beat>
          <Beat id="b-sa-b" pos="right"><p className="phrase soft">{shapes.say.pb}</p><p>{shapes.say.b}</p></Beat>
          <Beat id="b-su-intro"><p className="kicker">{shapes.surround.title}</p><p className="big">{shapes.surround.intro}</p></Beat>
          <Beat id="b-su-a"><p className="chip tense">Busy</p><p>{shapes.surround.a}</p></Beat>
          <Beat id="b-su-b"><p className="chip calm">Quieter</p><p>{shapes.surround.b}</p></Beat>

          {/* Part Three */}
          <Beat id="b-part3"><p className="kicker">{parts.three.kicker}</p><h2 className="part">{parts.three.title}</h2><p className="lede">{parts.three.copy}</p></Beat>
          <Beat id="b-med"><p className="kicker">{practice.meditation.title}</p><p className="big">{practice.meditation.copy}</p></Beat>
          <Beat id="b-br"><p className="kicker">{practice.breathing.title}</p><p>{practice.breathing.copy}</p><p className="fine">{practice.breathing.note}</p></Beat>
          <Beat id="b-so"><p className="kicker">{practice.sound.title}</p><p className="big">{practice.sound.copy}</p></Beat>
          <Beat id="b-freq"><p className="kicker">Frequency</p><p>{practice.sound.freq}</p>
            <svg className="freq" viewBox="0 0 320 120" role="img" aria-label="A slow wave with few cycles above a fast wave with many cycles">
              <path d={wave(2, 30)} stroke="#36CFD6" /><text x="0" y="56">{practice.sound.slow}</text>
              <path d={wave(6, 90)} stroke="#A86BE8" /><text x="0" y="118">{practice.sound.fast}</text>
            </svg>
            <p className="fine">{practice.sound.scaleNote}</p></Beat>
        </div>
      </div>
    </div>
  );
}

function wave(cycles, y) {
  let d = `M0 ${y}`;
  for (let i = 1; i <= 64; i++) { const x = (i / 64) * 320; d += ` L${x.toFixed(1)} ${(y + Math.sin((i / 64) * cycles * Math.PI * 2) * 14).toFixed(1)}`; }
  return d;
}
