/* Yapon dili: kana və kanci oxunuşu (azərbaycan hərfləri ilə), romaji klaviaturası,
   söz formalarını tanıma, kana və kanci yazılışı.
   Məlumat: content/yapon.js (kancilərin oxunuşu), content/yapon-xett.js (xətt ardıcıllığı). */
(function () {
  'use strict';
  const D = window.D, H = D.hangul, F = D.french, J = D.ja = {}, on = () => D.settings.course === 'ja';
  const KJ = '\\u3400-\\u9fff々〇', isK = s => new RegExp(`[${KJ}]`).test(s), PUN = /[_\s。、！？「」『』（）・…：:.,!?"“”()〜~]+/g;
  J.has = s => /[\u3040-\u30ff\u3400-\u9fff々]/.test(s || '');
  J.isKana = c => /^[ぁ-ゖァ-ヺ]$/.test(c || '');
  J.isKanji = c => /^[\u3400-\u9fff]$/.test(c || '');
  J.hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  J.kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

  // ---------- kancilərin oxunuşu ----------
  const R = J.R = Object.create(null), C = J.C = Object.create(null); let maxC = 1;
  // "食べます たべます" sətirləri. Dərsdəki "学生 [がくせい]" sözləri də bura özü düşür.
  const stem = (w, r) => { let a = w, b = r; while (a && b && !isK(a.slice(-1)) && a.slice(-1) === b.slice(-1)) { a = a.slice(0, -1); b = b.slice(0, -1); } if (a && b) { if (!C[a]) C[a] = b; maxC = Math.max(maxC, a.length); } };
  J.load = s => s.trim().split('\n').forEach(l => { const i = l.indexOf(' '); if (i > 0) { const w = l.slice(0, i), r = l.slice(i + 1).trim(); R[w] = r; stem(w, r.replace(/・/g, '')); } });
  J.learn = (w, r) => { w = w.replace(PUN, ''); if (w && isK(w) && !R[w]) { R[w] = r; stem(w, r.replace(/・/g, '')); } };
  // Bir söz (boşluqsuz parça) → hiraqana; "・" uzanmayan saitləri ayırır: おも・う
  const word = t => {
    if (R[t]) return R[t].includes('・') ? R[t] : R[t].replace(new RegExp(`う(?=${(t.match(new RegExp(`[${KJ}]う([ぁ-ん]*)$`)) || [0, '#'])[1]}$)`), '・う'); if (!isK(t)) return t; let o = '', i = 0;
    while (i < t.length) {
      let n = Math.min(maxC, t.length - i), hit = '';
      for (; n; n--) { const s = t.substr(i, n); if (isK(s) && (hit = C[s] || (R[s] || '').replace(/・/g, ''))) break; }
      if (hit) { o += hit; i += n; if (t[i] === 'う' && isK(t[i - 1])) o += '・'; } else o += t[i++];
    }
    return o;
  };
  const parts = s => String(s || '').match(new RegExp(`${PUN.source}|[^_\\s。、！？「」『』（）・…：:.,!?"“”()〜~]+`, 'g')) || [];
  const isP = p => p.replace(PUN, '') === '';
  J.kana = s => parts(s).map(p => isP(p) ? p : word(p).replace(/・/g, '')).join('');
  J.flat = s => J.hira(J.kana(s)).replace(PUN, '');

  // ---------- latın oxunuşu ----------
  const ROW = (c, v) => [...v].map((k, i) => [k, c + 'aiueo'[i]]);
  const T = Object.fromEntries([...ROW('', 'あいうえお'), ...ROW('k', 'かきくけこ'), ...ROW('q', 'がぎぐげご'), ...ROW('s', 'さしすせそ'), ...ROW('z', 'ざじずぜぞ'), ...ROW('t', 'たちつてと'), ...ROW('d', 'だぢづでど'), ...ROW('n', 'なにぬねの'), ...ROW('h', 'はひふへほ'), ...ROW('b', 'ばびぶべぼ'), ...ROW('p', 'ぱぴぷぺぽ'), ...ROW('m', 'まみむめも'), ...ROW('r', 'らりるれろ'),
    ['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo'], ['わ', 'wa'], ['を', 'o'], ['し', 'şi'], ['じ', 'ci'], ['ち', 'çi'], ['つ', 'tsu'], ['ぢ', 'ci'], ['づ', 'zu'], ['ふ', 'fu'], ['ゔ', 'vu'], ['ぁ', 'a'], ['ぃ', 'i'], ['ぅ', 'u'], ['ぇ', 'e'], ['ぉ', 'o'], ['ゃ', 'ya'], ['ゅ', 'yu'], ['ょ', 'yo'],
    ['ふぁ', 'fa'], ['ふぃ', 'fi'], ['ふぇ', 'fe'], ['ふぉ', 'fo'], ['てぃ', 'ti'], ['でぃ', 'di'], ['とぅ', 'tu'], ['どぅ', 'du'], ['しぇ', 'şe'], ['じぇ', 'ce'], ['ちぇ', 'çe'], ['うぃ', 'wi'], ['うぇ', 'we'], ['うぉ', 'wo'], ['ゔぁ', 'va'], ['ゔぃ', 'vi'], ['ゔぇ', 've'], ['ゔぉ', 'vo']]);
  for (const k of 'きぎしじちにひびぴみり') [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].forEach(([y, v]) => { T[k + y] = T[k].slice(0, -1) + ('しじち'.includes(k) ? '' : 'y') + v; });
  const RR = s => s.replace(/tç/g, 'tch').replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/c(?!h)/g, 'j').replace(/q/g, 'g');
  const BAR = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
  const roman = k => {
    k = J.hira(k).replace(/を/g, '・を'); let o = '', dbl = false; const last = () => o.slice(-1);
    for (let i = 0; i < k.length; i++) {
      const two = T[k.substr(i, 2)], c = k[i];
      if (c === '・') { o += '\u0001'; continue; } if (c === 'っ') { dbl = true; continue; }
      if (c === 'ー') { if (BAR[last()]) o = o.slice(0, -1) + BAR[last()]; continue; }
      if (c === 'ん') { const n = T[k.substr(i + 1, 2)] || T[k[i + 1]] || ''; o += /^[bpm]/.test(n) ? 'm' : /^[aiueoy]/.test(n) ? "n'" : 'n'; continue; }
      const x = two || T[c]; if (!x) { o += c; continue; } if (two) i++;
      const p = last(); // uzun saitlər: おう → ō, えい → ē
      if (!dbl && ((x === 'u' && (p === 'o' || p === 'u')) || (x === 'o' && p === 'o') || (x === 'a' && p === 'a') || (p === 'e' && (x === 'i' || x === 'e')))) { o = o.slice(0, -1) + BAR[p]; continue; }
      o += (dbl ? (x[0] === 'ç' ? 't' : x[0]) : '') + x; dbl = false;
    }
    return o.replace(/\u0001/g, '');
  };
  // Köməkçi söz は → wa, へ → e; 言う → yū
  const HA = /^(はは|母)$/;
  // Köməkçi sözlər oxunuşda ayrı yazılır: 私は 学生です → wataşi wa qakusē desu
  const LT = 'について によって によると にとって に対して ぐらい です だった だけ から まで より など さえ なので なのは だと だ じゃ は が を に で と も の へ や な'.split(' '), END1 = /^(.*?[^っ])((?:です|でした|でしょう)(?:か|ね|よ|が|と|から|けど)*|ございま.+|を|へ)$/;
  const say = t => {
    let k = word(t); const z = [];
    for (let n = 0; n < 4 && t.length > 1; n++) {
      const m = t.match(END1); let x = m ? m[2] : new RegExp(`[${KJ}ァ-ヶー][ぁ-ん]+$`).test(t) ? LT.find(y => t.endsWith(y) && new RegExp(`[${KJ}ァ-ヶー](${LT.join('|')})*$`).test(t.slice(0, -y.length))) : '';
      if (!x && /は$/.test(t) && !HA.test(t) && !/^(こんにちは|こんばんは|では|とは)$/.test(t)) x = 'は';
      if (!x) break; const y = word(x); z.unshift(roman(x === 'へ' ? 'え' : y.replace(/は$/, 'わ'))); t = t.slice(0, -x.length); k = k.slice(0, -y.length);
    }
    if (/言う/.test(t) || /^と?いう/.test(t)) k = k.replace(/い・?う/, 'ゆう');
    if (/^(こんにちは|こんばんは|では|とは)$/.test(t)) k = k.replace(/は$/, 'わ');
    return [roman(k.replace(/へ(の|も|は|と)$/, 'え$1')), ...z].join(' ');
  };
  J.latin = s => { const x = parts(s).map(p => isP(p) ? p.replace(/[。]/g, '. ').replace(/[、]/g, ', ').replace(/！/g, '! ').replace(/？/g, '? ').replace(/：/g, ': ').replace(/[「」『』（）]/g, m => '「『（'.includes(m) ? ' “' : '” ') : say(p)).join('').replace(/\s+/g, ' ').replace(/“ /g, '“').replace(/ ([.,!?”])/g, '$1').trim(); return D.settings.latin === 'rr' ? RR(x) : x; };
  D.readers = { ...(D.readers || {}), ja: J.latin };
  // Kancili mətnin altında kana ilə oxunuş
  J.furi = s => isK(s) ? J.kana(s) : '';

  // ---------- kana və kanci hərf kimi (yazı dəftəri, kartlar) ----------
  J.info = Object.create(null); J.xett = Object.create(null);
  J.loadInfo = s => s.trim().split('\n').forEach(l => { const [c, r, ...t] = l.split('|').map(x => x.trim()); if (c && r) { J.info[c] = { r, tr: t }; } });
  J.isLetter = c => J.isKana(c) || !!J.info[c] || !!J.xett[c];
  const jamo = H.isJamo, letter = H.letter, llat = H.letterLatin, strokes = H.strokes;
  H.isJamo = c => jamo(c) || (on() && J.isLetter(c));
  H.letter = c => jamo(c) ? letter(c) : { ja: true, vowel: false, name: J.isKana(c) ? (J.hira(c) === c ? J.kata(c) : J.hira(c)) : '', say: J.isKana(c) ? c : ((J.info[c] || {}).r || c).split('・')[0] };
  H.letterLatin = c => jamo(c) ? llat(c) : J.isKana(c) ? J.latin(c) || c : ((J.info[c] || {}).r || c).split('・').map(x => J.latin(x)).join(', ');
  J.about = c => J.isKana(c) ? D.tr(J.hira(c) === c ? ['Hiraqana. Katakanası: ' + J.kata(c), 'Hiragana. In katakana: ' + J.kata(c), 'Хирагана. На катакане: ' + J.kata(c)] : ['Katakana. Hiraqanası: ' + J.hira(c), 'Katakana. In hiragana: ' + J.hira(c), 'Катакана. На хирагане: ' + J.hira(c)]) + (J.info[c] ? ' · ' + D.tr(J.info[c].tr) : '') : `${((J.info[c] || {}).r || '').split('・').join('、')} — ${D.tr((J.info[c] || {}).tr || [])}`;
  J.inWord = (c, w) => w.w.includes(c) || (J.isKana(c) && J.hira(c) === c && w.w.length < 7 && J.kana(w.w).includes(c));
  H.strokes = c => J.xett[c] ? J.xett[c].split(' ').map(s => { const p = []; for (let i = 0; i < s.length; i += 4) p.push([+s.substr(i, 2), +s.substr(i + 2, 2)]); return p; }) : strokes(c);

  // ---------- söz formaları: 食べました → 食べる, 学生です → 学生 ----------
  const TAIL = ['でした', 'でしたか', 'です', 'ですか', 'ですね', 'ですよ', 'ですが', 'だった', 'だから', 'だと', 'だ', 'である', 'では', 'では', 'でも', 'には', 'にも', 'とは', 'とも', 'へは', 'へも', 'への', 'からの', 'までの', 'までに', 'からは', 'から', 'まで', 'より', 'など', 'たち', 'さん', 'さんは', 'さんも', 'さんの', 'さんが', 'さんに', 'さんと', 'について', 'に対して', 'にとって', 'によって', 'によると', 'に関する', 'に関して', 'に伴って', 'にもかかわらず', 'ぐらい', 'だけ', 'さえ', 'こそ', 'だけで', 'に', 'は', 'が', 'を', 'の', 'も', 'と', 'で', 'へ', 'や', 'か', 'な', 'ね', 'よ', 'なので', 'なのは', 'なら', 'って', 'する', 'します', 'しました', 'して', 'した', 'しない', 'したり', 'される', 'されて', 'された', 'されました', 'させる', 'しよう', 'し', 'しつつ', 'すれば', 'するほど', 'なさい', 'できる', 'できない', 'しすぎ', 'して', 'すると', 'するように', 'したほうが', 'しなければ', 'させて', 'に違いない', 'しようと', 'ぐらいです', 'でしょう', 'でしょうか', 'でしょうね', 'ばかり', 'らしい', 'けど', 'けれど', 'のに', 'ので', 'ように', 'いたします', 'いたしました', 'します', 'ください', 'できました', 'できます', 'しながら', 'くて', 'に対する', 'による', 'かどうか', 'かどうかを', 'だろう', 'だろうか', 'んです', 'んですか', 'のです', 'んだ', '様', '部長', 'じゃ', 'ほど', 'という', 'みたいです', 'そうです', 'そうですね', 'そうですよ', 'ようです'];
  const TS = { has: z => TR.test(z) }, TR = new RegExp(`^(?:${[...new Set(TAIL)].sort((a, b) => b.length - a.length).join('|')})+$`), GOD = { う: 'わいうえおっ', く: 'かきくけこい', ぐ: 'がぎぐげごい', す: 'さしすせそ', つ: 'たちつてとっ', ぬ: 'なにぬねのん', ぶ: 'ばびぶべぼん', む: 'まみむめもん', る: 'らりるれろっ' };
  const G1 = /^(帰る|入る|切る|知る|走る|要る|減る|滑る|限る|参る|かえる|はいる|しる|はしる|いらっしゃる|おっしゃる|なさる)$/;
  // Lüğətdəki söz → cümlədə rast gəlinən başlanğıclar
  const verb = x => /m[aə][qk](?![a-zəıöüğşç])/.test((x.tr || [])[0] || '') || /^to /.test((x.tr || [])[1] || '');
  const SHORT = { いる: /^い(て|た|ま|な)/, する: /^(し(て|た|ま|な|よう)|さ[れせ]|すれ)/, みる: /^み(て|た|ま|な)/, くる: /^き(て|た|ま)/ };
  const stems = w => {
    const r = J.hira(J.kana(w)), z = w.slice(-1), b = w.slice(0, -1), o = []; if (!b) return o;
    if (/する$/.test(w)) { const n = w.slice(0, -2); return [...(n ? [n] : []), ...['し', 'す', 'さ', 'で'].map(x => n + x).slice(0, n ? 4 : 0)]; }
    if (w === '行く') o.push('行っ', '行こ'); if (w === '来る') return ['来']; if (w === 'いい') return ['よく', 'よか', 'よけ', 'よさ'];
    if (z === 'い' && !/^(きれい|嫌い|はい)$/.test(w)) o.push(...['く', 'か', 'け', 'さ', 'す', 'そ'].map(x => b + x));
    if (z === 'る' && /[いきしちにひみりぎじびえけせてねへめれげぜでべ]$/.test(r.slice(0, -1)) && !G1.test(w)) o.push('=' + b);
    else if (GOD[z] && /[うくぐすつぬぶむる]$/.test(w)) o.push(...[...GOD[z]].map(x => b + x));
    if (/^(いらっしゃる|おっしゃる|なさる|ござる)$/.test(w)) o.push(b + 'い');
    return o;
  };
  // Rəqəm + ölçü: 三百円 → 300 yen, 七時半 → 7:30
  const UN = { 円: ['yen', 'yen', 'иен'], 時: ['saat', "o'clock", 'ч.'], 分: ['dəqiqə', 'minutes', 'мин.'], 年: ['il', 'year(s)', 'год (лет)'], 月: ['-ci ay', '-th month', '-й месяц'], 日: ['ayın günü; gün', 'day', 'число; день'], 世紀: ['-ci əsr', '-th century', '-й век'], 割: ['0 faiz', '0 percent', '0 процентов'], 人: ['nəfər', 'people', 'чел.'], 回: ['dəfə', 'times', 'раз(а)'], 歳: ['yaş', 'years old', 'лет (возраст)'], 階: ['-ci mərtəbə', '-th floor', '-й этаж'], 週間: ['həftə', 'week(s)', 'нед.'], つ: ['dənə', 'thing(s)', 'шт.'], '': ['', '', ''] };
  const kn = s => { if (/^\d+$/.test(s)) return +s; let n = 0, m = 0, c = 0; for (const x of s) { const d = '一二三四五六七八九'.indexOf(x) + 1, u = { 十: 10, 百: 100, 千: 1000 }[x]; if (d) c = d; else if (u) { m += (c || 1) * u; c = 0; } else { n += (m + c || 1) * 1e4; m = c = 0; } } return n + m + c; };
  const number = c => { const m = c.match(/^約?([一二三四五六七八九十百千万]+|\d+)(円|時半|時間|時|分|年|月|日|世紀|割|人|回|歳|階|週間|つ|)/); if (!m || !m[0]) return null; const n = kn(m[1]); if (m[2] === '時半') return { w: m[0], tr: [`saat ${n}:30`, `half past ${n}`, `${n}:30`] }; if (m[2] === '時間') return { w: m[0], tr: [`${n} saat (müddət)`, `${n} hour(s)`, `${n} ч. (длительность)`] }; if (m[2] === '時') return { w: m[0], tr: [`saat ${n}`, `${n} o'clock`, `${n} ч.`] }; const j = u => /^[-0]/.test(u) ? n + u : `${n} ${u}`.trim(); return { w: m[0], tr: UN[m[2]].map(j) }; };
  let sk = '', sm = null;
  J.lookup = (text, hit, keys) => {
    const c = String(text).replace(PUN, ''); if (!c) return null; const d = hit(c); if (d) return d;
    const id = keys.length + '|' + keys[0] + '|' + keys[keys.length - 1]; if (id !== sk) { sk = id; sm = new Map(); keys.forEach(w => { if (J.has(w) && (/い$/.test(w) || verb(hit(w) || {}))) stems(w).forEach(s => { if (s[0] === '=') sm.set(s.slice(1), w); else if (!sm.has(s)) sm.set(s, w); }); }); }
    for (let n = c.length - 1; n > 0; n--) {
      const a = c.slice(0, n), z = c.slice(n), kana = !isK(z);
      if (TS.has(z) && hit(a)) return { ...hit(a), tail: z };
      if (/^[しさすで]/.test(z) && hit(a + 'する')) return { ...hit(a + 'する') };
      if (kana && sm.has(a) && hit(sm.get(a)) && (n > 1 || isK(a))) return { ...hit(sm.get(a)) };
    }
    if (sm.has(c)) return { ...hit(sm.get(c)) };
    for (const w in SHORT) if (SHORT[w].test(c)) { const x = hit(w === 'くる' ? '来る' : w); if (x) return { ...x }; }
    const q = number(c); if (q) return q;
    // hörmət ön şəkilçisi: お名前 → 名前
    if (/^[おご]./.test(c)) return J.lookup(c.slice(1), hit, keys);
    return null;
  };
  // Boşluqsuz yazılan cümləni sözlərə böl (köməkçi müəllim üçün)
  J.split = (s, find) => { const o = []; for (const p of parts(s)) { if (isP(p)) continue; if (find(p)) { o.push(p); continue; } let i = 0; while (i < p.length) { let n = p.length - i; for (; n > 1; n--) if (find(p.substr(i, n))) break; if (n > 1) o.push(p.substr(i, n)); i += Math.max(1, n); } } return o; };

  // ---------- klaviatura: romaji → kana ----------
  const RK = {}; Object.entries(T).forEach(([k, v]) => { const h = RR(v); if (!RK[h] && !/[ぁぃぅぇぉゃゅょゎ]$/.test(k) || k.length === 2) RK[h] = RK[h] || k; });
  Object.assign(RK, { si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', o: 'お', wo: 'を', zu: 'ず', ji: 'じ', du: 'づ', di: 'ぢ', thi: 'てぃ', dhi: 'でぃ', xtu: 'っ', ltu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', "n'": 'ん', '-': 'ー' });
  J.fromRomaji = (s, end) => {
    if (end) s = s.replace(/んn$/, 'ん'); s = s.replace(/[A-Za-zşçŞÇ'-]+/g, w => {
      const up = /^[A-ZŞÇ]/.test(w); let x = w.toLowerCase().replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/q/g, 'g').replace(/c(?=[aeiou])/g, 'j').replace(/l/g, 'r'), o = '';
      while (x) {
        if (/^([bcdfghjkmprstvwyz])\1/.test(x) || /^tch/.test(x)) { o += 'っ'; x = x.slice(1); continue; }
        if (/^n(?=[^aiueoyn'])/.test(x) || (end && x === 'n')) { if (end && x === 'n' && /ん$/.test(o)) break; o += 'ん'; x = x.slice(1); continue; }
        if (/^nn/.test(x)) { o += 'ん'; x = x.slice(1); continue; }
        let n = 4; for (; n; n--) if (RK[x.slice(0, n)]) break;
        if (!n) { o += x[0]; x = x.slice(1); } else { o += RK[x.slice(0, n)]; x = x.slice(n); }
      }
      return up ? J.kata(o) : o;
    });
    return s.replace(/([ぁ-ヿー])\./g, '$1。').replace(/([ぁ-ヿー]),/g, '$1、');
  };
  const KB = ['わらやまはなたさかあ', 'をりゆみひにちしきい', 'んるよむふぬつすくう', 'ーれ゛めへねてせけえ', '。ろ゜もほのとそこお'], DAK = Object.fromEntries([...'かきくけこさしすせそたちつてとはひふへほう'].map((c, i) => [c, [...'がぎぐげござじずぜぞだぢづでどばびぶべぼゔ'][i]])), HAN = Object.fromEntries([...'はひふへほ'].map((c, i) => [c, [...'ぱぴぷぺぽ'][i]])), SML = Object.fromEntries([...'あいうえおつやゆよ'].map((c, i) => [c, [...'ぁぃぅぇぉっゃゅょ'][i]]));
  const flip = m => Object.fromEntries(Object.entries(m).map(([a, b]) => [b, a]));
  const DAK2 = flip(DAK), HAN2 = flip(HAN), SML2 = flip(SML);
  J.keyboard = (host, onText, input) => {
    const own = !input; let kata = false; host.innerHTML = `${own ? `<input class="ltin" lang="ja" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="nihongo → にほんご" aria-label="${D.t('Koreyaca yazın')}">` : ''}<div class="kb jkb"></div>`;
    const el = input || host.querySelector('.ltin'), kb = host.lastElementChild;
    const draw = () => { kb.innerHTML = KB.map(r => `<div>${[...r].map(c => { const x = kata ? J.kata(c) : c; return `<button type="button" data-k="${x}">${x}</button>`; }).join('')}</div>`).join('') + `<div><button type="button" class="w" data-m="kata">${kata ? 'かな' : 'カナ'}</button><button type="button" class="w" data-m="sml">小 ゃっ</button><button type="button" class="w" data-m="sp">${D.t('boşluq')}</button><button type="button" class="w" data-m="del" aria-label="${D.t('Sil')}">⌫</button></div>`; };
    draw(); const send = () => { el.dispatchEvent(new Event('input', { bubbles: true })); if (own) onText(el.value); };
    // Latınca yazılan dərhal kanaya çevrilir: neko → ねこ
    if (!el.dataset.rk) { el.dataset.rk = 1; const conv = e => { if (!on() || (e && e.isComposing)) return; const p = el.selectionStart ?? el.value.length, a = J.fromRomaji(el.value.slice(0, p)), v = a + el.value.slice(p); if (v !== el.value) { el.value = v; el.setSelectionRange(a.length, a.length); } }; el.addEventListener('input', conv, true); }
    if (own) { el.addEventListener('input', () => onText(el.value)); if (matchMedia('(pointer:fine)').matches) setTimeout(() => el.focus({ preventScroll: true }), 0); }
    host.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !kb.contains(b)) return; const k = b.dataset.k, m = b.dataset.m; if (m === 'kata') { kata = !kata; return draw(); }
      let a = el.selectionStart ?? el.value.length, z = el.selectionEnd ?? a, pre = el.value.slice(0, a); const post = el.value.slice(z), last = pre.slice(-1), h = J.hira(last), wasK = h !== last;
      const swap = (...ms) => { for (const x of ms) if (x[h]) { pre = pre.slice(0, -1) + (wasK ? J.kata(x[h]) : x[h]); return; } };
      if (m === 'del') pre = a !== z ? pre : pre.slice(0, -1); else if (m === 'sml') swap(SML, SML2); else if (m === 'sp') pre += ' ';
      else if (k === '゛') swap(DAK, DAK2, Object.fromEntries(Object.entries(HAN2).map(([p, x]) => [p, DAK[x]]))); else if (k === '゜') swap(HAN, HAN2, Object.fromEntries(Object.entries(DAK2).filter(([, x]) => HAN[x]).map(([p, x]) => [p, HAN[x]])));
      else pre += k;
      el.value = pre + post; el.focus({ preventScroll: true }); el.setSelectionRange(pre.length, pre.length); send();
    });
    return { input: el, key: () => false };
  };
  // Kana, kanci və ya romaji ilə yazılan cavab qəbul olunur
  J.check = (a, b) => J.flat(J.fromRomaji(String(a), true)) === J.flat(b) || J.latin(J.fromRomaji(String(a), true)).replace(PUN, '') === J.latin(b).replace(PUN, '') ? 'ok' : '';

  // Latın qrafikalı dillərin alətləri yapon kursunda bunlarla əvəz olunur
  const kb0 = F.keyboard, ck0 = F.check; F.keyboard = (...a) => (on() ? J.keyboard : kb0)(...a); F.check = (a, b) => (on() ? J.check : ck0)(a, b);

  // Rəqəmin oxunuşu: 2026 → 二千二十六
  J.num = n => { if (!n) return 'ゼロ'; const d = '〇一二三四五六七八九', four = x => ['千', '百', '十', ''].reduce((r, u, i) => { const k = Math.floor(x / 10 ** (3 - i)) % 10; return r + (k ? (k === 1 && u ? '' : d[k]) + u : ''); }, ''), man = Math.floor(n / 1e4), low = n % 1e4; return (man ? four(man) + '万' : '') + (low ? four(low) : ''); };
  J.numKana = n => { if (!n) return 'ゼロ'; const d = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], h = { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }, s = { 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }, four = x => { const [a, b, c, e] = [1000, 100, 10, 1].map(k => Math.floor(x / k) % 10); return [a && (s[a] || d[a] + 'せん'), b && (h[b] || d[b] + 'ひゃく'), c && (c === 1 ? 'じゅう' : d[c] + 'じゅう'), e && d[e]].filter(Boolean).join(' '); }, man = Math.floor(n / 1e4), low = n % 1e4; return [man && four(man) + 'まん', low && four(low)].filter(Boolean).join(' '); };
})();
