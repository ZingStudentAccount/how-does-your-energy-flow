import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stage from './Stage.jsx';
import Globe from '../scene/Globe.jsx';
import { buildTimeline } from './timeline.js';
import { site, parts, chapters, shapes, practice, nav, nw } from '../content.js';
import { MERIDIAN_COLORS } from '../lib/meridians.js';
import { CHAKRA_ORDER, CHAKRA_COLORS } from '../lib/poses.js';
import { useEyes } from './eyes.js';

gsap.registerPlugin(ScrollTrigger);

const Card = ({ id, pos = 'l', c, kicker, title, children, className = '' }) => (
  <section id={id} className={`beat card pos-${pos} ${className}`} style={c ? { '--c': c } : undefined}>
    {kicker && <p className="kicker">{kicker}</p>}
    {title && <h3>{nw(title)}</h3>}
    {children}
  </section>
);
const Head = ({ id, title, children, globe = true }) => (
  <section id={id} className={`beat head ${globe ? 'with-globe' : ''}`}><h2>{nw(title)}</h2>{children}</section>
);
const Interlude = ({ id, children }) => <section id={id} className="beat interlude"><p>{nw(children)}</p></section>;
const Part = ({ id, p }) => <section id={id} className="beat part"><p className="kicker">{p.kicker}</p><h2>{nw(p.title)}</h2></section>;

export default function Story() {
  const root = useRef();
  const api = useRef({});
  const [active, setActive] = useState('intro');
  const [navOn, setNavOn] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ mobile: '(max-width: 760px)', desktop: '(min-width: 761px)' }, (c) => {
        const { tl, length, navAt, buildPaths } = buildTimeline(root.current, c.conditions.mobile);
        root.current.style.setProperty('--track', `${length}px`);
        const st = ScrollTrigger.create({
          trigger: root.current.querySelector('.track'), start: 'top top', end: () => `+=${length}`,
          scrub: 0.6, animation: tl, invalidateOnRefresh: true,
          snap: { snapTo: 'labelsDirectional', inertia: false, duration: { min: 0.25, max: 0.9 }, delay: 0.15, ease: 'power1.inOut' },
          onRefresh: buildPaths,
          onUpdate: (self) => {
            const t = tl.time();
            setNavOn(t > (navAt.meridians ?? 10) - 3 && self.progress < 0.999);
            let cur = 'intro'; for (const [k] of nav) if (navAt[k] !== undefined && t >= navAt[k] - 0.05) cur = k;
            setActive(cur);
          },
        });
        api.current = { go: (k) => { if (navAt[k] === undefined) return; const y = st.start + (navAt[k] / tl.duration()) * (st.end - st.start); window.scrollTo({ top: y + 2, behavior: 'smooth' }); } };
        return () => { st.kill(); tl.kill(); };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEyes(root);

  const go = (k) => (k === 'synthesis' ? document.getElementById('synthesis').scrollIntoView({ behavior: 'smooth' }) : api.current.go?.(k));
  const m = chapters.meridians, ch = chapters.chakras, ku = chapters.kundalini, tr = chapters.tree, au = chapters.aura, to = chapters.torus, me = chapters.merkaba;

  return (
    <div ref={root} className="story">
      <nav className={`sidenav ${navOn ? 'on' : ''}`} aria-label="Sections">
        <ol>{nav.map(([k, label]) => (
          <li key={k}><button type="button" className={active === k ? 'active' : ''} aria-current={active === k ? 'step' : undefined} onClick={() => go(k)}><span className="dot" aria-hidden="true" /><span className="lbl">{label}</span></button></li>
        ))}</ol>
      </nav>
      <div className="track">
        <div className="stage">
          <Stage />
          <svg className="dotlayer" aria-hidden="true"><path id="dotpath" fill="none" /><path id="dottrail" fill="none" /><circle id="dot" r="7" /></svg>
          <Globe />

          {/* Hero */}
          <header id="hero" className="hero">
            <h1 className="title" aria-label={site.title.join(' ')}>
              <span className="t-line l1" aria-hidden="true">{site.title[0].split(' ').map((w) => <span key={w} className="w" data-t={w}>{w}</span>)}</span>
              <span className="t-line l2" aria-hidden="true"><span className="w energy" data-t="Energy">Energy</span> <span className="w" data-t="Flow?">Flow?</span></span>
            </h1>
            <p className="lede">{nw(site.opening)}</p>
          </header>
          <div className="hero-wave" id="hero-wave" aria-hidden="true">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path className="wv a" d={wavePath(1200, 60, 6, 18)} /><path className="wv b" d={wavePath(1200, 60, 9, 10)} /></svg>
            <span className="launch" id="launch"><span /></span>
            <p className="scroll-hint">Scroll to begin</p>
          </div>

          <Card id="b-p1" pos="l" c="#FF6B5E"><p className="big">{nw(site.p1)}</p></Card>
          <Card id="b-p2" pos="r" c="#F2802E"><p className="big">{nw(site.p2)}</p></Card>
          <Part id="b-part1" p={parts.one} />

          {/* 1 Qi & Meridians */}
          <Head id="b-mer-head" title={m.title}><p className="lede-s">{nw(m.intro)}</p></Head>
          {m.pairs.map((p, i) => (
            <div key={i}>
              <Card id={`b-mer-${i}a`} pos="l" c={MERIDIAN_COLORS[p.yin[0]]} kicker={`Yin · ${p.view === 'back' ? 'Back view' : 'Front view'}`} title={p.yin[1]}><p>{nw(p.yin[2])}</p></Card>
              <Card id={`b-mer-${i}b`} pos="r" c={MERIDIAN_COLORS[p.yang[0]]} kicker="Yang" title={p.yang[1]}><p>{nw(p.yang[2])}</p></Card>
            </div>
          ))}
          <Interlude id="b-mer-out">{m.outro}</Interlude>

          {/* 2 Chakras */}
          <Head id="b-ch-head" title={ch.title}><p className="lede-s">{nw(ch.intro)}</p></Head>
          {CHAKRA_ORDER.map((k, i) => (
            <Card key={k} id={`b-ch-${k}`} pos={i % 2 ? 'r' : 'l'} c={CHAKRA_COLORS[k]} kicker={`${ch.items[k][1]} · ${ch.items[k][2]}`} title={`${ch.items[k][0]} Chakra`}><p>{nw(ch.items[k][3])}</p></Card>
          ))}
          <Interlude id="b-ch-out">{ch.outro}</Interlude>

          {/* 3 Kundalini */}
          <Head id="b-ku-head" title={ku.title}><p className="lede-s">{nw(ku.intro)}</p></Head>
          <Card id="b-ku-rise" pos="r" c="#5BD45B"><p className="big">{nw(ku.rise)}</p></Card>
          <Card id="b-ku-sushumna" pos="l" c="#F4F1EA" kicker={ku.kicker} title={ku.labels.sushumna[0]}><p>{nw(ku.labels.sushumna[1])}</p></Card>
          <Card id="b-ku-ida" pos="l" c="#C9D7FF" kicker={ku.kicker} title={ku.labels.ida[0]}><p>{nw(ku.labels.ida[1])}</p></Card>
          <Card id="b-ku-pingala" pos="r" c="#FFB45E" kicker={ku.kicker} title={ku.labels.pingala[0]}><p>{nw(ku.labels.pingala[1])}</p></Card>
          <Interlude id="b-ku-out">{ku.outro}</Interlude>

          {/* 4 Tree of Life */}
          <Head id="b-tr-head" title={tr.title}><p className="lede-s">{nw(tr.intro)}</p></Head>
          {tr.groups.map((g, i) => (
            <Card key={i} id={`b-tr-${i}`} pos={i % 2 ? 'r' : 'l'} c="#F5C542" title={g.title} className="tree-card">
              <ul className="sef">{g.items.map(([k, n, t]) => <li key={k} data-sef={k}><strong>{n}</strong><span>{t}</span></li>)}</ul>
            </Card>
          ))}
          <Interlude id="b-tr-out">{tr.outro}</Interlude>

          {/* 5 Aura */}
          <Head id="b-au-head" title={au.title}><p className="lede-s">{nw(au.intro)}</p></Head>
          {au.colors.map(([name, c, meaning], i) => (
            <Card key={name} id={`b-au-${i}`} pos={i % 2 ? 'r' : 'l'} c={c} kicker={au.kicker} title={name}><p>{nw(meaning)}</p></Card>
          ))}

          {/* 6 Torus */}
          <Head id="b-to-head" title={to.title}><p className="lede-s">{nw(to.intro)}</p></Head>
          {to.beats.map(([k, t], i) => <Card key={i} id={`b-to-${i}`} pos={i % 2 ? 'r' : 'l'} c="#8FA0FF" kicker={k}><p className="big">{nw(t)}</p></Card>)}
          <Interlude id="b-to-out">{to.outro}</Interlude>

          {/* 7 Mer-Ka-Ba */}
          <Head id="b-me-head" title={me.title}><p className="lede-s">{nw(me.intro)}</p></Head>
          {me.beats.map(([k, t], i) => <Card key={i} id={`b-me-${i}`} pos={i % 2 ? 'r' : 'l'} c="#DCE4FF" kicker={k}><p className="big">{nw(t)}</p></Card>)}
          <Interlude id="b-me-out">{me.outro}</Interlude>

          {/* Part Two */}
          <Part id="b-part2" p={parts.two} />
          <Head id="b-th-head" title={shapes.think.title} globe={false} />
          <Card id="b-th-a" pos="l" c="#FF6B5E"><p className="big">{nw(shapes.think.a.lead)}</p><ul className="ticks">{shapes.think.a.list.map((x) => <li key={x}>{x}</li>)}</ul></Card>
          <Card id="b-th-b" pos="r" c="#36CFD6"><p className="big">{nw(shapes.think.b.lead)}</p><ul className="ticks calm">{shapes.think.b.list.map((x) => <li key={x}>{x}</li>)}</ul></Card>
          <Head id="b-sa-head" title={shapes.say.title} globe={false}><p className="lede-s">{nw(shapes.say.intro)}</p></Head>
          <Card id="b-sa-a" pos="r" c="#FF6B5E"><p className="phrase harsh">{shapes.say.a.phrase}</p><p>{nw(shapes.say.a.text)}</p></Card>
          <Card id="b-sa-b" pos="l" c="#36CFD6"><p className="phrase soft">{shapes.say.b.phrase}</p><p>{nw(shapes.say.b.text)}</p></Card>
          <Head id="b-su-head" title={shapes.surround.title} globe={false}><p className="lede-s">{nw(shapes.surround.intro)}</p></Head>
          <Card id="b-su-a" pos="l" c="#FF6B5E"><p className="big">{nw(shapes.surround.a)}</p></Card>
          <Card id="b-su-b" pos="r" c="#36CFD6"><p className="big">{nw(shapes.surround.b)}</p></Card>

          {/* Part Three */}
          <Part id="b-part3" p={parts.three} />
          {[['med', practice.meditation], ['br', practice.breathing], ['mv', practice.movement]].map(([k, s]) => (
            <div key={k}>
              <Card id={`b-${k}`} pos="l" c="#B98BF5" title={s.title} className="titled"><p className="big">{nw(s.lead)}</p></Card>
              {s.follow.map((f, i) => <Card key={i} id={`b-${k}-${i}`} pos={i % 2 ? 'l' : 'r'} c="#B98BF5" className="small"><p>{nw(f)}</p></Card>)}
            </div>
          ))}
          <Card id="b-so" pos="l" c="#36CFD6" title={practice.sound.title} className="titled"><p className="big">{nw(practice.sound.lead)}</p></Card>
          <Card id="b-freq" pos="r" c="#36CFD6" kicker="Frequency" className="freq-card"><p>{nw(practice.sound.freq)}</p>
            <div className="freq" role="img" aria-label="A slow wave with few cycles above a fast wave with many cycles">
              <svg viewBox="0 0 640 40" preserveAspectRatio="none"><path className="fw slow" d={wavePath(1280, 20, 4, 14)} /></svg><small>{practice.sound.slow}</small>
              <svg viewBox="0 0 640 40" preserveAspectRatio="none"><path className="fw fast" d={wavePath(1280, 20, 8, 14)} /></svg><small>{practice.sound.fast}</small>
            </div>
          </Card>
          <div className="breath-cue" id="breath-cue" aria-hidden="true"><span>{practice.breathing.cue[0]}</span><span>{practice.breathing.cue[1]}</span></div>
        </div>
      </div>
    </div>
  );
}

export function wavePath(w, y, cycles, amp) {
  let d = `M0 ${y}`;
  for (let i = 1; i <= 200; i++) { const x = (i / 200) * w; d += ` L${x.toFixed(1)} ${(y + Math.sin((i / 200) * cycles * Math.PI * 2) * amp).toFixed(1)}`; }
  return d;
}
