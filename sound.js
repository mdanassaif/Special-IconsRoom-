/* IconsRoom v2 — synthesised sound engine (Web Audio, no files). */
(function (global) {
  // ---------- sound engine ----------
  // One palette: glass-like struck tones (inharmonic partials), soft taps, bubbles, air.
  // Everything goes through a short stereo reverb and a compressor; each event is panned
  // to where the icon sits on screen and humanised with a little pitch and level drift.
  let ac, out, verb, nbuf;
  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      out = ac.createGain(); out.gain.value = 0.7;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
      out.connect(lp).connect(comp).connect(ac.destination);
      // generated impulse response: ~1.1s soft room
      const len = ac.sampleRate * 1.1, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3.2); }
      verb = ac.createConvolver(); verb.buffer = ir;
      const wet = ac.createGain(); wet.gain.value = 0.22; verb.connect(wet).connect(comp);
      nbuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const n = nbuf.getChannelData(0); for (let k = 0; k < n.length; k++) n[k] = Math.random() * 2 - 1;
    }
    clearTimeout(sleepT);
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  // the context is suspended when idle, so the tab never holds the audio device open (no idle hiss)
  let sleepT = 0, busyUntil = 0;
  function sleepAfter(endTime) {
    busyUntil = Math.max(busyUntil, endTime);
    clearTimeout(sleepT);
    sleepT = setTimeout(() => { if (ac && ac.currentTime >= busyUntil) ac.suspend(); }, (busyUntil - ac.currentTime + 1.6) * 1000);
  }
  let PAN = 0, LVL = 1;   // LVL: per-icon loudness trim from sound-levels.js
  function bus(t, vol) {
    const g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null, send = ac.createGain();
    g.gain.value = vol * LVL; send.gain.value = 1;
    if (p) { p.pan.value = PAN; g.connect(p); p.connect(out); p.connect(send); } else { g.connect(out); g.connect(send); }
    send.connect(verb);
    return g;
  }
  const hum = (x, amt) => x * (1 + (Math.random() * 2 - 1) * amt);
  function env(param, t, a, peak, d) {
    param.setValueAtTime(0.0001, t); param.exponentialRampToValueAtTime(peak, t + a); param.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  // simple oscillator voice helper
  function tone(t, type, f, vol, a, d, dest) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    env(g.gain, t, a, Math.max(0.0002, vol), d); o.connect(g).connect(dest || bus(t, 1)); o.start(t); o.stop(t + a + d + 0.05); return o;
  }
  const S = {
    // ---- object voices: each one is a different physical thing ----
    // megaphone / horn: buzzy saw through a nasal formant, with a little "wah" and vibrato
    honk(t, freq = 330, vol = 1, dur = 0.22) {
      const f0 = hum(freq, 0.01), g = ac.createGain(), bp = ac.createBiquadFilter(), lp = ac.createBiquadFilter();
      bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.setValueAtTime(900, t); bp.frequency.linearRampToValueAtTime(1500, t + dur * 0.4); bp.frequency.linearRampToValueAtTime(1100, t + dur);
      lp.type = 'lowpass'; lp.frequency.value = 3200;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.1) * 0.22, t + 0.015); g.gain.setValueAtTime(hum(vol, 0.1) * 0.2, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 6; lg.gain.value = f0 * 0.012; lfo.connect(lg);
      for (const [type, m] of [['sawtooth', 1], ['square', 1.004]]) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f0 * m; lg.connect(o.frequency); o.connect(bp); o.start(t); o.stop(t + dur + 0.05); }
      bp.connect(lp).connect(g).connect(bus(t, 1)); lfo.start(t); lfo.stop(t + dur + 0.05);
    },
    // old phone bell: two small bells struck very fast by a clapper
    ring(t, freq = 1568, vol = 1, dur = 0.5) {
      const n = Math.round(dur / 0.045);
      for (let k = 0; k < n; k++) { const f = k % 2 ? freq * 1.19 : freq; const tt = t + k * 0.045; const o = bus(tt, hum(vol, 0.08) * 0.07);
        [[1, 1, .12], [2.4, .35, .06], [4.1, .15, .04]].forEach(([r, a, d]) => tone(tt, 'sine', f * r, a, 0.001, d, o)); }
    },
    // plucked string: bright saw+triangle whose filter closes fast (in tune at any pitch)
    pluck(t, freq = 330, vol = 1, dec = 1.2) {
      const f = hum(freq, 0.003), lp = ac.createBiquadFilter(), g = ac.createGain();
      lp.type = 'lowpass'; lp.Q.value = 1.2;
      lp.frequency.setValueAtTime(Math.min(9000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.18); lp.frequency.exponentialRampToValueAtTime(f * 1.1, t + dec);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.08) * 0.16, t + 0.003); g.gain.exponentialRampToValueAtTime(hum(vol, 0.08) * 0.07, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      for (const [type, m, lvl] of [['sawtooth', 1, 0.6], ['triangle', 1, 1], ['sine', 2, 0.25]]) {
        const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = f * m * (type === 'sawtooth' ? 1.002 : 1); og.gain.value = lvl;
        o.connect(og).connect(lp); o.start(t); o.stop(t + dec + 0.05);
      }
      lp.connect(g).connect(bus(t, 1)); S.tap(t, 3500, vol * 0.18);
    },
    // electronic beep: soft square, like a device or game
    beep(t, freq = 880, vol = 1, dur = 0.08) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = freq * 4; lp.connect(bus(t, 1));
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.08) * 0.06, t + 0.004); g.gain.setValueAtTime(hum(vol, 0.08) * 0.06, t + dur); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
      o.connect(g).connect(lp); o.start(t); o.stop(t + dur + 0.06);
    },
    // crisp mechanical click (switch, latch, button)
    click(t, vol = 1, bright = 1) {
      S.tap(t, 4200 * bright, vol * 0.9); tone(t, 'sine', 1800 * bright, hum(vol, 0.1) * 0.08, 0.0005, 0.012);
    },
    // soft pop (cork, bubble wrap, badge, confetti)
    pop(t, freq = 500, vol = 1) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(hum(freq, 0.04) * 2.2, t); o.frequency.exponentialRampToValueAtTime(hum(freq, 0.04), t + 0.03);
      env(g.gain, t, 0.001, hum(vol, 0.1) * 0.4, 0.05); o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + 0.1); S.tap(t, 1800, vol * 0.3);
    },
    // small metal object (coin, key, clip): bright, short, inharmonic
    clink(t, freq = 3200, vol = 1) {
      const o = bus(t, hum(vol, 0.1) * 0.1), f = hum(freq, 0.02);
      [[1, 1, .18], [1.47, .6, .12], [2.31, .4, .08], [3.6, .2, .05]].forEach(([r, a, d]) => tone(t, 'sine', f * r, a, 0.0006, d, o));
      S.tap(t, 6000, vol * 0.25);
    },
    // wooden knock (wood, pencil, board): pitched thump with quick drop
    wood(t, freq = 700, vol = 1) {
      const o = ac.createOscillator(), g = ac.createGain(), f = hum(freq, 0.04); o.type = 'triangle';
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.06);
      env(g.gain, t, 0.001, hum(vol, 0.1) * 0.35, 0.07); o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + 0.12); S.tap(t, f * 2.5, vol * 0.35);
    },
    // paper: a flick / page turn (bright, grainy noise swell)
    paper(t, dur = 0.18, vol = 1) {
      const s = ac.createBufferSource(), hp = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nbuf; s.loop = true;
      hp.type = 'highpass'; hp.frequency.value = 2200;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.1) * 0.12, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(hp).connect(g).connect(bus(t, 1)); s.start(t, Math.random()); s.stop(t + dur + 0.05);
    },
    // radio / tv static
    static(t, dur = 0.25, vol = 1) {
      const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nbuf; s.loop = true;
      bp.type = 'bandpass'; bp.frequency.value = 3000; bp.Q.value = 0.6;
      g.gain.setValueAtTime(hum(vol, 0.1) * 0.08, t); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      s.connect(bp).connect(g).connect(bus(t, 1)); s.start(t, Math.random()); s.stop(t + dur + 0.05);
    },
    // pitch sweep (zip / slide / rise); tonal, for arrows and UI motion
    sweep(t, f0 = 400, f1 = 1200, vol = 1, dur = 0.15) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle';
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.1) * 0.12, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + dur + 0.05);
    },
    // spring "boing" (paperclip, bouncy things)
    boing(t, freq = 220, vol = 1, dur = 0.35) {
      const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle';
      o.frequency.setValueAtTime(freq * 0.7, t); o.frequency.exponentialRampToValueAtTime(freq * 1.3, t + 0.05); o.frequency.exponentialRampToValueAtTime(freq, t + dur);
      lfo.frequency.value = 18; lg.gain.value = freq * 0.08; lfo.connect(lg).connect(o.frequency);
      env(g.gain, t, 0.003, hum(vol, 0.1) * 0.22, dur); o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + dur + 0.05); lfo.start(t); lfo.stop(t + dur + 0.05);
    },
    // ---- original voices ----
    // struck glass: partial ratios of a free bar, each decaying faster as it goes up
    glass(t, freq, vol = 1, dec = 1) {
      const f0 = hum(freq, 0.006), o = bus(t, hum(vol, 0.1) * 0.16);
      [[1, 1, 1], [2.76, 0.32, 0.55], [5.4, 0.12, 0.3], [8.93, 0.05, 0.18]].forEach(([r, a, dd]) => {
        const osc = ac.createOscillator(), g = ac.createGain(); osc.type = 'sine'; osc.frequency.value = f0 * r;
        env(g.gain, t, 0.0015, a, dec * dd); osc.connect(g).connect(o); osc.start(t); osc.stop(t + dec * dd + 0.05);
      });
      S.tap(t, f0 * 3, vol * 0.25);
    },
    // short filtered noise transient (tactile click)
    tap(t, freq = 3000, vol = 1) {
      const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = nbuf; bp.type = 'bandpass'; bp.frequency.value = hum(freq, 0.08); bp.Q.value = 3.5;
      env(g.gain, t, 0.001, hum(vol, 0.1) * 0.55, 0.018); s.connect(bp).connect(g).connect(bus(t, 1)); s.start(t, Math.random() * 0.8); s.stop(t + 0.05);
    },
    // a bubble: sine whose pitch rises quickly as it closes
    bubble(t, freq = 800, vol = 1) {
      const f0 = hum(freq, 0.03), o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 2.3, t + 0.06);
      env(g.gain, t, 0.003, hum(vol, 0.1) * 0.32, 0.075); o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + 0.12);
    },
    // soft low body hit
    thud(t, freq = 100, vol = 1) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq * 2.2, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.05);
      env(g.gain, t, 0.002, hum(vol, 0.1) * 0.7, 0.16); o.connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + 0.25);
      S.tap(t, 900, vol * 0.3);
    },
    // moving air: band-passed noise sweep with a swell
    air(t, dur = 0.4, f0 = 400, f1 = 2500, vol = 1) {
      const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = nbuf; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(hum(vol, 0.1) * 0.16, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(bp).connect(g).connect(bus(t, 1)); s.start(t, Math.random()); s.stop(t + dur + 0.05);
    },
    rumble(t, dur = 0.5, vol = 1) {
      const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = nbuf; s.loop = true; lp.type = 'lowpass'; lp.frequency.setValueAtTime(180, t); lp.frequency.linearRampToValueAtTime(700, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * 0.35, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(lp).connect(g).connect(bus(t, 1)); s.start(t); s.stop(t + dur + 0.05);
    },
    flame(t, dur = 0.9, vol = 1) { S.rumble(t, dur, vol * 0.6); S.air(t, dur, 300, 900, vol * 0.5); },
    crackle(t, dur = 0.8) { for (let k = 0; k < 6; k++) S.tap(t + Math.random() * dur, 1500 + Math.random() * 2500, 0.15 + Math.random() * 0.15); },
    crumple(t, dur = 0.4) { for (let k = 0; k < 6; k++) S.tap(t + Math.random() * dur, 900 + Math.random() * 1800, 0.22); },
    shutter(t) { S.tap(t, 2600, 0.9); S.tap(t + 0.06, 1800, 0.7); S.thud(t, 220, 0.2); },
    zap(t) {
      const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(1100, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.2);
      lp.type = 'lowpass'; lp.frequency.value = 2400; env(g.gain, t, 0.002, 0.12, 0.2);
      o.connect(lp).connect(g).connect(bus(t, 1)); o.start(t); o.stop(t + 0.3); S.crackle(t, 0.25);
    },
  };
  const TIMELINE = {};
  // play an icon's sound timeline; returns the AudioContext start time
  function playIcon(icon, { el = null, speed = 1 } = {}) {
    try {
      ctx();
      if (el) { const r = el.getBoundingClientRect(); PAN = Math.max(-0.7, Math.min(0.7, ((r.left + r.width / 2) / innerWidth) * 2 - 1)) * 0.6; } else PAN = 0;
      const tl = TIMELINE[icon.n] || (TIMELINE[icon.n] = window.KI.events(icon));
      LVL = (window.KI_LEVELS && window.KI_LEVELS[icon.n]) || 1;
      const now = ac.currentTime + 0.012;
      for (const [ms, fn, args] of tl) S[fn] && S[fn](now + ms / 1000 / speed, ...args);
      sleepAfter(now + (tl.length ? tl[tl.length - 1][0] / 1000 / speed : 0) + 1.2);
      return now;
    } catch (_) { return 0; }
  }
  function fx(fn, ...args) { try { ctx(); PAN = 0; LVL = 1; S[fn](ac.currentTime, ...args); sleepAfter(ac.currentTime + 1.2); } catch (_) {} }
  global.KISound = { playIcon, fx, warm: () => { try { ctx(); sleepAfter(ac.currentTime); } catch (_) {} } };
})(window);
