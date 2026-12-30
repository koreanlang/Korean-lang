/* Ərəb, fars, ivrit və çin dilləri: yazıdan oxunuş çıxmır, ona görə hər söz lüğətdən götürülür.
   Sözlər: content/ereb.js, content/fars.js, content/ivrit.js, content/cin.js */
(function () {
  'use strict';
  const D = window.D, S = D.serq = { W: { ar: {}, fa: {}, he: {}, zh: {} }, P: { ar: {}, fa: {}, he: {}, zh: {} } };
  const HAN = /[\u3400-\u9fff]/, RTL = /[\u0590-\u06ff]/;
  S.is = c => !!S.W[c || D.settings.course];
  S.has = s => S.is() && (HAN.test(s) || RTL.test(s));
  // Latın cümləsinin içindəki ərəb/ivrit hissəsi: boşluq və rəqəm düzgün tərəfdə qalsın
  S.iso = s => String(s || '').replace(/(?:…\s*)?[\u0590-\u06ff][\u0590-\u06ff\u200c\s…!?.,]*/g, m => { const e = m.match(/\s*$/)[0]; return '\u2067' + m.slice(0, m.length - e.length) + '\u2069' + e; });
  // Durğu işarələrini at (geniş aralıq U+200C sözün içindədir, qalır)
  const clean = w => String(w || '').normalize('NFC').replace(/[.,!?¿¡:;"“”„«»()…؟،؛۔。，、！？：；《》]/g, '').trim();
  const split = t => String(t || '').normalize('NFC').replace(/([.,!?:;"“”«»()…؟،؛۔。，、！？：；])/g, ' $1 ').split(/[\s\u00a0]+/).filter(Boolean);

  S.learn = (c, s) => {
    const ex = [];
    s.trim().split('\n').forEach(l => { const [a, ...t] = l.split(' | '), i = a.indexOf(' '); if (i < 0) return; const w = a.slice(0, i).normalize('NFC'), r = a.slice(i + 1).trim(); S.W[c][w] = r; if (t.length) ex.push(`${w} | ${t.join(' | ')}`); });
    D.extra = { ...(D.extra || {}), [c]: ((D.extra || {})[c] || '') + '\n' + ex.join('\n') };
  };
  S.pairs = (c, s) => s.trim().split('\n').forEach(l => { const [a, b] = l.split('='); if (b) S.P[c][a.trim().normalize('NFC')] = b.trim(); });

  // Çin sözü lüğətdə yoxdursa, onu tanış hissələrə böl: 小猫 → 小 + 猫
  const cut = (c, w) => { const o = []; for (let i = 0; i < w.length;) { let n = Math.min(4, w.length - i); while (n > 1 && !S.W[c][w.substr(i, n)]) n--; o.push(w.substr(i, n)); i += n; } return o; };
  // Ərəb sözünün yapışan hissələri: و، ف، ب، ك، ل، الـ əvvəldə; ـا، ـي، ـك، ـه، ـها، ـنا، ـكم، ـهم sonda. Lüğətdə yoxdursa, oxunuş kökdən düzəlir
  const SUN = [['th', 'th'], ['dh', 'dh'], ['ş', 'ş'], ['ṣ', 'ṣ'], ['ḍ', 'ḍ'], ['ṭ', 'ṭ'], ['ẓ', 'ẓ'], ['t', 't'], ['d', 'd'], ['r', 'r'], ['z', 'z'], ['s', 's'], ['l', 'l'], ['n', 'n']];
  const sun = r => { const h = SUN.find(([a]) => r.startsWith(a)); return h ? h[1] : 'l'; };
  const SUF = { ي: 'ī', ك: 'uka', ه: 'uhu', ها: 'uhā', نا: 'unā', كم: 'ukum', هم: 'uhum', ا: 'an' };
  S.ar = w => { // → [kök, oxunuş] və ya null
    const W = S.W.ar; if (W[w]) return [w, W[w]]; let m;
    if ((m = w.match(/^([وف])(.{2,})$/))) { const r = S.ar(m[2]); if (r) return [r[0], (m[1] === 'و' ? 'wa' : 'fa') + (/^ال/.test(m[2]) ? r[1].slice(1) : '-' + r[1])]; }
    if ((m = w.match(/^(ال|بال|كال|لل)(.{2,})$/))) { const r = W[m[2]] ? [m[2], W[m[2]]] : null; if (r) { const v = { ال: 'a', بال: 'bi-', كال: 'ka-', لل: 'li-' }[m[1]]; return [r[0], v + sun(r[1]) + '-' + r[1]]; } }
    if ((m = w.match(/^([بل])(.{2,})$/)) && W[m[2]]) return [m[2], (m[1] === 'ب' ? 'bi-' : 'li-') + W[m[2]]];
    for (const x of ['كم', 'هم', 'ها', 'نا', 'ي', 'ك', 'ه', 'ا']) if (w.endsWith(x) && w.length > x.length + 1) { const b = w.slice(0, -x.length), t = b.endsWith('ت') ? b.slice(0, -1) + 'ة' : '', k = t && W[t] ? t : W[b] && !(x === 'ا' && b.endsWith('ة')) ? b : ''; if (k) return [k, W[k] + (k === t ? 't' : '') + (k !== t && /[āīūaiu]$/.test(W[k]) ? SUF[x].replace(/^u/, '') : SUF[x])].map((z, i) => i ? z.replace(/[aiu]ī$/, 'ī') : z); }
    return null;
  };
  // Fars sözü: fel şəxslənir (می‌روم، نرفته‌ام، بخوانند), isim ها، ـم، ـت، ـش، ـمان، ـی، تر alır. Kök lüğətdədirsə, oxunuş özü düzəlir
  // S.V: feli kök → [oxunuş, məsdər, keçmiş zamandır?]
  S.V = {};
  S.verbs = s => s.trim().split('\n').forEach(l => { const [inf, past, pr, now, nr] = l.split(' '); S.V[past] = [pr, inf, 1]; if (now) S.V[now] = [nr, inf, 0]; });
  const END = { م: 'am', ی: 'i', یم: 'im', ید: 'id', ند: 'and' }, PER = { ام: 'am', ای: 'i', ایم: 'im', اید: 'id', اند: 'and' };
  const NOM = [['هایمان', 'hâyemân'], ['هایشان', 'hâyeşân'], ['هایم', 'hâyam'], ['های', 'hâ-ye'], ['هایی', 'hâyi'], ['ها', 'hâ'], ['ترین', 'tarin'], ['تر', 'tar'], ['مان', 'emân'], ['تان', 'etân'], ['شان', 'eşân'], ['ام', 'am'], ['ات', 'at'], ['اش', 'aş'], ['ای', 'i'], ['یم', 'yam'], ['یی', 'yi'], ['م', 'am'], ['ت', 'at'], ['ش', 'aş'], ['ی', 'i']];
  S.fa = w => { // → [kök, oxunuş] və ya null
    const W = S.W.fa; if (W[w]) return [w, W[w]]; let m, r;
    if ((m = w.match(/^(ن?)(می)\u200c(.+)$/)) && (r = stem(m[3], 0))) return [r[0], (m[1] ? 'nemi' : 'mi') + r[1]];
    if ((m = w.match(/^(ن?)(.+)ه(?:\u200c(ام|ای|ایم|اید|اند))?$/)) && S.V[m[2]] && S.V[m[2]][2]) return [S.V[m[2]][1], (m[1] ? 'na' : '') + S.V[m[2]][0] + 'e' + (m[3] ? '-' + PER[m[3]] : '')];
    if ((r = stem(w, 1))) return r;
    if ((m = w.match(/^([بن])(.+)$/)) && (r = stem(m[2], m[1] === 'ن' ? 2 : 3))) return [r[0], (m[1] === 'ب' ? 'be' : 'na') + r[1]];
    for (const [x, y] of NOM) if (w.endsWith(x) && w.length > x.length + 1) { const b = w.slice(0, -x.length).replace(/\u200c$/, ''); if (W[b]) return [b, W[b] + (/[eaiouâ]$/.test(W[b]) && /^e/.test(y) ? y.slice(1) : /[ei]$/.test(W[b]) && /^[ai]/.test(y) ? '-' + y : y)]; }
    return null;
  };
  // q: 0 – می ilə (hər iki kök), 1 – yalnız keçmiş, 2 – ن ilə, 3 – ب ilə (yalnız indiki kök)
  const stem = (w, q) => {
    for (const x of ['', 'یم', 'ید', 'ند', 'م', 'ی', 'د']) {
      if (x && !w.endsWith(x)) continue; const v = S.V[x ? w.slice(0, -x.length) : w]; if (!v) continue;
      if (v[2] ? q === 3 || x === 'د' : q === 1 || !x && !(q > 1)) continue;
      return [v[1], v[0] + (x === 'د' ? 'ad' : END[x] || '')];
    }
    return null;
  };
  const one = (c, w) => S.W[c][w] || (S[c] && (S[c](w) || [])[1]) || (c === 'zh' && w.length > 1 ? cut(c, w).map(x => S.W[c][x] || '').join(' ') : '');
  const read = c => t => {
    const ws = split(t), o = [];
    for (let i = 0; i < ws.length; i++) {
      if (!clean(ws[i])) continue;
      let p = ws[i + 1] && S.P[c][ws[i] + ' ' + ws[i + 1]];
      if (p) { // zəncir: اسم دوست من → hər iki bağ görünsün
        const nx = ws[i + 2] && S.P[c][ws[i + 1] + ' ' + ws[i + 2]];
        if (nx) { o.push(p.slice(0, p.lastIndexOf(' '))); continue; }
        o.push(p); i++; continue;
      }
      o.push(one(c, ws[i]) || (S.has(ws[i]) ? '' : ws[i]));
    }
    return o.filter(Boolean).join(' ');
  };
  const finder = c => (word, hit) => {
    const w = clean(word); if (!w) return null; const d = hit(w) || hit(w + '؟') || hit(w + '？'); if (d) return d;
    if (S[c]) { const r = S[c](w), k = r && (hit(r[0]) || hit(r[0] + '؟')); if (k) return k; }
    if (c === 'zh' && w.length > 1) for (const x of cut(c, w)) { const r = hit(x); if (r) return r; }
    return null;
  };
  const all = f => Object.fromEntries(Object.keys(S.W).map(c => [c, f(c)]));
  D.readers = { ...(D.readers || {}), ...all(read) };
  D.finders = { ...(D.finders || {}), ...all(finder) };
  // Çin dilində düymə yoxdur: ieroqlif və ya pinyin yazmaq olar
  D.kbRows = { ...(D.kbRows || {}), zh: [], ar: ['ضصثقفغعهخحجد', 'شسيبلاتنمكط', 'ئءؤرىةوزظذ', 'أإآ'], fa: ['ضصثقفغعهخحجچ', 'شسیبلاتنمکگ', 'ظطزرذدپوئآژ'], he: ['קראטוןםפ', 'שדגכעיחלךף', 'זסבהנמצתץ'] };

  // Yazılı cavab: eyni yazılış → "ok"; işarəsiz və ya oxunuşla yazılıbsa da düzdür
  const flat = s => clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u065f\u0670\u200c\s'’‘׳`ʿʾ-]/g, '').replace(/ى|ي/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه');
  const lat = s => flat(s).replace(/ı/g, 'i').replace(/ə/g, 'a').replace(/kh/g, 'x').replace(/sh/g, 's').replace(/ch|j/g, 'c');
  S.check = (a, b) => {
    const n = s => clean(s).replace(/\s/g, ''); if (n(a) === n(b)) return 'ok'; if (flat(a) === flat(b)) return 'vurğu';
    if (S.has(a)) return ''; const r = D.latin(b), f = D.settings.course === 'zh' ? flat : lat; return r && f(a) === f(r) ? 'ok' : '';
  };
})();
