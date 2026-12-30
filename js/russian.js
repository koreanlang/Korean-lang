/* Rus dili: oxunuş (azərbaycan hərfləri ilə, vurğu işarəli), kiril klaviaturası, sözün formalarını tanıma.
   Sözlərin vurğusu, formaları və əlavə sözlər: content/rus.js */
(function () {
  'use strict';
  const D = window.D, R = D.russian = {}, VOW = 'аеёиоуыэюя';
  const low = s => String(s || '').toLowerCase().normalize('NFC');

  // ---------- vurğu: "водА" → вода, 3-cü hərf ----------
  R.stress = {}; R.setStress = s => s.split(/\s+/).filter(Boolean).forEach(w => { const i = [...w].findIndex(c => c !== c.toLowerCase()); R.stress[w.toLowerCase()] = i; });
  // Qaydaya sığmayan sözlər
  const X = { что: 'şto', чтобы: 'ştóbı', чувствовать: 'çústvavatʹ', чувствуете: 'çústvuyiti', конечно: 'kanéşna', его: 'yivó', него: 'nivó', кого: 'kavó', ничего: 'niçivó', сегодня: 'sivódnya', здравствуйте: 'zdrástvuyte', пожалуйста: 'pajálsta', счёт: 'şşot', сейчас: 'siyçás', алло: 'aló' };
  const CLIT = new Set(['не', 'на', 'из', 'по', 'без', 'за', 'до', 'от', 'с', 'в', 'к', 'о', 'об']);
  const C = { б: 'b', в: 'v', г: 'q', д: 'd', ж: 'j', з: 'z', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', п: 'p', р: 'r', с: 's', т: 't', ф: 'f', х: 'x', ц: 'ts', ч: 'ç', ш: 'ş', щ: 'şş' };
  const DEAF = { б: 'p', в: 'f', г: 'k', д: 't', ж: 'ş', з: 's' }, SURD = 'пктсшщчцфх', ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', ı: 'ı́' };
  R.word = (w, next) => {
    w = low(w); if (X[w]) return X[w]; if (w === 'в') return next && SURD.includes(next) ? 'f' : 'v';
    const vs = [...w].map((c, i) => VOW.includes(c) ? i : -1).filter(i => i >= 0);
    let st = w.includes('ё') ? w.indexOf('ё') : w in R.stress ? R.stress[w] : vs.length === 1 && !CLIT.has(w) ? vs[0] : -1; const known = st >= 0 || CLIT.has(w), mark = vs.length > 1;
    let s = w, o = ''; const ogo = /.{3,}[ое]го$/.test(w) && !/^(не)?много$|^дорого$/.test(w);
    for (let i = 0; i < s.length; i++) {
      const c = s[i], p = s[i - 1], n = s[i + 1];
      if (/^ть?ся$/.test(s.slice(i))) { o += 'tsa'; break; }
      if (c === 'с' && n === 'ч') { o += 'şş'; i++; continue; }
      if (c === 'т' && s.slice(i - 1, i + 2) === 'стн') continue;
      if (c === 'ъ') continue; if (c === 'ь') { if (!n || !VOW.includes(n)) o += /[жшчщ]/.test(p) ? '' : 'ʹ'; continue; }
      if (c in C) { if (ogo && c === 'г' && i === s.length - 2) { o += 'v'; continue; } const z = s.slice(i + 1).replace(/^ь/, ''); o += DEAF[c] && (/^[бвгджз]?ь?$/.test(z) || SURD.includes(z[0])) ? DEAF[c] : C[c]; continue; }
      if (!VOW.includes(c)) { o += c; continue; }
      const on = i === st, pre = st >= 0 ? i < st : true, hard = p && 'жшц'.includes(p), iot = !p || VOW.includes(p) || 'ьъ'.includes(p); let v;
      if (c === 'а') v = 'a'; else if (c === 'о') v = on || !known ? 'o' : 'a'; else if (c === 'у') v = 'u'; else if (c === 'ы') v = 'ı'; else if (c === 'э') v = 'e'; else if (c === 'и') v = hard ? 'ı' : 'i';
      else if (c === 'ё') v = 'o'; else if (c === 'ю') v = 'u'; else if (c === 'е') v = on || !known || !pre ? 'e' : hard ? 'ı' : 'i'; else v = on || !known || !pre ? 'a' : 'i';
      if ('еёюя'.includes(c)) { if (iot) o += 'y'; else if ((c === 'я' || c === 'ю') && !'чщжшц'.includes(p) || (c === 'ё' && !'чщжшц'.includes(p))) o += v === 'i' ? '' : 'y'; }
      o += on && mark ? ACUTE[v] : v;
    }
    return o;
  };
  R.read = text => { const ws = low(text).replace(/[.,!?:;«»"()…—–]/g, ' ').split(/\s+/).filter(Boolean); return ws.map((w, i) => w in R.stress ? R.word(w) : w.split('-').map(x => R.word(x, (ws[i + 1] || '')[0])).join('-')).join(' '); };
  D.readers = { ...(D.readers || {}), ru: R.read };

  // ---------- söz formaları: читаю → читать, книгу → книга ----------
  R.forms = {}; R.setForms = s => s.split('\n').forEach(l => { const [a, b] = l.split(':'); if (b) b.trim().split(/\s+/).forEach(f => { R.forms[f] = a.trim(); }); });
  const END = /(?:аешь|яешь|аете|яете|ает|яет|аем|яем|аю|яю|яла|яли|ела|ели|ял|ел|иями|ями|ами|ешь|ишь|ете|ите|ают|яют|ить|ать|ять|еть|ого|его|ому|ему|ыми|ими|ала|али|ила|или|ую|юю|ая|яя|ое|ее|ые|ие|ый|ий|ой|ей|ом|ем|ём|ам|ям|ах|ях|ов|ев|ет|ит|ат|ят|ут|ют|им|ым|ых|их|ии|ию|ия|ал|ил|ы|и|а|я|о|е|у|ю|ь)$/;
  const stem = w => { let x = w.replace(/^(.+(?:ть|ет|ит|ют|ят))ся$/, '$1').replace(END, ''); return x.length > 2 ? x : w; };
  let sk = '', sm = null;
  R.lookup = (word, hit, keys) => {
    const c = low(word).replace(/[.,!?:;«»"()…—]/g, '').trim(); if (!c) return null; const d = hit(c) || (R.forms[c] && hit(R.forms[c])); if (d) return d;
    const id = keys.length + keys[0] + keys[keys.length - 1]; if (id !== sk) { sk = id; sm = new Map(); keys.forEach(k => { if (!k.includes(' ')) { const s = stem(k); if (!sm.has(s)) sm.set(s, k); } }); }
    const k = sm.get(stem(c)); return k ? hit(k) : null;
  };
  D.finders = { ...(D.finders || {}), ru: R.lookup };
  D.kbRows = { ...(D.kbRows || {}), ru: ['йцукенгшщзхъ', 'фывапролджэ', 'ёячсмитьбю'] };
})();
