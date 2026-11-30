import { useEffect, useState } from 'react';
import Story from './story/Story.jsx';
import Reduced from './story/Reduced.jsx';
import Synthesis from './final/Synthesis.jsx';
import Pointer from './fx/Pointer.jsx';
import { site, sources } from './content.js';

export default function App() {
  const q = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => matchMedia(q).matches || new URLSearchParams(location.search).has('reduced'));
  useEffect(() => { const m = matchMedia(q), f = (e) => setReduced(e.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return (
    <>
      <a className="skip" href="#synthesis">Skip to the interactive model</a>
      <div className="sky" aria-hidden="true" />
      <Pointer />
      <main>
        {reduced ? <Reduced /> : <Story />}
        <Synthesis />
        <section className="sources" id="sources" aria-labelledby="src-title">
          <h2 id="src-title">Sources</h2>
          <ol>{sources.map(([t, pub, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{t}</a>, {pub}</li>)}</ol>
        </section>
      </main>
      <footer className="site-footer">
        <p><strong>Designed and illustrated by {site.author}</strong> · Digital Illustration 2 · Broward College, 2026</p>
        <p>A student project for educational purposes. Spiritual teachings are presented as cultural beliefs, not medical advice.</p>
        <nav aria-label="Footer"><a href="#sources">Sources</a><a href="#top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top</a></nav>
      </footer>
    </>
  );
}
