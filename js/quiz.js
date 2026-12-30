/* Məşqlər: söz siyahısından və cümlələrdən avtomatik yaranır. Səhv cavab sona qayıdır. */
(function () {
  'use strict';
  const D = window.D, H = D.hangul, Q = D.quiz = {}, esc = D.esc;
  const ko = s => `<span class="ko" lang="${D.settings.course}">${esc(s)}</span>`;
  const others = (w, pool, n, key) => { const seen = new Set([key(w)]); return D.shuffle(pool).filter(x => { const k = key(x); if (!k || seen.has(k)) return false; seen.add(k); return true; }).slice(0, n); };

  // ---------- sual yaradanlar ----------
  Q.word = (w, pool, kind) => {
    const m = x => D.tr(x.tr);
    if (kind === 'mean') { const o = D.shuffle([w, ...others(w, pool, 3, m)]); return { t: 'mc', key: w.w, title: D.t('Bu nə deməkdir?'), big: w.w, say: w.w, sub: D.lat(w), opts: o.map(x => ({ h: esc(m(x)) })), ok: o.indexOf(w), show: w }; }
    if (kind === 'pick') { const o = D.shuffle([w, ...others(w, pool, 3, x => x.w)]); return { t: 'mc', key: w.w, title: D.t('Koreyaca hansıdır?'), txt: m(w), opts: o.map(x => ({ h: ko(x.w), say: x.w })), ok: o.indexOf(w), show: w }; }
    if (kind === 'hear') { const o = D.shuffle([w, ...others(w, pool, 3, x => x.w)]); return { t: 'mc', key: w.w, title: D.t('Dinləyin və seçin'), ear: w.w, say: w.w, opts: o.map(x => ({ h: ko(x.w) })), ok: o.indexOf(w), show: w }; }
    if (kind === 'type') return { t: 'type', key: w.w, title: D.t('Koreyaca yazın'), txt: m(w), ans: w.w, show: w };
    if (kind === 'speak') return { t: 'speak', key: w.w, title: D.t('Ucadan deyin'), big: w.w, sub: D.lat(w), txt: m(w), ans: w.w, show: w };
  };
  Q.letter = (c, all) => {
    const by = x => H.letterLatin(x), kind = Math.random() < .5, o = D.shuffle([c, ...others(c, all, 3, by)]);
    const show = { w: c, tr: [by(c), by(c)] };
    return kind ? { t: 'mc', key: '', letter: c, title: D.t('Bu hərf necə səslənir?'), big: c, opts: o.map(x => ({ h: esc(by(x)) })), ok: o.indexOf(c), show, after: H.letter(c).say }
      : { t: 'mc', key: '', letter: c, title: D.t('Dinləyin və hərfi seçin'), ear: H.letter(c).say, say: H.letter(c).say, txt: `[ ${by(c)} ]`, opts: o.map(x => ({ h: ko(x) })), ok: o.indexOf(c), show };
  };
  Q.build = (s, extra) => { const tk = D.toks(s.w).map(D.bare); const ex = D.shuffle(extra.filter(x => !tk.includes(x))).slice(0, 2); return { t: 'build', key: '', title: D.t('Cümləni yığın'), txt: D.tr(s.tr), tiles: D.shuffle([...tk, ...ex]), ans: tk.join(' '), show: s }; };
  Q.own = q => { const o = D.shuffle([q.a, ...q.wrong]); return { t: 'mc', key: '', title: '', txt: D.tr(q.q), opts: o.map(x => { const s = D.tr(x); return { h: H.has(s) || (D.ja && D.ja.has(s)) || (D.serq && D.serq.has(s)) ? ko(s) : esc(s) }; }), ok: o.indexOf(q.a), show: null, ansText: D.tr(q.a) }; };
  // Dərsin tapşırıqları (D.parseTasks)
  Q.task = x => {
    const b = { key: '', title: D.tr(x.head || []), ear: x.ear, say: x.ear }, s = x.w ? { w: x.w, tr: x.tr } : null;
    if (x.t === 'mc') return { ...Q.own({ q: x.q, a: x.a, wrong: x.wrong }), ...b };
    if (x.t === 'tf') return { ...b, t: 'mc', title: b.title || D.t('Doğru, yoxsa yanlış?'), txt: x.w, opts: [{ h: '⭕ ' + D.t('Doğru') }, { h: '❌ ' + D.t('Yanlış') }], ok: x.yes ? 0 : 1, show: s };
    if (x.t === 'fill') return { ...b, t: 'type', title: b.title || D.t('Boşluğu doldurun'), txt: x.gap, note: D.tr(x.tr), ans: x.ans, show: s };
    return { ...Q.build(x, []), ...(b.title ? { title: b.title } : {}), ear: b.ear };
  };
  Q.match = ws => ({ t: 'match', key: '', title: D.t('Cütləri tapın'), ws });

  Q.forLesson = L => {
    const pool = [...L.words, ...D.words().filter(w => !L.words.some(x => x.w === w.w))].filter(w => D.tr(w.tr)), near = L.words.length >= 4 ? L.words : pool, items = [];
    const jam = L.letters.filter(H.isJamo), fill = D.elifba[L.course] ? L.letters : L.course === 'ja' ? [...'あいうえ'] : [...'ㅏㅓㄱㄴ'];
    D.shuffle(jam).slice(0, 7).forEach(c => items.push(Q.letter(c, jam.length > 3 ? jam : [...jam, ...fill])));
    const kinds = ['mean', 'hear', 'pick', 'mean', 'type', 'pick', 'hear'];
    D.shuffle(L.words).slice(0, jam.length ? 5 : 8).forEach((w, i) => items.push(Q.word(w, near, w.w.length > ({ ko: 6, ja: 6 }[D.settings.course] || 16) && kinds[i % 7] === 'type' ? 'pick' : kinds[i % 7])));
    if (L.words.length >= 4) items.splice(items.length >> 1, 0, Q.match(D.shuffle(L.words).slice(0, 5)));
    const sent = [...L.grammar.flatMap(g => g.ex), ...L.dialogue].filter(s => { const n = D.toks(s.w).length; return n >= 2 && n <= 7; }), toks = sent.flatMap(s => D.toks(s.w)).map(D.bare);
    D.shuffle(sent).slice(0, 3).forEach(s => items.push(Q.build(s, toks)));
    D.shuffle(L.quiz).slice(0, 4).forEach(q => items.push(Q.own(q)));
    D.shuffle(L.drill).slice(0, 3).forEach(x => items.push(Q.task(x)));
    return items;
  };
  Q.forReview = ws => {
    const pool = D.words().filter(w => D.tr(w.tr));
    return ws.map(w => { const l = D.srs.level(w.w), k = l <= 1 ? ['mean', 'hear'] : l <= 3 ? ['pick', 'hear', 'mean'] : ['type', 'pick']; return Q.word(w, pool, w.w.length > ({ ko: 7, ja: 7 }[D.settings.course] || 16) ? 'mean' : k[Math.random() * k.length | 0]); });
  };

  // ---------- koreya klaviaturası ----------
  const ROWS = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', '⇧ㅋㅌㅊㅍㅠㅜㅡ⌫'], SH = { ㅂ: 'ㅃ', ㅈ: 'ㅉ', ㄷ: 'ㄸ', ㄱ: 'ㄲ', ㅅ: 'ㅆ', ㅐ: 'ㅒ', ㅔ: 'ㅖ' };
  const QW = Object.fromEntries([...'qwertyuiopasdfghjklzxcvbnm'].map((k, i) => [k, [...'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡ'][i]]));
  D.keyboard = (host, onText, input) => {
    if (D.settings.course !== 'ko') return D.french.keyboard(host, onText, input);
    let j = [], up = false;
    const draw = () => { host.innerHTML = `<div class="kb">${ROWS.map(r => `<div>${[...r].map(k => `<button type="button" data-k="${k}" class="${'⇧⌫'.includes(k) ? 'w' : ''}" ${k === '⌫' ? `aria-label="${D.t('Sil')}"` : k === '⇧' ? 'aria-label="Shift"' : ''}>${up && SH[k] ? SH[k] : k}</button>`).join('')}</div>`).join('')}<div><button type="button" data-k=" " class="w" style="max-width:240px">${D.t('boşluq')}</button></div></div>`; };
    const hit = k => { if (k === '⇧') { up = !up; return draw(); } if (k === '⌫') j.pop(); else j.push(up && SH[k] ? SH[k] : k); if (up) { up = false; draw(); } onText(H.compose(j)); };
    host.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) hit(b.dataset.k); });
    draw();
    return { key(e) { if (e.ctrlKey || e.metaKey || e.altKey) return false; if (e.key === 'Backspace') { hit('⌫'); return true; } if (e.key === ' ') { hit(' '); return true; }
      if (H.isJamo(e.key)) { j.push(e.key); onText(H.compose(j)); return true; } const c = QW[e.key.toLowerCase()]; if (!c) return false; j.push(e.shiftKey && SH[c] ? SH[c] : c); onText(H.compose(j)); return true; } };
  };

  // ---------- məşqi aparan ----------
  Q.run = (host, items, opt = {}) => {
    const total = items.length, queue = items.map(q => ({ q, first: true })); let done = 0, right = 0, locked = false, cur, keyH = null, dead = false, combo = 0; const missed = [];
    host.innerHTML = `<div class="quiz"><div class="row"><span class="muted" data-n></span><div class="bar grow" role="progressbar" aria-label="${D.t('Gedişat')}"><i style="width:0"></i></div></div><div data-body class="stack"></div><div data-v aria-live="polite"></div></div>`;
    const body = D.$('[data-body]', host), v = D.$('[data-v]', host), bar = D.$('.bar i', host), num = D.$('[data-n]', host);
    const stat = () => { bar.style.width = done / total * 100 + '%'; num.textContent = `${Math.min(done + 1, total)} / ${total}`; };
    const finish = () => { cleanup(); opt.onDone(total ? Math.round(right / total * 100) : 100, missed); };
    const cleanup = () => { dead = true; document.removeEventListener('keydown', keys); D.audio.stop(); };
    const verdict = (ok, note) => {
      locked = true; const { q, first } = cur; D.audio.beep(ok);
      if (first) { if (ok) right++; else missed.push(q); if (q.key) D.srs.grade(q.key, ok); if (q.letter && ok) D.p.letters[q.letter] = Math.max(1, D.p.letters[q.letter] || 0); }
      combo = ok ? combo + 1 : 0;
      if (q.letter && !ok) (D.p.weak = D.p.weak || {})[q.letter] = 1;
      if (ok || opt.once) done++; else queue.push({ q, first: false }); stat(); D.saveProgress();
      const s = q.show; // hərf suallarında çaşdırıcı tərcümə göstərmə
      const line = s ? `<span class="grow">${ko(s.w)} ${D.latin(s) && !q.letter ? `<span class="lat">[${esc(D.latin(s))}]</span>` : ''}<br>${esc(D.tr(s.tr))}</span>` : q.ansText && !ok ? `<span class="grow">${H.has(q.ansText) || (D.ja && D.ja.has(q.ansText)) || (D.serq && D.serq.has(q.ansText)) ? ko(q.ansText) : esc(q.ansText)}</span>` : '<span class="grow"></span>';
      v.innerHTML = `<div class="verdict ${ok ? '' : 'no'}"><b>${D.icon(ok ? 'check' : 'x')} ${ok ? (combo >= 4 ? D.t('Ardıcıl {n} düzgün!', { n: combo }) : D.t('Düzdür')) : D.t('Düzgün cavab')}</b>${note ? `<span class="muted">${esc(note)}</span>` : ''}${line}${s && !q.letter ? D.sayBtn(s.w, { sm: 1 }) : ''}<button class="btn" data-next>${D.t('Davam et')}</button></div>`;
      const n = D.$('[data-next]', v); n.onclick = next; n.focus({ preventScroll: true }); if (innerWidth < 900) n.scrollIntoView({ block: 'nearest' });
      const a = q.after || (s && q.t !== 'match' && !q.ear && s.w); if (a && !(q.say && !ok)) D.audio.say(q.letter && H.isJamo(a) ? H.letter(a).say : a);
    };
    const head = q => `<div class="q-ask">${q.title ? `<p class="muted">${esc(q.title)}</p>` : ''}${q.ear ? `<div class="row mid"><button class="btn big" data-act="say" data-text="${esc(q.ear)}">${D.icon('sound')} ${D.t('Dinlə')}</button>${D.sayBtn(q.ear, { slow: 1 })}</div>` : ''}${q.big ? ko(q.big) : ''}${q.sub || ''}${q.txt ? `<div class="txt" ${H.has(q.txt) ? 'style="font-family:Quicksand,var(--ko)"' : D.serq && D.serq.is() ? 'dir="auto"' : D.ja && D.ja.has(q.txt) ? 'lang="ja" style="font-family:var(--ko)"' : ''}>${esc(D.serq && D.serq.is() && /[a-zəа-я]/i.test(q.txt) ? D.serq.iso(q.txt) : q.txt)}</div>` : ''}${q.note ? `<p class="muted">${esc(q.note)}</p>` : ''}</div>`;
    let handlers = {};
    const show = {
      mc(q) {
        body.innerHTML = head(q) + `<div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}">${o.h}</button>`).join('')}</div>`;
        const bs = D.$$('.opt', body), pick = i => { if (locked || !bs[i]) return; bs.forEach(b => b.disabled = true); bs[q.ok].classList.add('good'); if (i !== q.ok) bs[i].classList.add('wrong'); verdict(i === q.ok); };
        bs.forEach((b, i) => b.onclick = () => pick(i)); handlers.key = e => { const n = +e.key; if (n >= 1 && n <= bs.length) { pick(n - 1); return true; } };
        if (q.say) D.audio.say(q.say);
      },
      build(q) {
        const got = []; body.innerHTML = head(q) + `<div class="tiles line" data-l></div><div class="tiles">${q.tiles.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="row mid"><button class="btn" data-ok disabled>${D.t('Yoxla')}</button></div>`;
        const l = D.$('[data-l]', body), ok = D.$('[data-ok]', body);
        const draw = () => { l.innerHTML = got.map((i, k) => `<button class="tile" data-b="${k}">${esc(q.tiles[i])}</button>`).join(''); D.$$('[data-i]', body).forEach(b => b.disabled = got.includes(+b.dataset.i)); ok.disabled = !got.length; };
        body.onclick = e => { if (locked) return; const a = e.target.closest('[data-i]'), b = e.target.closest('[data-b]'); if (a && !a.disabled) { got.push(+a.dataset.i); draw(); } else if (b) { got.splice(+b.dataset.b, 1); draw(); } };
        ok.onclick = () => { if (locked) return; ok.disabled = true; verdict(got.map(i => q.tiles[i]).join(' ') === q.ans); };
      },
      type(q) {
        let val = ''; body.innerHTML = head(q) + `<div class="typed ko" data-t aria-live="polite" ${D.settings.course === 'ko' ? '' : 'hidden'}></div><div data-kb></div><div class="row mid"><button class="btn soft" data-skip>${D.t('Bilmirəm')}</button><button class="btn" data-ok>${D.t('Yoxla')}</button></div>`;
        const box = D.$('[data-t]', body), kb = D.keyboard(D.$('[data-kb]', body), t => { if (!locked) { val = t; box.textContent = t; } });
        const n = s => s.replace(/[\s.,!?]/g, ''), check = () => { if (locked || !val.trim()) return; if (kb.input) kb.input.blur(); if (D.settings.course !== 'ko') { const r = D.french.check(val, q.ans); return verdict(!!r, r === 'ok' ? '' : r ? D.t('Hərf işarəsinə diqqət edin: {a}', { a: q.ans }) : val); } verdict(n(val) === n(q.ans), n(val) === n(q.ans) ? '' : val); };
        if (kb.input) kb.input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } });
        D.$('[data-ok]', body).onclick = check; D.$('[data-skip]', body).onclick = () => locked || verdict(false);
        handlers.key = e => { if (e.key === 'Enter') { if (e.target.closest && e.target.closest('button')) return false; check(); return true; } return kb.key(e); };
      },
      speak(q) {
        body.innerHTML = head(q) + `<div class="row mid">${D.sayBtn(q.ans)}<button class="btn big" data-m>${D.icon('mic')} ${D.t('Danış')}</button></div><p class="muted" style="text-align:center" data-h></p><div class="row mid"><button class="btn plain" data-skip>${D.t('İndi danışa bilmirəm')}</button></div>`;
        const h = D.$('[data-h]', body), m = D.$('[data-m]', body); let tries = 0;
        m.onclick = async () => { if (locked) return; m.disabled = true; h.textContent = D.t('Dinləyirəm…'); try { const r = await D.audio.listen(); if (dead || locked) return; const best = r.map(x => [D.audio.similar(x, q.ans), x]).sort((a, b) => b[0] - a[0])[0]; if (best[0] >= .8) return verdict(true, D.t('{n}% oxşar', { n: Math.round(best[0] * 100) })); h.textContent = D.t('Eşitdiyim: {t}. Bir də cəhd edin.', { t: best[1] }); if (++tries >= 3) verdict(false); } catch (e) { h.textContent = D.micError(e); } m.disabled = false; };
        D.$('[data-skip]', body).onclick = () => { if (locked) return; done++; right++; stat(); next(); };
      },
      match(q) {
        const L = D.shuffle(q.ws), R = D.shuffle(q.ws); let sel = null, left = q.ws.length, bad = 0;
        body.innerHTML = head(q) + `<div class="opts">${L.map((w, i) => `<button class="opt" data-w="${esc(w.w)}" data-s="a">${ko(w.w)}</button><button class="opt" data-w="${esc(R[i].w)}" data-s="b">${esc(D.tr(R[i].tr))}</button>`).join('')}</div>`;
        body.onclick = e => { const b = e.target.closest('[data-w]'); if (!b || b.disabled || locked) return; if (b.dataset.s === 'a') D.audio.say(b.dataset.w);
          if (!sel || sel.dataset.s === b.dataset.s) { sel && sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
          const a = sel; sel = null; a.classList.remove('sel');
          if (a.dataset.w === b.dataset.w) { [a, b].forEach(x => { x.disabled = true; x.classList.add('gone'); }); if (!--left) verdict(bad < 3); } else { bad++; [a, b].forEach(x => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 400); }); } };
      }
    };
    const next = () => { if (dead) return; v.innerHTML = ''; if (!queue.length) return finish(); cur = queue.shift(); locked = false; handlers = {}; body.onclick = null; if (cur.q.t === 'match' && !cur.first) { done++; stat(); return next(); } show[cur.q.t](cur.q); if (innerWidth < 900) { const y = host.getBoundingClientRect().top; if (y < 0 || y > innerHeight / 2) window.scrollTo(0, scrollY + y - 12); } };
    const keys = e => { if (D.$('#modal') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (locked) return; if (handlers.key && handlers.key(e)) e.preventDefault(); };
    document.addEventListener('keydown', keys); stat(); next();
    return { destroy: cleanup };
  };
  D.micError = e => ({ 'not-allowed': D.t('Mikrofona icazə verilməyib. Brauzerin ünvan sətrindən icazə verin.'), 'no-speech': D.t('Səs eşidilmədi. Mikrofona yaxın danışın.'), network: D.t('Tələffüz yoxlaması üçün internet lazımdır.'), unsupported: D.t('Bu brauzer danışığı tanımır. Chrome, Edge və ya Safari işlədin.') }[e.message] || D.t('Alınmadı. Bir də cəhd edin.'));
  Q.result = (score, title, btns, extra) => `<div class="score"><span style="font-size:44px">🎀</span><h2>${esc(title)}</h2><div class="n">${score}%</div><p>${score === 100 ? D.t('Heç bir səhv yoxdur. Əla!') : score >= 80 ? D.t('Çox yaxşı! Səhvləriniz təkrarda yenə qarşınıza çıxacaq.') : D.t('Yaxşı başlanğıcdır. Dərsə bir də baxıb yenidən cəhd edin.')}</p>${extra || ''}<div class="row mid">${btns}</div></div>`;
})();
