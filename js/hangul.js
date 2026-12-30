/* Hangul: hecaları ayırmaq/yığmaq, latın yazılışı, xətt ardıcıllığı, üzərindən yazma */
(function () {
  'use strict';
  const L = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'],
    T = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const H = D.hangul = { L, V, T };
  H.is = c => c >= '가' && c <= '힣';
  H.isJamo = c => c >= 'ㄱ' && c <= 'ㅣ';
  H.has = s => /[ㄱ-ㅣ가-힣]/.test(s || '');
  H.split = c => { const n = c.charCodeAt(0) - 0xAC00; return [L[n / 588 | 0], V[(n % 588) / 28 | 0], T[n % 28]]; };
  H.join = (l, v, t) => String.fromCharCode(0xAC00 + L.indexOf(l) * 588 + V.indexOf(v) * 28 + T.indexOf(t || ''));

  // ---------- latın yazılışı ----------
  const RR = {
    l: { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' },
    v: { ㅏ: 'a', ㅐ: 'ae', ㅑ: 'ya', ㅒ: 'yae', ㅓ: 'eo', ㅔ: 'e', ㅕ: 'yeo', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe', ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'eu', ㅢ: 'ui', ㅣ: 'i' },
    t: { ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' }
  };
  // Azərbaycan hərfləri ilə təxmini oxunuş (ŏ = ㅓ, açıq "o")
  const AZ = {
    l: { ...RR.l, ㅈ: 'c', ㅉ: 'cc', ㅊ: 'ç' },
    v: { ㅏ: 'a', ㅐ: 'ə', ㅑ: 'ya', ㅒ: 'yə', ㅓ: 'ŏ', ㅔ: 'e', ㅕ: 'yŏ', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wə', ㅚ: 'we', ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wŏ', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'ı', ㅢ: 'ıy', ㅣ: 'i' },
    t: RR.t
  };
  const PAIR = { ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
  const END = { ㄱ: 'ㄱ', ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ', ㄴ: 'ㄴ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄷ: 'ㄷ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㄹ: 'ㄹ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ', ㅁ: 'ㅁ', ㄻ: 'ㅁ', ㅂ: 'ㅂ', ㅍ: 'ㅂ', ㄿ: 'ㅂ', ㅄ: 'ㅂ', ㅇ: 'ㅇ' };
  const ASP = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' }, NAS = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
  // Real tələffüz: birləşmə, burunlaşma və s. qaydalar tətbiq olunur
  H.sounds = word => {
    const s = [...word].map(c => H.is(c) ? H.split(c) : c);
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = s[i + 1]; if (typeof a === 'string') continue;
      if (Array.isArray(b) && a[2]) {
        let t = a[2];
        if (b[0] === 'ㅇ') {
          if (t === 'ㅇ') continue;
          if (t === 'ㅎ') { a[2] = ''; continue; }
          if (PAIR[t]) { const [x, y] = PAIR[t]; if (y === 'ㅎ') { a[2] = ''; b[0] = x; } else { a[2] = x; b[0] = y === 'ㅅ' ? 'ㅅ' : y; } continue; }
          if (b[1] === 'ㅣ' && (t === 'ㄷ' || t === 'ㅌ')) { a[2] = ''; b[0] = t === 'ㄷ' ? 'ㅈ' : 'ㅊ'; continue; }
          a[2] = ''; b[0] = t; continue;
        }
        if ((t === 'ㅎ' || t === 'ㄶ' || t === 'ㅀ') && ASP[b[0]]) { a[2] = t === 'ㅎ' ? '' : PAIR[t][0]; b[0] = ASP[b[0]]; continue; }
        if (t === 'ㅎ' && b[0] === 'ㅅ') { a[2] = ''; b[0] = 'ㅆ'; continue; }
        t = t === 'ㄺ' && b[0] === 'ㄱ' ? 'ㄹ' : END[t];
        if (b[0] === 'ㅎ' && ASP[t]) { a[2] = ''; b[0] = ASP[t]; continue; }
        if (NAS[t] && 'ㄴㅁ'.includes(b[0])) t = NAS[t];
        else if (NAS[t] && b[0] === 'ㄹ') { t = NAS[t]; b[0] = 'ㄴ'; }
        else if ((t === 'ㅁ' || t === 'ㅇ') && b[0] === 'ㄹ') b[0] = 'ㄴ';
        else if ((t === 'ㄴ' && b[0] === 'ㄹ') || (t === 'ㄹ' && b[0] === 'ㄴ')) { t = 'ㄹ'; b[0] = 'ㄹ'; }
        a[2] = t;
      } else if (a[2]) a[2] = END[a[2]];
    }
    return s;
  };
  H.latin = (text, mode) => {
    const M = (mode || D.settings.latin) === 'az' ? AZ : RR, az = M === AZ;
    return String(text).split(/(\s+)/).map(w => {
      const s = H.sounds(w); let out = '';
      s.forEach((x, i) => {
        if (typeof x === 'string') { out += H.isJamo(x) ? (M.v[x] || M.l[x] || '') : x; return; }
        const prev = s[i - 1], ll = x[0] === 'ㄹ' && Array.isArray(prev) && prev[2] === 'ㄹ';
        let l = ll ? 'l' : M.l[x[0]];
        if (az && (x[0] === 'ㅅ' || x[0] === 'ㅆ') && 'ㅣㅑㅕㅛㅠㅟㅖㅒ'.includes(x[1])) l = x[0] === 'ㅅ' ? 'ş' : 'şş';
        out += l + M.v[x[1]] + (x[2] ? M.t[x[2]] || '' : '');
      });
      return out;
    }).join('');
  };
  // Koreya hərfləri ilə real tələffüz: 같이 → 가치, 학교 → 학꾜
  const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }, EXC = { 비빔밥: '비빔빱', 문법: '문뻡', 열둘: '열뚤', 열두: '열뚜', 물고기: '물꼬기', 한자: '한짜', 맛없다: '마덥따', 맛없어요: '마덥써요' };
  H.pron = text => String(text).split(/(\s+)/).map(w => {
    if (EXC[w]) return EXC[w];
    const src = [...w].map(c => H.is(c) ? H.split(c) : c), s = H.sounds(w);
    s.forEach((x, i) => {
      const a = src[i - 1], b = src[i]; if (!Array.isArray(x) || !Array.isArray(a) || !a[2]) return;
      if (b[0] === 'ㅇ') { if (a[2] === 'ㅄ') x[0] = 'ㅆ'; return; }                              // 없어요 → 업써요
      if (a[2] === 'ㄺ' && b[0] === 'ㄱ') { s[i - 1][2] = 'ㄹ'; x[0] = 'ㄲ'; return; }           // 읽고 → 일꼬
      if (TENSE[x[0]] && b[0] === x[0] && ('ㄱㄷㅂ'.includes(END[a[2]]) && !'ㅎㄶㅀ'.includes(a[2]) || 'ㄵㄼㄾ'.includes(a[2]))) x[0] = TENSE[x[0]];
    });
    return s.map(x => Array.isArray(x) ? H.join(x[0], x[1], x[2]) : x).join('');
  }).join('');
  // Felin işlənən formaları: 먹다 → 먹어요, 먹었어요, 먹고, 먹을까요, 먹읍시다…
  const BIEUP = ['가깝다', '맵다', '춥다', '덥다', '반갑다', '고맙다', '쉽다', '어렵다', '무겁다', '가볍다', '귀엽다', '아름답다', '즐겁다', '돕다', '눕다'], DIEUT = ['듣다', '걷다', '묻다', '싣다'];
  H.forms = verb => {
    const st = verb.slice(0, -1), last = st.slice(-1), pre = st.slice(0, -1); if (!verb.endsWith('다') || !H.is(last)) return [];
    let [l, v, f] = H.split(last), eu, inf; // eu: "(으)" formaları üçün kök, inf: 아/어 forması
    const J = (a, b, c) => pre + H.join(a, b, c || '');
    if (last === '하') { inf = J(l, 'ㅐ'); eu = st; }
    else if (BIEUP.includes(verb)) { eu = J(l, v) + '우'; inf = J(l, v) + (verb === '돕다' ? '와' : '워'); }
    else if (DIEUT.includes(verb)) { eu = J(l, v, 'ㄹ') + '으'; inf = J(l, v, 'ㄹ') + ('ㅏㅗ'.includes(v) ? '아' : '어'); }
    else if (f) { eu = f === 'ㄹ' ? st : st + '으'; inf = st + ('ㅏㅗㅑ'.includes(v) ? '아' : '어'); }
    else { eu = st;
      if (last === '르' && pre) { const p = H.split(pre.slice(-1)); inf = pre.slice(0, -1) + H.join(p[0], p[1], 'ㄹ') + ('ㅏㅗ'.includes(p[1]) ? '라' : '러'); }
      else if (v === 'ㅡ') { const p = pre && H.split(pre.slice(-1)); inf = J(l, p && 'ㅏㅗ'.includes(p[1]) ? 'ㅏ' : 'ㅓ'); }
      else inf = 'ㅏㅓㅐㅔㅕ'.includes(v) ? st : v === 'ㅗ' ? J(l, 'ㅘ') : v === 'ㅜ' ? J(l, 'ㅝ') : v === 'ㅣ' ? J(l, 'ㅕ') : st + '어'; }
    const add = (s, c) => { const x = H.split(s.slice(-1)); return x[2] ? s : s.slice(0, -1) + H.join(x[0], x[1], c); }, past = add(inf, 'ㅆ'), lst = f === 'ㄹ', r = lst ? eu : add(eu, 'ㄹ'), drop = lst ? J(l, v) : eu;
    return [...new Set([inf, inf + '요', past + '어요', past + '습니다', past + '습니까', past + '어', st + '고', st + '지', st + '지만', st + '네요', f && !lst ? st + '습니다' : add(drop, 'ㅂ') + '니다', f && !lst ? st + '습니까' : add(drop, 'ㅂ') + '니까', r + '까요', r + '까', r, r + '게요', add(drop, 'ㅂ') + '시다', drop + '세요', eu + '면', eu + '러', eu + '려고', inf + '서', ...(verb.endsWith('하다') ? [st + '여', st + '여요'] : [])])];
  };

  const NAME = { ㄱ: '기역', ㄴ: '니은', ㄷ: '디귿', ㄹ: '리을', ㅁ: '미음', ㅂ: '비읍', ㅅ: '시옷', ㅇ: '이응', ㅈ: '지읒', ㅊ: '치읓', ㅋ: '키읔', ㅌ: '티읕', ㅍ: '피읖', ㅎ: '히읗', ㄲ: '쌍기역', ㄸ: '쌍디귿', ㅃ: '쌍비읍', ㅆ: '쌍시옷', ㅉ: '쌍지읒' };
  H.letter = c => {
    if (V.includes(c)) return { vowel: true, name: H.join('ㅇ', c), say: H.join('ㅇ', c), rr: RR.v[c], az: AZ.v[c] };
    const e = END[c] ? RR.t[END[c]] : ''; const mk = M => { const a = M.l[c] || '–'; return e && e !== a ? `${a} / ${e}` : a; };
    return { vowel: false, name: NAME[c] || c, say: H.join(c, 'ㅏ'), rr: mk(RR), az: mk(AZ) };
  };
  H.letterLatin = c => { const i = H.letter(c); return D.settings.latin === 'az' ? i.az : i.rr; };

  // ---------- klaviatura üçün yığıcı ----------
  const VV = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' };
  const TT = Object.fromEntries(Object.entries(PAIR).map(([k, v]) => [v, k]));
  H.compose = jamos => { // ['ㅎ','ㅏ','ㄴ',...] → '한'
    let out = '', l = '', v = '', t = '';
    const flush = () => { out += l && v ? H.join(l, v, t) : l + v; l = v = t = ''; };
    for (const j of jamos) {
      if (V.includes(j)) {
        if (l && v && t) { const p = PAIR[t]; let mv = t; if (p) { t = p[0]; mv = p[1]; } else t = ''; flush(); l = mv; v = j; }
        else if (v && VV[v + j]) v = VV[v + j];
        else if (v) { flush(); v = j; } else v = j;
      } else if (L.includes(j)) {
        if (l && v && !t && T.includes(j)) t = j;
        else if (l && v && t && TT[t + j]) t = TT[t + j];
        else { if (l || v) flush(); l = j; }
      } else { flush(); out += j; }
    }
    flush(); return out;
  };

  // ---------- xətlər (100×100 dama) ----------
  const curve = (x0, y0, cx, cy, x1, y1) => Array.from({ length: 13 }, (_, i) => { const t = i / 12, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const ring = (cx, cy, rx, ry) => Array.from({ length: 33 }, (_, i) => { const a = -Math.PI / 2 - i / 32 * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const ln = (...p) => { const r = []; for (let i = 0; i < p.length; i += 2) r.push([p[i], p[i + 1]]); return r; };
  const jieut = y => [[...ln(14, y, 82, y), ...curve(80, y, 62, 62, 14, 90)], curve(52, y + (90 - y) * .48, 66, 76, 88, 90)];
  const S = {
    ㄱ: [ln(14, 18, 82, 18, 80, 40, 74, 88)], ㄴ: [ln(18, 12, 18, 82, 88, 82)], ㄷ: [ln(18, 18, 84, 18), ln(18, 18, 18, 82, 88, 82)],
    ㄹ: [ln(16, 14, 82, 14, 82, 48), ln(16, 48, 82, 48), ln(16, 48, 16, 84, 88, 84)], ㅁ: [ln(18, 16, 18, 84), ln(18, 16, 82, 16, 82, 84), ln(18, 84, 82, 84)],
    ㅂ: [ln(20, 12, 20, 86), ln(80, 12, 80, 86), ln(20, 48, 80, 48), ln(20, 86, 80, 86)], ㅅ: [curve(50, 12, 46, 62, 12, 90), curve(47, 46, 62, 74, 88, 90)],
    ㅇ: [ring(50, 50, 36, 36)], ㅈ: jieut(18), ㅊ: [ln(50, 4, 50, 18), ...jieut(28)], ㅋ: [ln(14, 18, 82, 18, 80, 40, 74, 88), ln(16, 50, 79, 48)],
    ㅌ: [ln(18, 14, 84, 14), ln(18, 48, 82, 48), ln(18, 14, 18, 84, 88, 84)], ㅍ: [ln(12, 18, 88, 18), ln(34, 18, 34, 82), ln(66, 18, 66, 82), ln(10, 82, 90, 82)],
    ㅎ: [ln(50, 4, 50, 18), ln(14, 27, 86, 27), ring(50, 65, 26, 25)],
    ㅏ: [ln(44, 4, 44, 96), ln(44, 48, 92, 48)], ㅑ: [ln(44, 4, 44, 96), ln(44, 36, 92, 36), ln(44, 60, 92, 60)], ㅓ: [ln(10, 48, 60, 48), ln(60, 4, 60, 96)], ㅕ: [ln(10, 36, 60, 36), ln(10, 60, 60, 60), ln(60, 4, 60, 96)],
    ㅣ: [ln(50, 4, 50, 96)], ㅐ: [ln(24, 8, 24, 92), ln(24, 48, 74, 48), ln(74, 4, 74, 96)], ㅒ: [ln(24, 8, 24, 92), ln(24, 36, 74, 36), ln(24, 60, 74, 60), ln(74, 4, 74, 96)],
    ㅔ: [ln(4, 48, 44, 48), ln(44, 8, 44, 92), ln(80, 4, 80, 96)], ㅖ: [ln(4, 36, 44, 36), ln(4, 60, 44, 60), ln(44, 8, 44, 92), ln(80, 4, 80, 96)],
    ㅗ: [ln(50, 12, 50, 72), ln(4, 72, 96, 72)], ㅛ: [ln(34, 12, 34, 72), ln(66, 12, 66, 72), ln(4, 72, 96, 72)], ㅜ: [ln(4, 28, 96, 28), ln(50, 28, 50, 92)], ㅠ: [ln(4, 28, 96, 28), ln(34, 28, 34, 92), ln(66, 28, 66, 92)], ㅡ: [ln(4, 50, 96, 50)]
  };
  const DBL = { ㄲ: 'ㄱㄱ', ㄸ: 'ㄷㄷ', ㅃ: 'ㅂㅂ', ㅆ: 'ㅅㅅ', ㅉ: 'ㅈㅈ', ...PAIR }, MIX = Object.fromEntries(Object.entries(VV).map(([k, v]) => [v, [...k]]));
  const box = (st, x, y, w, h) => st.map(s => s.map(([a, b]) => [x + a * w / 100, y + b * h / 100]));
  const cons = (c, x, y, w, h) => DBL[c] ? [...box(S[DBL[c][0]], x, y, w * .5, h), ...box(S[DBL[c][1]], x + w * .5, y, w * .5, h)] : box(S[c], x, y, w, h);
  H.strokes = c => {
    if (H.isJamo(c)) {
      if (MIX[c]) return [...box(S[MIX[c][0]], 8, 38, 54, 46), ...box(S[MIX[c][1]], 58, 8, 36, 84)];
      if (V.includes(c)) return 'ㅗㅛㅜㅠㅡ'.includes(c) ? box(S[c], 10, 16, 80, 68) : box(S[c], 20, 10, 60, 80);
      return cons(c, 12, 12, 76, 76);
    }
    if (!H.is(c)) return [];
    const [l, v, t] = H.split(c), h = t ? .62 : 1, fin = t ? cons(t, 22, 64, 58, 31) : [];
    if (MIX[v]) return [...cons(l, 10, 8 * h + 2, 46, 48 * h), ...box(S[MIX[v][0]], 4, 56 * h + 1, 58, 36 * h), ...box(S[MIX[v][1]], 60, 4, 34, t ? 58 : 92), ...fin];
    if ('ㅗㅛㅜㅠㅡ'.includes(v)) return [...cons(l, 24, 6, 52, t ? 28 : 46), ...box(S[v], 5, t ? 36 : 54, 90, t ? 25 : 40), ...fin];
    const wide = 'ㅐㅒㅔㅖ'.includes(v);
    return [...cons(l, 6, t ? 8 : 18, wide ? 44 : 50, t ? 46 : 62), ...box(S[v], wide ? 50 : 56, 4, wide ? 46 : 40, t ? 56 : 92), ...fin];
  };
  const path = s => 'M' + s.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');

  // Dama: "wongoji" — Koreya yazı dəftərinin kvadratı. mode: 'show' | 'trace'
  H.pad = (host, ch, opt = {}) => {
    const st = H.strokes(ch); let timers = [], alive = true;
    host.classList.add('pad');
    host.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="${ch}"><g class="grid"><path d="M50 0V100M0 50H100"/></g>
      <g class="ghost">${st.map(s => `<path d="${path(s)}"/>`).join('')}</g><g class="ink"></g><path class="user" d=""/><g class="nums"></g></svg>`;
    const svg = host.firstElementChild, ink = svg.querySelector('.ink'), nums = svg.querySelector('.nums'), user = svg.querySelector('.user');
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const num = i => { const [x, y] = st[i][0], q = st[i][Math.min(3, st[i].length - 1)], a = Math.atan2(q[1] - y, q[0] - x); // nömrə xəttin başından bir az geridə
      const nx = Math.min(94, Math.max(6, x - Math.cos(a) * 1.5)), ny = Math.min(94, Math.max(6, y - Math.sin(a) * 1.5)); nums.insertAdjacentHTML('beforeend', `<circle cx="${nx}" cy="${ny}" r="5"/><text x="${nx}" y="${ny + 2.4}">${i + 1}</text>`); };
    const draw = (i, ms) => {
      ink.insertAdjacentHTML('beforeend', `<path d="${path(st[i])}"/>`);
      const p = ink.lastElementChild, len = p.getTotalLength();
      if (ms) { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${ms}ms ease-in-out`; p.style.strokeDashoffset = 0; }
      return ms ? ms : 0;
    };
    const api = {
      count: st.length,
      play() {
        stop(); ink.innerHTML = nums.innerHTML = ''; let t = 150;
        const slow = matchMedia('(prefers-reduced-motion: reduce)').matches;
        st.forEach((s, i) => { const len = s.reduce((a, p, k) => k ? a + Math.hypot(p[0] - s[k - 1][0], p[1] - s[k - 1][1]) : 0, 0), ms = slow ? 0 : 260 + len * 6; timers.push(setTimeout(() => { if (alive) { num(i); draw(i, ms); } }, t)); t += ms + 220; });
        timers.push(setTimeout(() => alive && opt.onPlayed && opt.onPlayed(), t));
      },
      still() { stop(); ink.innerHTML = nums.innerHTML = ''; st.forEach((s, i) => { draw(i, 0); num(i); }); },
      destroy() { alive = false; stop(); }
    };
    if (opt.mode !== 'trace') return api;

    // ---------- üzərindən yazma ----------
    let cur = 0, pts = null, miss = 0; host.classList.add('trace');
    const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
    const resample = (p, n = 24) => { const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = d[d.length - 1] || 1, r = []; let j = 0; for (let i = 0; i < n; i++) { const x = T * i / (n - 1); while (j < d.length - 2 && d[j + 1] < x) j++; const k = (x - d[j]) / ((d[j + 1] - d[j]) || 1); r.push([p[j][0] + (p[j + 1][0] - p[j][0]) * k, p[j][1] + (p[j + 1][1] - p[j][1]) * k]); } return r; };
    const dist = (a, b) => { let m = 0, mx = 0; a.forEach((p, i) => { const d = Math.hypot(p[0] - b[i][0], p[1] - b[i][1]); m += d; mx = Math.max(mx, d); }); return { avg: m / a.length, max: mx }; };
    const len = p => p.reduce((a, q, k) => k ? a + Math.hypot(q[0] - p[k - 1][0], q[1] - p[k - 1][1]) : 0, 0);
    H.match = H.match || ((u, s) => { const L0 = len(s), a = resample(u), b = resample(s), tol = L0 < 25 ? 10 : 13, r = dist(a, b); return r.avg < tol && r.max < tol * 2.2 && len(u) > L0 * .5; });
    const next = () => { nums.innerHTML = ''; if (cur < st.length) num(cur); };
    const reset = () => { cur = 0; miss = 0; ink.innerHTML = ''; host.classList.remove('done'); next(); };
    svg.addEventListener('pointerdown', e => { if (cur >= st.length) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); pts = [at(e)]; });
    svg.addEventListener('pointermove', e => { if (!pts) return; pts.push(at(e)); user.setAttribute('d', path(pts)); });
    const up = () => {
      if (!pts) return; let u = pts; pts = null; user.setAttribute('d', '');
      if (len(st[cur]) < 6 && Math.hypot(u[0][0] - st[cur][0][0], u[0][1] - st[cur][0][1]) < 12 && len(u) < 14) { draw(cur, 0); cur++; next(); if (cur === st.length) { host.classList.add('done'); opt.onDone && opt.onDone(miss); } else opt.onStroke && opt.onStroke(cur); return; } // nöqtə: toxunmaq bəsdir
      if (u.length < 3 || len(u) < 4) return;
      if (H.match(u, st[cur])) { draw(cur, 0); cur++; next(); if (cur === st.length) { host.classList.add('done'); opt.onDone && opt.onDone(miss); } else opt.onStroke && opt.onStroke(cur); return; }
      miss++; let why = D.t('Xəttin üstü ilə, nömrədən başlayaraq çəkin');
      if (H.match(u.slice().reverse(), st[cur])) why = D.t('İstiqamət tərsdir: nömrədən başlayın');
      else if (st.some((s, i) => i > cur && H.match(u, s))) why = D.t('Sıra səhvdir: əvvəlcə {n}-ci xətt', { n: cur + 1 });
      host.classList.add('bad'); setTimeout(() => host.classList.remove('bad'), 350); opt.onMiss && opt.onMiss(why);
    };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', () => { pts = null; user.setAttribute('d', ''); });
    api.reset = reset; reset(); return api;
  };
  // Kiçik statik yazı şəkli
  H.svg = ch => `<svg class="glyph" viewBox="0 0 100 100" aria-hidden="true">${H.strokes(ch).map(s => `<path d="${path(s)}"/>`).join('')}</svg>`;

  // ---------- rəqəmlər ----------
  H.sino = n => { if (n === 0) return '영'; const d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'], four = x => ['천', '백', '십', ''].reduce((r, u, i) => { const k = Math.floor(x / 10 ** (3 - i)) % 10; return r + (k ? (k === 1 && u ? '' : d[k]) + u : ''); }, ''); const man = Math.floor(n / 10000), low = n % 10000; return (man ? (man === 1 ? '' : four(man)) + '만' + (low ? ' ' : '') : '') + four(low); };
  H.native = n => n < 1 || n > 99 ? '' : ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'][n / 10 | 0] + ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'][n % 10];
})();
