import { useEffect, useRef } from 'react';

// Soft glow that follows the pointer, plus short shooting-star trails in empty space.
// Purely decorative: pointer-events none, disabled for touch and reduced motion.
export default function Pointer() {
  const cv = useRef();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const c = cv.current, ctx = c.getContext('2d');
    let w, h, dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; };
    size(); addEventListener('resize', size);
    const pts = []; let raf, last = { x: 0, y: 0 };
    const onMove = (e) => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
      const t = e.target;
      const overText = t.closest && t.closest('p, h1, h2, h3, li, button, label, a');
      if (!overText) {
        const dx = e.clientX - last.x, dy = e.clientY - last.y;
        pts.push({ x: e.clientX * dpr, y: e.clientY * dpr, vx: dx * 0.2, vy: dy * 0.2, life: 1 });
        if (pts.length > 60) pts.shift();
      }
      last = { x: e.clientX, y: e.clientY };
    };
    addEventListener('pointermove', onMove, { passive: true });
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        b.life -= 0.035; b.x += b.vx; b.y += b.vy;
        if (b.life <= 0) continue;
        ctx.strokeStyle = `rgba(201,210,255,${b.life * 0.8})`; ctx.lineWidth = b.life * 3 * dpr; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      while (pts.length && pts[0].life <= 0) pts.shift();
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); removeEventListener('resize', size); };
  }, []);
  return <><canvas ref={cv} className="trail" aria-hidden="true" /><div className="pointer-glow" aria-hidden="true" /></>;
}
