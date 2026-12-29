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
  // Hazır koreya səsləri: ses/ qovluğu. ses/siyahi.js yazılı mətnlərin siyahısını verir.
  const key = s => s.replace(/[.,!~"“”'‘’()。、！「」『』]/g, ' ').replace(/？/g, '?').replace(/\s+/g, ' ').replace(/ \?/g, '?').trim();
  const name = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  let pack = null; A.setPack = l => { pack = new Set(l.split(' ')); };
  A.packed = (text, c = 'ko') => { if (!pack) return ''; const k = (c === 'ko' ? '' : c + ':') + key(text), f = [name(k), name(k.replace(/\?/g, ''))].find(x => pack.has(x)); return f ? `ses/${f}.mp3` : ''; };
  { const s = document.createElement('script'); s.src = 'ses/siyahi.js'; document.head.appendChild(s); }
  let turn = 0, keep = null;
  A.stop = () => { turn++; if (synth && (synth.speaking || synth.pending)) synth.cancel(); if (playing) { playing.pause(); playing = null; } };
  // Fayldan oxu; alınmasa false qaytarır
  const file = (src, rate, me) => new Promise(res => { const p = playing = new Audio(src); p.preservesPitch = true; p.playbackRate = Math.min(1.6, Math.max(.5, rate)); p.onended = () => res(true); p.onpause = () => { if (me !== turn) res(true); }; p.onerror = () => res(me !== turn); p.play().catch(() => res(me !== turn)); });
  // Cihazın öz səsi
  const device = (text, lang, rate, me, busy) => new Promise(res => {
    if (!synth) { D.toast(D.t('Bu brauzer mətni səsləndirə bilmir. Saytı Chrome, Edge və ya Safari ilə açın.')); return res(); }
    let done = false, began = false; const end = () => { if (!done) { done = true; res(); } };
    const go = () => {
      if (me !== turn) return end(); if (!voices.length) load();
      const u = keep = new SpeechSynthesisUtterance(/^(ja|zh)/.test(lang) ? text.replace(/[\s~()〜]+/g, '') : text.replace(/[~()]/g, ' ')), v = voiceFor(lang); u.lang = lang; u.rate = rate; if (v) u.voice = v;
      if (!v && voices.length && !warned) { warned = true; D.toast(D.t('Cihazınızda koreya səsi yoxdur. Ayarlar → Dil → Mətni səsləndirmə bölməsindən koreya dilini yükləyin.')); }
      u.onstart = () => { began = true; }; u.onend = u.onerror = end; synth.resume(); synth.speak(u);
      setTimeout(() => { if (!began && !done && me === turn) { synth.cancel(); synth.resume(); synth.speak(u); } }, 1500);
    };
    // Köhnə səs dayandırılandan dərhal sonra danışanda brauzer səsi udur: bir az gözlə
    if (busy) setTimeout(go, 90); else go(); setTimeout(end, 3000 + text.length * 450 / rate);
  });
  // Promise qaytarır: səs bitəndə həll olunur. Sıra: müəllimin yazısı → hazır səs → cihazın səsi
  A.say = async (text, o = {}) => {
    const busy = synth && (synth.speaking || synth.pending); A.stop(); if (!text) return; const me = turn, rate = o.rate || D.settings.rate, lang = o.lang || D.course().tts, clip = o.clip || A.clips[text];
    if (clip && await file(clip, o.rate && o.rate < .7 ? .7 : 1, me)) return;
    const f = A.packed(text, lang.slice(0, 2)); if (f && await file(f, rate / .85, me)) return;
    if (me === turn) await device(text, lang, rate, me, busy);
  };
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
  const norm = s => s.replace(/[\s.,?!~。，、！？：؟،؛\u200c]/g, '');
  A.similar = (heard, want) => { // 0..1, jamo səviyyəsində
    if (D.settings.course === 'ja') { heard = D.ja.flat(heard); want = D.ja.flat(want); }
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
