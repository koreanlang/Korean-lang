/* Hərəkətli fon: hər rəngin öz fonu var, istifadəçi ayarlardan dəyişə bilər */
(function () {
  'use strict';
  const D = window.D, R = Math.random, TAU = Math.PI * 2;
  D.FX = { auto: ['🎨', 'Rəngə uyğun'], bubbles: ['🫧', 'Baloncuklar'], snow: ['❄️', 'Qar dənəcikləri'], leaves: ['🍃', 'Yarpaqlar'], coffee: ['☕', 'Kofe köpükləri'], rays: ['✨', 'Kiçik şüalar'], paper: ['📓', 'Cizgili dəftər'], none: ['🚫', 'Fonsuz'] };
  const OF = { sakura: 'bubbles', night: 'snow', mint: 'leaves', persimmon: 'coffee', lilac: 'rays', plum: 'rays', notebook: 'paper', custom: 'bubbles' };
  D.fxNow = () => D.settings.fx && D.settings.fx !== 'auto' && D.FX[D.settings.fx] ? D.settings.fx : OF[D.settings.theme] || 'bubbles';
  const c = document.getElementById('dust'); if (!c) return; const x = c.getContext('2d');
  let kind = '', ps = [], w = 0, h = 0, last = 0, C = {};
  const rgb = v => { const s = getComputedStyle(document.documentElement).getPropertyValue(v).trim(); return /^#[0-9a-f]{6}$/i.test(s) ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)).join(',') : '200,120,150'; };
  // Hər növ: hissəciyin yaradılması və çəkilməsi
  const K = {
    bubbles: { n: 34, make: () => ({ r: 4 + R() * R() * 24, v: -(.25 + R() * .55), sw: .3 + R() * .5 }), draw(p) { x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fillStyle = `rgba(${C.a},.15)`; x.fill(); x.lineWidth = 1.3; x.strokeStyle = `rgba(${C.a},.6)`; x.stroke(); x.beginPath(); x.arc(p.x - p.r * .35, p.y - p.r * .35, Math.max(1, p.r * .2), 0, TAU); x.fillStyle = 'rgba(255,255,255,.85)'; x.fill(); } },
    coffee: { n: 46, make: () => ({ r: 3 + R() * R() * 17, v: -(.12 + R() * .3), sw: .15 + R() * .35, t: R() }), draw(p) { x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fillStyle = p.t < .5 ? 'rgba(171,112,66,.26)' : 'rgba(255,244,224,.6)'; x.fill(); x.lineWidth = 1.2; x.strokeStyle = 'rgba(122,70,34,.38)'; x.stroke(); x.beginPath(); x.arc(p.x, p.y, p.r * .66, Math.PI * 1.05, Math.PI * 1.45); x.strokeStyle = 'rgba(255,255,255,.8)'; x.stroke(); } },
    snow: { n: 70, make: () => ({ r: R() < .3 ? 5 + R() * 5 : 1.2 + R() * 1.8, v: .3 + R() * .7, sw: .3 + R() * .5, s: (R() - .5) * .02 }), draw(p) { const a = C.dark ? '225,238,255' : C.a; if (p.r < 4) { x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fillStyle = `rgba(${a},.75)`; x.fill(); return; } x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.strokeStyle = `rgba(${a},.7)`; x.lineWidth = 1.1; x.beginPath(); for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.moveTo(0, 0); x.lineTo(0, p.r); x.moveTo(-p.r * .26, p.r * .84); x.lineTo(0, p.r * .56); x.lineTo(p.r * .26, p.r * .84); } x.stroke(); x.restore(); } },
    leaves: { n: 26, make: () => ({ r: 7 + R() * 11, v: .3 + R() * .5, sw: .7 + R() * .8, s: (R() - .5) * .03, t: R() }), draw(p) { x.save(); x.translate(p.x, p.y); x.rotate(p.a + Math.sin(p.p) * .5); const r = p.r; x.beginPath(); x.moveTo(0, -r); x.quadraticCurveTo(r * .85, -r * .25, 0, r); x.quadraticCurveTo(-r * .85, -r * .25, 0, -r); x.fillStyle = p.t < .45 ? 'rgba(74,160,112,.42)' : p.t < .8 ? 'rgba(132,190,120,.45)' : 'rgba(214,170,84,.42)'; x.fill(); x.beginPath(); x.moveTo(0, -r * .7); x.lineTo(0, r * 1.25); x.strokeStyle = 'rgba(40,110,80,.45)'; x.lineWidth = 1; x.stroke(); x.restore(); } },
    rays: { n: 44, make: () => ({ r: 4 + R() * 8, v: -(.08 + R() * .22), sw: .2, t: R() }), draw(p) { const k = .5 + .5 * Math.sin(p.p * 1.6), r = p.r * (.5 + .6 * k); x.save(); x.translate(p.x, p.y); x.rotate(p.t < .3 ? .785 : 0); x.strokeStyle = `rgba(${p.t < .5 ? C.a : C.dark ? '255,236,190' : '222,170,60'},${(.35 + .6 * k).toFixed(2)})`; x.lineWidth = 1.7; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 4; i++) { x.rotate(TAU / 4); x.moveTo(0, r * .28); x.lineTo(0, i % 2 ? r : r * .7); } x.stroke(); x.restore(); } },
    paper: { n: 12, make: () => ({ r: 3 + R() * 4, v: -(.06 + R() * .12), sw: .2, t: R() }), draw(p) { x.strokeStyle = `rgba(${C.a},.35)`; x.lineWidth = 1.3; x.beginPath(); if (p.t < .5) x.arc(p.x, p.y, p.r, 0, TAU); else { x.moveTo(p.x - p.r, p.y); x.lineTo(p.x + p.r, p.y); x.moveTo(p.x, p.y - p.r); x.lineTo(p.x, p.y + p.r); } x.stroke(); }, under(n) { const s = 32, o = n * .006 % s, m = Math.max(26, w * .035); x.lineWidth = 1; x.strokeStyle = `rgba(${C.a},.26)`; x.beginPath(); for (let y = o; y < h; y += s) { x.moveTo(0, y); x.lineTo(w, y); } x.stroke(); x.strokeStyle = 'rgba(214,72,92,.5)'; x.beginPath(); x.moveTo(m, 0); x.lineTo(m, h); x.moveTo(m + 4, 0); x.lineTo(m + 4, h); x.stroke(); } }
  };
  const spawn = p => Object.assign(p, K[kind].make(), { p: R() * 6.3, a: R() * 6.3 });
  const paint = n => { x.clearRect(0, 0, w, h); if (!K[kind]) return; if (K[kind].under) K[kind].under(n); ps.forEach(K[kind].draw); };
  const fit = () => { const k = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; c.width = w * k; c.height = h * k; c.style.width = w + 'px'; c.style.height = h + 'px'; x.setTransform(k, 0, 0, k, 0, 0); };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  D.setBackdrop = () => {
    kind = D.fxNow(); C = { a: rgb('--accent'), dark: document.documentElement.hasAttribute('data-dark') };
    ps = K[kind] ? Array.from({ length: Math.round(K[kind].n * Math.min(1, Math.max(.5, w / 1200))) }, () => spawn({ x: R() * w, y: R() * h })) : []; paint(0);
  };
  const tick = n => {
    requestAnimationFrame(tick); if (document.hidden || still.matches || !K[kind] || n - last < 33) return; last = n;
    ps.forEach(p => { p.p += .025; p.a += p.s || 0; p.y += p.v * 1.5; p.x += Math.sin(p.p) * p.sw * .7; const m = 34; if (p.y < -m) { spawn(p); p.y = h + m; p.x = R() * w; } else if (p.y > h + m) { spawn(p); p.y = -m; p.x = R() * w; } if (p.x < -m) p.x = w + m; if (p.x > w + m) p.x = -m; });
    paint(n);
  };
  addEventListener('resize', () => { fit(); paint(last); }); fit(); requestAnimationFrame(tick);
})();
