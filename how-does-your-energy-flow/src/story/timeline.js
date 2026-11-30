// The master scroll timeline. One unit of timeline time ≈ UNIT px of scroll.
// Every tween is scrubbed, so scrolling backward reverses the whole story.
import { gsap } from 'gsap';
import { globeCtl } from '../scene/Globe.jsx';
import { merkabaCtl } from '../scene/layers.jsx';
import { regions } from '../content.js';
import { MERIDIAN_ORDER, MERIDIAN_COLORS } from '../lib/meridians.js';
import { CHAKRA_ORDER, faces, seated, standing } from '../lib/poses.js';

// Camera frames: cx/cy = world point to frame, h = world units visible vertically,
// w = optional width limit, ax/ay = where that point sits on screen (0–1).
const FR = {
  peek: { cx: 500, cy: 186, h: 520, ax: 0.5, ay: 0.97, hM: 1, ayM: 0.97 },
  rise: { cx: 500, cy: 190, h: 680, ax: 0.5, ay: 0.5, hM: 1.1, ayM: 0.42 },
  full: { cx: 500, cy: 780, h: 1640, w: 1080, ax: 0.64, ay: 0.5 },
  torso: { cx: 500, cy: 470, h: 1080, w: 900, ax: 0.64, ay: 0.5 },
  wide: { cx: 500, cy: 640, h: 1880, w: 1300, ax: 0.64, ay: 0.5 },
  face: { cx: 500, cy: 168, h: 400, ax: 0.64, ay: 0.5, hM: 1.2 },
  profL: { cx: 520, cy: 270, h: 720, ax: 0.3, ay: 0.5 },
  profR: { cx: 480, cy: 270, h: 720, ax: 0.7, ay: 0.5 },
  seat: { cx: 500, cy: 860, h: 1150, w: 1000, ax: 0.64, ay: 0.5 },
  seatEyes: { cx: 500, cy: 505, h: 430, ax: 0.64, ay: 0.5, hM: 1.2 },
  seatChest: { cx: 500, cy: 860, h: 900, w: 820, ax: 0.64, ay: 0.5 },
  seatBowl: { cx: 500, cy: 1040, h: 1400, w: 1000, ax: 0.64, ay: 0.5 },
};

export function buildTimeline(root, mobile) {
  const $ = (s) => root.querySelector(s);
  const UNIT = mobile ? 92 : 105;
  const fr = (k) => { const f = FR[k]; return mobile ? { ...f, ax: 0.5, ay: f.ayM ?? 0.36, h: f.h * (f.hM ?? 1.45), w: f.w ? f.w * 1.05 : undefined } : { ...f }; };

  const cam = { w: 0, ...fr('peek') };
  const camEl = $('#cam');
  const apply = () => {
    const vw = window.innerWidth, vh = window.innerHeight;
    let s = vh / cam.h; if (cam.w) s = Math.min(s, vw / cam.w);
    camEl.setAttribute('transform', `translate(${(vw * cam.ax - cam.cx * s).toFixed(1)} ${(vh * cam.ay - cam.cy * s).toFixed(1)}) scale(${s.toFixed(4)})`);
  };
  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: apply });
  window.addEventListener('resize', apply);
  const toCam = (k, at, dur = 1.6) => tl.to(cam, { ...fr(k), w: fr(k).w ?? 0, duration: dur, ease: 'power2.inOut' }, at);

  // ---------- initial state ----------
  gsap.set(root.querySelectorAll('.beat:not(#b-title)'), { autoAlpha: 0 });
  gsap.set(['#s-back', '#s-profile', '#sl-profile', '#s-mer-back'], { scaleX: 0, svgOrigin: '500 0' });
  gsap.set(['#s-aura', '#s-torus', '#s-merkaba', '#think', '#say', '#surround', '#s-chakras', '#s-k-coil', '#s-k-sush', '#globe', '#mer-progress', '#breath-cue'], { autoAlpha: 0 });
  gsap.set('#s-tree [id^="s-sef-"]', { autoAlpha: 0 });
  gsap.set(['#s-k-rise', '#s-k-ida', '#s-k-pin', '#s-meridians .route', '#s-tree .tpath', '#s-torus .tloop'], { opacity: 0 });
  gsap.set('.globe-label', { autoAlpha: 0 });
  apply();

  const T = (id, at, hold = 2.2) => {
    tl.fromTo(`#${id}`, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, at);
    tl.to(`#${id}`, { autoAlpha: 0, y: -28, duration: 0.5, ease: 'power2.in' }, at + 0.6 + hold);
    return at + 1.1 + hold;
  };
  const region = (key, at) => {
    const r = regions[key];
    tl.to(globeCtl, { lon: r.lon, lat: r.lat, duration: 1.4, ease: 'power2.inOut' }, at);
    tl.to(['.globe-label', '.g-pin', '#pin-contemporary'], { autoAlpha: 0, duration: 0.3 }, at);
    tl.to(`#gl-${key}`, { autoAlpha: 1, duration: 0.4 }, at + 0.4);
    tl.to(r.pin ? `#pin-${key}` : '#pin-contemporary', { autoAlpha: 1, duration: 0.4 }, at + 1);
  };
  const turn = (from, to, at, extra = []) => {
    tl.to([from, ...extra.map((e) => e[0])], { scaleX: 0, svgOrigin: '500 0', duration: 0.45, ease: 'power1.in' }, at);
    tl.to([to, ...extra.map((e) => e[1])], { scaleX: 1, svgOrigin: '500 0', duration: 0.45, ease: 'power1.out' }, at + 0.45);
    return at + 1;
  };

  let t = 0;
  // ---------- Opening ----------
  tl.to('#b-title', { autoAlpha: 0, y: -80, duration: 1 }, 0.3);
  toCam('rise', 0.6, 1.4);
  toCam('full', 2.0, 1.9);
  t = T('b-p1', 3.6, 2.4);
  t = T('b-p2', t, 2.4);
  t = T('b-part1', t, 1.6);

  // ---------- Chapter 1: Qi & Meridians ----------
  tl.to('#globe', { autoAlpha: 1, duration: 0.6 }, t);
  region('china', t);
  const intro1 = t;
  t = T('b-mer-intro', t, 2.8);
  tl.set('#s-meridians .route', { opacity: 0.85 }, intro1 + 1.75);
  tl.to('#s-mer-front .route', { strokeDashoffset: 0, duration: 3, stagger: 0.06, ease: 'power1.inOut' }, intro1 + 1.8);
  t = T('b-mer-trace', t, 2.2);
  tl.fromTo('#s-mer-front .spark', { strokeDashoffset: 1.06, opacity: 1 }, { strokeDashoffset: -0.06, duration: 2.2, stagger: 0.03, immediateRender: false }, t - 2.6);
  tl.to('#s-mer-front .spark', { opacity: 0, duration: 0.2 }, t - 0.3);
  tl.to('#mer-progress', { autoAlpha: 1, duration: 0.4 }, t);
  tl.to('.s-mer', { opacity: 0.18, duration: 0.4 }, t);
  let view = 'front', backTraced = false;
  const turnTo = (v, at) => {
    const ext = [['#s-mer-front', '#s-mer-back']];
    const r = v === 'back' ? turn('#s-front', '#s-back', at, ext) : turn('#s-back', '#s-front', at, [['#s-mer-back', '#s-mer-front']]);
    if (v === 'back' && !backTraced) { tl.to('#s-mer-back .route', { strokeDashoffset: 0, duration: 0.9, stagger: 0.04 }, at + 0.5); backTraced = true; }
    view = v; return r;
  };
  const needs = { smallIntestine: 'back', kidney: 'front', tripleEnergizer: 'back', liver: 'front' };
  for (const id of MERIDIAN_ORDER) {
    if (needs[id] && needs[id] !== view) t = turnTo(needs[id], t);
    tl.to(`.s-mer-${id}`, { opacity: 1, duration: 0.3 }, t);
    tl.to(`.s-mer-${id} .route`, { strokeWidth: 6, duration: 0.3 }, t);
    tl.to(`.s-mer-${id} .route`, { strokeWidth: 2.4, duration: 0.3 }, t + 2);
    tl.fromTo(`#s-mer-${view} .s-mer-${id} .spark`, { strokeDashoffset: 1.06, opacity: 1 }, { strokeDashoffset: -0.06, duration: 1.4, immediateRender: false }, t + 0.2);
    tl.set(`#s-mer-${view} .s-mer-${id} .spark`, { opacity: 0 }, t + 1.7);
    tl.to(`#mp-${id}`, { backgroundColor: MERIDIAN_COLORS[id], scale: 1.5, duration: 0.3 }, t);
    tl.to(`#mp-${id}`, { scale: 1, duration: 0.3 }, t + 1.9);
    const end = T(`b-mer-${id}`, t, 1.3);
    tl.to(`.s-mer-${id}`, { opacity: 0.35, duration: 0.3 }, end - 0.4);
    t = end - 0.2;
  }
  tl.to('.s-mer', { opacity: 1, duration: 0.6 }, t);
  tl.to('#mer-progress', { autoAlpha: 0, duration: 0.4 }, t);
  t = T('b-mer-outro', t, 1.8);

  // ---------- Chapter 2: Chakras ----------
  tl.to('#s-meridians', { opacity: 0.2, duration: 0.8 }, t);
  toCam('torso', t, 1.6);
  t = T('b-ch-intro', t, 2.8);
  region('india', t - 2.6);
  tl.to('#s-chakras', { autoAlpha: 1, duration: 0.8 }, t - 1.2);
  for (const k of CHAKRA_ORDER) {
    tl.fromTo(`#s-chakra-${k} .lit`, { opacity: 0, scale: 0.2, svgOrigin: '0 0' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, t);
    t = T(`b-ch-${k}`, t, 1.7) - 0.2;
  }
  t += 0.8;

  // ---------- Chapter 3: Kundalini ----------
  const c = standing.chakras;
  t = T('b-ku-intro', t, 2.6);
  tl.to('#s-chakras .lit', { opacity: 0.35, duration: 0.6 }, t - 2.8);
  tl.to('#s-k-coil', { autoAlpha: 1, duration: 0.6 }, t - 2.6);
  tl.to('#s-k-coil', { scale: 1.12, svgOrigin: `500 ${c.root + 18}`, duration: 0.5, ease: 'sine.inOut' }, t - 1);
  tl.to('#s-k-coil', { scale: 1, duration: 0.5, ease: 'sine.inOut' }, t - 0.5);
  const rise = $('#s-k-rise'), head = $('#s-k-head'), len = rise.getTotalLength();
  const k = { p: 0 };
  tl.set(head, { opacity: 1 }, t);
  tl.set(rise, { opacity: 1 }, t);
  tl.to(k, {
    p: 1, duration: 3.2, ease: 'power1.inOut',
    onUpdate: () => { rise.style.strokeDashoffset = 1 - k.p; const pt = rise.getPointAtLength(k.p * len); head.setAttribute('transform', `translate(${pt.x} ${pt.y - 6})`); },
  }, t);
  tl.to('#s-k-coil', { autoAlpha: 0, duration: 1.2 }, t + 0.2);
  CHAKRA_ORDER.forEach((key, i) => {
    const at = t + 0.2 + (i / 6) * 2.8;
    tl.to(`#s-chakra-${key} .lit`, { opacity: 1, scale: 1.45, svgOrigin: '0 0', duration: 0.25 }, at);
    tl.to(`#s-chakra-${key} .lit`, { scale: 1, duration: 0.35 }, at + 0.25);
  });
  t += 3.4;
  tl.to('#s-k-sush', { autoAlpha: 1, duration: 0.5 }, t);
  tl.set(['#s-k-ida', '#s-k-pin'], { opacity: 1 }, t);
  tl.to(['#s-k-ida', '#s-k-pin'], { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }, t);
  t = T('b-ku-sushumna', t + 0.4, 1.6);
  t = T('b-ku-ida', t, 1.6);
  t = T('b-ku-pingala', t, 1.6);
  t = T('b-ku-support', t, 2.2);

  // ---------- Chapter 4: Tree of Life ----------
  tl.to(['#s-kundalini'], { opacity: 0.3, duration: 0.6 }, t);
  toCam('full', t, 1.6);
  region('kabbalah', t);
  t = T('b-tr-intro', t, 2.8);
  tl.to('#s-tree [id^="s-sef-"]', { autoAlpha: 0.45, duration: 0.8, stagger: 0.08 }, t - 2.6);
  tl.set('#s-tree .tpath', { opacity: 1 }, t - 1.65);
  tl.to('#s-tree .tpath', { strokeDashoffset: 0, duration: 2, stagger: 0.05, ease: 'power1.inOut' }, t - 1.6);
  const groups = [['keter', 'chokhmah', 'binah'], ['chesed', 'gevurah', 'tiferet'], ['netzach', 'hod', 'yesod'], ['malkhut']];
  groups.forEach((g, i) => {
    tl.to(g.map((s) => `#s-sef-${s}`), { autoAlpha: 1, duration: 0.4 }, t);
    tl.to(g.map((s) => `#s-sef-${s} .glowring`), { opacity: 0.8, duration: 0.4 }, t);
    tl.to(g.map((s) => `#s-sef-${s} .glowring`), { opacity: 0.3, duration: 0.4 }, t + 2.1);
    t = T(`b-tr-g${i}`, t, 1.8) - 0.2;
  });
  tl.to('#s-chakras .lit', { opacity: 1, duration: 0.6 }, t);
  t = T('b-tr-note', t, 1.8);

  // ---------- Chapter 5: Aura ----------
  tl.to(['#s-tree', '#s-kundalini'], { opacity: 0.18, duration: 0.8 }, t);
  tl.to('#s-chakras', { opacity: 0.4, duration: 0.8 }, t);
  toCam('wide', t, 1.8);
  region('theosophy', t);
  t = T('b-au-intro', t, 2.6);
  tl.fromTo('#s-aura', { autoAlpha: 0, scale: 0.8, svgOrigin: '500 760' }, { autoAlpha: 0.55, scale: 0.86, duration: 1, immediateRender: false }, t - 2.8);
  tl.to('#s-aura', { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, t - 1.6);
  const colors = ['#E2453C', '#F2802E', '#F5C542', '#3DBE7A', '#36CFD6', '#A86BE8'];
  colors.forEach((col, i) => {
    tl.to('#s-aura-tint', { attr: { fill: col }, opacity: 0.32, duration: 0.5 }, t);
    t = T(`b-au-c${i}`, t, 1.3) - 0.2;
  });
  tl.to('#s-aura-tint', { opacity: 0.16, duration: 0.5 }, t);
  t = T('b-au-source', t, 1.8);

  // ---------- Chapter 6: Torus ----------
  region('contemporary', t);
  tl.to('#s-aura', { opacity: 0.55, duration: 0.8 }, t);
  tl.to('#s-torus', { autoAlpha: 1, duration: 0.4 }, t);
  tl.set('#s-torus .tloop', { opacity: 1 }, t + 0.25);
  tl.to('#s-torus .tloop', { strokeDashoffset: 0, duration: 2.4, stagger: 0.06, ease: 'power1.inOut' }, t + 0.3);
  t = T('b-to-intro', t, 3);
  const flow = $('#s-t-flow'), dot = $('#s-t-dot'), flen = flow.getTotalLength();
  tl.fromTo(flow, { opacity: 1, strokeDashoffset: 1.12 }, { strokeDashoffset: -0.12, duration: 2.2, immediateRender: false }, t);
  const d = { p: 0 };
  tl.set(dot, { opacity: 1 }, t + 0.4);
  tl.to(d, { p: 1, duration: 3.4, ease: 'none', onUpdate: () => { const pt = flow.getPointAtLength(d.p * flen); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); } }, t + 0.4);
  t = T('b-to-connect', t + 0.6, 2.6);

  // ---------- Chapter 7: Mer-Ka-Ba ----------
  const mk = merkabaCtl['s-'];
  tl.to(['#s-aura', '#s-torus'], { opacity: 0.4, duration: 0.8 }, t);
  tl.set(flow, { opacity: 0 }, t);
  tl.to('#s-merkaba', { autoAlpha: 1, duration: 0.5 }, t);
  tl.fromTo(mk, { scale: 0.08, spin: 0 }, { scale: 1, spin: 1, duration: 2.6, ease: 'power2.inOut', immediateRender: false }, t + 0.3);
  t = T('b-me-intro', t, 3);
  t = T('b-me-source', t, 1.8);
  // the complete layered figure
  tl.to('#s-chakras', { opacity: 1, duration: 0.6 }, t);
  tl.to(['#s-tree', '#s-kundalini'], { opacity: 0.45, duration: 0.6 }, t);
  tl.to('#s-meridians', { opacity: 0.4, duration: 0.6 }, t);
  t += 2.2;

  // ---------- Part Two: What shapes your energy ----------
  tl.to(['#s-aura', '#s-torus', '#s-merkaba', '#s-tree', '#s-chakras', '#s-kundalini', '#s-meridians', '#globe'], { autoAlpha: 0, duration: 1 }, t);
  toCam('face', t, 2);
  t = T('b-part2', t + 0.4, 2.4);
  tl.to('#think', { autoAlpha: 1, duration: 0.5 }, t);
  const morph = (state, at) => ['browL', 'browR', 'eyeL', 'eyeR', 'mouth'].forEach((p) => tl.to(`#s-${p}`, { attr: { d: faces[state][p] }, duration: 0.8, ease: 'power2.inOut' }, at));
  morph('tense', t); tl.to('#think-tense', { opacity: 1, duration: 0.5 }, t);
  t = T('b-th-a', t, 2.4);
  morph('calm', t); tl.to('#think-tense', { opacity: 0, duration: 0.5 }, t); tl.to('#think-calm', { opacity: 1, duration: 0.6 }, t + 0.3);
  t = T('b-th-b', t, 2.4);
  // What you say — turn into profile, placed on the left
  tl.to('#think', { autoAlpha: 0, duration: 0.4 }, t);
  toCam('profL', t, 1.6);
  turn('#s-front', '#s-profile', t + 0.4);
  tl.to('#say', { autoAlpha: 1, duration: 0.4 }, t + 1.2);
  t = T('b-sa-intro', t + 0.8, 2.2);
  tl.to('#say-harsh', { opacity: 1, duration: 0.4 }, t);
  t = T('b-sa-a', t, 2);
  tl.to('#say-harsh', { opacity: 0, duration: 0.4 }, t); tl.to('#say-soft', { opacity: 1, duration: 0.5 }, t + 0.2);
  t = T('b-sa-b', t, 2);
  // What surrounds you — move to the opposite side
  tl.to('#say', { autoAlpha: 0, duration: 0.4 }, t);
  toCam('profR', t, 1.6);
  turn('#s-profile', '#sl-profile', t + 0.3);
  tl.to('#surround', { autoAlpha: 1, duration: 0.4 }, t + 1);
  t = T('b-su-intro', t + 0.8, 2.2);
  tl.to('#sur-busy', { opacity: 1, duration: 0.5 }, t);
  tl.to('#sl-profile', { y: -6, duration: 0.6 }, t);
  t = T('b-su-a', t, 2);
  tl.to('#sur-busy', { opacity: 0, duration: 0.6 }, t); tl.to('#sur-calm', { opacity: 1, duration: 0.6 }, t + 0.3);
  tl.to('#sl-profile', { y: 8, duration: 0.8, ease: 'power2.out' }, t);
  t = T('b-su-b', t, 2.2);

  // ---------- Part Three: Working with your energy ----------
  tl.to('#surround', { autoAlpha: 0, duration: 0.5 }, t);
  tl.to('#sl-profile', { scaleX: 0, duration: 0.45 }, t);
  tl.set('#s-front', { scaleX: 1, opacity: 0, y: 0 }, t + 0.45);
  toCam('full', t, 1.6);
  tl.to('#s-front', { opacity: 1, duration: 0.5 }, t + 0.5);
  t = T('b-part3', t + 0.4, 2.2);
  // into seated meditation
  tl.to('#s-front', { opacity: 0, y: 160, scaleY: 0.85, svgOrigin: '500 1460', duration: 1.4, ease: 'power2.inOut' }, t);
  tl.fromTo('#seatedWrap', { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power2.inOut', immediateRender: false }, t + 0.3);
  toCam('seat', t, 1.8);
  t += 1.8;
  const sl = $('#spine-light');
  t = T('b-med', t, 3.2);
  tl.set(sl, { opacity: 1 }, t - 3.6);
  tl.fromTo(sl, { attr: { cy: seated.chakras.root } }, { attr: { cy: seated.chakras.crown }, duration: 2.4, ease: 'power1.inOut', immediateRender: false }, t - 3.6);
  toCam('seatEyes', t - 1.6, 1.6);
  tl.to(sl, { opacity: 0, duration: 0.4 }, t);
  // breathing
  toCam('seatChest', t, 1.6);
  tl.to('#breath-cue', { autoAlpha: 1, duration: 0.5 }, t + 0.6);
  t = T('b-br', t + 0.4, 3.2);
  tl.to('#breath-cue', { autoAlpha: 0, duration: 0.5 }, t - 0.5);
  // sound bowl
  toCam('seatBowl', t, 1.6);
  tl.fromTo('#bowl', { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out', immediateRender: false }, t + 0.2);
  tl.to('#mallet', { attr: { transform: 'translate(30 -20) rotate(-8 640 1260)' }, duration: 1, ease: 'power2.in' }, t + 1.6);
  tl.to('#mallet', { attr: { transform: 'translate(70 -40) rotate(-14 640 1260)' }, duration: 0.5, ease: 'power2.out' }, t + 2.6);
  tl.fromTo('#bowl-waves .bw', { opacity: 0.9, scale: 1, svgOrigin: '500 1460' }, { opacity: 0, scale: 4, duration: 2.6, stagger: 0.35, ease: 'power1.out', immediateRender: false }, t + 2.6);
  t = T('b-so', t + 0.6, 2.8);
  tl.fromTo('#bowl-waves .bw', { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 4, duration: 2.6, stagger: 0.35, ease: 'power1.out', immediateRender: false }, t);
  t = T('b-freq', t, 3);
  t += 0.6;

  return { tl, length: Math.round(t * UNIT) };
}
