// The "director" moves the story one beat at a time.
// Vertical input (wheel, swipe, arrow keys) goes to the next/previous STEP.
// Slides inside a chapter only move with the on-screen arrows (plus ← → keys
// and a two-finger sideways swipe), so scrolling down always skips ahead.
import { gsap } from 'gsap';

export const director = {
  steps: [], cur: { s: 0, i: 0 }, busy: false, listeners: new Set(),
  cam: { cx: 500, cy: 760, h: 1640, ax: 0.5, ay: 0.5 },
  mobile: false, reduce: false,
  subscribe(f) { this.listeners.add(f); return () => this.listeners.delete(f); },
  emit() { this.listeners.forEach((f) => f({ ...this.cur })); },
};

// 0.8 = everything runs 20% quicker than the original timing
const D = () => (director.reduce ? 0.01 : 0.8);

export function applyCam() {
  const el = document.getElementById('cam'), svg = document.getElementById('scene');
  if (!el || !svg) return;
  const W = svg.clientWidth, H = svg.clientHeight, c = director.cam, s = H / c.h;
  el.setAttribute('transform', `matrix(${s} 0 0 ${s} ${W * c.ax - c.cx * s} ${H * c.ay - c.cy * s})`);
}

export function camFor(scene) {
  const c = { ax: 0.5, ay: 0.5, ...scene.cam };
  if (director.mobile) {
    const m = scene.camM || {};
    return { ...c, ax: 0.5, ay: 0.4, h: c.h * 1.22, ...m };
  }
  return c;
}

const section = (s) => document.querySelector(`.step[data-step="${director.steps[s].id}"]`);
const slideEls = (sec, i) => [...sec.querySelectorAll('[data-slide]')].filter((e) => e.dataset.slide.split(' ').includes(String(i)));
const persistEls = (sec) => [...sec.querySelectorAll('.anim:not([data-slide])')];
export const LAYERS = ['fig-front', 'fig-back', 'fig-seated', 'fig-move', 'fig-rig', 'meridians', 'chakras', 'kundalini', 'tree', 'aura', 'torus', 'merkaba', 'brain', 'thoughts', 'profile', 'room', 'ribbons', 'meditate', 'breath', 'bowl'];

function setLayers(tl, show, at = 0) {
  for (const l of LAYERS) {
    const el = document.getElementById(`L-${l}`); if (!el) continue;
    const on = show.includes(l);
    tl.to(el, { autoAlpha: on ? 1 : 0, duration: 0.7 * D(), ease: 'power1.inOut', overwrite: 'auto' }, on ? at + 0.25 * D() : at);
  }
}

function setLoops(step) {
  const want = new Set(step.loops || []);
  for (const [name, ctl] of Object.entries(director.ctls || {})) if (ctl) ctl.active = want.has(name);
}

export function go(s, i = 0, { instant = false } = {}) {
  const steps = director.steps;
  s = Math.max(0, Math.min(steps.length - 1, s));
  const nSlides = steps[s].slides || 1;
  i = Math.max(0, Math.min(nSlides - 1, i));
  const from = { ...director.cur }, to = { s, i };
  if (from.s === s && from.i === i && !instant) return;
  director.busy = true;
  const A = steps[from.s], B = steps[s], secA = section(from.s), secB = section(s);
  const scene = B.scene ? B.scene(i) : { cam: director.cam, show: [] };
  const d = D(), stepChange = from.s !== s || instant;
  const dir = stepChange ? (s >= from.s ? 1 : -1) : (i >= from.i ? 1 : -1);
  const tl = gsap.timeline({ onComplete: () => { director.busy = false; director.release = true; } });

  tl.to(director.cam, { ...camFor(scene), duration: (scene.camDur ?? 1.15) * d, ease: 'power2.inOut', onUpdate: applyCam }, scene.camAt ?? 0);
  setLayers(tl, scene.show || [], 0);

  if (stepChange) {
    if (secA && secA !== secB) {
      const out = [...persistEls(secA), ...slideEls(secA, from.i)];
      tl.to(out, { y: -46 * dir, autoAlpha: 0, duration: 0.45 * d, stagger: 0.02 * d, ease: 'power2.in', overwrite: 'auto' }, 0);
      tl.set(secA, { autoAlpha: 0 }, 0.5 * d);
      secA.classList.remove('active'); secA.inert = true; secA.setAttribute('aria-hidden', 'true');
      A.leave?.();
    }
    // hide every slide element in B, then bring in the persistent ones + slide i
    gsap.set([...secB.querySelectorAll('[data-slide]')], { autoAlpha: 0 });
    tl.set(secB, { autoAlpha: 1 }, 0.3 * d);
    secB.classList.add('active'); secB.inert = false; secB.removeAttribute('aria-hidden');
    const inn = [...persistEls(secB), ...slideEls(secB, i)];
    tl.fromTo(inn, { y: 46 * dir, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 * d, stagger: 0.08 * d, ease: 'power3.out', overwrite: 'auto', delay: 0 }, 0.42 * d);
  } else {
    const out = slideEls(secB, from.i).filter((e) => !slideEls(secB, i).includes(e));
    tl.to(out, { x: -56 * dir, autoAlpha: 0, duration: 0.4 * d, ease: 'power2.in', overwrite: 'auto' }, 0);
    const inn = slideEls(secB, i);
    inn.forEach((e, k) => {
      const delay = parseFloat(e.dataset.delay || 0) + k * 0.06;
      tl.fromTo(e, { x: 56 * dir, y: 0, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.65 * d, ease: 'power3.out', overwrite: 'auto' }, (0.32 + delay) * d);
    });
  }
  director.cur = to;
  secB.dataset.i = i;
  setLoops(B);
  B.fx?.(i, tl, stepChange ? -1 : from.i, { dir, d, scene });
  if (!instant && B.id) history.replaceState(null, '', `#${B.hash || B.id}`);
  director.emit();
  return tl;
}

export const next = () => go(director.cur.s + 1);
export const prev = () => go(director.cur.s - 1);
export const slide = (delta) => {
  const st = director.steps[director.cur.s], n = st.slides || 1, i = director.cur.i + delta;
  if (n > 1 && i >= 0 && i < n) go(director.cur.s, i);
};
export const goId = (id, i = 0) => { const s = director.steps.findIndex((x) => x.id === id); if (s >= 0) go(s, i); };

/* ---------------- input ---------------- */
export function bindInput() {
  let last = 0, lastAbs = 0, accY = 0, accX = 0;
  const canScroll = (t, dy) => {
    for (let el = t; el && el !== document.body; el = el.parentElement) {
      if (el.classList?.contains('drawer')) return true; // the open Sources list never moves the page
      if (el.classList?.contains('scrollable')) {
        if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) return true;
        if (dy < 0 && el.scrollTop > 2) return true;
      }
    }
    return false;
  };
  const onWheel = (e) => {
    if (e.ctrlKey) return; // pinch-zoom: let the browser zoom
    if (canScroll(e.target, e.deltaY)) return;
    e.preventDefault();
    const now = performance.now(), dy = e.deltaY, dx = e.deltaX, mag = Math.max(Math.abs(dy), Math.abs(dx));
    const gap = now - last; last = now;
    if (director.busy) { lastAbs = mag; return; }
    if (director.release) { // ignore trackpad momentum after a transition
      if (gap > 160 || mag > lastAbs * 1.8 + 8) director.release = false; else { lastAbs = mag; return; }
    }
    lastAbs = mag;
    if (gap > 220) { accY = 0; accX = 0; }
    accY += dy; accX += dx;
    if (Math.abs(accX) > Math.abs(accY) * 1.4 && Math.abs(accX) > 40) { slide(accX > 0 ? 1 : -1); accX = accY = 0; return; }
    if (Math.abs(accY) > 30) { accY > 0 ? next() : prev(); accX = accY = 0; }
  };
  let ts = null;
  const onTS = (e) => { ts = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: performance.now(), target: e.target }; };
  const onTM = (e) => { if (!canScroll(e.target, 1) && !canScroll(e.target, -1)) e.preventDefault(); };
  const onTE = (e) => {
    if (!ts || director.busy) return;
    const t = e.changedTouches[0], dx = t.clientX - ts.x, dy = t.clientY - ts.y;
    if (canScroll(ts.target, -dy)) { ts = null; return; }
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) slide(dx < 0 ? 1 : -1);
    else if (Math.abs(dy) > 50) dy < 0 ? next() : prev();
    ts = null;
  };
  const onKey = (e) => {
    if (e.target.closest?.('input, textarea, [contenteditable]')) return;
    if (director.busy && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(e.key)) { e.preventDefault(); return; }
    if (['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.target.closest?.('button, [role=button]'))) { e.preventDefault(); next(); }
    else if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'ArrowRight') slide(1);
    else if (e.key === 'ArrowLeft') slide(-1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(director.steps.length - 1);
  };
  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('touchstart', onTS, { passive: true });
  addEventListener('touchmove', onTM, { passive: false });
  addEventListener('touchend', onTE, { passive: true });
  addEventListener('keydown', onKey);
  const onHash = () => { const id = location.hash.slice(1); const s = director.steps.findIndex((x) => (x.hash || x.id) === id); if (s >= 0 && s !== director.cur.s) go(s); };
  addEventListener('popstate', onHash);
  const onResize = () => { director.mobile = innerWidth <= 760; const sc = director.steps[director.cur.s]; const scene = sc.scene ? sc.scene(director.cur.i) : null; if (scene) Object.assign(director.cam, camFor(scene)); applyCam(); };
  addEventListener('resize', onResize);
  return () => { removeEventListener('wheel', onWheel); removeEventListener('touchstart', onTS); removeEventListener('touchmove', onTM); removeEventListener('touchend', onTE); removeEventListener('keydown', onKey); removeEventListener('popstate', onHash); removeEventListener('resize', onResize); };
}
