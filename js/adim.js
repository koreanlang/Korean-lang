/* "Adım koreyaca": azərbaycan (latın) hərfli adı Hangul ilə yazır, hecalara ayırır, yazmağı öyrədir.
   Qaydalar Koreyanın əcnəbi adları yazma üsuluna uyğundur: Heydər Əliyev → 헤이다르 알리예프, ona görə ə = ㅏ. */
(function () {
  'use strict';
  const D = window.D, H = D.hangul, esc = D.esc, t = D.t;
  const V = { a: 'ㅏ', e: 'ㅔ', ə: 'ㅏ', ı: 'ㅡ', i: 'ㅣ', o: 'ㅗ', ö: 'ㅚ', u: 'ㅜ', ü: 'ㅟ' };
  const Y = { a: 'ㅑ', ə: 'ㅑ', e: 'ㅖ', o: 'ㅛ', ö: 'ㅛ', u: 'ㅠ', ü: 'ㅠ', i: 'ㅣ', ı: 'ㅣ' }, SH = { ...Y, ı: 'ㅣ' };
  const C = { b: 'ㅂ', c: 'ㅈ', ç: 'ㅊ', d: 'ㄷ', f: 'ㅍ', g: 'ㄱ', ğ: 'ㄱ', h: 'ㅎ', x: 'ㅎ', j: 'ㅈ', k: 'ㅋ', q: 'ㄱ', l: 'ㄹ', m: 'ㅁ', n: 'ㄴ', p: 'ㅍ', r: 'ㄹ', s: 'ㅅ', ş: 'ㅅ', t: 'ㅌ', v: 'ㅂ', w: 'ㅂ', z: 'ㅈ' };
  const word = w => {
    const o = [], last = () => o[o.length - 1], open = () => last() && !last()[2];   // o: [samit, sait, son samit]
    w = w.replace(/([^aeəıioöuünm])\1/g, '$1').replace(/v$/, 'f');   // sondakı v → 프
    for (let i = 0; i < w.length; i++) {
      const c = w[i], n = w[i + 1];
      if (V[c]) { o.push(['ㅇ', V[c], '']); continue; }
      if (c === 'y') { if (V[n]) { o.push(['ㅇ', Y[n], '']); i++; } else o.push(['ㅇ', 'ㅣ', '']); continue; }
      if (!C[c]) continue;
      if (c === 'l' && open()) last()[2] = 'ㄹ';                                      // iki sait arasında l → ㄹㄹ: 알리
      if (V[n]) { o.push([C[c], c === 'ş' ? SH[n] : V[n], '']); i++; continue; }
      if (c === 'l' && last() && last()[2] === 'ㄹ') continue;
      if ((c === 'n' || c === 'm') && open()) { last()[2] = C[c]; continue; }
      o.push([C[c], 'cçjş'.includes(c) ? 'ㅣ' : 'ㅡ', '']);                            // qalan samitlər ayrıca heca olur: r → 르
    }
    return o.map(x => H.join(...x)).join('');
  };
  H.fromName = s => String(s || '').trim().replace(/İ/g, 'i').replace(/(^|[\s-])I/g, '$1i').replace(/I/g, 'ı').toLowerCase().normalize('NFC').split(/[\s-]+/).filter(Boolean).map(word).filter(Boolean).join(' ');

  // Yazı dəftərinin "Adım" bölməsi
  D.nameBox = host => {
    let me = D.store.get('adim', { n: '', k: '' }), pad = null;
    host.innerHTML = `<div class="stack"><p class="muted">${t('Adınızı yazın, onu Hangul ilə göstərək. Sonra hecaları özünüz yazıb öyrənin.')}</p><form class="row"><input class="grow" name="n" maxlength="30" value="${esc(me.n)}" autocomplete="given-name" autocapitalize="words" spellcheck="false" aria-label="${t('Adınız')}" placeholder="${t('Adınız')}"><button class="btn">${t('Koreyaca yaz')}</button></form><div data-r></div></div>`;
    const r = D.$('[data-r]', host), stop = () => { if (pad) pad.destroy(); pad = null; };
    const show = () => {
      stop(); const k = me.k.replace(/[^가-힣 ]/g, '').trim(); if (!k) { r.innerHTML = ''; return; }
      const s = [...new Set([...k].filter(H.is))];
      r.innerHTML = `<div class="stack"><div style="text-align:center"><div class="ko" lang="ko" style="font-size:clamp(2.6rem,12vw,4.4rem);line-height:1.25">${esc(k)}</div><p class="muted">[${esc(H.latin(k))}]</p><div class="row mid">${D.sayBtn(k)}${D.sayBtn(k, { slow: 1 })}<button class="btn soft sm" data-act="copy" data-text="${esc(k)}">📋 ${t('Kopyala')}</button>${D.user && D.me ? `<button class="btn soft sm" data-nick>👤 ${t('Profilimdə göstər')}</button>` : ''}</div></div>
        <div class="lcards">${[...k].filter(H.is).map(c => `<div class="lcard"><span class="big ko" lang="ko">${c}</span><p><b>${esc(H.latin(c))}</b></p><p class="ko" lang="ko">${H.split(c).filter(Boolean).join(' + ')}</p></div>`).join('')}</div>
        <div data-p></div>
        <details><summary>${t('Başqa cür yazılır? Özünüz düzəldin')}</summary><p class="muted" style="margin:8px 0">${t('Bir adın koreyaca bir neçə yazılışı ola bilər. Pasport və ya sənəddəki yazılış varsa, onu işlədin.')}</p><form class="row" data-fix><input class="grow" name="k" lang="ko" maxlength="24" value="${esc(k)}" aria-label="${t('Koreyaca yazılışı')}"><button class="btn soft">${t('Yadda saxla')}</button></form></details></div>`;
      pad = D.writer(D.$('[data-p]', r), s);
      D.$('[data-fix]', r).onsubmit = e => { e.preventDefault(); const x = e.target.k.value.trim(); if (!/[가-힣]/.test(x)) return D.toast(t('Hangul hərfləri ilə yazın')); me.k = x; D.store.set('adim', me); show(); };
      const b = D.$('[data-nick]', r); if (b) b.onclick = async () => {
        const nick = `${me.n} · ${k}`.length <= 24 ? `${me.n} · ${k}` : k.slice(0, 24);
        if (!await D.ask(t('Profilimdə göstər'), t('Ləqəbiniz belə olacaq: {a}. Dostlarınız sizi bu adla görəcək və axtaracaq.', { a: nick }), t('Yadda saxla'))) return;
        try { await D.F.set('people/' + D.user.uid, { nick, nickLower: nick.toLowerCase() }, true); D.toast(t('Yadda saxlanıldı')); } catch (x) { D.toast(D.errText(x)); }
      };
    };
    D.$('form', host).onsubmit = e => { e.preventDefault(); const n = e.target.n.value.trim(), k = /[가-힣]/.test(n) ? n : H.fromName(n); if (!k) return D.toast(t('Adınızı latın hərfləri ilə yazın')); me = { n, k }; D.store.set('adim', me); show(); if (D.$('.ko', r)) D.audio.say(k); };
    show(); return { destroy: stop };
  };
})();
