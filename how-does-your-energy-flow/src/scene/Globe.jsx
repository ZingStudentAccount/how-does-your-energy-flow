import { useEffect, useRef } from 'react';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopo from '../lib/land-110m.json';
import { regions } from '../content.js';

const land = feature(landTopo, landTopo.objects.land);
const grat = geoGraticule10();
export const globeCtl = { lon: 105, lat: 30 };

export default function Globe() {
  const svg = useRef();
  useEffect(() => {
    const proj = geoOrthographic().scale(62).translate([70, 70]).clipAngle(90);
    const path = geoPath(proj);
    const el = svg.current;
    const landEl = el.querySelector('.g-land'), gratEl = el.querySelector('.g-grat');
    const pins = [...el.querySelectorAll('.g-pin')];
    let raf, key = '';
    const tick = () => {
      const k = `${globeCtl.lon.toFixed(2)},${globeCtl.lat.toFixed(2)}`;
      if (k !== key) {
        key = k;
        proj.rotate([-globeCtl.lon, -globeCtl.lat]);
        landEl.setAttribute('d', path(land));
        gratEl.setAttribute('d', path(grat));
        for (const p of pins) {
          const ll = JSON.parse(p.dataset.ll); const xy = proj(ll);
          const vis = path({ type: 'Point', coordinates: ll });
          p.setAttribute('transform', `translate(${xy[0]} ${xy[1]})`);
          p.style.visibility = vis ? 'visible' : 'hidden';
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="globe" id="globe" aria-hidden="false">
      <svg ref={svg} viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Globe showing the cultural origin of the current tradition">
        <circle cx="70" cy="70" r="62" fill="#141B4A" stroke="#C3CBEA" strokeOpacity="0.4" />
        <path className="g-grat" fill="none" stroke="#C3CBEA" strokeOpacity="0.12" strokeWidth="0.6" />
        <path className="g-land" fill="#C3CBEA" fillOpacity="0.3" stroke="#C3CBEA" strokeOpacity="0.5" strokeWidth="0.5" />
        {Object.entries(regions).filter(([, r]) => r.pin).map(([k, r]) => (
          <g key={k} className="g-pin" id={`pin-${k}`} data-ll={JSON.stringify(r.pin)} opacity="0">
            <circle r="9" fill="#F5C542" opacity="0.3" /><circle r="4" fill="#F5C542" stroke="#0B1033" strokeWidth="1.5" />
          </g>
        ))}
        <circle id="pin-contemporary" cx="70" cy="70" r="66" fill="none" stroke="#8FA0FF" strokeWidth="2" strokeDasharray="3 5" opacity="0" />
      </svg>
      <div className="globe-labels" aria-live="polite">
        {Object.entries(regions).map(([k, r]) => (
          <p key={k} className="globe-label" id={`gl-${k}`}><strong>{r.label}</strong><span>{r.sub}</span></p>
        ))}
      </div>
    </div>
  );
}
