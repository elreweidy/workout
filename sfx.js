/* Small synthesized sound effects (Web Audio, no files, no music). */
const Sfx = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, master = null, noiseBuf = null, on = true, quiet = false;

  const init = () => {
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.7;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp).connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  // Browsers only allow audio after a tap: unlock on the first one.
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => { if (on) init(); }, { passive: true, capture: true }));

  const tone = (f, t, dur, o = {}) => {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.vol || 0.2, t + (o.attack || 0.006));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master); osc.start(t); osc.stop(t + dur + 0.03);
  };
  const noise = (t, dur, o = {}) => {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = 'bandpass'; f.Q.value = o.q || 1.2;
    f.frequency.setValueAtTime(o.from || 800, t); f.frequency.exponentialRampToValueAtTime(o.to || 3000, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.1, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur + 0.03);
  };
  const play = fn => { if (!on || quiet || !init()) return; try { fn(ctx.currentTime + 0.01); } catch (e) {} };

  // Each finished set climbs one step up a pentatonic scale.
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];

  return {
    tap:   () => play(t => tone(1400, t, 0.05, { type: 'triangle', vol: 0.05, f2: 900 })),
    day:   () => play(t => tone(640, t, 0.08, { type: 'triangle', vol: 0.07, f2: 960 })),
    open:  () => play(t => { noise(t, 0.26, { from: 400, to: 2400, vol: 0.06 }); tone(520, t + 0.05, 0.18, { vol: 0.05, f2: 780 }); }),
    close: () => play(t => noise(t, 0.2, { from: 2200, to: 500, vol: 0.045 })),
    set:   k => play(t => { const f = SCALE[Math.min(k, SCALE.length - 1)]; tone(f, t, 0.38, { type: 'triangle', vol: 0.22 }); tone(f * 1.5, t + 0.06, 0.26, { vol: 0.07 }); tone(f * 2, t, 0.16, { vol: 0.05 }); }),
    unset: () => play(t => tone(500, t, 0.14, { type: 'triangle', vol: 0.1, f2: 300 })),
    up:    () => play(t => tone(880, t, 0.06, { type: 'square', vol: 0.03, f2: 1250 })),
    down:  () => play(t => tone(720, t, 0.06, { type: 'square', vol: 0.03, f2: 470 })),
    swap:  () => play(t => { noise(t, 0.3, { from: 600, to: 4200, vol: 0.05 }); tone(988, t + 0.08, 0.14, { vol: 0.08 }); tone(1318.5, t + 0.16, 0.22, { vol: 0.08 }); }),
    tick:  () => play(t => tone(1700, t, 0.035, { type: 'square', vol: 0.045 })),
    count: go => play(t => tone(go ? 1318.5 : 880, t, go ? 0.45 : 0.13, { type: 'triangle', vol: 0.2 })),
    rest:  () => play(t => [784, 1046.5, 1318.5].forEach((f, i) => { tone(f, t + i * 0.13, 0.7, { vol: 0.16 }); tone(f * 2.01, t + i * 0.13, 0.3, { vol: 0.03 }); })),
    done:  () => play(t => {
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone(f, t + i * 0.09, 0.55, { type: 'triangle', vol: 0.14 }));
      noise(t + 0.5, 0.9, { from: 3000, to: 9000, vol: 0.035, q: 0.7 }); tone(2093, t + 0.6, 1, { vol: 0.035 });
    }),
    isOn: () => on,
    // Silence everything while something more important (the Quran) is playing.
    setQuiet: v => { quiet = !!v; },
    setOn: (v, quiet) => { if (quiet) { on = !!v; return; } if (!v) play(t => tone(520, t, 0.12, { type: 'triangle', vol: 0.12, f2: 330 })); on = !!v; if (on) play(t => tone(660, t, 0.12, { type: 'triangle', vol: 0.12, f2: 990 })); }
  };
})();
