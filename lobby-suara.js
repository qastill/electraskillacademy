/* Suara panggung beranda, dirakit langsung dengan Web Audio (tanpa berkas audio).
   Dimuat academy-lobby.js saat peserta menekan "Nyalakan suara".
     nyala(id, karir)  mulai latar + nada pembuka
     ganti(id, karir)  pindah suasana mengikuti Academy di panggung
     nada(karir)       bunyi pendek saat karakter diklik
     jeda(ya)          senyap sementara (tab tersembunyi / panggung tidak terlihat)
     mati()            berhenti */
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ac, induk, latar = null, hidup = false, senyap = false, derau;
  const KERAS = 0.5;
  // Suasana per alat utama di panggung.
  const SUASANA = { turbine: 'angin', solar: 'terang', sun: 'terang', leaf: 'angin', geo: 'uap', plant: 'uap', capture: 'uap', hydrogen: 'uap', tank: 'uap',
    transformer: 'dengung', tower: 'dengung', sld: 'dengung', panel: 'dengung', shield: 'dengung', battery: 'dengung', charger: 'dengung',
    motor: 'mesin', robot: 'mesin', data: 'digital', chart: 'digital', model: 'digital', rack: 'digital', policy: 'terang', meter: 'digital', building: 'terang', atom: 'terang' };
  const AKAR = [196, 220, 174.6, 233.1, 207.7, 185];           // G3 A3 F3 A#3 G#3 F#3
  const akar = id => AKAR[Number(String(id).slice(1)) % AKAR.length] || 196;
  function siap() {
    if (ac || !AC) return;
    ac = new AC(); induk = ac.createGain(); induk.gain.value = 0;
    const batas = ac.createDynamicsCompressor(); induk.connect(batas); batas.connect(ac.destination);
    derau = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = derau.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = .97 * b + .03 * (Math.random() * 2 - 1); d[i] = b * 5; }
  }
  function osc(tipe, f, g, tujuan, simpul) {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = tipe; o.frequency.value = f; v.gain.value = g;
    o.connect(v); v.connect(tujuan); o.start(); simpul.push(o); return [o, v];
  }
  // Latar: akor lembut + tekstur sesuai suasana.
  function buatLatar(id, karir) {
    const simpul = [], g = ac.createGain(), saring = ac.createBiquadFilter(), r = akar(id), jenis = SUASANA[karir[3]] || 'terang', timer = [];
    saring.type = 'lowpass'; saring.frequency.value = 900; g.gain.value = 0; saring.connect(g); g.connect(induk);
    [1, 1.5, 2, 2.52].forEach((k, i) => {
      const [, v] = osc(i % 2 ? 'triangle' : 'sine', r * k, .05, saring, simpul);
      const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .07 + i * .035; lg.gain.value = .03; l.connect(lg); lg.connect(v.gain); l.start(); simpul.push(l);
    });
    const bising = (tipe, f, q, gg, lfo, dalam) => {
      const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = derau; s.loop = true;
      fl.type = tipe; fl.frequency.value = f; fl.Q.value = q; v.gain.value = gg; s.connect(fl); fl.connect(v); v.connect(g); s.start(); simpul.push(s);
      const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = lfo; lg.gain.value = dalam; l.connect(lg); lg.connect(fl.frequency); l.start(); simpul.push(l);
    };
    if (jenis === 'angin') bising('bandpass', 420, .8, .34, .16, 220);
    if (jenis === 'uap') bising('highpass', 1500, .5, .5, .3, 700);
    if (jenis === 'dengung') { osc('sine', 100, .07, g, simpul); osc('sine', 200, .03, g, simpul); osc('triangle', 300, .008, g, simpul); }
    if (jenis === 'mesin') { osc('sine', 58, .09, g, simpul); bising('bandpass', 300, 2, .25, 2.4, 200); }
    if (jenis === 'digital') timer.push(setInterval(() => { if (!senyap) titik(r * [2, 3, 4, 5, 6][Math.floor(Math.random() * 5)], .035, .09, 'square'); }, 620));
    if (jenis === 'terang') timer.push(setInterval(() => { if (!senyap) titik(r * [2, 2.5, 3, 4, 5][Math.floor(Math.random() * 5)], .06, 1.4, 'sine'); }, 1500));
    g.gain.linearRampToValueAtTime(.9, ac.currentTime + .8);
    return () => { timer.forEach(clearInterval); g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, .15); setTimeout(() => { simpul.forEach(s => { try { s.stop(); } catch (_) {} }); g.disconnect(); }, 900); };
  }
  function titik(f, keras, lama, tipe, tunda = 0) {
    const t = ac.currentTime + tunda, o = ac.createOscillator(), v = ac.createGain(); o.type = tipe || 'triangle'; o.frequency.value = f;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(keras, t + .012); v.gain.exponentialRampToValueAtTime(.0004, t + lama);
    o.connect(v); v.connect(induk); o.start(t); o.stop(t + lama + .05);
  }
  const sapaan = r => [1, 1.25, 1.5, 2].forEach((k, i) => titik(r * 2 * k, .13, .5, 'triangle', i * .075));
  const volume = v => { induk.gain.cancelScheduledValues(ac.currentTime); induk.gain.setTargetAtTime(v, ac.currentTime, .12); };
  let kini = null;
  window.esaSuaraLobi = {
    nyala(id, karir) { siap(); if (!ac) return; ac.resume(); hidup = true; senyap = false; volume(KERAS); this.ganti(id, karir); },
    ganti(id, karir) { kini = id; if (!hidup) return; latar?.(); latar = buatLatar(id, karir); sapaan(akar(id)); },
    nada() { if (hidup) { const r = akar(kini); titik(r * 2, .14, .18, 'sine'); titik(r * 4, .12, .3, 'triangle', .09); } },
    jeda(ya) { if (!ac || !hidup || ya === senyap) return; senyap = ya; volume(ya ? 0 : KERAS); if (ya) setTimeout(() => { if (senyap) ac.suspend(); }, 600); else ac.resume(); },
    mati() { hidup = false; latar?.(); latar = null; if (ac) { volume(0); setTimeout(() => { if (!hidup) ac.suspend(); }, 900); } },
    get status() { return { hidup, senyap, keadaan: ac ? ac.state : 'belum', id: kini, akar: akar(kini) }; },
  };
})();
