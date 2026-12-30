/* İspan və alman dilləri: oxunuş (azərbaycan hərfləri ilə), xüsusi hərflər, sözün formalarını tanıma.
   Əlavə sözlər və qaydasız formalar: content/ispan.js, content/alman.js */
(function () {
  'use strict';
  const D = window.D, W = D.latinic = { X: { es: {}, de: {} }, forms: { es: {}, de: {} } };
  const low = s => String(s || '').toLowerCase().normalize('NFC');
  const words = (t, f) => low(t).replace(/[.,!?¿¡:;«»"“”„()…–—]/g, ' ').split(/\s+/).filter(Boolean).map(f).join(' ');

  // ---------- ispan dili ----------
  const AC = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }, MARK = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }, plain = c => AC[c] || (c === 'ü' ? 'u' : c);
  const CLIT = new Set(['el', 'la', 'los', 'las', 'un', 'de', 'del', 'a', 'al', 'en', 'y', 'e', 'o', 'que', 'con', 'sin', 'por', 'me', 'te', 'se', 'le', 'nos', 'os', 'les', 'mi', 'tu', 'su', 'es']);
  W.es = w => {
    if (W.X.es[w]) return W.X.es[w]; const c = [...w], V = x => x && 'aeiouáéíóúü'.includes(x), nuc = []; // hecaların saitləri
    c.forEach((x, i) => { const p = c[i - 1]; if (x === 'y' && i === c.length - 1 && i) return; if (!V(x)) return; if (/[ui]/.test(x) && ((x === 'u' && (p === 'q' || p === 'g') && /[eiéí]/.test(c[i + 1] || '')) || (V(c[i + 1]) || (V(p) && !/[íú]/.test(p))))) { if (!(/[ui]/.test(p || '') && p !== x && !(p === 'u' && 'gq'.includes(c[i - 2])))) return; } if (/[ui]/.test(p || '') && nuc[nuc.length - 1] === i - 1) nuc.pop(); nuc.push(i); });
    let st = c.findIndex(x => x in AC); if (st < 0) st = nuc.length < 2 ? nuc[0] : nuc[nuc.length - (/[aeiouns]$/.test(w) ? 2 : 1)];
    let o = ''; for (let i = 0; i < c.length; i++) {
      const x = c[i], n = c[i + 1], ei = /[eiéí]/.test(n || ''); let r;
      if (V(x)) { r = plain(x); if (x === 'u' && ei && 'gq'.includes(c[i - 1])) continue; if (i === st && nuc.length > 1) r = MARK[r]; else if (x === 'u' && V(n) && i !== st) r = 'u'; o += r; continue; }
      if (x === 'c' && n === 'h') { o += 'ç'; i++; } else if (x === 'l' && n === 'l') { o += 'y'; i++; } else if (x === 'r' && n === 'r') { o += 'rr'; i++; }
      else if (x === 'c') o += ei ? 's' : 'k'; else if (x === 'g') o += ei ? 'x' : 'q'; else if (x === 'q') o += 'k'; else if (x === 'z') o += 's'; else if (x === 'j') o += 'x'; else if (x === 'ñ') o += 'ny'; else if (x === 'v') o += 'b'; else if (x === 'h') continue; else if (x === 'x') o += 'ks'; else if (x === 'w') o += 'u'; else if (x === 'y') o += V(n) ? 'y' : 'i'; else o += x;
    }
    return o;
  };

  // ---------- alman dili ----------
  W.de = w => {
    if (W.X.de[w]) return W.X.de[w]; let s = w, o = '', i = 0; const V = x => !!x && 'aeiouäöüy'.includes(x), end = /[bdg]$/.test(s) && !/ng$/.test(s);
    const R = [['tion', 'tsyon'], ['tsch', 'ç'], ['sch', 'ş'], ['chs', 'ks'], ['ck', 'k'], ['ph', 'f'], ['th', 't'], ['tz', 'ts'], ['qu', 'kv'], ['ss', 's'], ['ß', 's'], ['dt', 't'], ['äu', 'oy'], ['eu', 'oy'], ['ei', 'ay'], ['ai', 'ay'], ['ie', 'i'], ['aa', 'a'], ['ee', 'e'], ['oo', 'o']];
    while (i < s.length) {
      const c = s[i], n = s[i + 1], p = s[i - 1], rest = s.slice(i);
      if (rest === 'ig') { o += 'ixʹ'; break; } if (rest === 'er' && i && !V(p)) { o += 'a'; break; }
      if (rest.startsWith('ch') && !/^chs(?!t)/.test(rest)) { o += i === 0 ? 'k' : /[aou]/.test(p) && !/[eä]u$/.test(s.slice(0, i)) ? 'x' : 'xʹ'; i += 2; continue; }
      if (i === 0 && /^s[tp]/.test(rest)) { o += 'ş'; i++; continue; }
      const h = R.find(([a]) => rest.startsWith(a) && !(a === 'chs' && rest[3] === 't')); if (h) { o += h[1]; i += h[0].length; continue; }
      if (c === 'h' && i && V(p) && !V(n)) { i++; continue; } if (c === 'h' && i && V(p) && /^h(e|en|t|st)$/.test(rest)) { i++; continue; }
      if (c === n && !V(c)) { i++; continue; }
      if (i === s.length - 1 && end) { o += { b: 'p', d: 't', g: 'k' }[c]; i++; continue; }
      if (/[bdg]/.test(c) && /^.(st|t|s)$/.test(rest)) { o += { b: 'p', d: 't', g: 'k' }[c]; i++; continue; }
      o += { ä: 'e', c: 'k', g: 'q', j: 'y', v: 'f', w: 'v', x: 'ks', y: 'ü', z: 'ts' }[c] || (c === 's' && V(n) && (i === 0 || V(p) || 'nlr'.includes(p)) ? 'z' : c); i++;
    }
    return o;
  };
  D.readers = { ...(D.readers || {}), es: t => words(t, W.es), de: t => words(t, x => x.split('-').map(W.de).join('-')) };
  D.kbRows = { ...(D.kbRows || {}), es: ['áéíóúüñ¿¡'], de: ['äöüß'] };

  // ---------- söz formaları ----------
  W.setX = (c, s) => s.trim().split(/\s*\|\s*/).forEach(p => { const [a, b] = p.trim().split(' '); W.X[c][a] = b.replace(/_/g, ' '); });
  W.setForms = (c, s) => s.split('\n').forEach(l => { const [a, b] = l.split(':'); if (b) b.trim().split(/\s+/).forEach(f => { W.forms[c][f] = a.trim(); }); });
  const END = { es: /(?:amos|áis|emos|éis|imos|ando|iendo|arse|erse|irse|ar|er|ir|as|es|is|ís|os|an|en|a|e|o|s)$/, de: /(?:innen|enen|test|end|est|ern|em|en|er|es|et|te|st|e|n|s|t)$/ };
  const stem = (c, w) => { const x = w.replace(END[c], ''); return x.length > 2 ? x : w; };
  const cache = {};
  const finder = c => (word, hit, keys) => {
    const w = low(word).replace(/[.,!?¿¡:;«»"“”„()…]/g, '').trim(); if (!w) return null; const f = W.forms[c][w], d = hit(w) || (f && hit(f)); if (d) return d;
    const id = keys.length + keys[0] + keys[keys.length - 1]; let m = cache[c]; if (!m || m.id !== id) { m = cache[c] = { id, map: new Map() }; keys.forEach(k => { if (!k.includes(' ')) { const s = stem(c, k); if (!m.map.has(s)) m.map.set(s, k); } }); }
    const k = m.map.get(stem(c, w)); return k ? hit(k) : null;
  };
  D.finders = { ...(D.finders || {}), es: finder('es'), de: finder('de') };
})();
