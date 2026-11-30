import { useEffect, useState } from 'react';
import Story from './story/Story.jsx';
import Reduced from './story/Reduced.jsx';
import Synthesis from './final/Synthesis.jsx';
import Pointer from './fx/Pointer.jsx';

export default function App() {
  const q = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia(q).matches || new URLSearchParams(location.search).has('reduced'));
  useEffect(() => {
    const m = window.matchMedia(q); const f = (e) => setReduced(e.matches);
    m.addEventListener('change', f); return () => m.removeEventListener('change', f);
  }, []);
  return (
    <>
      <a className="skip" href="#synthesis">Skip to the interactive model</a>
      <div className="sky" aria-hidden="true" />
      <Pointer />
      <main>
        {reduced ? <Reduced /> : <Story />}
        <Synthesis />
      </main>
    </>
  );
}
