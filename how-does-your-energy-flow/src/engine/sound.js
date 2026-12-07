// Sound, free and file-optional.
// Drop real recordings in /public/audio/ambient.mp3 and /public/audio/bowl.mp3 and
// they are used automatically. Until then, the browser synthesizes both.
// Browsers block audio until the visitor clicks, so it starts from the toggle.
const S = { ctx: null, on: false, master: null, analyser: null, ambient: null, buffers: {}, listeners: new Set(), level: 0 };

async function load(name) {
  try {
    const r = await fetch(`/audio/${name}.mp3`);
    if (!r.ok || !(r.headers.get('content-type') || '').includes('audio')) return null;
    return await S.ctx.decodeAudioData(await r.arrayBuffer());
  } catch { return null; }
}

async function ensure() {
  if (S.ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  S.ctx = new AC();
  S.master = S.ctx.createGain(); S.master.gain.value = 0;
  S.analyser = S.ctx.createAnalyser(); S.analyser.fftSize = 256;
  S.master.connect(S.analyser); S.analyser.connect(S.ctx.destination);
  [S.buffers.ambient, S.buffers.bowl, S.buffers.inhale, S.buffers.exhale] = await Promise.all([load('ambient'), load('bowl'), load('inhale'), load('exhale')]);
}

function startAmbient() {
  const c = S.ctx, out = c.createGain(); out.gain.value = 0.0; out.connect(S.master);
  let nodes = [];
  if (S.buffers.ambient) {
    const src = c.createBufferSource(); src.buffer = S.buffers.ambient; src.loop = true; src.connect(out); src.start(); nodes = [src];
  } else {
    // soft drone: low fifths with a slow shimmer
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(out);
    [[110, 0.22], [164.8, 0.12], [220.4, 0.08], [329.6, 0.035]].forEach(([f, g]) => {
      const o = c.createOscillator(), gn = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      o.type = 'sine'; o.frequency.value = f; gn.gain.value = g;
      lfo.frequency.value = 0.05 + Math.random() * 0.1; lg.gain.value = g * 0.5; lfo.connect(lg); lg.connect(gn.gain);
      o.connect(gn); gn.connect(lp); o.start(); lfo.start(); nodes.push(o, lfo);
    });
  }
  out.gain.linearRampToValueAtTime(0.5, c.currentTime + 3);
  S.ambient = { out, nodes };
}

// While a bowl or a breath is playing, the background music dips out of the way, then comes back.
function duck(holdSec) {
  if (!S.ambient) return;
  const g = S.ambient.out.gain, t = S.ctx.currentTime;
  g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.06, t + 0.5);
  clearTimeout(S.duckT); S.duckT = setTimeout(() => { const t2 = S.ctx.currentTime; g.cancelScheduledValues(t2); g.setValueAtTime(g.value, t2); g.linearRampToValueAtTime(0.5, t2 + 2.5); }, holdSec * 1000);
}

export const sound = {
  get on() { return S.on; },
  subscribe(f) { S.listeners.add(f); return () => S.listeners.delete(f); },
  async toggle() {
    await ensure(); if (!S.ctx) return;
    if (S.ctx.state === 'suspended') await S.ctx.resume();
    S.on = !S.on;
    if (S.on && !S.ambient) startAmbient();
    S.master.gain.cancelScheduledValues(S.ctx.currentTime);
    S.master.gain.linearRampToValueAtTime(S.on ? 0.6 : 0, S.ctx.currentTime + 0.8);
    S.listeners.forEach((f) => f(S.on));
  },
  // A singing bowl strike. Silent when sound is off; when on, the music ducks under it.
  async bowl() {
    if (!S.on) return;
    await ensure(); if (!S.ctx) return;
    duck(7);
    if (S.ctx.state === 'suspended') await S.ctx.resume();
    const c = S.ctx, t = c.currentTime, out = c.createGain();
    out.connect(S.master); out.gain.value = 0.9;
    if (S.buffers.bowl) { const src = c.createBufferSource(); src.buffer = S.buffers.bowl; src.connect(out); src.start(); return; }
    // synthesized bowl: inharmonic partials with long decays and a slight beat
    [[1, 0.5, 9], [2.71, 0.22, 6], [5.15, 0.1, 4], [8.43, 0.05, 2.5]].forEach(([ratio, amp, dec]) => {
      [0, 1.6].forEach((detune) => {
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.value = 196 * ratio + detune; o.type = 'sine';
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp * 0.5, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
        o.connect(g); g.connect(out); o.start(t); o.stop(t + dec + 0.1);
      });
    });
  },
  // Breathing sounds for "Hold to breathe in": a soft airy inhale while held, an exhale on release.
  // Real recordings (/audio/inhale.mp3, /audio/exhale.mp3) are used if present. Plays only during the interaction.
  async breath(inhale) {
    if (!S.on) return;
    await ensure(); if (!S.ctx) return;
    duck(inhale ? 30 : 4);
    if (S.ctx.state === 'suspended') await S.ctx.resume();
    const c = S.ctx, t = c.currentTime;
    if (S.breathNode) { const old = S.breathNode; old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, 0.08); setTimeout(() => { try { old.src.stop(); } catch {} }, 400); S.breathNode = null; }
    const out = c.createGain(); out.connect(S.master);
    const g = c.createGain(); g.connect(out); out.gain.value = 1.2;
    const file = S.buffers[inhale ? 'inhale' : 'exhale'];
    let src;
    if (file) { src = c.createBufferSource(); src.buffer = file; src.connect(g); g.gain.value = 1; }
    else {
      // shaped noise: brighter and rising on the way in, darker and falling on the way out
      const len = c.sampleRate * 5, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      let b = 0; for (let i = 0; i < len; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 6; }
      src = c.createBufferSource(); src.buffer = buf;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.7;
      src.connect(f); f.connect(g);
      if (inhale) { f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + 3); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.9); g.gain.linearRampToValueAtTime(0.22, t + 3.2); g.gain.linearRampToValueAtTime(0, t + 4.6); }
      else { f.frequency.setValueAtTime(1100, t); f.frequency.linearRampToValueAtTime(380, t + 3.4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.34, t + 0.25); g.gain.linearRampToValueAtTime(0, t + 3.6); }
    }
    src.start(t); src.stop(t + 5);
    S.breathNode = { src, g };
  },
  level() {
    if (!S.analyser || !S.ctx) return 0;
    const a = new Uint8Array(S.analyser.frequencyBinCount); S.analyser.getByteTimeDomainData(a);
    let m = 0; for (const v of a) m = Math.max(m, Math.abs(v - 128));
    S.level = S.level * 0.85 + (m / 128) * 0.15; return S.level;
  },
};
