// Master scroll timeline. Scrubbed, so scrolling backward reverses everything.
// Labels mark "resting" points; ScrollTrigger snaps to them when you stop.
import { gsap } from 'gsap';
import { globeCtl } from '../scene/Globe.jsx';
import { merkabaCtl, snakeCtl, torusCtl } from '../scene/layers.jsx';
import { regions, chapters } from '../content.js';
import { MERIDIAN_ORDER } from '../lib/meridians.js';
import { CHAKRA_ORDER, faces, standing, seated, sefirot, profile } from '../lib/poses.js';

const C = standing.chakras, SC = seated.chakras;
const FR = {
  below: { cx: 500, cy: 170, h: 470, ay: 1.6 },
  peek: { cx: 500, cy: 150, h: 470, ay: 0.9 },
  head: { cx: 500, cy: 210, h: 620, ay: 0.5 },
  full: { cx: 500, cy: 770, h: 1640, w: 1300, ay: 0.5 },
  chakra: (y) => ({ cx: 500, cy: y, h: 560, ay: 0.5 }),
  kBase: { cx: 500, cy: C.root - 20, h: 620 },
  kAll: { cx: 500, cy: 430, h: 1040 },
  tree: (y, h = 680) => ({ cx: 500, cy: y, h }),
  treeAll: { cx: 500, cy: 450, h: 1040 },
  aura: { cx: 500, cy: 770, h: 1960, w: 1500 },
  torus: { cx: 500, cy: 765, h: 1880, w: 2700 },
  merkaba: { cx: 500, cy: 765, h: 2060, w: 2100 },
  faceC: { cx: 500, cy: 170, h: 470 },
  faceR: { cx: 500, cy: 170, h: 520, ax: 0.68 },
  faceL: { cx: 500, cy: 170, h: 520, ax: 0.32 },
  profR: { cx: 520, cy: 300, h: 680, ax: 0.3 },
  profL: { cx: 480, cy: 300, h: 680, ax: 0.7 },
  pov: { cx: 3500, cy: 540, h: 1000, w: 1450 },
  seat: { cx: 500, cy: 870, h: 1260, w: 1150 },
  seatEyes: { cx: 500, cy: 470, h: 470 },
  seatChest: { cx: 500, cy: 820, h: 900 },
  seatBowl: { cx: 500, cy: 960, h: 1400, w: 1150 },
};

export function buildTimeline(root, mobile) {
  const $ = (s) => root.querySelector(s);
  const UNIT = mobile ? 80 : 95;
  const fr = (f) => mobile ? { ax: 0.5, ...f, ax: 0.5, ay: f.ay === undefined ? 0.36 : Math.min(f.ay, 1.6) * (f.ay > 0.8 ? 1 : 0.72), h: f.h * 1.5, w: f.w ? f.w * 1.02 : 0 } : { ax: 0.5, ay: 0.5, w: 0, ...f };
  const cam = { ...fr(FR.below) };
  const camEl = $('#cam');
  const apply = () => {
    const vw = innerWidth, vh = innerHeight; let s = vh / cam.h; if (cam.w) s = Math.min(s, vw / cam.w);
    camEl.setAttribute('transform', `translate(${(vw * cam.ax - cam.cx * s).toFixed(1)} ${(vh * cam.ay - cam.cy * s).toFixed(1)}) scale(${s.toFixed(4)})`);
  };
  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: apply });
  addEventListener('resize', apply);
  const toCam = (f, at, dur = 1.6, ease = 'power2.inOut') => tl.to(cam, { ...fr(f), duration: dur, ease }, at);

  // controllers shared with the scene components
  const mk = (merkabaCtl['s-'] ||= { scale: 0.05, spin: 0, disc: 0, rotU: 0.4, rotD: -0.4, active: false });
  const sn = (snakeCtl['s-'] ||= { p: 0, awake: 0, active: false });
  const to = (torusCtl['s-'] ||= { active: false, speed: 1 });

  // ---------- initial state ----------
  gsap.set(root.querySelectorAll('.beat'), { autoAlpha: 0 });
  gsap.set(['#s-back', '#s-mer-back', '#profR', '#profL'], { scaleX: 0, svgOrigin: '500 0' });
  gsap.set(['#s-aura', '#s-torus', '#s-merkaba', '#think', '#sayR', '#sayL', '#s-chakras', '#s-tree', '#s-kundalini', '#s-meridians', '#globe', '.globe-label', '.g-pin', '#pin-contemporary', '#breath-cue', '#move', '#heartfield'], { autoAlpha: 0 });
  gsap.set('#s-meridians .route', { strokeDashoffset: 1 });
  gsap.set('.eye-open', { opacity: 1 }); gsap.set('.eye-closed', { opacity: 0 });
  gsap.set('.beat.card', { yPercent: mobile ? 0 : -50 });
  gsap.set('.beat.interlude, .beat.part', { xPercent: -50, yPercent: -50 });
  apply();

  let n = 0; const navAt = {};
  const rest = (at) => tl.addLabel(`r${++n}`, at);
  const inn = (sel, at, d = 0.7, y = 46) => tl.fromTo(sel, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: d, ease: 'power2.out', immediateRender: false }, at);
  const out = (sel, at, d = 0.55, y = -46) => tl.to(sel, { autoAlpha: 0, y, duration: d, ease: 'power2.in' }, at);
  // cards (one or several shown together), with a snap point while they rest
  const card = (ids, at, hold = 2.4) => {
    ids = [].concat(ids).map((i) => `#${i}`);
    ids.forEach((id, i) => inn(id, at + i * 0.3));
    rest(at + 0.8 + (ids.length - 1) * 0.3 + hold * 0.4);
    ids.forEach((id, i) => out(id, at + 0.8 + hold + i * 0.12));
    return at + 1.45 + hold + (ids.length - 1) * 0.12;
  };
  // section opener: big title top-left, the globe turns from the last place to this one
  const head = (id, at, hold = 2.8, region) => {
    inn(`#${id}`, at, 0.8, 30);
    if (region) {
      const r = regions[region];
      tl.fromTo('#globe', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false }, at);
      tl.to(['.globe-label', '.g-pin', '#pin-contemporary'], { autoAlpha: 0, duration: 0.3 }, at + 0.5);
      tl.to(globeCtl, { lon: r.lon, lat: r.lat, duration: 1.3, ease: 'power2.inOut' }, at + 0.5);
      tl.to(`#gl-${region}`, { autoAlpha: 1, duration: 0.4 }, at + 1.1);
      tl.to(r.pin ? `#pin-${region}` : '#pin-contemporary', { autoAlpha: 1, duration: 0.4 }, at + 1.4);
      tl.to('#globe', { autoAlpha: 0, y: -20, duration: 0.5 }, at + 0.8 + hold);
    }
    rest(at + 1.5 + hold * 0.3);
    out(`#${id}`, at + 0.8 + hold, 0.6, -60);
    return at + 1.5 + hold;
  };
  // closing line: rises up the screen like an end crawl
  const interlude = (id, at, dur = 4) => {
    tl.fromTo(`#${id}`, { y: mobile ? 260 : 360 }, { y: mobile ? -260 : -360, duration: dur, ease: 'none', immediateRender: false }, at);
    tl.fromTo(`#${id}`, { autoAlpha: 0 }, { autoAlpha: 1, duration: dur * 0.25, immediateRender: false }, at);
    tl.to(`#${id}`, { autoAlpha: 0, duration: dur * 0.25 }, at + dur * 0.75);
    rest(at + dur * 0.5);
    return at + dur;
  };
  const show = (sel, at, d = 0.6, o = 1) => tl.to(sel, { autoAlpha: o, duration: d }, at);
  const hide = (sel, at, d = 0.6) => tl.to(sel, { autoAlpha: 0, duration: d }, at);
  const turn = (from, to, at) => {
    tl.to(from, { scaleX: 0, svgOrigin: '500 0', duration: 0.5, ease: 'power1.in' }, at);
    tl.to(to, { scaleX: 1, svgOrigin: '500 0', duration: 0.5, ease: 'power1.out' }, at + 0.5);
    return at + 1;
  };
  const morph = (prefix, state, at, d = 0.8) => ['browL', 'browR', 'mouth'].forEach((p) => tl.to(`#${prefix}${p}`, { attr: { d: faces[state][p] }, duration: d, ease: 'power2.inOut' }, at));
  const eyes = (open, at) => { tl.to('#s-face .eye-open', { opacity: open ? 1 : 0, duration: 0.35 }, at); tl.to('#s-face .eye-closed', { opacity: open ? 0 : 1, duration: 0.35 }, at); };

  // ================= HERO: the dot carries you to the first two cards =================
  const dot = $('#dot'), dpath = $('#dotpath'), trail = $('#dottrail');
  const dp = { u: 0 }; let frac = [0.4, 0.75];
  const buildPaths = () => {
    const W = innerWidth, H = innerHeight, l = $('#launch').getBoundingClientRect(), a = $('#b-p1').getBoundingClientRect(), b = $('#b-p2').getBoundingClientRect();
    const s = [l.left + l.width / 2, l.top + l.height / 2];
    const p1 = mobile ? [a.left + a.width / 2, a.top - 22] : [a.right + 26, a.top + a.height / 2];
    const p2 = mobile ? [b.left + b.width / 2, b.top - 22] : [b.left - 26, b.top + b.height / 2];
    const p3 = [W / 2, H * 0.42];
    const seg1 = `M${s} C${s[0]} ${s[1] - H * 0.25} ${p1[0] + 140} ${p1[1] + 120} ${p1}`;
    const seg2 = ` C${p1[0] + 60} ${p1[1] - 140} ${p2[0] - 160} ${p2[1] - 160} ${p2}`;
    const seg3 = ` C${p2[0] - 80} ${p2[1] + 120} ${p3[0] + 40} ${p3[1] + 160} ${p3}`;
    const tmp = (d) => { dpath.setAttribute('d', d); return dpath.getTotalLength(); };
    const L1 = tmp(seg1), L12 = tmp(seg1 + seg2), L = tmp(seg1 + seg2 + seg3);
    frac = [L1 / L, L12 / L];
    trail.setAttribute('d', seg1 + seg2 + seg3);
    drawDot();
  };
  const drawDot = () => {
    const L = dpath.getTotalLength(); if (!L) return;
    const pt = dpath.getPointAtLength(dp.u * L);
    dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1));
    trail.setAttribute('stroke-dasharray', `${Math.min(170, dp.u * L)} ${L}`); trail.setAttribute('stroke-dashoffset', -(dp.u * L - Math.min(170, dp.u * L)));
  };
  buildPaths();
  navAt.intro = 0;
  rest(0);
  tl.to('#hero', { autoAlpha: 0, y: -120, duration: 1.1, ease: 'power2.in' }, 0.2);
  tl.to('#hero-wave .scroll-hint', { autoAlpha: 0, duration: 0.4 }, 0.1);
  tl.to('#launch', { autoAlpha: 0, duration: 0.2 }, 0.75);
  tl.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, 0.7);
  tl.to(dp, { u: () => frac[0], duration: 1.5, ease: 'power2.inOut', onUpdate: drawDot }, 0.75);
  let t = card('b-p1', 1.9, 2.4);
  tl.to(dp, { u: () => frac[1], duration: 1.2, ease: 'power2.inOut', onUpdate: drawDot }, t - 1.1);
  t = card('b-p2', t, 2.4);
  tl.to(dp, { u: 1, duration: 1.1, ease: 'power2.inOut', onUpdate: drawDot }, t - 1.1);
  tl.to('#hero-wave', { autoAlpha: 0, y: 60, duration: 1 }, t - 1.2);
  tl.to([dot, trail], { opacity: 0, duration: 0.4 }, t - 0.1);

  // ================= PART ONE header rises; the head peeks up, eyes alive =================
  t = interlude('b-part1', t - 0.2, 4.4);
  toCam(FR.peek, t - 3.2, 1.6, 'power2.out');
  toCam(FR.head, t - 1.2, 1.4);
  toCam(FR.full, t + 0.2, 1.8);
  t += 2.2;

  // ================= 1. QI & MERIDIANS =================
  navAt.meridians = t;
  show('#s-meridians', t, 0.3);
  tl.to('#s-mer-front .route', { strokeDashoffset: 0, duration: 2, stagger: 0.03, ease: 'power1.inOut' }, t + 0.2);
  t = head('b-mer-head', t, 3, 'china');
  let view = 'front';
  chapters.meridians.pairs.forEach((p, i) => {
    if (p.view !== view) {
      t = p.view === 'back' ? turn(['#s-front', '#s-mer-front'], ['#s-back', '#s-mer-back'], t) : turn(['#s-back', '#s-mer-back'], ['#s-front', '#s-mer-front'], t);
      if (p.view === 'back' && view === 'front') tl.to('#s-mer-back .route', { strokeDashoffset: 0, duration: 0.6 }, t - 0.5);
      view = p.view;
    }
    tl.to('#s-meridians .mer', { opacity: 0.12, duration: 0.4 }, t);
    tl.to([`#s-meridians .mer-${p.yin[0]}`, `#s-meridians .mer-${p.yang[0]}`], { opacity: 1, duration: 0.4 }, t);
    tl.to([`#s-meridians .mer-${p.yin[0]} .route`, `#s-meridians .mer-${p.yang[0]} .route`], { strokeWidth: 5.5, duration: 0.4 }, t);
    tl.to([`#s-meridians .mer-${p.yin[0]} .route`, `#s-meridians .mer-${p.yang[0]} .route`], { strokeWidth: 2.6, duration: 0.4 }, t + 3);
    t = card([`b-mer-${i}a`, `b-mer-${i}b`], t, 2.4) - 0.3;
  });
  if (view === 'back') t = turn(['#s-back', '#s-mer-back'], ['#s-front', '#s-mer-front'], t);
  tl.to('#s-meridians .mer', { opacity: 1, duration: 0.6 }, t);
  tl.to('#s-front', { opacity: 0.35, duration: 0.8 }, t + 0.4);
  t = interlude('b-mer-out', t + 0.3, 4.2);
  tl.to('#s-front', { opacity: 1, duration: 0.6 }, t - 0.6);
  hide('#s-meridians', t - 0.6, 0.6);

  // ================= 2. CHAKRAS: camera pans up the body =================
  navAt.chakras = t;
  toCam(FR.full, t, 0.8);
  t = head('b-ch-head', t, 2.8, 'india');
  show('#s-chakras', t - 2.4, 0.8);
  CHAKRA_ORDER.forEach((k, i) => {
    toCam(FR.chakra(C[k]), t, 1.2);
    tl.fromTo(`#s-chakra-${k} .lit`, { opacity: 0, scale: 0.3, svgOrigin: '0 0' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t + 0.6);
    tl.to(`#s-chakra-${k} .ring`, { opacity: 0, duration: 0.3 }, t + 0.6);
    t = card(`b-ch-${k}`, t + 0.4, 2.1) - 0.3;
  });
  toCam(FR.full, t, 1.6);
  t = interlude('b-ch-out', t + 0.4, 4.2);
  hide('#s-chakras', t - 0.6, 0.6);

  // ================= 3. KUNDALINI (seen from behind, up the spine) =================
  navAt.kundalini = t;
  t = turn('#s-front', '#s-back', t);
  toCam(FR.kBase, t - 0.6, 1.6);
  show('#s-kundalini', t, 0.4);
  tl.set(sn, { active: true }, t);
  tl.set('#s-kundalini .snake', { opacity: 1 }, t);
  tl.set(['#s-kundalini .ida', '#s-kundalini .pin', '#s-kundalini .ch-sush'], { opacity: 0 }, t);
  t = head('b-ku-head', t, 3, 'india');
  tl.to(sn, { awake: 1, duration: 0.8 }, t - 1.8);
  // ascent: the camera follows the head up the spine
  const riseAt = t;
  tl.to(sn, { p: 1, duration: 3.6, ease: 'power1.inOut' }, riseAt);
  toCam(FR.chakra(C.heart), riseAt, 1.8, 'power1.in');
  toCam(FR.kAll, riseAt + 1.8, 1.8, 'power1.out');
  t = card('b-ku-rise', riseAt + 0.4, 3.2);
  tl.to('#s-kundalini .ch-sush', { opacity: 1, duration: 0.6 }, t);
  t = card('b-ku-sushumna', t, 2.2);
  tl.to('#s-kundalini .ida', { opacity: 1, duration: 0.2 }, t);
  tl.fromTo('#s-kundalini .ida', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, immediateRender: false }, t);
  t = card('b-ku-ida', t, 2.2);
  tl.to('#s-kundalini .pin', { opacity: 1, duration: 0.2 }, t);
  tl.fromTo('#s-kundalini .pin', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, immediateRender: false }, t);
  t = card('b-ku-pingala', t, 2.2);
  tl.to('#s-back', { opacity: 0.25, duration: 0.8 }, t);
  t = interlude('b-ku-out', t + 0.2, 4.6);
  hide('#s-kundalini', t - 0.8, 0.6);
  tl.set(sn, { active: false }, t);
  tl.to('#s-back', { opacity: 1, duration: 0.6 }, t - 0.6);
  t = turn('#s-back', '#s-front', t - 0.2);

  // ================= 4. TREE OF LIFE: camera pans down from the crown =================
  navAt.tree = t;
  const sf = sefirot.standing;
  toCam(FR.tree(sf.keter[1] + 110, 620), t - 0.6, 1.4);
  show('#s-tree', t, 0.5);
  t = head('b-tr-head', t, 2.8, 'kabbalah');
  tl.to('#s-tree .tpath', { strokeDashoffset: 0, duration: 2, stagger: 0.04 }, t - 2.6);
  chapters.tree.groups.forEach((g, i) => {
    const ys = g.items.map(([k]) => sf[k][1]), cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    toCam(FR.tree(cy, 620), t, 1.2);
    const id = `#b-tr-${i}`;
    inn(id, t + 0.2);
    g.items.forEach(([k], j) => {
      const at = t + 0.6 + j * 0.45;
      tl.fromTo(`${id} li:nth-child(${j + 1})`, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.4, immediateRender: false }, at);
      tl.to(`#s-sef-${k} .sef-core`, { opacity: 1, duration: 0.3 }, at);
      tl.to(`#s-sef-${k} .sef-ring`, { strokeOpacity: 1, duration: 0.3 }, at);
      tl.fromTo(`#s-sef-${k} .sef-glow`, { opacity: 0, scale: 0.4, svgOrigin: '0 0' }, { opacity: 0.35, scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, at);
    });
    rest(t + 2.4);
    out(id, t + 0.8 + g.items.length * 0.45 + 2);
    t += 1.6 + g.items.length * 0.45 + 2;
  });
  toCam(FR.treeAll, t, 1.4);
  t = interlude('b-tr-out', t + 0.2, 4.2);
  hide('#s-tree', t - 0.6, 0.6);

  // ================= 5. AURA =================
  navAt.aura = t;
  toCam(FR.aura, t, 1.6);
  t = head('b-au-head', t, 2.8, 'theosophy');
  tl.fromTo('#s-aura', { autoAlpha: 0, scale: 0.85, svgOrigin: '500 770' }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: 'power2.out', immediateRender: false }, t - 2.8);
  chapters.aura.colors.forEach(([, col], i) => {
    tl.to('#s-aura-tint', { attr: { fill: col }, opacity: 0.3, duration: 0.6 }, t);
    t = card(`b-au-${i}`, t, 1.8) - 0.3;
  });
  tl.to('#s-aura-tint', { attr: { fill: '#B98BF5' }, opacity: 0.14, duration: 0.6 }, t);

  // ================= 6. TOROIDAL FIELD =================
  navAt.torus = t;
  toCam(FR.torus, t, 1.8);
  tl.to('#s-aura', { opacity: 0.45, duration: 0.8 }, t);
  show('#s-torus', t + 0.2, 0.4);
  tl.set(to, { active: true }, t + 0.2);
  tl.to('#s-torus .tloop', { strokeDashoffset: 0, duration: 2.6, stagger: 0.06, ease: 'power1.inOut' }, t + 0.3);
  t = head('b-to-head', t, 3.2, 'contemporary');
  t = card('b-to-0', t, 2.6);
  show('#heartfield', t, 0.6);
  t = card('b-to-1', t, 2.6);
  hide('#heartfield', t - 0.4, 0.5);
  tl.to(to, { speed: 2.2, duration: 0.8 }, t);
  tl.to('#s-torus', { scale: 1.06, svgOrigin: '500 765', duration: 1.6, ease: 'sine.inOut' }, t);
  t = card('b-to-2', t, 2.6);
  tl.to(to, { speed: 1, duration: 0.8 }, t);
  tl.to('#s-torus', { scale: 1, duration: 0.8 }, t);
  t = interlude('b-to-out', t, 4.2);

  // ================= 7. MER-KA-BA =================
  navAt.merkaba = t;
  toCam(FR.merkaba, t, 1.6);
  tl.to(['#s-aura', '#s-torus'], { opacity: 0.28, duration: 0.8 }, t);
  show('#s-merkaba', t, 0.4);
  tl.set(mk, { active: true }, t);
  tl.fromTo(mk, { scale: 0.05 }, { scale: 1, duration: 2.6, ease: 'power2.inOut', immediateRender: false }, t + 0.4);
  t = head('b-me-head', t, 3, 'contemporary');
  tl.to('#s-merkaba .mk-dn', { opacity: 0.25, duration: 0.4 }, t);
  tl.to('#s-merkaba .mk-dn', { opacity: 1, duration: 0.4 }, t + 1.6);
  tl.to('#s-merkaba .mk-up', { opacity: 0.25, duration: 0.4 }, t + 1.6);
  tl.to('#s-merkaba .mk-up', { opacity: 1, duration: 0.4 }, t + 2.8);
  t = card('b-me-0', t, 2.6);
  tl.to(mk, { spin: 1, duration: 1.2 }, t);
  t = card('b-me-1', t, 2.6);
  tl.to(mk, { disc: 1, duration: 1.6, ease: 'power2.out' }, t);
  t = card('b-me-2', t, 2.6);
  tl.to(['#s-aura', '#s-torus'], { opacity: 0.5, duration: 0.8 }, t);
  t = interlude('b-me-out', t + 0.2, 4.4);
  hide(['#s-aura', '#s-torus', '#s-merkaba'], t - 0.8, 0.8);
  tl.set(mk, { active: false }, t); tl.set(to, { active: false }, t);

  // ================= PART TWO: what shapes your energy =================
  navAt.shapes = t;
  toCam(FR.faceC, t, 1.8);
  t = interlude('b-part2', t, 4.4);
  // what you think
  show('#think', t, 0.4);
  t = head('b-th-head', t, 1.6);
  toCam(FR.faceR, t - 0.6, 1.2);
  morph('s-', 'tense', t - 0.4);
  tl.to('#think-tense', { opacity: 1, duration: 0.5 }, t - 0.2);
  t = card('b-th-a', t, 2.6);
  toCam(FR.faceL, t, 1.2);
  morph('s-', 'smile', t); eyes(false, t + 0.3);
  tl.to('#think-tense', { opacity: 0, duration: 0.5 }, t); tl.to('#think-calm', { opacity: 1, duration: 0.8 }, t + 0.3);
  t = card('b-th-b', t + 0.2, 2.6);
  hide('#think', t - 0.4, 0.4);
  morph('s-', 'calm', t); eyes(true, t);
  // what you say: profile, talking
  toCam(FR.profR, t, 1.4);
  turn('#s-front', '#profR', t + 0.2);
  t = head('b-sa-head', t + 0.6, 2.2);
  show('#sayR', t, 0.3);
  tl.set('#profR', { attr: { class: 'talking fast' } }, t);
  tl.to('#s-profile .pbrow', { attr: { d: profile.brow.angry }, duration: 0.5 }, t);
  tl.to('#sayR .say-harsh', { opacity: 1, duration: 0.4 }, t);
  t = card('b-sa-a', t, 2.6);
  tl.set('#profR', { attr: { class: '' } }, t);
  hide('#sayR', t, 0.4);
  toCam(FR.profL, t, 1.4);
  turn('#profR', '#profL', t + 0.2);
  show('#sayL', t + 1, 0.3);
  tl.set('#profL', { attr: { class: 'talking' } }, t + 1);
  tl.to('#sayL .say-soft', { opacity: 1, duration: 0.5 }, t + 1);
  t = card('b-sa-b', t + 0.9, 2.6);
  tl.set('#profL', { attr: { class: '' } }, t);
  hide('#sayL', t, 0.4);
  tl.to('#profL', { scaleX: 0, svgOrigin: '500 0', duration: 0.5 }, t);
  // what surrounds you: point of view behind the head
  toCam(FR.pov, t + 0.2, 1.6);
  show('#povWrap', t + 0.4, 0.8);
  t = head('b-su-head', t + 0.4, 2.2);
  t = card('b-su-a', t, 2.6);
  tl.to('#s-pov-busy', { opacity: 0, duration: 0.8 }, t);
  tl.to('#s-pov-calm', { opacity: 1, duration: 0.9 }, t + 0.3);
  tl.to('#s-pov .pov-person', { y: 14, duration: 1, ease: 'power2.out' }, t + 0.3);
  t = card('b-su-b', t + 0.3, 2.6);
  hide('#povWrap', t, 0.8);

  // ================= PART THREE: working with your energy =================
  navAt.practice = t;
  tl.set('#s-front', { scaleX: 1, opacity: 0 }, t);
  toCam(FR.seat, t, 0.1);
  t = interlude('b-part3', t + 0.2, 4.4);
  show('#seatedWrap', t - 1.6, 1.2);
  // meditation
  t = card('b-med', t, 2.2);
  toCam(FR.seatEyes, t - 2.6, 1.6);
  const sl = $('#spine-light');
  tl.set(sl, { opacity: 1 }, t);
  tl.fromTo(sl, { attr: { cy: SC.root } }, { attr: { cy: SC.crown }, duration: 5.4, ease: 'none', immediateRender: false }, t);
  toCam(FR.seat, t, 1.4);
  show('#focus-chakra', t + 0.6, 0.5); hide('#focus-chakra', t + 2.4, 0.5);
  t = card('b-med-0', t, 1.4);
  show('#mantra', t, 0.5); hide('#mantra', t + 2, 0.5);
  t = card('b-med-1', t, 1.4);
  t = card('b-med-2', t, 1.4);
  tl.to(sl, { opacity: 0, duration: 0.4 }, t);
  // breathing
  toCam(FR.seatChest, t, 1.4);
  show(['#breath-cue', '#breath-waves'], t + 0.5, 0.6);
  t = card('b-br', t + 0.4, 2.4);
  t = card('b-br-0', t, 1.8);
  t = card('b-br-1', t, 1.8);
  hide(['#breath-cue', '#breath-waves'], t - 0.4, 0.5);
  // sound & vibration
  toCam(FR.seatBowl, t, 1.4);
  tl.fromTo('#bowl', { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out', immediateRender: false }, t + 0.2);
  tl.fromTo('#mallet', { x: 120, y: -60, rotation: 20, svgOrigin: '667 1370' }, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'power2.in', immediateRender: false }, t + 1.4);
  tl.to('#mallet', { x: 40, y: -20, rotation: 6, duration: 0.5, ease: 'power2.out' }, t + 2.4);
  tl.fromTo('#bowl-waves .bw', { opacity: 0.9, scale: 1, svgOrigin: '500 1420' }, { opacity: 0, scale: 6, duration: 2.6, stagger: 0.35, ease: 'power1.out', immediateRender: false }, t + 2.4);
  t = card('b-so', t + 0.4, 2.6);
  tl.fromTo('#bowl-waves .bw', { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 6, duration: 2.6, stagger: 0.35, ease: 'power1.out', immediateRender: false }, t);
  t = card('b-freq', t, 3);
  hide(['#bowl', '#seatedWrap'], t, 0.8);
  // moving meditation: standing, ribbons of qi
  toCam(FR.full, t, 0.1);
  eyes(false, t);
  show('#s-front', t + 0.3, 1);
  show('#move', t + 0.8, 0.8);
  t = card('b-mv', t + 0.6, 2.6);
  t = card('b-mv-0', t, 2);
  hide(['#move', '#s-front'], t, 0.8);
  t += 1;

  return { tl, length: Math.round(t * UNIT), navAt, buildPaths };
}
