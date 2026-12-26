/* Səs: koreyaca oxuma, dərsin öz səs yazıları, mikrofonla tələffüz, düzgün/səhv siqnalı */
(function () {
  'use strict';
  const D = window.D, A = D.audio = { clips: {} };
  let voices = [], warned = false, playing = null;
  const synth = window.speechSynthesis;
  const load = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { load(); synth.addEventListener && synth.addEventListener('voiceschanged', load); }
  const voiceFor = lang => { const p = lang.slice(0, 2), v = voices.filter(x => x.lang.replace('_', '-').toLowerCase().startsWith(p)); return v.find(x => /natural|premium|enhanced|google|yuna|sun-?hi|heami/i.test(x.name)) || v[0]; };
  A.hasVoice = lang => !!voiceFor(lang || D.course().tts);
  A.stop = () => { if (synth) synth.cancel(); if (playing) { playing.pause(); playing = null; } };
  // Promise qaytarır: səs bitəndə həll olunur
  A.say = (text, o = {}) => new Promise(res => {
    A.stop(); if (!text) return res();
    const clip = o.clip || A.clips[text], rate = o.rate || D.settings.rate;
    if (clip) { playing = new Audio(clip); playing.playbackRate = o.rate && o.rate < .7 ? .7 : 1; playing.onended = playing.onerror = () => res(); playing.play().catch(() => res()); return; }
    const lang = o.lang || D.course().tts;
    if (!synth) return res();
    const u = new SpeechSynthesisUtterance(text.replace(/[~()]/g, ' ')), v = voiceFor(lang);
    u.lang = lang; u.rate = rate; if (v) u.voice = v;
    else if (voices.length && !warned) { warned = true; D.toast(D.t('Cihazınızda koreya səsi yoxdur. Ayarlar → Dil → Mətni səsləndirmə bölməsindən koreya dilini yükləyin.')); }
    let done = false; const end = () => { if (!done) { done = true; res(); } };
    u.onend = u.onerror = end; setTimeout(end, 1500 + text.length * 450 / rate);
    synth.speak(u);
  });
  D.acts.say = (b, e) => { e.stopPropagation(); A.say(b.dataset.text, { rate: b.dataset.slow ? .5 : 0, lang: b.dataset.lang }); };
  D.sayBtn = (text, o = {}) => `<button type="button" class="iconbtn ${o.sm ? 'sm' : ''}" data-act="say" data-text="${D.esc(text)}" ${o.slow ? 'data-slow="1"' : ''} aria-label="${o.slow ? D.t('Yavaş dinlə') : D.t('Dinlə')}: ${D.esc(text)}">${D.icon(o.slow ? 'slow' : 'sound')}</button>`;

  // Qısa siqnallar
  let ctx;
  A.beep = ok => {
    if (!D.settings.sfx) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
      (ok ? [[660, 0], [880, .09]] : [[220, 0], [180, .12]]).forEach(([f, t]) => { const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + t; o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.16, n + .015); g.gain.exponentialRampToValueAtTime(.0001, n + .2); o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + .22); });
    } catch (e) {}
  };

  // Mikrofonla danışıq (Chrome, Edge, Safari; internet lazımdır)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  A.canListen = () => !!SR && navigator.onLine;
  A.listen = lang => new Promise((ok, no) => {
    if (!SR) return no(new Error('unsupported'));
    A.stop(); const r = new SR(); let got = false; r.lang = lang || D.course().tts; r.maxAlternatives = 4; r.interimResults = false;
    r.onresult = e => { got = true; ok([...e.results[0]].map(x => x.transcript)); };
    r.onerror = e => no(new Error(e.error)); r.onend = () => { if (!got) no(new Error('no-speech')); }; r.start();
  });
  const norm = s => s.replace(/[\s.,?!~]/g, '');
  A.similar = (heard, want) => { // 0..1, jamo səviyyəsində
    const j = s => [...norm(s)].flatMap(c => D.hangul.is(c) ? D.hangul.split(c).filter(Boolean) : [c.toLowerCase()]);
    const a = j(heard), b = j(want); if (!b.length) return 0;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let k = 1; k <= b.length; k++) q[k] = Math.min(p[k] + 1, q[k - 1] + 1, p[k - 1] + (a[i - 1] !== b[k - 1])); p = q; }
    return Math.max(0, 1 - p[b.length] / Math.max(a.length, b.length));
  };

  // Səs yazma (müəllim/admin üçün) → data URL
  let rec = null;
  A.recording = () => !!rec;
  A.record = async () => {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = [];
    const mr = new MediaRecorder(st, { audioBitsPerSecond: 24000 }); rec = mr;
    return new Promise(res => {
      mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { rec = null; st.getTracks().forEach(t => t.stop()); const f = new FileReader(); f.onload = () => res(f.result); f.readAsDataURL(new Blob(ch, { type: mr.mimeType })); };
      mr.start(); setTimeout(() => mr.state === 'recording' && mr.stop(), 8000);
    });
  };
  A.stopRecord = () => { if (rec && rec.state === 'recording') rec.stop(); };
})();
