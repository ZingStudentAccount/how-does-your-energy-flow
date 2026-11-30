import { useEffect } from 'react';
import { gsap } from 'gsap';

// Pupils follow the pointer; eyes blink every few seconds.
// Also wires Tree of Life list hover -> highlight the matching sefirah.
export function useEyes(root) {
  useEffect(() => {
    const el = root.current; if (!el) return;
    const eyes = [...el.querySelectorAll('#s-face .eye')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = innerWidth / 2, my = innerHeight / 2, raf = 0;
    const update = () => {
      raf = 0;
      for (const e of eyes) {
        const ctm = e.getScreenCTM(); if (!ctm) continue;
        const cx = +e.dataset.cx, cy = +e.dataset.cy;
        const sx = ctm.a * cx + ctm.c * cy + ctm.e, sy = ctm.b * cx + ctm.d * cy + ctm.f;
        const dx = mx - sx, dy = my - sy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300);
        e.querySelector('.pupil').setAttribute('transform', `translate(${((dx / d) * 6 * k).toFixed(2)} ${((dy / d) * 3.5 * k).toFixed(2)})`);
      }
    };
    const onMove = (ev) => { mx = ev.clientX; my = ev.clientY; if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('pointermove', onMove, { passive: true });
    let blinkT;
    const blink = () => {
      if (!reduce) eyes.forEach((e) => {
        const g = e.querySelector('.eye-open');
        if (+getComputedStyle(g).opacity > 0.5) gsap.fromTo(g, { scaleY: 1 }, { scaleY: 0.08, duration: 0.09, yoyo: true, repeat: 1, svgOrigin: `${e.dataset.cx} ${e.dataset.cy}`, ease: 'power1.in' });
      });
      blinkT = setTimeout(blink, 2200 + Math.random() * 3200);
    };
    blinkT = setTimeout(blink, 2500);

    const lis = [...el.querySelectorAll('[data-sef]')];
    const on = (e) => el.querySelector(`#s-sef-${e.currentTarget.dataset.sef}`)?.classList.add('hot');
    const off = (e) => el.querySelector(`#s-sef-${e.currentTarget.dataset.sef}`)?.classList.remove('hot');
    lis.forEach((li) => { li.addEventListener('pointerenter', on); li.addEventListener('pointerleave', off); });
    return () => { removeEventListener('pointermove', onMove); clearTimeout(blinkT); lis.forEach((li) => { li.removeEventListener('pointerenter', on); li.removeEventListener('pointerleave', off); }); };
  }, [root]);
}
