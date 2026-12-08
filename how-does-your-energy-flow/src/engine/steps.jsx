// THE STORY, beat by beat. Each step = one screen you reach by scrolling.
// `slides` = how many sideways slides it has (moved with the arrows).
// `scene(i)` = camera + which layers show on slide i.  `fx` = special animation.
import { gsap } from 'gsap';
import { intro, groups, parts, chapters, shapes, practice, ways, CHAPTER_COLORS, GROUP_COLORS, COLORS, nw } from '../content.js';
import { CHAKRA_ORDER, snakeCtl, torusCtl, merkabaCtl, auraCtl, sefirotFor } from '../scene/layers.jsx';
import { useState } from 'react';
import { profileCtl, Wave, WAVE_MOODS } from '../scene/scenes2.jsx';
import { LANDMARKS, POSES, lerpPose } from '../lib/figure.js';
import { playFlip } from '../scene/Figure.jsx';
import { MERIDIAN_COLORS } from '../lib/meridians.js';
import { director, go, goId, applyCam } from './director.js';
import { stageApi } from '../scene/Stage.jsx';
import { heroCtl, introCtl, Hero, EnergyForms, Vibration, LifeForce, ThreeWays, WaysRow } from '../ui/hero.jsx';
import { GroupSymbol } from '../ui/ui.jsx';
import { sound } from './sound.js';
import Connected from '../ui/Connected.jsx';

const C = LANDMARKS.stand.chakras;
const FULL = { cx: 500, cy: 760, h: 1640 };
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const bold = (t) => t.split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x));

/* ---------- shared markup ---------- */
const Crumb = ({ items, color }) => (
  <p className="crumb">{items.slice(0, -1).map((x) => <span key={x}>{x}<i aria-hidden="true"> · </i></span>)}<b style={{ color }}>{items[items.length - 1]}</b></p>
);
// Titles break where we choose, and the chapter symbol sits right after the shortest line
// (e.g. "Qi & ◦" above "Meridians"), so it never floats far from the words.
const TITLE_LINES = {
  'Qi & Meridians': ['Qi &', 'Meridians'], 'Tree of Life': ['Tree', 'of Life'], 'Toroidal Field': ['Toroidal', 'Field'],
  'What You Think': ['What You', 'Think'], 'What You Say': ['What', 'You Say'], 'What Surrounds You': ['What', 'Surrounds You'],
  'Moving Meditation': ['Moving', 'Meditation'], 'Sound & Vibration': ['Sound &', 'Vibration'],
};
const TitleLines = ({ title, sym }) => {
  const lines = TITLE_LINES[title] || [title];
  const short = lines.reduce((m, l, i) => (l.length < lines[m].length ? i : m), 0);
  return lines.map((l, i) => <span key={i} className="tl">{l}{i === short && sym}</span>);
};
const Head = ({ crumbs, color, title, lead, group, children }) => (
  <header className="head anim">
    <Crumb items={crumbs} color={color} />
    <h2 className="head-title"><TitleLines title={title} sym={group && <GroupSymbol kind={group} colors={[color]} size={88} className="head-sym" />} /></h2>
    {lead && <p className="lead">{bold(nw(lead))}</p>}
    {children}
  </header>
);
export const Card = ({ slide, side = 'r', top = 'mid', color, kicker, title, children, delay, wide, className = '', label }) => (
  <article className={`card glass anim pos-${side} top-${top} ${wide ? 'wide' : ''} ${className}`} data-slide={slide} data-delay={delay} style={{ '--c': color }} aria-label={label}>
    <span className="blob b1" aria-hidden="true" /><span className="blob b2" aria-hidden="true" />
    {kicker && <p className="kicker">{kicker}</p>}
    {title && <h3>{title}</h3>}
    {children}
  </article>
);
const Closer = ({ text }) => <div className="closer anim"><p>{nw(text)}</p></div>;
const PartDivider = ({ p }) => <div className="part-div anim"><p className="kicker">{p.kicker}</p><h2>{nw(p.title)}</h2></div>;

/* Try it: a left-to-right Harsh ↔ Kind slider */
const sayTry = {};
function SayTry({ list }) {
  const start = list.findIndex(([, m]) => m === 1);
  const [v, setV] = useState(start);
  sayTry.reset = () => { setV(start); profileCtl.mood = list[start][1]; };
  const [q, m] = list[v];
  const pick = (n) => { setV(n); gsap.to(profileCtl, { mood: list[n][1], duration: 0.6, overwrite: true }); };
  return (
    <div className="say-try" style={{ '--sc': WAVE_MOODS[m].color }}>
      <p className="say-q" aria-live="polite">“{q}”</p>
      <Wave key={m} mood={m} w={300} h={46} />
      <input className="say-range" type="range" min="0" max={list.length - 1} step="1" value={v} aria-label="From harsh to kind" aria-valuetext={q}
        onChange={(e) => pick(+e.target.value)} />
      <div className="say-ticks" aria-hidden="true">{list.map(([, mm], n) => <button type="button" tabIndex="-1" key={n} className={n === v ? 'on' : ''} style={{ '--tc': WAVE_MOODS[mm].color }} onClick={() => pick(n)} />)}</div>
      <div className="spec-scale" aria-hidden="true"><span>Harsh</span><span>Kind</span></div>
    </div>
  );
}

/* ---------- helpers for scene changes ---------- */
const lit = (keys, soft = []) => CHAKRA_ORDER.forEach((k) => {
  const el = $(`#chakra-${k}`); if (!el) return;
  el.classList.toggle('on', keys.includes(k)); el.classList.toggle('soft', soft.includes(k));
});
const face = (m, tl, at = 0) => ['calm', 'open', 'tense', 'smile'].forEach((f) => (tl ? tl.to(`#face-${f}`, { opacity: f === m ? 1 : 0, duration: 0.5 }, at) : gsap.set(`#face-${f}`, { opacity: f === m ? 1 : 0 })));
const figView = (v) => ({ front: 'fig-front', back: 'fig-back' }[v]);
const merFocus = (ids) => $$('#L-meridians .mer').forEach((m) => { m.classList.toggle('dim', ids.length > 0 && !ids.includes(m.dataset.id)); m.classList.toggle('focus', ids.includes(m.dataset.id)); });

/* ================= STEPS ================= */
const steps = [];
const add = (s) => { steps.push(s); return s; };

/* ----- Hero + Intro ----- */
add({
  id: 'top', hash: 'top', navTop: null, html: <Hero />,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
  fx: (i, tl, prev) => { if (prev === -1) tl.call(() => heroCtl.buzz(), null, 1.1); },
});
add({
  id: 'energy', navTop: 'intro', navTarget: 'intro', loops: ['introEnergy'],
  html: <div className="intro-row"><div className="intro-text anim"><p className="crumb">Intro</p><h2>{intro.energy.title}</h2><p className="lead">{nw(intro.energy.lead)}</p><p className="sub">{nw(intro.energy.sub)}</p></div><div className="anim"><EnergyForms /></div></div>,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});
add({
  id: 'vibration', navTop: 'intro',
  html: <div className="intro-row"><div className="intro-text anim"><p className="crumb">Intro</p><h2>{intro.vibration.title}</h2><p className="lead">{nw(intro.vibration.lead)}</p><p className="sub">{nw(intro.vibration.sub)}</p></div><div className="anim"><Vibration /></div></div>,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});
add({
  id: 'life-force', navTop: 'intro',
  html: <div className="intro-row"><div className="intro-text anim"><p className="crumb">Intro</p><h2>{intro.lifeforce.title}</h2><p className="lead">{nw(intro.lifeforce.lead)}</p></div><div className="anim"><LifeForce /></div></div>,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});
add({
  id: 'three-ways', navTop: 'intro',
  html: <div className="intro-center"><div className="anim"><p className="crumb">Intro</p><h2>{intro.three.title}</h2><p className="lead">{nw(intro.three.lead)}</p></div><div className="anim"><ThreeWays /></div></div>,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});

/* ----- Part One ----- */
add({ id: 'part-one', navTop: 'one', navTarget: 'one', title: parts.one.title, html: <PartDivider p={parts.one} />, scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }) });

const groupStep = (k) => add({
  id: `group-${k}`, navTop: 'one', navSub: k, navTarget: k, title: groups[k].name, color: GROUP_COLORS[k][0],
  html: (
    <div className="group-div">
      <div className="anim"><div className="peek"><GroupSymbol kind={k} size={220} /></div></div>
      <p className="group-line anim">{groups[k].line}</p>
      <div className={`group-links anim n${groups[k].chapters.length}`}>
        {groups[k].chapters.map((c) => <button key={c} type="button" className="group-link" style={{ '--c': CHAPTER_COLORS[c] }} onClick={() => goId(c)}>{chapters[c].title}</button>)}
      </div>
    </div>
  ),
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
  fx: (i, tl, prev, { d }) => { if (prev === -1) tl.fromTo(`.step[data-step="group-${k}"] .peek`, { y: '38vh' }, { y: 0, duration: 1.4 * d, ease: 'power3.out' }, 0.35 * d); },
});

const chapterBase = (id) => {
  const ch = chapters[id], color = CHAPTER_COLORS[id];
  return { id, navTop: 'one', navSub: ch.group, region: ch.region, color, title: ch.title, crumbs: [parts.one.short, groups[ch.group].name, ch.title] };
};
const closer = (id, scene, extra = {}) => add({ id: `${id}-close`, navTop: 'one', navSub: chapters[id].group, region: null, color: CHAPTER_COLORS[id], title: `${chapters[id].title}: in short`, html: <Closer text={chapters[id].closer} />, scene, ...extra });

/* ----- Chakras ----- */
groupStep('centers');
{
  const b = chapterBase('chakras'), ch = chapters.chakras;
  const names = CHAKRA_ORDER.map((k) => ch.items[k][0]);
  add({
    ...b, slides: 9, slideLabels: ['Overview', ...names, 'In balance'],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="centers" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        {CHAKRA_ORDER.map((k, n) => {
          const [name, skt, where, text] = ch.items[k];
          return <Card key={k} slide={String(n + 1)} side={n % 2 ? 'r' : 'l'} top={n % 2 ? 'hi' : 'lo'} color={COLORS[k]} kicker={`${skt} · ${where}`} title={name}><p>{nw(text)}</p></Card>;
        })}
        <Card slide="8" side="r" top="mid" color={b.color} title={ch.balance[0]}><p>{nw(ch.balance[1])}</p></Card>
      </>
    ),
    scene: (i) => {
      if (i === 0 || i === 8) return { cam: FULL, show: ['fig-front', 'chakras'] };
      const k = CHAKRA_ORDER[i - 1];
      return { cam: { cx: 500, cy: C[k] + (k === 'root' ? -130 : 0), h: 720 }, camM: { h: 900 }, show: ['fig-front', 'chakras'] };
    },
    fx: (i, tl) => {
      face('calm');
      stageApi.onChakra = (k) => go(director.cur.s, CHAKRA_ORDER.indexOf(k) + 1);
      const bal = $('#L-chakras .balance');
      tl.to(bal, { opacity: i === 8 ? 1 : 0, duration: 0.8 }, 0.3);
      if (i === 0) lit([], CHAKRA_ORDER);
      else if (i === 8) lit(CHAKRA_ORDER);
      else { const k = CHAKRA_ORDER[i - 1]; lit([k], CHAKRA_ORDER.slice(0, i - 1)); }
    },
    leave: () => { stageApi.onChakra = null; },
  });
  closer('chakras', () => ({ cam: FULL, show: ['fig-front', 'chakras'] }), { fx: () => { lit(CHAKRA_ORDER); gsap.to('#L-chakras .balance', { opacity: 0.6, duration: 1 }); } });
}

/* ----- Tree of Life ----- */
{
  const b = chapterBase('tree'), ch = chapters.tree, n = sefirotFor();
  const frames = [{ cx: 500, cy: 190, h: 560 }, { cx: 500, cy: 360, h: 600 }, { cx: 500, cy: 660, h: 600 }, { cx: 500, cy: 800, h: 520 }];
  const allItems = ch.groups.flatMap((g, gi) => g.items.map((it) => [...it, gi]));
  const hot = (k, on) => { $(`#sef-${k}`)?.classList.toggle('hot', on); $$(`.sef-item[data-sef="${k}"]`).forEach((e) => e.classList.toggle('hot', on)); };
  const toggleItem = (k) => { const li = $(`.step.active .sef-item[data-sef="${k}"]`); if (li) li.classList.toggle('open'); };
  add({
    ...b, slides: 5, slideLabels: ['Overview', ...ch.groups.map((g) => g.title)],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="centers" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        {ch.groups.map((g, gi) => (
          <Card key={gi} slide={String(gi + 1)} side={gi % 2 ? 'l' : 'r'} top={gi % 2 ? 'lo' : 'mid'} color={b.color} title={g.title} className="tree-card">
            <ul className="sef-list">
              {g.items.map(([k, name, eng, plain]) => (
                <li key={k} className="sef-item clickable" data-sef={k} tabIndex="0" role="button" aria-expanded="false"
                  onPointerEnter={() => hot(k, true)} onPointerLeave={() => hot(k, false)} onFocus={() => hot(k, true)} onBlur={() => hot(k, false)}
                  onClick={(e) => { e.currentTarget.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', e.currentTarget.classList.contains('open')); }}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), e.currentTarget.click())}>
                  <div className="sef-row"><strong>{name}</strong><span>{eng}</span><i aria-hidden="true">+</i></div>
                  <p className="sef-more">{nw(plain)}</p>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </>
    ),
    scene: (i) => (i === 0 ? { cam: { ...FULL, cy: 470, h: 1100 }, camM: { h: 1300 }, show: ['fig-front', 'tree'] } : { cam: frames[i - 1], camM: { h: frames[i - 1].h * 1.3 }, show: ['fig-front', 'tree'] }),
    fx: (i, tl) => {
      face('calm');
      stageApi.onSef = (k) => { const gi = allItems.find((x) => x[0] === k)[4]; if (director.cur.i !== gi + 1) go(director.cur.s, gi + 1); setTimeout(() => toggleItem(k), 900); };
      stageApi.onSefHover = (k) => { $$('.sef-item').forEach((e) => e.classList.toggle('hot', e.dataset.sef === k)); };
      const groupKeys = i === 0 ? [] : ch.groups[i - 1].items.map((x) => x[0]);
      $$('#L-tree .sef').forEach((s) => s.classList.toggle('dim', i > 0 && !groupKeys.includes(s.dataset.k)));
      if (i > 0) {
        // reveal the list slowly (~2.2s) and light each node as its line appears
        const items = $$(`.step[data-step="tree"] [data-slide="${i}"] .sef-item`);
        gsap.set(items, { autoAlpha: 0, x: 24 });
        items.forEach((li, k) => {
          const key = li.dataset.sef, at = 0.9 + k * 0.75;
          tl.to(li, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power2.out' }, at);
          tl.call(() => hot(key, true), null, at); tl.call(() => hot(key, false), null, at + 1.1);
        });
      } else {
        tl.fromTo('#L-tree .tpath', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.1, stagger: 0.055, ease: 'power1.inOut' }, 0.4);
      }
    },
    leave: () => { stageApi.onSef = stageApi.onSefHover = null; $$('#L-tree .sef').forEach((s) => s.classList.remove('dim')); },
  });
  closer('tree', () => ({ cam: { ...FULL, cy: 470, h: 1100 }, show: ['fig-front', 'tree'] }));
}

/* ----- Meridians ----- */
groupStep('flows');
{
  const b = chapterBase('meridians'), ch = chapters.meridians;
  add({
    ...b, slides: 7, slideLabels: ['Overview', ...ch.pairs.map((p) => `${p.yin[1]} & ${p.yang[1]}`)],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="flows" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        {ch.pairs.map((p, pi) => [['yang', p.yang, 'r', 'hi', 0], ['yin', p.yin, 'l', 'lo', 0.7]].map(([kind, [id, name, text], side, top, delay]) => (
          <Card key={id} slide={String(pi + 1)} side={side} top={top} delay={delay} color={MERIDIAN_COLORS[id]} kicker={`${kind === 'yin' ? 'Yin' : 'Yang'} · ${p.view} view`} title={name} className={`mer-card mc-${id}`}>
            <p>{nw(text)}</p>
          </Card>
        )))}
      </>
    ),
    scene: (i) => ({ cam: FULL, show: [i === 0 ? 'fig-front' : figView(ch.pairs[i - 1].view), 'meridians'] }),
    fx: (i, tl) => {
      face('calm');
      const view = i === 0 ? 'front' : ch.pairs[i - 1].view;
      gsap.set('#mer-front', { autoAlpha: view === 'front' ? 1 : 0 }); gsap.set('#mer-back', { autoAlpha: view === 'back' ? 1 : 0 });
      stageApi.onMeridian = (id) => { const pi = ch.pairs.findIndex((p) => p.yin[0] === id || p.yang[0] === id); if (pi >= 0) go(director.cur.s, pi + 1); };
      if (i === 0) { merFocus([]); return; }
      const p = ch.pairs[i - 1];
      tl.call(() => merFocus([p.yang[0]]), null, 0.5);
      tl.call(() => merFocus([p.yang[0], p.yin[0]]), null, 1.3);
      // hovering a card isolates its channel
      setTimeout(() => $$(`.step[data-step="meridians"] [data-slide="${i}"].mer-card`).forEach((card) => {
        const id = [...card.classList].find((c) => c.startsWith('mc-')).slice(3);
        card.onpointerenter = () => merFocus([id]); card.onpointerleave = () => merFocus([p.yang[0], p.yin[0]]);
      }), 50);
    },
    leave: () => { stageApi.onMeridian = null; merFocus([]); },
  });
  closer('meridians', () => ({ cam: FULL, show: ['fig-front', 'meridians'] }), { fx: () => { merFocus([]); gsap.set('#mer-front', { autoAlpha: 1 }); gsap.set('#mer-back', { autoAlpha: 0 }); } });
}

/* ----- Kundalini ----- */
{
  const b = chapterBase('kundalini'), ch = chapters.kundalini, kc = () => snakeCtl[''];
  const chans = ['sushumna', 'ida', 'pingala'];
  add({
    ...b, slides: 5, slideLabels: ['Overview', ch.rise[0], ...chans.map((k) => ch.channels[k][0])], loops: ['snake'],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="flows" />
        <Card slide="0" side="r" top="hi" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        <Card slide="1" side="l" top="lo" color={b.color} title={ch.rise[0]}><p>{nw(ch.rise[1])}</p></Card>
        {chans.map((k, n) => { const [name, kick, text] = ch.channels[k]; return <Card key={k} slide={String(n + 2)} side={n % 2 ? 'l' : 'r'} top={n % 2 ? 'lo' : 'hi'} color={k === 'ida' ? '#C9D7FF' : k === 'pingala' ? '#FFB45E' : '#F4F1EA'} kicker={kick} title={name}><p>{nw(text)}</p></Card>; })}
      </>
    ),
    scene: (i) => (i === 0 ? { cam: { cx: 500, cy: 760, h: 620 }, camM: { h: 820 }, show: ['fig-back', 'kundalini'] } : { cam: { cx: 500, cy: 470, h: 1100 }, camM: { h: 1300 }, show: ['fig-back', 'kundalini'] }),
    fx: (i, tl, prev) => {
      const k = kc(); if (!k) return;
      const rise = i >= 1, sush = i >= 2, ida = i >= 3, pin = i >= 4;
      tl.to(k, { p: rise ? 1 : 0, awake: rise ? 1 : 0.3, duration: rise && prev < 1 ? 4 : 1, ease: 'sine.inOut' }, 0.4);
      tl.to('#kundalini .snake', { opacity: 1, duration: 0.6 }, 0.3);
      const wipe = '#kundalini .sush-wipe', top = C.crown - 20, full = C.root - C.crown + 60;
      tl.to('#kundalini .ch-sush', { opacity: 1, duration: 0.01 }, 0);
      tl.to(wipe, { attr: { y: sush ? top : C.root + 40, height: sush ? full : 0 }, duration: sush && prev < 2 ? 2.2 : 0.6, ease: 'power2.inOut' }, 0.4);
      // Ida and Pingala snake up the back slowly, from the root to the brow
      tl.to(k, { idaP: ida ? 1 : 0, duration: ida && prev < 3 ? 3.6 : 0.7, ease: 'power1.inOut' }, 0.5);
      tl.to(k, { pinP: pin ? 1 : 0, duration: pin && prev < 4 ? 3.6 : 0.7, ease: 'power1.inOut' }, 0.5);
      $('#kundalini .ida')?.classList.toggle('glow', i === 3); $('#kundalini .pin')?.classList.toggle('glow', i === 4); $('#kundalini .ch-sush')?.classList.toggle('glow', i === 2);
    },
  });
  closer('kundalini', () => ({ cam: { cx: 500, cy: 470, h: 1100 }, show: ['fig-back', 'kundalini'] }), {
    loops: ['snake'],
    fx: (i, tl) => { const k = kc(); tl.to(k, { p: 1, awake: 1, duration: 1 }, 0); tl.to('#kundalini .sush-wipe', { attr: { y: C.crown - 20, height: C.root - C.crown + 60 }, duration: 0.8 }, 0); tl.to(k, { idaP: 1, pinP: 1, duration: 0.8 }, 0); },
  });
}

/* ----- Aura ----- */
groupStep('fields');
{
  const b = chapterBase('aura'), ch = chapters.aura;
  const tint = (col, tl, a = 1) => { tl.to('#aura .tint-stop', { attr: { 'stop-color': col }, duration: 1 }, 0.2); tl.to('#aura .aura-tint', { opacity: a, duration: 1 }, 0.2); auraCtl.color = col; };
  add({
    ...b, slides: 8, slideLabels: ['Overview', ...ch.colors.map((c) => c[0])], loops: ['auraSpot'],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="fields" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        {ch.colors.map(([name, col, mean, link], n) => [
          <Card key={name} slide={String(n + 1)} side={n % 2 ? 'l' : 'r'} top={n % 2 ? 'lo' : 'hi'} color={col} kicker="Color meaning" title={name}><p>{nw(mean)}</p></Card>,
          <Card key={name + 'l'} slide={String(n + 1)} side={n % 2 ? 'r' : 'l'} top={n % 2 ? 'hi' : 'lo'} delay={0.6} color={col} kicker="Linked to" className="small"><p>{link}</p></Card>,
        ])}
      </>
    ),
    scene: () => ({ cam: { ...FULL, h: 1900 }, show: ['fig-front', 'aura'] }),
    fx: (i, tl) => { face('calm'); i === 0 ? tint(COLORS.crown, tl, 0) : tint(ch.colors[i - 1][1], tl, 1); },
  });
  closer('aura', () => ({ cam: { ...FULL, h: 1900 }, show: ['fig-front', 'aura', 'heartbeat'] }), { fx: (i, tl) => { tl.to('#aura .aura-tint', { opacity: 0, duration: 1 }, 0); tl.to('#heartbeat', { opacity: 1, duration: 1 }, 0.6); }, leave: () => gsap.to('#heartbeat', { opacity: 0, duration: 0.4 }) });
}

/* ----- Torus ----- */
{
  const b = chapterBase('torus'), ch = chapters.torus;
  const pos = [0.5, 0.62, 0.38, 0.62];
  add({
    ...b, slides: 4, slideLabels: ['Overview', ...ch.beats.map((x) => x[0])], loops: ['torus'],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="fields" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p></Card>
        {ch.beats.map(([t, x], n) => <Card key={t} slide={String(n + 1)} side={pos[n + 1] > 0.5 ? 'l' : 'r'} top={n === 1 ? 'mid' : 'lo'} color={b.color} title={t}><p>{nw(x)}</p></Card>)}
      </>
    ),
    scene: (i) => ({ cam: { cx: 500, cy: 770, h: i === 0 ? 1800 : 2000, ax: pos[i] }, show: ['fig-front', 'torus', ...(i === 2 ? ['heartbeat'] : [])] }),
    fx: (i, tl) => {
      face('calm');
      const t = torusCtl['']; if (t) tl.to(t, { speed: i === 1 ? 2.4 : 1, duration: 1 }, 0);
      tl.to('#heartbeat', { opacity: i === 2 ? 1 : 0, duration: 0.6 }, 0.3);
      if (i === 0) tl.fromTo('#torus .tloop', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.05, ease: 'power1.inOut' }, 0.3);
    },
    leave: () => gsap.to('#heartbeat', { opacity: 0, duration: 0.4 }),
  });
  closer('torus', () => ({ cam: { cx: 500, cy: 770, h: 1800 }, show: ['fig-front', 'torus'] }), { loops: ['torus'] });
}

/* ----- Mer-Ka-Ba ----- */
{
  const b = chapterBase('merkaba'), ch = chapters.merkaba, mk = () => merkabaCtl[''];
  const states = [
    { split: 0, upA: 1, dnA: 1, spin: 1, disc: 0 }, { split: 1, upA: 1, dnA: 0.25, spin: 0.6, disc: 0 }, { split: 1, upA: 0.25, dnA: 1, spin: 0.6, disc: 0 },
    { split: 0, upA: 1, dnA: 1, spin: 0.8, disc: 0 }, { split: 0, upA: 1, dnA: 1, spin: 3, disc: 1 },
  ];
  add({
    ...b, slides: 5, slideLabels: ['Overview', ...ch.beats.map((x) => x[0])], loops: ['merkaba'],
    html: (
      <>
        <Head crumbs={b.crumbs} color={b.color} title={ch.title} lead={ch.lead} group="fields" />
        <Card slide="0" side="r" top="mid" color={b.color} title={ch.explore[0]}><p>{nw(ch.explore[1])}</p><p className="fine">{ch.note}</p></Card>
        <Card slide="1" side="l" top="lo" color={COLORS.solar} kicker="Points up ▲" title={ch.beats[0][0]}><p>{nw(ch.beats[0][1])}</p></Card>
        <Card slide="2" side="r" top="lo" color="#9FB0FF" kicker="Points down ▼" title={ch.beats[1][0]}><p>{nw(ch.beats[1][1])}</p></Card>
        <Card slide="3" side="r" top="mid" color={b.color} title={ch.beats[2][0]}><p>{nw(ch.beats[2][1])}</p></Card>
        <Card slide="4" side="r" top="lo" color={b.color} title={ch.beats[3][0]}><p>{nw(ch.beats[3][1])}</p></Card>
      </>
    ),
    scene: (i) => ({ cam: { cx: 500, cy: 760, h: i === 1 || i === 2 ? 2600 : 2100 }, camM: { h: 2900 }, show: ['fig-front', 'merkaba'] }),
    fx: (i, tl) => {
      face('calm'); const m = mk(); if (m) tl.to(m, { ...states[i], duration: 1.6, ease: 'power2.inOut' }, 0.2);
      const split = i === 1 || i === 2;
      tl.to('#fig-front, #faces', { opacity: split ? 0.08 : 1, scale: split ? 0.9 : 1, svgOrigin: '500 772', duration: 1.2, ease: 'power2.inOut' }, 0.1);
    },
    leave: () => gsap.to('#fig-front, #faces', { opacity: 1, scale: 1, svgOrigin: '500 772', duration: 0.6 }),
  });
  closer('merkaba', () => ({ cam: { cx: 500, cy: 760, h: 2100 }, show: ['fig-front', 'merkaba'] }), { loops: ['merkaba'], fx: (i, tl) => { const m = mk(); if (m) tl.to(m, { ...states[4], spin: 1.6, duration: 1.4 }, 0); } });
}

/* ----- Part Two ----- */
const p2 = (sub) => ({ navTop: 'two', navSub: sub, color: COLORS.frequency });
add({
  id: 'part-two', navTop: 'two', navTarget: 'two', title: parts.two.title, html: <PartDivider p={parts.two} />,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});
// Overview of Part Two: three influences, with the head peeking up from the bottom (eyes follow you)
const PEEK = { cx: 500, cy: 74 + (0.5 - 0.74) * 520, h: 520 };
add({
  id: 'two-ways', navTop: 'two', title: ways.two.title,
  html: <div className="intro-center ways-top"><div className="anim"><p className="crumb">{parts.two.short}</p><h2>{ways.two.title}</h2><p className="lead">{nw(ways.two.lead)}</p></div><div className="anim"><WaysRow items={ways.two.items} color={COLORS.frequency} /></div></div>,
  scene: () => ({ cam: PEEK, camM: { ...PEEK, h: 520, cy: 74 + (0.5 - 0.72) * 520 }, show: ['fig-front'] }),
  fx: () => { face('open'); },
});
{
  const s = shapes.think, color = COLORS.frequency, crumbs = [parts.two.short, 'Thoughts'];
  add({
    id: 'think', ...p2('think'), navTarget: 'think', title: s.title, slides: 3, slideLabels: ['Overview', s.neg[0], s.pos[0]],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={s.title} lead={s.lead} group="think" />
        {[[s.neg, -2, 'l', '1'], [s.pos, 2, 'r', '2']].map(([[t, x, list], mood, side, sl]) => (
          <Card key={sl} slide={sl} side={side} top={side === 'r' ? 'hi' : 'lo'} wide color={mood < 0 ? '#FF6B5E' : COLORS.practice} title={t} className="big-title">
            <p>{nw(x)}</p>
            <ul className="thoughts">{list.map((q) => <li key={q}><span>“{q}”</span><Wave mood={mood} w={240} h={34} /></li>)}</ul>
          </Card>
        ))}
      </>
    ),
    // shoulders-up and big from the start; the slides only slide sideways with the card
    scene: (i) => ({ cam: { cx: 500, cy: 74 + (0.5 - 0.2) * 400, h: 400, ax: [0.62, 0.66, 0.34][i] }, camM: { cx: 500, cy: 220, h: 620, ax: 0.5, ay: 0.36 }, camAt: 0, camDur: 0.9, show: ['fig-front', 'brain', ...(i ? ['thoughts'] : [])] }),
    fx: (i, tl, prev, { d }) => {
      if (i === 0) { face('open', tl); $('#L-brain .brain')?.classList.remove('neg', 'pos'); return; }
      face(i === 1 ? 'tense' : 'smile', tl, 0.3);
      tl.to('#L-thoughts .tw-neg', { opacity: i === 1 ? 1 : 0, duration: 0.6 }, 0.3); tl.to('#L-thoughts .tw-pos', { opacity: i === 2 ? 1 : 0, duration: 0.6 }, 0.3);
      tl.call(() => { $('#L-brain .brain')?.classList.toggle('neg', i === 1); $('#L-brain .brain')?.classList.toggle('pos', i === 2); }, null, 0.3);
    },
  });
}
{
  const s = shapes.say, color = COLORS.frequency, crumbs = [parts.two.short, 'Words'];
  const moods = [0, 0, -2, 2, 1];
  add({
    id: 'say', ...p2('say'), navTarget: 'say', title: s.title, slides: 5, slideLabels: ['Overview', s.everyday[0], s.neg[0], s.pos[0], s.tryit[0]], loops: ['profile'],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={s.title} lead={s.lead} group="say" />
        <Card slide="1" side="r" top="hi" wide color={color} title={s.everyday[0]} className="big-title"><p>{nw(s.everyday[1])}</p><Wave mood={0} w={300} h={50} /></Card>
        <Card slide="2" side="r" top="hi" wide color="#FF6B5E" kicker="“I always mess everything up.”" title={s.neg[0]} className="big-title"><p>{nw(s.neg[1])}</p><Wave mood={-2} w={300} h={50} /></Card>
        <Card slide="3" side="r" top="hi" wide color={COLORS.practice} kicker="“I’m learning, and that’s okay.”" title={s.pos[0]} className="big-title"><p>{nw(s.pos[1])}</p><Wave mood={2} w={300} h={50} /></Card>
        <Card slide="4" side="r" top="hi" color={color} title={s.tryit[0]} className="big-title">
          <p>{nw(s.tryit[1])}</p>
          <SayTry list={s.spectrum} />
        </Card>
      </>
    ),
    // big profile, the head's top near the top of the screen and the chest running off the bottom
    scene: (i) => ({ cam: i === 0 ? { cx: 645, cy: 100 + (0.5 - 0.11) * 620, h: 620, ax: 0.62 } : { cx: 645, cy: 100 + (0.5 - 0.16) * 740, h: 740, ax: 0.43 }, camM: { cx: 640, cy: 330, h: 900, ax: 0.5, ay: 0.4 }, camAt: 0, camDur: 1, show: ['profile'] }),
    fx: (i, tl, prev, { d }) => {
      gsap.to(profileCtl, { mood: moods[i], duration: 0.8 });
      if (i === 4) sayTry.reset?.();
    },
  });
}
{
  const s = shapes.surround, color = COLORS.frequency, crumbs = [parts.two.short, 'Surroundings'];
  const Y = 2000;
  // overview · clutter close-up (people out of view) · the doorway and the tense people · the calm room
  // overview · clutter close-up · the doorway and the tense people · the calm room, zoomed in close
  const cams = [{ cx: 560, cy: 470 + Y, h: 1200, ax: 0.68 }, { cx: 300, cy: 660 + Y, h: 500, ax: 0.44 }, { cx: 720, cy: 420 + Y, h: 720, ax: 0.66 }, { cx: 560, cy: 345 + Y, h: 680, ax: 0.67 }];
  add({
    id: 'surround', ...p2('surround'), navTarget: 'surround', title: s.title, slides: 4, slideLabels: ['Overview', s.clutter[0], s.people[0], s.calm[0]],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={s.title} lead={s.lead} group="surround" />
        <Card slide="1" side="r" top="mid" color="#FFAA3D" title={s.clutter[0]} className="big-title"><p>{nw(s.clutter[1])}</p><Wave mood={-1} w={300} h={44} /></Card>
        <Card slide="2" side="l" top="mid" color="#FF6B5E" title={s.people[0]} className="big-title"><p>{nw(s.people[1])}</p><Wave mood={-2} w={300} h={44} /></Card>
        <Card slide="3" side="l" top="lo" color={COLORS.practice} title={s.calm[0]} className="big-title"><p>{nw(s.calm[1])}</p><Wave mood={2} w={300} h={44} /></Card>
      </>
    ),
    scene: (i) => ({ cam: cams[i], camM: { ...cams[i], ax: 0.5, h: cams[i].h * 1.3 }, show: ['room'] }),
    fx: (i, tl, prev, { d }) => {
      if (prev === -1 && i === 0) tl.fromTo(director.cam, { h: 1700 }, { h: 1150, duration: 2 * d, ease: 'power2.out', onUpdate: applyCam }, 0.1);
      const calm = i === 3, fist = i === 2;
      {
        // the back of the head stays at its usual size and spot while the room zooms in around it
        const c0 = cams[0], c = cams[i], k = c.h / c0.h;
        const W = innerWidth, H = innerHeight, s0 = H / c0.h, s1 = H / c.h;
        // where the head's bottom-centre (500, 3010) sits on screen in the overview…
        const sx = W * (c0.ax ?? 0.5) + (500 - c0.cx) * s0, sy = H / 2 + (3010 - c0.cy) * s0;
        // …and the world point under that same screen spot now
        const wx = c.cx + (sx - W * (c.ax ?? 0.5)) / s1, wy = c.cy + (sy - H / 2) / s1;
        const keep = i === 3;
        tl.to('#L-room .pov-person', { scale: keep ? k : 1, x: keep ? wx - 500 : 0, y: keep ? wy - 3010 : i === 1 ? 260 : 0, svgOrigin: '500 3010', duration: 1.2, ease: 'power2.inOut' }, 0);
      }
      tl.to('#L-room .clutter', { autoAlpha: calm ? 0 : 1, duration: 0.8 }, 0.3);
      tl.to('#L-room .tense, #L-room .angry', { autoAlpha: calm || i === 1 ? 0 : 1, duration: 0.7 }, 0.2);
      tl.to('#L-room .door-open', { autoAlpha: calm ? 0 : 1, duration: 0.5 }, calm ? 0.7 : 0.1);
      tl.to('#L-room .door-shut', { opacity: calm ? 1 : 0, duration: 0.5 }, calm ? 0.8 : 0);
      tl.to('#L-room .calm, #L-room .calm-view, #L-room .curtains-open', { autoAlpha: calm ? 1 : 0, duration: 1 }, calm ? 1 : 0);
      tl.to('#L-room .curtains-shut', { autoAlpha: calm ? 0 : 1, duration: 0.8 }, calm ? 0.5 : 0);
      tl.to('#L-room .pic-tilt', { autoAlpha: calm ? 0 : 1, rotation: calm ? 8 : 0, svgOrigin: '576 2308', duration: 0.6 }, calm ? 0.9 : 0); tl.fromTo('#L-room .pic-straight', { rotation: calm ? -8 : 0 }, { autoAlpha: calm ? 1 : 0, rotation: 0, svgOrigin: '576 2308', duration: 0.9, ease: 'back.out(1.6)' }, calm ? 1.0 : 0);
      // tense company: the fist comes up and shakes
      tl.to('#L-room .angry-up', { opacity: fist ? 1 : 0, duration: 0.25 }, 0.6); tl.to('#L-room .angry-down', { opacity: fist ? 0 : 1, duration: 0.25 }, 0.6);
      $('#L-room .angry-up')?.classList.toggle('shake', fist);
    },
  });
}

/* ----- Part Three ----- */
const p3 = (sub) => ({ navTop: 'three', navSub: sub, color: COLORS.practice });
add({ id: 'part-three', navTop: 'three', navTarget: 'three', title: parts.three.title, html: <PartDivider p={parts.three} />, scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }) });
add({
  id: 'three-ways-work', navTop: 'three', title: ways.three.title,
  html: <div className="intro-center"><div className="anim"><p className="crumb">{parts.three.short}</p><h2>{ways.three.title}</h2><p className="lead">{nw(ways.three.lead)}</p></div><div className="anim"><WaysRow items={ways.three.items} color={COLORS.practice} /></div></div>,
  scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }),
});
export const mindCtl = { focus: 'spine', breathing: null, auto: true };
{
  const m = practice.mindfulness, color = COLORS.practice, crumbs = [parts.three.short, 'Mindfulness'];
  const setFocus = (f) => { mindCtl.focus = f; const g = $('#L-meditate'); if (g) g.dataset.focus = f; $$('.focus-btn').forEach((x) => x.classList.toggle('on', x.dataset.f === f)); };
  // Breathing: the whole seated figure grows noticeably on the inhale and settles on the exhale.
  const breathe = (inhale, withSound = false) => {
    const dur = director.reduce ? 0.01 : inhale ? 3 : 3.6;
    gsap.to('#L-fig-seated', { scale: inhale ? 1.13 : 1, svgOrigin: '500 1150', duration: dur, ease: 'sine.inOut', overwrite: 'auto' });
    gsap.to('#L-breath .bring', { attr: { rx: (k) => (inhale ? 330 + k * 120 : 210 + k * 85), ry: (k) => (inhale ? 380 + k * 130 : 250 + k * 95) }, strokeOpacity: inhale ? 0.8 : 0.4, duration: dur, ease: 'sine.inOut', overwrite: 'auto' });
    $$('.breath-lbl').forEach((x) => x.classList.toggle('on', x.dataset.b === (inhale ? 'in' : 'out')));
    if (withSound) sound.breath(inhale);
  };
  // a slow, quiet idle breath so the figure is never frozen
  const idle = (on) => { gsap.killTweensOf('#fig-seated'); if (on && !director.reduce) gsap.fromTo('#fig-seated', { scale: 1 }, { scale: 1.018, y: -4, svgOrigin: '500 1150', duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' }); else gsap.set('#fig-seated', { scale: 1, y: 0 }); };
  let autoT;
  const autoBreath = (on) => { clearInterval(autoT); if (!on) return; let k = true; breathe(k); autoT = setInterval(() => { if (mindCtl.auto) { k = !k; breathe(k); } }, 3800); };
  add({
    id: 'mindfulness', ...p3('mindfulness'), navTarget: 'mindfulness', title: m.title, slides: 3, slideLabels: ['Overview', m.meditation[0], m.breath[0]],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={m.title} lead={m.lead} group="mindfulness" />
        <Card slide="1" side="r" top="mid" color={color} title={m.meditation[0]} className="big-title">
          <p>{nw(m.meditation[1])}</p>
          <div className="focus-btns">{m.meditation[2].map(([k, l]) => <button key={k} type="button" data-f={k} className={`focus-btn ${k === 'spine' ? 'on' : ''}`} onClick={() => { mindCtl.auto = false; setFocus(k); }}>{l}</button>)}</div>
        </Card>
        <Card slide="2" side="r" top="mid" color={color} title={m.breath[0]} className="big-title">
          <p>{nw(m.breath[1])}</p>
          <button type="button" className="breath-btn"
            onPointerDown={(e) => { e.currentTarget.classList.add('held'); mindCtl.auto = false; breathe(true, true); }} onPointerUp={(e) => { e.currentTarget.classList.remove('held'); breathe(false, true); }} onPointerLeave={(e) => { if (e.buttons) { e.currentTarget.classList.remove('held'); breathe(false, true); } }}
            onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); mindCtl.auto = false; breathe(true, true); } }} onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && breathe(false, true)}>
            Hold to breathe in
          </button>
        </Card>
        <p className="breath-lbl l anim" data-slide="2" data-b="in">Breathe in</p>
        <p className="breath-lbl r anim" data-slide="2" data-b="out">Breathe out</p>
      </>
    ),
    scene: (i) => ({ cam: { cx: 500, cy: i === 2 ? 541 : 525, h: i === 2 ? 1650 : 1500, ax: i === 0 ? 0.5 : 0.34 }, camM: { ax: 0.5, h: i === 2 ? 2200 : 1700, ay: i === 2 ? 0.42 : 0.4 }, show: ['fig-seated', ...(i === 1 ? ['meditate'] : []), ...(i === 2 ? ['breath'] : [])] }),
    fx: (i) => {
      clearInterval(mindCtl.cycle); autoBreath(false); idle(i !== 2);
      if (i === 1) { setFocus(mindCtl.focus); mindCtl.cycle = setInterval(() => { if (!mindCtl.auto) return; const o = ['spine', 'center', 'mantra']; setFocus(o[(o.indexOf(mindCtl.focus) + 1) % 3]); }, 5000); }
      if (i === 2) { mindCtl.auto = true; autoBreath(true); }
      if (i !== 2) breathe(false);
    },
    leave: () => { clearInterval(mindCtl.cycle); autoBreath(false); breathe(false); idle(false); },
  });
}
export const moveCtl = { t: 0, tw: null, cur: 'stand' };
{
  const mv = practice.movement, color = COLORS.practice, crumbs = [parts.three.short, 'Movement'];
  const order = ['stand', ...mv.poses.map((p) => p[0])];
  // Overview: the body actually moves, flowing from pose to pose (holding each one briefly).
  const flow = () => {
    const rig = stageApi.moveRig.current; if (!rig) return;
    moveCtl.tw?.kill();
    const seq = [...order, 'stand'];
    const tl = gsap.timeline({ repeat: -1 });
    for (let k = 0; k < seq.length - 1; k++) {
      const a = POSES[seq[k]], b = POSES[seq[k + 1]];
      const o = { t: 0 };
      tl.to(o, { t: 1, duration: 2.2, ease: 'sine.inOut', onUpdate: () => rig.set(lerpPose(a, b, o.t)) }, `+=${k === 0 ? 0.4 : 1.1}`);
    }
    moveCtl.tw = tl;
  };
  // Each practice slide: that practice's drawing, holding the pose with a slow breath.
  const showPose = (k) => {
    if (k === moveCtl.cur) { gsap.to(`#fig-move .mp-${k}`, { opacity: 1, duration: 0.6, overwrite: true }); return; }
    gsap.to(`#fig-move .mpose:not(.mp-${k})`, { opacity: 0, duration: 1.1, ease: 'sine.inOut', overwrite: true });
    gsap.to(`#fig-move .mp-${k}`, { opacity: 1, duration: 1.1, ease: 'sine.inOut', overwrite: true });
    moveCtl.cur = k;
  };
  add({
    id: 'movement', ...p3('movement'), navTarget: 'movement', title: mv.title, slides: 4, slideLabels: ['Overview', ...mv.poses.map((p) => p[1])],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={mv.title} lead={mv.lead} group="movement" />
        {mv.poses.map(([k, practiceName, pose, text, origin, col], n) => (
          <Card key={k} slide={String(n + 1)} side="r" top="mid" color={col} kicker={`${origin} · Pose shown: ${pose}`} title={practiceName} className="big-title tall"><p>{nw(text)}</p></Card>
        ))}
      </>
    ),
    // the figure sits near the middle and stays the same size relative to the screen height on any display
    scene: (i) => ({ cam: { cx: 500, cy: 730, h: 1950, ax: i === 0 ? 0.56 : 0.46, ay: 0.53 }, camM: { ax: 0.5, h: 2200 }, show: [i === 0 ? 'fig-rig' : 'fig-move', 'ribbons'] }),
    fx: (i) => {
      moveCtl.tw?.kill(); clearInterval(moveCtl.cycle);
      // overview: the flipbook of Zing's drawings moving through all three practices
      playFlip(document.getElementById('fig-rig'), i === 0);
      if (i > 0) showPose(order[i]);
      gsap.to('#fig-move', { scale: 1.012, svgOrigin: '500 1470', duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', overwrite: 'auto' });
    },
    leave: () => { moveCtl.tw?.kill(); clearInterval(moveCtl.cycle); playFlip(document.getElementById('fig-rig'), false); gsap.killTweensOf('#fig-move'); },
  });
}
{
  const s = practice.sound, color = COLORS.practice, crumbs = [parts.three.short, 'Sound'];
  const strike = () => {
    sound.bowl();
    gsap.fromTo('#L-bowl .mallet', { rotation: 0 }, { rotation: -14, svgOrigin: '730 1000', yoyo: true, repeat: 1, duration: 0.12 });
    const ws = $$('#L-bowl .bw');
    ws.forEach((w, k) => gsap.fromTo(w, { attr: { rx: 80, ry: 20 }, opacity: 0.9 }, { attr: { rx: 520 + k * 60, ry: 300 + k * 50 }, opacity: 0, duration: 3.2, delay: k * 0.45, ease: 'power1.out' }));
    gsap.to('#L-breath', { autoAlpha: 1, duration: 0.6 });
    $$('#L-breath .bring').forEach((r, k) => gsap.fromTo(r, { attr: { rx: 220 + k * 90, ry: 260 + k * 100 } }, { attr: { rx: 250 + k * 90, ry: 290 + k * 100 }, duration: 0.45, repeat: 9, yoyo: true, ease: 'sine.inOut', delay: 0.6 + k * 0.1 }));
    gsap.to('#L-breath', { autoAlpha: 0, duration: 1.2, delay: 5.5 });
    $('.bowl-hint')?.classList.add('done');
  };
  add({
    id: 'sound', ...p3('sound'), navTarget: 'sound', region: s.region, title: s.title, slides: 3, slideLabels: ['Overview', s.frequency[0], s.study[0]],
    html: (
      <>
        <Head crumbs={crumbs} color={color} title={s.title} lead={s.lead} group="sound" />
        <button type="button" className="bowl-hint anim" data-slide="0 1 2" onClick={strike}>{s.hint} <span aria-hidden="true">◌</span></button>
        <Card slide="1" side="r" top="hi" wide color={color} title={s.frequency[0]} className="big-title">
          <p>{nw(s.frequency[1])}</p>
          <div className="freq"><div><Wave mood={0} w={300} h={44} color={COLORS.practice} /><small>Low note · slow vibration</small></div><div><Wave mood={1} w={300} h={44} color={COLORS.crown} /><small>High note · fast vibration</small></div></div>
        </Card>
        <Card slide="2" side="r" top="mid" color={color} title={s.study[0]} className="big-title"><p>{nw(s.study[1])}</p><p className="fine">Goldsby et al., 2017, Journal of Evidence-Based Complementary & Alternative Medicine.</p></Card>
      </>
    ),
    scene: (i) => ({ cam: { cx: 500, cy: 228 + 0.3 * 1500, h: 1500, ax: i === 0 ? 0.5 : 0.38 }, camM: { ax: 0.5, h: 1700 }, show: ['fig-seated', 'bowl'] }),
    fx: (i, tl) => { stageApi.onBowl = strike; if (!director.mobile) tl.to('.bowl-hint', { left: i === 0 ? '50%' : '40%', duration: 1.15, ease: 'power2.inOut' }, 0); },
    leave: () => { stageApi.onBowl = null; },
  });
}

/* ----- Part Four ----- */
add({ id: 'connected', navTop: 'four', navTarget: 'four', html: <Connected />, scene: () => ({ cam: { ...FULL, cy: -1400 }, show: [] }), loops: ['f-snake', 'f-torus', 'f-merkaba'] });

export default steps;
