import { useEffect, useRef } from 'react';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopo from '../lib/land-110m.json';
import { regions } from '../content.js';

const land = feature(landTopo, landTopo.objects.land);
const grat = geoGraticule10();
export const globeCtl = { lon: 105, lat: 30, dirty: true };

export default function Globe() {
  const svg = useRef();
  useEffect(() => {
    const proj = geoOrthographic().scale(56).translate([60, 60]).clipAngle(90);
    const path = geoPath(proj);
    const el = svg.current, landEl = el.querySelector('.g-land'), gratEl = el.querySelector('.g-grat'), pins = [...el.querySelectorAll('.g-pin')];
    let raf, key = '';
    const tick = () => {
      const k = `${globeCtl.lon.toFixed(2)},${globeCtl.lat.toFixed(2)}`;
      if (k !== key) {
        key = k; proj.rotate([-globeCtl.lon, -globeCtl.lat]);
        landEl.setAttribute('d', path(land)); gratEl.setAttribute('d', path(grat));
        for (const p of pins) { const ll = JSON.parse(p.dataset.ll), xy = proj(ll); p.setAttribute('transform', `translate(${xy[0]} ${xy[1]})`); p.style.visibility = path({ type: 'Point', coordinates: ll }) ? 'visible' : 'hidden'; }
      }
      raf = requestAnimationFrame(tick);
    };
    // only spin the loop while the globe is on screen
    const io = new IntersectionObserver(() => {});
    const obs = new MutationObserver(() => {});
    const run = () => { if (!raf) tick(); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const g = el.closest('.globe');
    const check = () => (getComputedStyle(g).visibility !== 'hidden' ? run() : stop());
    const iv = setInterval(check, 250); check();
    return () => { clearInterval(iv); stop(); io.disconnect(); obs.disconnect(); };
  }, []);
  return (
    <div className="globe" id="globe">
      <svg ref={svg} viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#141B4A" stroke="#C3CBEA" strokeOpacity="0.45" />
        <path className="g-grat" fill="none" stroke="#C3CBEA" strokeOpacity="0.14" strokeWidth="0.6" />
        <path className="g-land" fill="#C3CBEA" fillOpacity="0.32" stroke="#C3CBEA" strokeOpacity="0.5" strokeWidth="0.5" />
        {Object.entries(regions).filter(([, r]) => r.pin).map(([k, r]) => (
          <g key={k} className="g-pin" id={`pin-${k}`} data-ll={JSON.stringify(r.pin)} opacity="0">
            <circle r="10" fill={r.color} opacity="0.3" /><circle r="5" fill={r.color} stroke="#0B1033" strokeWidth="1.5" />
          </g>
        ))}
        <circle id="pin-contemporary" cx="60" cy="60" r="58" fill="none" stroke={regions.contemporary.color} strokeWidth="2.5" strokeDasharray="3 5" opacity="0" />
      </svg>
      <div className="globe-labels" aria-live="polite">
        {Object.entries(regions).map(([k, r]) => (
          <p key={k} className="globe-label" id={`gl-${k}`}><strong style={{ color: r.color }}>{r.label}</strong><span>{r.sub}</span></p>
        ))}
      </div>
    </div>
  );
}
