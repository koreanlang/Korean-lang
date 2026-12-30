/* Səhifələr: Dərslər (rəf), dərs kitabı, Sözlər, Yazı, Hekayələr */
(function () {
  'use strict';
  const D = window.D, H = D.hangul, esc = D.esc, t = D.t;
  const ko = s => `<span class="ko" lang="${D.settings.course}">${esc(s)}</span>`;
  const seg = (items, cur, act) => `<div class="seg" role="group">${items.map(([id, n]) => `<button data-act="${act}" data-id="${id}" aria-pressed="${id === cur}">${n}</button>`).join('')}</div>`;
  D.seg = seg; D.koSpan = ko;
  const done = id => D.p.lessons[id];
  const LS = () => { const v = D.level(); return D.lessons().filter(l => l.level === v); };   // seçilmiş səviyyənin dərsləri
  const nextLesson = () => { const a = LS(); return a.find(l => !done(l.id)) || a[a.length - 1]; };

  // ================= SOL SÜTUN =================
  // items: { head } və ya { id, label, right, on, ok }
  D.side = (title, act, items, foot, extra) => `<div class="sidecol"><nav class="side" aria-label="${esc(title)}"><h2 class="side-t">${title}</h2><div class="side-list">${items.map(i => i.head ? `<h3>${esc(i.head)}</h3>` : `<button data-act="${act}" data-id="${esc(i.id)}" ${i.on ? 'aria-current="true"' : ''}><span>${esc(i.label)}</span>${i.right ? `<small>${esc(i.right)}</small>` : ''}${i.ok ? '<small>✅</small>' : ''}</button>`).join('')}</div>${foot || ''}</nav>${extra || ''}</div>`;
  const seeSide = () => { D.$$('.coursebar [aria-pressed=true]').forEach(b => { const p = b.parentElement; p.scrollLeft = b.offsetLeft - p.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2; }); const l = D.$('.side-list'), b = l && l.querySelector('[aria-current]'); if (b) { l.scrollTop = b.offsetTop - l.clientHeight / 2 + 30; l.scrollLeft = b.offsetLeft - l.clientWidth / 2 + b.offsetWidth / 2; } };
  D.weak = () => Object.keys(D.p.weak || {}).filter(c => D.p.weak[c]);

  // ================= RƏF =================
  let sel = null;
  // Dil və səviyyə seçimi
  const pillRow = (label, act, items, cur) => `<div class="row" role="group" aria-label="${label}">${items.map(x => `<button class="fpill sm" data-act="${act}" data-id="${x.id}" aria-pressed="${x.id === cur}">${x.icon ? x.icon + ' ' : ''}${esc(D.tr(typeof x.name === 'string' ? x.name.split('|').map(s => s.trim()) : x.name))}</button>`).join('')}</div>`;
  const courseBar = D.courseBar = () => `<div class="coursebar">${D.cfg.courses.length > 1 ? pillRow(t('Öyrəndiyim dil'), 'course', D.cfg.courses, D.settings.course) : ''}${D.levels().length > 1 ? pillRow(t('Səviyyə'), 'level', D.levels(), D.level()) : ''}${D.settings.course === 'ko' ? `<button class="btn soft sm nobow" data-act="go" data-to="write/ad">🪪 ${t('Adım koreyaca')}</button>` : ''}${['ko', 'ja'].includes(D.settings.course) ? `<button class="btn sm nobow padbtn" data-act="go" data-to="write">✍️ ${t('Yazı dəftəri')}</button>` : ''}</div>`;
  D.acts.course = b => { D.setCourse(b.dataset.id); D.render(true); };
  D.acts.level = b => { D.setLevel(b.dataset.id); D.render(true); };
  D.onEvent('course', () => { wt = ''; wq = ''; ci = 0; sel = null; });
  D.views.home = main => {
    const ls = LS(), bar = courseBar(); if (!ls.length) { main.innerHTML = `${bar}<div class="stack"><div class="panel empty"><h2>${t('Bu səviyyənin dərsləri hazırlanır')} ✨</h2><p>${t('Hələlik başqa səviyyəni seçin.')}</p></div><div id="classBox"></div></div>`; if (D.renderAssignments) D.renderAssignments(D.$('#classBox')); return; }
    if (!ls.some(l => l.id === sel)) sel = nextLesson().id;
    const items = []; let u = null; ls.forEach(l => { const x = D.tr(l.unit); if (x !== u) { items.push({ head: x }); u = x; } items.push({ id: l.id, label: D.tr(l.title), on: l.id === sel, ok: !!done(l.id) }); });
    const n = ls.filter(l => done(l.id)).length;
    main.innerHTML = `${bar}<div class="home">${D.side(`${t('Dərslər')} · ${D.lbl('lessons')}`, 'pickLesson', items, `<p class="muted" style="margin-top:12px">${t('Öyrənmə yolu')}: ${n} / ${ls.length}</p><div class="bar"><i style="width:${n / ls.length * 100}%"></i></div>`)}
      <div class="stack"><div class="panel shelfbox"><p class="hint">${t('Sürüşdürün, oxlara basın və ya karta klikləyin')} ✨</p><div class="shelf" id="shelf">${ls.map(l => `<button class="vol" data-act="volume" data-id="${esc(l.id)}"><span class="em">${l.icon ? esc(l.icon) : '📚'}</span><b>${esc(D.tr(l.title))}</b><span class="ko">${esc(l.native)}</span>${done(l.id) ? '<span class="ok">✅</span>' : ''}</button>`).join('')}<button class="iconbtn prev" data-act="shelf" data-d="-1" aria-label="${t('Əvvəlki dərs')}">‹</button><button class="iconbtn next" data-act="shelf" data-d="1" aria-label="${t('Növbəti dərs')}">›</button></div><p class="cap" id="cap"></p></div><div id="classBox"></div><div id="book"></div></div></div>`;
    place(); swipe(D.$('#shelf')); openBook(D.lesson(sel), D.$('#book')); D.onLeave(stopAll); if (D.renderAssignments) D.renderAssignments(D.$('#classBox'));
  };
  const place = () => {
    const ls = LS(), k = Math.max(0, ls.findIndex(l => l.id === sel)), l = ls[k], box = D.$('#shelf'); if (!box) return; const w = Math.min(1, box.clientWidth / 860);
    D.$$('.vol').forEach((v, i) => { const d = i - k, a = Math.abs(d), x = Math.sign(d) * [0, 165, 268, 345][Math.min(3, a)] * Math.max(.62, w); v.classList.toggle('on', !d); v.style.transform = `translateX(${x}px) scale(${[1, .83, .73, .63][Math.min(3, a)]})`; v.style.zIndex = 20 - a; v.style.opacity = a > 3 ? 0 : [1, .92, .7, .42][a]; v.style.pointerEvents = a > 3 ? 'none' : ''; v.tabIndex = a > 1 ? -1 : 0; });
    D.$$('.side-list button').forEach(b => b.dataset.id === sel ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); seeSide();
    D.$('#cap').textContent = `${D.tr(l.title)} · ${l.native} ${k + 1} / ${ls.length}`;
  };
  D.onResize = place;
  const choose = id => { if (id === sel && book.L && book.L.id === id) { const b = D.$('#book'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } sel = id; if (D.current === 'lesson') { D.current = 'home'; history.replaceState(null, '', '#/'); } place(); openBook(D.lesson(id), D.$('#book')); };
  D.acts.pickLesson = b => choose(b.dataset.id);
  D.acts.volume = b => choose(b.dataset.id);
  D.acts.shelf = b => { const ls = LS(), k = ls.findIndex(l => l.id === sel) + +b.dataset.d; if (ls[k]) choose(ls[k].id); };
  const swipe = el => { let x = null; el.addEventListener('touchstart', e => { x = e.touches[0].clientX; }, { passive: true }); el.addEventListener('touchend', e => { if (x == null) return; const d = e.changedTouches[0].clientX - x; x = null; if (Math.abs(d) > 40) D.acts.shelf({ dataset: { d: d < 0 ? 1 : -1 } }); }); };
  // Bulud yenilənməsi dərsin ortasında səhifəni dəyişməsin
  D.busy = () => !!quiz || (D.current === 'home' && book.k > 0) || D.current === 'lesson';

  // ================= DƏRS KİTABI =================
  let quiz = null, pad = null, book = {};
  const stopAll = () => { if (quiz) quiz.destroy(); if (pad) pad.destroy(); quiz = pad = null; D.audio.stop(); book.play = null; };
  const wordCard = (w, sm) => `<div class="wordcell">${D.sayBtn(w.w, { sm: 1 })}<button class="flip" data-act="flip" data-say="${esc(w.w)}"><span><span class="face ${w.w.length > (D.settings.course === 'ja' ? 5 : 6) ? 'l' : ''}">${ko(w.w)}${D.lat(w)}</span><span class="face back"><b>${esc(D.tr(w.tr))}</b><span class="lat ko">${esc(w.w)}</span></span></span></button></div>`;
  D.acts.flip = b => { b.classList.toggle('on'); if (b.classList.contains('on') && b.dataset.say) D.audio.say(b.dataset.say); };
  const example = x => `<div class="ex">${D.sayBtn(x.w, { sm: 1 })}<div class="grow">${ko(x.w)}${D.rd(x.w)}<div>${esc(D.tr(x.tr))}</div></div></div>`;
  // Hərf kartları: səs, yazılış, izah, nümunə söz
  const lettersHtml = L => L.letters.length ? `<div class="lcards">${L.letters.map(c => { const jam = H.isJamo(c), i = jam ? H.letter(c) : null, sq = D.elifba[L.course], has = w => sq ? w.w.includes(c) : i && i.ja ? D.ja.inWord(c, w) : jam ? [...w.w].some(x => H.is(x) && H.split(x).includes(c)) : w.w.includes(c), w = L.words.find(has) || D.words().find(has), d = sq ? D.elifba.about(c) : i && i.ja ? D.ja.about(c) : jam ? D.tr((D.letterInfo || {})[c]) : H.split(c).filter(Boolean).join(' + '); return `<div class="lcard"><div class="row between"><span class="big ko">${c}</span><span class="row" style="gap:5px">${D.sayBtn(jam ? i.say : c, { sm: 1 })}<button class="iconbtn sm" data-act="writeLetter" data-c="${c}" aria-label="${t('Yazılışı')}: ${c}">✍️</button></span></div><p><b>${esc(jam ? H.letterLatin(c) : H.latin(c))}</b> ${jam ? `<b class="ko muted">${i.name}</b>` : ''}</p><p>${esc(d)}</p>${w ? `<p>${D.sayBtn(w.w, { sm: 1 })} ${ko(w.w)} <i>${esc(D.latin(w))}</i> — ${esc(D.tr(w.tr))}</p>` : ''}</div>`; }).join('')}</div>` : '';
  D.acts.writeLetter = b => { let w; const set = (book.L && book.L.letters.includes(b.dataset.c)) ? book.L.letters : [b.dataset.c], m = D.modal(t('Yazılış'), '<div data-w></div>', { wide: 1, onClose: () => w && w.destroy() }); w = D.writer(D.$('[data-w]', m), set, b.dataset.c); };
  // Dərsin hərflərini növlərinə ayır: saitlər, samitlər, qoşa samitlər, birləşmiş saitlər, hecalar
  const letterSets = L => { const used = new Set(), g = ['v', 'c', 'm', 'd'].map(k => [SETS[k][0], L.letters.filter(c => SETS[k][1].includes(c) && used.add(c))]); if (D.elifba[L.course]) return [['Hərflər', L.letters]]; if (L.course === 'ja') { g.push(['Hecalar', L.letters.filter(D.ja.isKana)], ['Kanci', L.letters.filter(D.ja.isKanji)]); return g.filter(x => x[1].length); } g.push(['Hecalar', L.letters.filter(c => !used.has(c))]); return g.filter(x => x[1].length); };
  // Tapşırıqları səhifənin içində işlət
  const runTasks = (h, tasks) => { if (!h || !tasks.length) return; quiz = D.quiz.run(h, tasks.map(D.quiz.task), { stay: 1, onDone: s => { quiz = null; D.addXP(5); h.innerHTML = D.quiz.result(s, t('Tapşırıqlar bitdi'), `<button class="btn soft" data-again>${D.icon('repeat')} ${t('Yenidən')}</button>`, '<p class="muted">+5 XP</p>'); D.$('[data-again]', h).onclick = () => runTasks(h, tasks); } }); };
  const lineHtml = (l, i) => `<div class="sline" data-l="${i}"><div class="story" lang="${D.settings.course}">${l.who ? `<b class="muted ko" style="font-size:1rem">${esc(l.who)}</b>` : ''}${D.toks(l.w).map(x => `<button data-word="${esc(x)}">${esc(x)}</button>`).join('')}${D.sayBtn(l.w, { sm: 1 })}</div>${D.rd(l.w)}<div class="tr" hidden>${esc(D.tr(l.tr))}</div></div>`;
  const textPage = (el, P) => {
    const box = D.$('[data-text-box]', el), open = D.$('[data-open]', el), trb = D.$('[data-trs]', el), all = D.$('[data-all]', el);
    if (open) open.onclick = () => { box.hidden = !box.hidden; open.setAttribute('aria-pressed', !box.hidden); open.textContent = box.hidden ? t('Mətni göstər') : t('Mətni gizlət'); trb.hidden = box.hidden; };
    trb.onclick = () => { const xs = D.$$('.tr', box), on = xs[0].hidden; xs.forEach(x => { x.hidden = !on; }); trb.setAttribute('aria-pressed', on); };
    all.onclick = async () => { const me = book.play = {}; for (const [i, l] of P.lines.entries()) { const e = D.$(`[data-l="${i}"]`, box); if (book.play !== me || !e) return; e.style.background = 'var(--panel)'; await D.audio.say(l.w); e.style.background = ''; if (book.play !== me) return; await new Promise(r => setTimeout(r, 350)); } };
    runTasks(D.$('[data-tasks]', el), P.tasks);
  };
  const textHtml = (P, hide, tip) => `<p class="muted">${tip}</p><div class="row" style="margin:12px 0"><button class="btn" data-all>${D.icon('play')} ${t('Hamısını dinlə')}</button>${hide ? `<button class="btn soft" data-open aria-pressed="false">${t('Mətni göstər')}</button>` : ''}<button class="btn soft" data-trs ${hide ? 'hidden' : ''}>🌐 ${t('Tərcümə')}</button></div><div data-text-box ${hide ? 'hidden' : ''}>${P.lines.map(lineHtml).join('')}</div>${P.tasks.length ? `<section><h2>${t('Suallar')}</h2><div data-tasks style="margin-top:12px"></div></section>` : ''}`;
  const samples = xs => xs.length ? `<button class="btn soft sm" data-show>${t('Nümunəni göstər')}</button><div data-ex hidden>${xs.map(example).join('')}</div>` : '';
  const wireSamples = el => D.$$('[data-show]', el).forEach(b => { b.onclick = () => { const x = b.nextElementSibling; x.hidden = !x.hidden; b.textContent = x.hidden ? t('Nümunəni göstər') : t('Nümunəni gizlət'); }; });
  const speakGo = el => { wireSamples(el); D.$$('[data-mic]', el).forEach(b => { b.onclick = async () => {
    const out = b.closest('section').querySelector('[data-heard]'); if (!D.audio.canListen()) { out.textContent = navigator.onLine ? D.micError({ message: 'unsupported' }) : D.micError({ message: 'network' }); return; }
    b.disabled = true; out.textContent = t('Dinləyirəm…'); try { const r = await D.audio.listen(); out.innerHTML = `${t('Eşitdiyim')}: ${ko(r[0] || '')}`; if (r[0] && !b.dataset.did) { b.dataset.did = 1; D.addXP(3); } } catch (e) { out.textContent = D.micError(e); } b.disabled = false; }; }); };
  const writeGo = (el, L) => { wireSamples(el);
    const k = 'yazi_' + L.id, ta = D.$('textarea', el), n = D.$('[data-n]', el), kb = D.$('[data-kb]', el), saved = D.store.get(k, ''); ta.value = saved; let base = '';
    const upd = () => { n.textContent = t('{n} simvol', { n: ta.value.trim().length }); if (!book.preview || book.L !== book.preview) D.store.set(k, ta.value); }; upd();
    ta.oninput = () => { upd(); if (!kb.hidden) keys(); };
    const keys = () => { if (D.settings.course !== 'ko') { if (!kb.firstChild) { const h = document.createElement('div'); kb.append(h); D.keyboard(h, upd, ta); } return; } base = ta.value; const h = document.createElement('div'); kb.replaceChildren(h); D.keyboard(h, x => { ta.value = base + x; upd(); }); };
    D.$('[data-kbb]', el).onclick = e => { kb.hidden = !kb.hidden; e.currentTarget.setAttribute('aria-pressed', !kb.hidden); if (!kb.hidden) keys(); };
    D.$('[data-hear]', el).onclick = () => { const s = ta.value.trim(); s ? D.audio.say(s) : D.toast(t('Əvvəlcə nəsə yazın')); };
  };
  const PAGES = {
    intro: { n: () => t('Giriş'), has: () => true, html: L => `<p class="goal">${esc(D.tr(L.goal))}</p>${D.safeImg(L.image) ? `<img src="${L.image}" alt="" style="max-width:100%;border-radius:12px;margin-top:14px">` : ''}<section>${D.rich(D.tr(L.text))}</section>` },
    letters: { n: () => t('Yazı dəftəri'), has: L => L.letters.length, html: L => { const g = letterSets(L); return `<p class="muted">${t('Əvvəl yazılışa baxın, sonra barmağınızla və ya siçanla özünüz yazın.')}</p>${g.length > 1 ? `<div class="row" data-lsets style="margin-top:12px">${g.map(([n], i) => `<button class="fpill sm" data-i="${i}">${t(n)}</button>`).join('')}</div>` : ''}<div data-writer></div><section data-lcards style="margin-top:22px"></section>`; },
      go: (el, L) => { const g = letterSets(L), show = i => { if (pad) pad.destroy(); pad = D.writer(D.$('[data-writer]', el), g[i][1]); D.$('[data-lcards]', el).innerHTML = `<h2>${t(g[i][0])}</h2>${lettersHtml({ letters: g[i][1], words: L.words })}`; D.$$('[data-lsets] button', el).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }; const h = D.$('[data-lsets]', el); if (h) h.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { D.audio.stop(); show(+b.dataset.i); } }; show(0); } },
    words: { n: () => t('Sözlər'), has: L => L.words.length, html: L => `<p class="muted">${t('Kartı çevirin: arxasında tərcüməsi var.')}</p><div class="words" style="margin-top:14px">${L.words.map(w => wordCard(w)).join('')}</div>${['ko', 'ja'].includes(D.settings.course) ? `<div class="row" style="margin-top:16px"><button class="btn soft" data-act="speakDrill" data-id="${esc(L.id)}">${D.icon('mic')} ${t('Tələffüzü yoxla')}</button></div>` : ''}` },
    grammar: { n: () => t('Qrammatika'), has: L => L.grammar.length, html: L => `${L.grammar.map(g => `<section class="gram"><h2>${esc(D.tr(g.title))}</h2>${D.rich(D.tr(g.text))}${g.ex.map(example).join('')}</section>`).join('')}` },
    drill: { n: () => t('Tapşırıqlar'), has: L => L.drill.length, html: () => '<div data-tasks></div>', go: (el, L) => runTasks(D.$('[data-tasks]', el), L.drill) },
    dialogue: { n: () => t('Dialoq'), has: L => L.dialogue.length, html: L => { const w = [...new Set(L.dialogue.map(d => d.who))]; return `<div class="row"><button class="btn" data-act="playDialogue">${D.icon('play')} ${t('Hamısını dinlə')}</button><button class="btn soft" data-act="hideTr" aria-pressed="false">${t('Tərcüməni gizlət')}</button></div><div data-dlg style="margin-top:14px">${L.dialogue.map((d, i) => `<div class="turn ${w.indexOf(d.who) % 2 ? 'b' : ''}" data-i="${i}"><b class="who ko">${esc(d.who)}</b><button class="say" data-act="say" data-text="${esc(d.w)}">${ko(d.w)}${D.rd(d.w)}<span class="tr">${esc(D.tr(d.tr))}</span></button></div>`).join('')}</div>${D.tr(L.note) ? `<div class="note"><h3>${t('Mədəniyyət qeydi')}</h3>${D.rich(D.tr(L.note))}</div>` : ''}`; } },
    listen: { n: () => t('Dinləmə'), has: L => L.listen.lines.length, html: L => textHtml(L.listen, true, t('Əvvəlcə mətnə baxmadan dinləyin, sonra suallara cavab verin.')), go: (el, L) => textPage(el, L.listen) },
    read: { n: () => t('Oxu'), has: L => L.read.lines.length, html: L => textHtml(L.read, false, t('Mətni oxuyun. Bilmədiyiniz sözə toxunun.')), go: (el, L) => textPage(el, L.read) },
    speak: { n: () => t('Danışıq'), has: L => L.speak.length, html: L => `<p class="muted">${t('Sualı dinləyin və öz cavabınızı ucadan deyin.')}</p>${L.speak.map(q => `<section>${example(q)}<div class="row" style="margin-top:8px"><button class="btn" data-mic>${D.icon('mic')} ${t('Cavab ver')}</button></div><p class="muted" data-heard aria-live="polite" style="margin:8px 0"></p>${samples(q.ex)}</section>`).join('')}`, go: speakGo },
    write: { n: () => t('Yazı'), has: L => D.tr(L.write.text) || L.write.ex.length, html: L => `<section>${D.rich(D.tr(L.write.text))}</section><textarea rows="6" lang="${D.settings.course}" spellcheck="false" aria-label="${t('Yazı')}" style="margin-top:14px;font-family:Quicksand,var(--ko);font-size:1.15rem"></textarea><div class="row between" style="margin:8px 0 14px"><span class="muted"><span data-n></span> · ${t('Bu cihazda yadda qalır')}</span><span class="row"><button class="btn soft sm" data-kbb aria-pressed="false">⌨️ ${t('Koreya klaviaturası')}</button><button class="btn soft sm" data-hear>${D.icon('sound')} ${t('Dinlə')}</button></span></div><div data-kb hidden></div>${samples(L.write.ex)}`, go: writeGo },
    note: { n: () => t('Qeyd'), has: L => !L.dialogue.length && D.tr(L.note), html: L => `<h1>${t('Bilirsinizmi?')}</h1><section>${D.rich(D.tr(L.note))}</section>` },
    practice: { n: () => t('Məşq'), has: () => true, html: () => '<div data-quiz></div>', go: (el, L) => { const h = D.$('[data-quiz]', el); quiz = D.quiz.run(h, D.quiz.forLesson(L), { onDone: s => finishLesson(h, L, s) }); } }
  };
  const finishLesson = (h, L, score) => {
    const old = done(L.id), first = !old, xp = first ? 40 : 10;
    D.p.lessons[L.id] = { score: Math.max(score, old ? old.score : 0), ts: Date.now(), n: (old ? old.n || 1 : 0) + 1 };
    L.words.forEach(w => D.srs.add(w.w)); D.addXP(xp);
    const ls = LS(), nx = ls[ls.findIndex(l => l.id === L.id) + 1 || ls.length]; if (nx) sel = nx.id;
    h.innerHTML = D.quiz.result(score, t('Dərs bitdi'), `<button class="btn soft" data-act="page" data-id="practice">${D.icon('repeat')} ${t('Məşqi təkrarla')}</button>${nx ? `<button class="btn" data-act="go" data-to="lesson/${encodeURIComponent(nx.id)}">${t('Növbəti dərs')}: ${esc(D.tr(nx.title))}</button>` : `<button class="btn" data-act="go" data-to="">${t('Rəfə qayıt')}</button>`}`, `<p class="muted">+${xp} XP${L.words.length ? '. ' + t('{n} söz təkrar siyahınıza düşdü.', { n: L.words.length }) : ''}</p>`);
  };
  const openPage = (id, jump) => {
    stopAll(); const L = book.L, ids = book.ids, k = Math.max(0, ids.indexOf(id)); book.k = k; book.seen.add(ids[k]);
    const el = D.$('#page'), P = PAGES[ids[k]]; el.innerHTML = P.html(L); if (P.go) P.go(el, L);
    D.$$('.steps button').forEach(b => { b.classList.toggle('seen', book.seen.has(b.dataset.id)); b.dataset.id === ids[k] ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    const cur = D.$('.steps [aria-current]'); if (cur) { const st = cur.parentNode; st.scrollLeft += cur.getBoundingClientRect().left - st.getBoundingClientRect().left - (st.clientWidth - cur.offsetWidth) / 2; }
    D.$('#pager').innerHTML = `${k ? `<button class="btn soft" data-act="page" data-id="${ids[k - 1]}">‹ ${PAGES[ids[k - 1]].n()}</button>` : '<span></span>'}${ids[k + 1] ? `<button class="btn" data-act="page" data-id="${ids[k + 1]}">${ids[k + 1] === 'practice' ? t('Məşqə başla') : PAGES[ids[k + 1]].n()} ›</button>` : ''}`;
    if (jump) D.$('.infocard').scrollIntoView({ block: 'start' });
  };
  D.acts.page = b => openPage(b.dataset.id, true);
  const PI = { intro: '📖', letters: '✍️', words: '🎀', grammar: '🧩', drill: '📝', dialogue: '💬', listen: '🎧', read: '📄', speak: '🗣️', write: '🖊️', note: '💡', practice: '🎯' };
  const openBook = (L, host) => {
    book = { L, preview: book.preview, ids: Object.keys(PAGES).filter(p => PAGES[p].has(L)), seen: new Set(), k: 0 };
    host.innerHTML = `<article class="infocard"><span class="bowtag">🎀</span><div class="tpill">${esc(D.tr(L.title))}${L.native ? ' · ' + esc(L.native) : ''}</div><div class="steps">${book.ids.map(p => `<button data-act="page" data-id="${p}">${PI[p]} ${PAGES[p].n()}</button>`).join('')}</div>${D.settings.course === 'ko' || (D.readers || {})[D.settings.course] ? `<div class="row end">${D.rdBtn()}</div>` : ''}<div class="page" id="page"></div><div class="row between" id="pager"></div></article>`;
    openPage(book.ids[0]);
  };
  D.views.lesson = (main, id) => {
    const pre = id === 'preview' && book.preview, L = pre || D.lesson(id);
    if (!L) { main.innerHTML = `<div class="panel empty">${t('Bu dərs tapılmadı.')}<br><button class="btn" data-act="go" data-to="">${t('Rəfə qayıt')}</button></div>`; return; }
    if (L.course !== D.settings.course) D.setCourse(L.course); if (!pre && L.level && L.level !== D.level()) D.setLevel(L.level);
    if (!pre && !D.portal && D.lessons().some(l => l.id === id)) { sel = id; D.views.home(main); setTimeout(() => { const b = D.$('.infocard'); if (b) b.scrollIntoView({ block: 'start' }); }, 30); return; }
    main.innerHTML = `<div class="lesson"><div class="row" style="margin-bottom:22px"><button class="btn plain sm" data-act="${pre ? 'backToEditor' : 'go'}" data-to="">‹ ${pre ? t('Redaktora qayıt') : t('Geri')}</button></div><div id="book"></div></div>`;
    openBook(L, D.$('#book')); D.onLeave(stopAll);
  };
  D.previewLesson = raw => { book.preview = D.parseLesson(raw); D.go('lesson/preview'); };
  D.acts.hideTr = b => { const on = D.$('[data-dlg]').classList.toggle('hide-tr'); b.setAttribute('aria-pressed', on); b.textContent = on ? t('Tərcüməni göstər') : t('Tərcüməni gizlət'); };
  D.acts.playDialogue = async () => { const me = book.play = {}; for (const [i, d] of book.L.dialogue.entries()) { const el = D.$(`.turn[data-i="${i}"]`); if (book.play !== me || !el) return; D.$$('.turn.now').forEach(x => x.classList.remove('now')); el.classList.add('now'); await D.audio.say(d.w); await new Promise(r => setTimeout(r, 250)); } if (book.play === me) D.$$('.turn.now').forEach(x => x.classList.remove('now')); };
  D.acts.speakDrill = b => {
    if (!D.audio.canListen()) return D.toast(navigator.onLine ? D.micError({ message: 'unsupported' }) : D.micError({ message: 'network' }));
    const L = b.dataset.id ? book.L : null, ws = D.shuffle(L ? L.words : D.words()).slice(0, 6), m = D.modal(t('Tələffüz məşqi'), '<div data-q></div>', { wide: 1, onClose: () => q && q.destroy() });
    const h = D.$('[data-q]', m); let q = D.quiz.run(h, ws.map(w => D.quiz.word(w, ws, 'speak')), { onDone: s => { D.addXP(10); h.innerHTML = D.quiz.result(s, t('Məşq bitdi'), `<button class="btn" data-act="closeModal">${t('Bağla')}</button>`, '<p class="muted">+10 XP</p>'); } });
  };

  // ================= YAZI =================
  D.writer = (host, chars, start) => {
    let cur = start && chars.includes(start) ? start : chars[0], A = null, B = null;
    host.innerHTML = `<div class="wongo" style="margin:12px 0 18px">${chars.map(c => `<button data-c="${c}" class="${D.p.letters[c] >= 2 ? 'ok' : ''}">${ko(c)}<span class="lat">${H.isJamo(c) ? esc(H.letterLatin(c)) : esc(H.latin(c))}</span></button>`).join('')}</div>
      <div class="write"><div class="stack s"><h2>${t('Baxın')}</h2><div data-a></div><div class="row mid"><button class="btn soft" data-play>${D.icon('play')} ${t('Göstər')}</button><button class="btn soft" data-snd>${D.icon('sound')} ${t('Səsi')}</button></div></div>
      <div class="stack s"><h2>${t('Özünüz yazın')}</h2><div data-b></div><div class="row mid"><button class="btn soft" data-clr>${D.icon('eraser')} ${t('Təmizlə')}</button><button class="btn" data-nx hidden>${t('Növbəti')} ${D.icon('right')}</button></div></div></div><p data-msg class="muted" style="text-align:center;min-height:3em;margin-top:12px" aria-live="polite"></p>`;
    const $ = s => D.$(s, host), msg = $('[data-msg]');
    const info = c => { if (D.elifba[D.settings.course]) return D.elifba.about(c); if (D.ja && D.settings.course === 'ja') return `[${H.letterLatin(c)}] ${D.ja.about(c)}`; if (!H.isJamo(c)) return H.is(c) ? `${c} = ${H.split(c).filter(Boolean).join(' + ')}  [${H.latin(c)}]` : c; const i = H.letter(c); return i.vowel ? t('Sait. Oxunuşu: [{x}]', { x: H.letterLatin(c) }) : t('Samitin adı: {n}. Oxunuşu: [{x}]', { n: i.name, x: H.letterLatin(c) }); };
    const open = c => { cur = c; if (A) A.destroy(); D.$$('.wongo button', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); $('[data-nx]').hidden = true;
      A = H.pad($('[data-a]'), c); A.play();
      const n = A.count; msg.textContent = info(c) + ' — ' + t('{n} xətt', { n });
      B = H.pad($('[data-b]'), c, { mode: 'trace', onMiss: w => { msg.textContent = w; }, onStroke: k => { msg.textContent = t('Yaxşı. İndi {n}-ci xətt', { n: k + 1 }); },
        onDone: miss => { D.audio.beep(true); say(); const was = D.p.letters[c] || 0; D.p.letters[c] = 2; if (was < 2) D.addXP(3); else D.saveProgress(); if (!miss && D.p.weak && D.p.weak[c]) { D.p.weak[c] = 0; D.saveProgress(); } D.$$('.wongo button', host).forEach(b => b.dataset.c === c && b.classList.add('ok')); msg.textContent = miss ? t('Yazdınız! Bir də cəhd edib səhvsiz yazın.') : t('Mükəmməl! Səhvsiz yazdınız.'); $('[data-nx]').hidden = chars.indexOf(c) === chars.length - 1; } }); };
    const say = () => D.audio.say(H.isJamo(cur) ? H.letter(cur).say : cur);
    host.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) { open(b.dataset.c); say(); } else if ('play' in b.dataset) A.play(); else if ('snd' in b.dataset) say(); else if ('clr' in b.dataset) { B.reset(); $('[data-nx]').hidden = true; } else if ('nx' in b.dataset) { open(chars[chars.indexOf(cur) + 1]); say(); } };
    open(cur); return { destroy() { if (A) A.destroy(); } };
  };
  const SETS = { n: ['Adım', []], v: ['Saitlər', [...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ']], c: ['Samitlər', [...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ']], d: ['Qoşa samitlər', [...'ㄲㄸㅃㅆㅉ']], m: ['Birləşmiş saitlər', [...'ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ']], z: ['Zəif hərflər', []], w: ['Öz sözünüz', []], b: ['Heca yığan', []] };
  let wset = 'v', wword = '안녕';
  D.acts.weak = () => { if (D.weak().length) wset = 'z'; D.go('write'); };
  // Yapon yazı dəftəri: hiraqana, katakana və dərslərdəki kancilər
  let jset = 'h';
  const jaWrite = main => {
    const J = D.ja, ks = Object.keys(J.xett), S = { h: ['Hiraqana', ks.filter(c => J.isKana(c) && J.hira(c) === c)], k: ['Katakana', ks.filter(c => J.isKana(c) && J.hira(c) !== c)] };
    D.levels().forEach(v => { const a = [...new Set(D.lessons().filter(l => l.level === v.id).flatMap(l => l.letters.filter(c => J.isKanji(c) && J.xett[c])))]; if (a.length) S[v.id] = ['Kanci ' + v.id.toUpperCase(), a]; });
    const all = Object.values(S).flatMap(x => x[1]); if (!S[jset]) jset = 'h';
    main.innerHTML = `<div class="lesson stack"><div class="row between"><h1>✍️ ${t('Yazı dəftəri')}</h1><span class="muted">${t('{n} / {a} işarə yazılıb', { n: all.filter(c => D.p.letters[c] >= 2).length, a: all.length })}</span></div>${seg(Object.entries(S).map(([k, v]) => [k, v[0]]), jset, 'jset')}<div class="panel" data-w></div></div>`;
    const p = D.writer(D.$('[data-w]', main), S[jset][1]); D.onLeave(() => { p.destroy(); D.audio.stop(); });
  };
  // Ərəb, fars və ivrit yazı dəftəri (js/elifba.js)
  let eset = '';
  const elifbaWrite = main => {
    const S = D.elifba.sets(D.settings.course), all = Object.values(S).flatMap(x => x[1]).filter((c, i, a) => a.indexOf(c) === i); if (!S[eset]) eset = 'h';
    main.innerHTML = `<div class="lesson stack"><div class="row between"><h1>✍️ ${t('Yazı dəftəri')}</h1><span class="muted">${t('{n} / {a} işarə yazılıb', { n: all.filter(c => D.p.letters[c] >= 2).length, a: all.length })}</span></div>${seg(Object.entries(S).map(([k, v]) => [k, t(v[0])]), eset, 'eset')}<div class="panel" data-w></div></div>`;
    const p = D.writer(D.$('[data-w]', main), S[eset][1]); D.onLeave(() => { p.destroy(); D.audio.stop(); });
  };
  D.acts.eset = b => { eset = b.dataset.id; D.render(true); };
  D.acts.jset = b => { jset = b.dataset.id; D.render(true); };
  D.views.write = (main, sub) => {
    if (sub === 'ad') { if (D.settings.course !== 'ko') { D.setCourse('ko'); D.renderChrome(); } wset = 'n'; history.replaceState(null, '', '#/write'); }
    if (D.settings.course === 'ja') return jaWrite(main); if (D.elifba[D.settings.course]) return elifbaWrite(main);
    if (D.settings.course !== 'ko') { D.setCourse('ko'); D.renderChrome(); }   // yazı dəftəri yalnız Hangul üçündür
    SETS.z[1] = D.weak(); if (wset === 'z' && !SETS.z[1].length) wset = 'v';
    main.innerHTML = `<div class="lesson stack"><div class="row between"><h1>✍️ ${t('Yazı dəftəri')}</h1><span class="muted">${t('{n} / 40 hərf yazılıb', { n: [...H.L, ...H.V].filter(c => D.p.letters[c] >= 2).length })}</span></div>${seg(Object.entries(SETS).filter(([k]) => k !== 'z' || SETS.z[1].length).map(([k, v]) => [k, t(v[0])]), wset, 'wset')}<div class="panel" data-w></div></div>`;
    const w = D.$('[data-w]', main); let p = null;
    if (wset === 'w') { w.innerHTML = `<form class="row"><input class="grow" name="x" lang="ko" maxlength="12" value="${esc(wword)}" aria-label="${t('Koreyaca söz')}" placeholder="${t('Koreyaca söz')}"><button class="btn">${t('Yaz')}</button></form><div data-in></div>`;
      const go = () => { const cs = [...new Set([...wword].filter(c => H.is(c) || H.isJamo(c)))]; if (p) p.destroy(); const h = D.$('[data-in]', w); if (!cs.length) { h.innerHTML = `<p class="empty">${t('Hangul hərfləri ilə söz yazın, məsələn: 안녕')}</p>`; return; } p = D.writer(h, cs); }; w.firstChild.onsubmit = e => { e.preventDefault(); wword = e.target.x.value; go(); }; go(); }
    else if (wset === 'n') p = D.nameBox(w);
    else if (wset === 'b') composer(w); else p = D.writer(w, SETS[wset][1]);
    D.onLeave(() => { if (p) p.destroy(); D.audio.stop(); });
  };
  D.acts.wset = b => { wset = b.dataset.id; D.render(true); };
  const composer = w => { // heca yığan: samit + sait + son samit
    let l = 'ㅎ', v = 'ㅏ', f = 'ㄴ'; const row = (n, arr, cur, k) => `<h3>${n}</h3><div class="wongo" style="grid-template-columns:repeat(auto-fill,minmax(46px,1fr));margin:6px 0 14px">${arr.map(c => `<button data-${k}="${c}" aria-pressed="${c === cur}"><span class="ko" style="font-size:1.25rem">${c || '–'}</span></button>`).join('')}</div>`;
    const draw = () => { const s = H.join(l, v, f); w.innerHTML = `<div class="write"><div><div data-p style="max-width:260px;margin:0 auto"></div><p style="text-align:center;margin-top:10px"><b class="ko" style="font-size:1.4rem">${l} + ${v}${f ? ' + ' + f : ''} = ${s}</b><br>${esc(H.latin(s))}</p><div class="row mid">${D.sayBtn(s)}${D.sayBtn(s, { slow: 1 })}</div></div><div>${row(t('Samit'), H.L, l, 'l')}${row(t('Sait'), H.V, v, 'v')}${row(t('Son samit'), ['', ...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'], f, 'f')}</div></div>`; H.pad(D.$('[data-p]', w), s).play(); };
    w.onclick = e => { const b = e.target.closest('.wongo button'); if (!b) return; if ('l' in b.dataset) l = b.dataset.l; if ('v' in b.dataset) v = b.dataset.v; if ('f' in b.dataset) f = b.dataset.f; draw(); D.audio.say(H.join(l, v, f)); }; draw();
  };

  // ================= LÜĞƏT =================
  let wmode = 'cards', wf = 'all', wt = '', wq = '', ci = 0;
  const topicOf = (() => { let m; return w => { if (w.mine) return t('Öz sözlərim'); if (D.settings.course !== 'ko') { const l = D.lesson(w.lesson); return l ? (D.settings.course === 'ja' ? l.level.toUpperCase() + ' · ' : '') + D.tr(l.title) : D.tr(['Gündəlik', 'Daily', 'Повседневное']); } if (!m) { m = {}; for (const k in D.topics) D.topics[k].split(',').forEach(x => { m[x.trim()] = k; }); } if (m[w.w]) return D.tr(m[w.w].split('|').map(x => x.trim())); const l = w.lesson && D.lesson(w.lesson); return l && l.remote && !D.fileLessons[l.id] ? D.tr(l.title) : D.tr(['Gündəlik', 'Daily', 'Повседневное']); }; })();
  const filtered = () => { const q = wq.toLowerCase().trim(), due = new Set(D.srs.due()); return D.words().filter(w => (!wt || topicOf(w) === wt) && (wf === 'all' || (wf === 'due' && due.has(w.w)) || (wf === 'known' && D.srs.level(w.w) >= 4)) && (!q || w.w.includes(q) || w.tr.some(x => x && x.toLowerCase().includes(q)) || D.latin(w).includes(q))); };
  D.views.words = (main, tab) => {
    if (tab === 'review') { history.replaceState(null, '', '#/words'); wf = 'due'; wt = ''; }
    const all = D.words(), order = Object.keys(D.topics).map(k => D.tr(k.split('|').map(x => x.trim()))), tp = [...new Set(all.map(topicOf))].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99)); if (wt && !tp.includes(wt)) wt = '';
    main.innerHTML = `<div class="home">${D.side(`${t('Mövzular')} · ${D.lbl('topics')}`, 'wtopic', [{ id: '', label: t('Bütün sözlər'), on: !wt }, ...tp.map(x => ({ id: x, label: x, on: x === wt }))])}<div class="stack"><div class="panel stack"><div class="row between ruled"><h1>${t('Kartlar / Lüğət')} · ${D.lbl('dict')}</h1>${seg([['list', t('Söz siyahısı')], ['cards', t('Kartlar')]], wmode, 'wmode')}</div><div class="row">${[['all', t('Bütün sözlər')], ['due', `${t('Təkrarlanacaq')} (${D.srs.due().length})`], ['known', `${t('Öyrəndiyim')} (${D.words().filter(w => D.srs.level(w.w) >= 4).length})`]].map(([k, n]) => `<button class="fpill" data-act="wfilter" data-id="${k}" aria-pressed="${wf === k}">${n}</button>`).join('')}</div><div class="row"><input type="search" data-q style="width:220px" value="${esc(wq)}" placeholder="🔎 ${t('Axtar')}" aria-label="${t('Axtar')}"><button class="btn" data-act="addWord">+ ${t('Söz əlavə et')}</button><button class="btn soft" data-act="speakDrill">🎤 ${t('Tələffüz məşqi')}</button></div></div><div data-w></div></div></div>`;
    const h = D.$('[data-w]', main); D.$('[data-q]', main).oninput = e => { wq = e.target.value; ci = 0; draw(h); }; D.onLeave(stopAll); seeSide(); if (tab === 'review' && D.srs.due().length) review(h); else draw(h);
  };
  D.acts.wtopic = b => { wt = b.dataset.id; ci = 0; D.render(true); };
  D.acts.wmode = b => { wmode = b.dataset.id; D.render(true); };
  D.acts.wfilter = b => { wf = b.dataset.id; ci = 0; D.render(true); };
  const none = () => wf === 'due' ? `<div class="panel empty">${Object.keys(D.p.srs).length ? `<h2>${t('Bu gün təkrar ediləsi söz yoxdur')} ✨</h2><p>${t('Sözlər unudulmağa başlayanda özləri bura qayıdacaq.')}</p><button class="btn soft" data-act="extra">🔁 ${t('Yenə də məşq et')}</button>` : `<h2>${t('Təkrar siyahınız boşdur')}</h2><p>${t('İlk dərsi bitirin: sözləri bura özü düşəcək.')}</p><button class="btn" data-act="go" data-to="">${t('Dərslərə keç')}</button>`}</div>` : `<div class="panel empty">${t('Belə söz yoxdur. Süzgəci dəyişin və ya söz əlavə edin.')}</div>`;
  const draw = h => { stopAll(); const a = filtered(), go = wf === 'due' && a.length ? `<button class="btn big" data-act="startReview" style="margin-bottom:16px">🔁 ${t('Təkrara başla')}</button>` : ''; if (!a.length) { h.innerHTML = none(); return; } wmode === 'cards' ? cards(h, a, go) : list(h, a, go); };
  const mark = (w, ok) => { if (ok) { const first = D.srs.learn(w); if (first) D.addXP(5); else D.saveProgress(); D.audio.beep(true); D.toast(`✅ "${w}" ${t('öyrənildi')}${first ? ' +5 XP' : ''}`); } else { D.srs.again(w); D.saveProgress(); D.toast(`🔁 "${w}" ${t('təkrar siyahısına düşdü')}`); } };
  // Siyahıda: işarələyəndə növbəti söz özü açılır
  D.acts.wmark = b => { const cell = b.closest('.wordcell'), i = D.$$('.wordlist .wordcell').indexOf(cell), w = b.dataset.w; mark(w, b.dataset.g === '1'); const stay = filtered().some(x => x.w === w); D.render(true); const n = D.$$('.wordlist .wordcell')[stay ? i + 1 : i]; if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'center' }); D.$('.flip', n).classList.add('on'); D.$('[data-act=wmark][data-g="1"]', n).focus({ preventScroll: true }); } };
  const WAVE = '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  const list = (h, a, go) => { h.innerHTML = go + `<div class="panel stack wordlist">${a.slice(0, 120).map(w => `<div class="wordcell"><span class="wbtns">${D.sayBtn(w.w, { sm: 1 })}<button class="iconbtn sm" data-act="copy" data-text="${esc(w.w + ' — ' + D.tr(w.tr))}" aria-label="${t('Kopyala')}: ${esc(w.w)}">📋</button>${H.has(w.w) ? `<button class="iconbtn sm" data-act="writeWord" data-w="${esc(w.w)}" aria-label="${t('Yazılışı')}: ${esc(w.w)}">✍️</button>` : ''}${w.mine ? `<button class="iconbtn sm" data-act="delWord" data-w="${esc(w.w)}" aria-label="${t('Sil')}: ${esc(w.w)}">🗑️</button>` : ''}</span><button class="flip wide" data-act="flip" data-say="${esc(w.w)}"><span><span class="face"><span class="wl"><b class="ko">🎀 ${esc(w.w)}</b><small>${esc([D.settings.showLatin && D.readOf(w), topicOf(w)].filter(Boolean).join(' · '))} • 🔄 ${t('Çevir')}</small></span>${WAVE}</span><span class="face back"><b>${esc(D.tr(w.tr))}</b><small>${D.srs.level(w.w) >= 4 ? '✅ ' + t('Öyrənilib') : D.srs.level(w.w) >= 0 ? '🔁 ' + t('Pillə {n} / 6', { n: D.srs.level(w.w) }) : t('Yeni')}</small></span></span></button><div class="wact"><button class="btn soft sm" data-act="wmark" data-g="0" data-w="${esc(w.w)}">🔁 ${t('Təkrar')}</button><button class="btn sm" data-act="wmark" data-g="1" data-w="${esc(w.w)}">✅ ${t('Öyrəndim')}</button></div></div>`).join('')}</div>`; };
  D.acts.copy = b => navigator.clipboard ? navigator.clipboard.writeText(b.dataset.text).then(() => D.toast('📋 ' + t('Kopyalandı')), () => D.toast(b.dataset.text)) : D.toast(b.dataset.text);
  D.acts.writeWord = b => { wset = 'w'; wword = b.dataset.w; D.go('write'); };
  const cards = (h, a, go) => { ci = (ci + a.length) % a.length; const w = a[ci];
    h.innerHTML = go + `<div class="panel bigcard"><div class="wordcell"><span class="tpill solid">${esc(topicOf(w))} · ${ci + 1}/${a.length}</span><span class="wbtns"><button class="iconbtn sm" data-act="copy" data-text="${esc(w.w + ' — ' + D.tr(w.tr))}" aria-label="${t('Kopyala')}">📋</button></span><button class="flip bigflip" data-act="flip" data-say="${esc(w.w)}"><span><span class="face"><span class="kbow">🎀</span>${ko(w.w)}${D.lat(w)}<span class="muted">🔄 ${t('Çevirmək üçün kliklə')}</span></span><span class="face back"><span class="kbow">🎀</span><span class="mean">${esc(D.tr(w.tr))}</span>${ko(w.w)}<span class="muted">🔄 ${t('Çevirmək üçün kliklə')}</span></span></span></button></div><div class="row mid" style="margin-top:18px"><button class="btn tan" data-act="card" data-g="0">🔁 ${t('Təkrar')}</button><button class="btn soft" data-act="card">⏭️ ${t('Keç')}</button><button class="btn soft" data-act="say" data-text="${esc(w.w)}">🔊 ${t('Dinlə')}</button><button class="btn" data-act="card" data-g="1">✅ ${t('Öyrəndim')}</button></div></div>`;
    D.acts.card = b => { const g = b.dataset.g; if (g) mark(w.w, g === '1'); if (filtered().some(x => x.w === w.w)) ci++; D.render(true); const f = D.$('.bigflip'); if (f) f.focus({ preventScroll: true }); }; };
  const review = (h, extra) => {
    const map = new Map(D.words().map(w => [w.w, w])), ws = D.shuffle((extra ? Object.keys(D.p.srs) : D.srs.due()).filter(w => map.has(w))).slice(0, 15).map(w => map.get(w)); if (!ws.length) return draw(h);
    h.innerHTML = '<div class="panel" data-q></div>'; const p = h.firstChild; quiz = D.quiz.run(p, D.quiz.forReview(ws), { onDone: s => { quiz = null; D.addXP(ws.length * 2); const left = D.srs.due().filter(w => map.has(w)).length; p.innerHTML = D.quiz.result(s, t('Təkrar bitdi'), left ? `<button class="btn" data-act="startReview">${t('Davam et')} (${left})</button>` : `<button class="btn" data-act="go" data-to="">${t('Dərslərə keç')}</button>`, `<p class="muted">+${ws.length * 2} XP</p>`); } });
  };
  D.acts.startReview = () => review(D.$('[data-w]')); D.acts.extra = () => review(D.$('[data-w]'), 1);
  D.acts.addWord = () => {
    const m = D.modal(t('Söz əlavə et'), `<form class="stack s"><label class="f">${t('Koreyaca')}<input name="w" lang="${D.settings.course}" required maxlength="40" placeholder="${D.settings.course === 'ko' ? '사랑' : ''}"></label><label class="f">${t('Mənası')}<input name="m" required maxlength="80" placeholder="${t('sevgi')}"></label><div data-kb></div><button class="btn">${t('Əlavə et')}</button></form>`), f = D.$('form', m);
    if (D.settings.course === 'ko') D.keyboard(D.$('[data-kb]', m), x => { f.w.value = x; }); else D.keyboard(D.$('[data-kb]', m), () => {}, f.w);
    f.onsubmit = e => { e.preventDefault(); const w = f.w.value.trim(); if (D.words().some(x => x.w === w)) return D.toast(t('Bu söz artıq siyahıdadır')); const i = D.cfg.languages.findIndex(l => l.id === D.settings.lang), tr = []; tr[i] = f.m.value.trim(); D.p.myWords.unshift({ w, tr: Array.from(tr, x => x || ''), c: D.settings.course }); D.srs.add(w); D.p.srs[w].due = D.day(); D.saveProgress(); D.closeModal(); D.toast(t('"{w}" əlavə edildi', { w })); D.refresh('words'); };
  };
  D.acts.delWord = b => { const w = b.dataset.w; D.p.myWords = D.p.myWords.filter(x => x.w !== w); delete D.p.srs[w]; D.saveProgress(); D.emit('wordDeleted', w); D.render(true); };

  // ================= TEST =================
  let tm = 'mix';
  const wrongs = () => D.words().filter(w => { const s = D.p.srs[w.w]; return s && s.miss && s.b < 4; });
  const testItems = () => {
    const all = D.words().filter(w => D.tr(w.tr)), fin = D.lessons().filter(l => done(l.id)), fw = all.filter(w => fin.some(l => l.id === w.lesson)), Q = D.quiz, pick = (ws, k, n = 15) => D.shuffle(ws).slice(0, n).map(w => Q.word(w, all, k || D.shuffle(['mean', 'pick', 'hear'])[0]));
    if (tm === 'done') return D.shuffle([...pick(fw, '', 11), ...D.shuffle(fin.flatMap(l => l.quiz)).slice(0, 4).map(Q.own)]);
    if (tm === 'hear') return pick(fw.length > 5 ? fw : all, 'hear'); if (tm === 'mean') return pick(fw.length > 5 ? fw : all, 'mean'); if (tm === 'miss') return pick(wrongs());
    return D.shuffle([...pick(all, '', 8), ...D.shuffle(D.lessons().flatMap(l => l.quiz)).slice(0, 7).map(Q.own)]).slice(0, 15);
  };
  D.views.test = main => {
    main.innerHTML = `<div class="infocard test"><div class="tpill">${t('Bilik testi')} · ${D.lbl('test')}</div><div class="row mid">${[['mix', '🎲 ' + t('Qarışıq')], ['done', '✅ ' + t('Bitən dərslər')], ['hear', '🎧 ' + t('Dinləmə')], ['mean', '📚 ' + t('Söz mənaları')], ['miss', `❗ ${t('Səhvlərim')} (${wrongs().length})`]].map(([k, n]) => `<button class="fpill" data-act="tmode" data-id="${k}" aria-pressed="${tm === k}">${n}</button>`).join('')}</div><div data-q style="margin-top:20px"></div></div>`;
    const h = D.$('[data-q]', main), its = testItems(); D.onLeave(stopAll);
    if (!its.length) { h.innerHTML = `<div class="empty">${tm === 'miss' ? t('Səhviniz yoxdur. Əla!') + ' ✨' : `${t('Əvvəlcə ən azı bir dərs bitirin.')}<br><br><button class="btn" data-act="go" data-to="">${t('Dərslərə keç')}</button>`}</div>`; return; }
    quiz = D.quiz.run(h, its, { once: 1, onDone: s => { quiz = null; const xp = Math.round(its.length * s / 100); if (xp) D.addXP(xp); h.innerHTML = D.quiz.result(s, t('Test bitdi'), `<button class="btn" data-act="tmode" data-id="${tm}">🔁 ${t('Yeni test')}</button>`, `<p class="muted">+${xp} XP</p>`); } });
  };
  D.acts.tmode = b => { tm = b.dataset.id; D.render(true); };

  // ================= HEKAYƏLƏR =================
  let tip = null; const hideTip = () => { if (tip) { tip.remove(); tip = null; } D.$$('.story button.on').forEach(b => b.classList.remove('on')); };
  // Söz + şəkilçi: 학교에 → 학교
  let vk = '', vm; const verbs = ks => { const v = ks.filter(k => k.endsWith('다') && !k.includes(' ')), k = v.join(); if (k !== vk) { vk = k; vm = new Map(); v.forEach(w => H.forms(w).forEach(f => vm.has(f) || vm.set(f, w))); } return vm; };
  let ex; const extra = () => ex = ex || Object.fromEntries((D.extraWords || '').split('\n').map(x => x.trim()).filter(Boolean).map(D.parseWord).map(w => [w.w, w]));
  let fx = {}; const foreign = (word, gloss) => { // koreya dilindən başqa dillər: artiklsiz də tapılır
    const c = D.settings.course, m = new Map(), put = w => { const k = w.w.toLowerCase().replace(/’/g, "'").replace(/[\s\u00a0]*[.,!?…]+$/, ''); [k, k.replace(/^(un|une|des|le|la|les|du|de la|el|los|las|der|die|das)\s+|^(l'|de l')/, '')].forEach(x => { if (x && !m.has(x)) m.set(x, w); }); };
    Object.values(gloss || {}).forEach(put); D.words().forEach(put); (fx[c] = fx[c] || ((D.extra || {})[c] || '').split('\n').map(x => x.trim()).filter(Boolean).map(D.parseWord)).forEach(put);
    const r = c === 'ja' ? D.ja.lookup(word, k => m.get(k), [...m.keys()])  : (D.finders || {})[c] ? D.finders[c](word, k => m.get(k), [...m.keys()]) : D.french.lookup(word, k => m.get(k)); return r ? { ...r } : null;
  };
  D.lookup = (word, gloss) => {
    if (D.settings.course !== 'ko') return foreign(word, gloss);
    const c = word.replace(/[.,!?"“”'()]/g, ''); if (!c) return null; const all = new Map(D.words().map(w => [w.w, w])), g = Object.assign(Object.create(extra()), gloss);
    const own = gloss || {}, hit = x => own[x] || all.get(x) || g[x]; if (hit(c)) return { ...hit(c), ex: true };
    const vb = verbs([...all.keys(), ...Object.keys(g), ...Object.keys(extra())]).get(c); if (vb) return { ...hit(vb), form: c };
    const P = ['입니다', '입니까', '한테는', '한테만', '에게는', '에는', '에도', '이었어요', '였어요', '이요', '는요', '요', '부터', '까지', '한테', '에게', '에서', '으로', '하고', '이에요', '예요', '은', '는', '이', '가', '을', '를', '에', '도', '로', '와', '과', '의', '만', '씨'];
    for (const p of P) if (c.endsWith(p) && c.length > p.length && hit(c.slice(0, -p.length))) return { ...hit(c.slice(0, -p.length)), tail: p };
    // İsim + 하다: 수영해요 → 수영 + 하다
    for (const f of ['하다', ...H.forms('하다')]) if (c.endsWith(f) && c.length > f.length + 1 && hit(c.slice(0, -f.length))) return { ...hit(c.slice(0, -f.length)), tail: '하다' };
    // Tarix və dəqiqə: 십오일 → 15-i, 시월 → 10-cu ay
    const d = c.match(/^([일이삼사오육유시칠팔구십]+)(일|월|분)(?:에는|에|이에요|은|이)?$/);
    if (d) for (let n = 1; n < 60; n++) if ((d[2] === '월' && { 6: '유', 10: '시' }[n] || H.sino(n)) === d[1] && (d[2] !== '월' || n < 13) && (d[2] !== '일' || n < 32)) return { w: d[1] + d[2], tr: { 일: [`ayın günü (${n})`, `day ${n} of the month`, `${n}-е число`], 월: [`ay (${n})`, `month ${n} of the year`, `${n}-й месяц`], 분: [`${n} dəqiqə`, `${n} minutes`, `${n} мин.`] }[d[2]] };
    return null;
  };
  D.acts.story = b => D.go('stories/' + encodeURIComponent(b.dataset.id));
  D.views.stories = (main, id) => {
    const all = D.stories(); if (!all.length) { main.innerHTML = `<div class="panel empty">${t('Hələ hekayə yoxdur.')}</div>`; return; }
    const s = all.find(x => x.id === id) || all[0], p = D.parseStory(s);
    main.innerHTML = `<div class="home">${D.side(`${t('Hekayələr')} · ${D.lbl('stories')}`, 'story', all.map(x => ({ id: x.id, label: D.tr(D.parseStory(x).title), right: typeof x.level === 'string' ? x.level : '', on: x === s })))}<div class="panel"><article class="infocard inner"><div class="tpill">🎀 ${esc(D.tr(p.title))}</div><div class="row between"><span class="muted">${t('Sözə toxun: mənası və səsi')}</span><div class="row"><button class="btn soft sm" data-pl>▶️ ${t('Oxut')}</button><button class="btn soft sm" data-tr>🌐 ${t('Tərcümə')}</button>${D.rdBtn()}<button class="btn soft sm" data-act="copy" data-text="${esc(p.lines.map(l => l.w).join('\n'))}">📋 ${t('Kopyala')}</button></div></div>
      ${p.lines.map((l, i) => `<div class="sline" data-i="${i}"><div class="story" lang="${D.settings.course}">${D.toks(l.w).map(x => `<button data-word="${esc(x)}">${esc(x)}</button>`).join('')}${D.sayBtn(l.w)}</div>${D.rd(l.w)}<div class="tr" hidden>${esc(D.tr(l.tr))}</div></div>`).join('')}</article></div></div>`; seeSide();
    let run = null; D.onLeave(() => { run = null; hideTip(); D.audio.stop(); });
    D.$('.infocard', main).addEventListener('click', e => { const b = e.target.closest('[data-word]'); if (!b) return hideTip(); hideTip(); const r = D.lookup(b.dataset.word, p.gloss), c = b.dataset.word.replace(/[.,!?"。、！？「」『』（）]/g, ''); b.classList.add('on'); D.audio.say(c); tip = document.createElement('div'); tip.className = 'tip'; tip.innerHTML = `<b class="ko">${esc(r ? r.w + (r.tail ? ' + ' + r.tail : '') : c)}</b> [${esc(D.latin(c))}]<br>${r ? esc(D.tr(r.tr)) : t('Lüğətdə yoxdur')}`; document.body.appendChild(tip); const q = b.getBoundingClientRect(); tip.style.left = Math.min(innerWidth - 134, Math.max(134, q.left + q.width / 2)) + 'px'; tip.style.top = Math.max(70, q.top - 6) + 'px'; });
    window.addEventListener('scroll', hideTip, { passive: true, once: true });
    D.$('[data-tr]', main).onclick = e => { const on = D.$('.tr', main).hidden; D.$$('.tr', main).forEach(x => x.hidden = !on); e.currentTarget.setAttribute('aria-pressed', on); };
    D.$('[data-pl]', main).onclick = async () => { const me = run = {}; for (const [i, l] of p.lines.entries()) { if (run !== me) return; const el = D.$(`.sline[data-i="${i}"]`, main); el.style.background = 'var(--panel)'; await D.audio.say(l.w); el.style.background = ''; } if (run === me && !D.p.lessons['story:' + s.id]) { D.p.lessons['story:' + s.id] = { score: 100, ts: Date.now() }; D.addXP(10); D.toast(t('Hekayə bitdi') + ' +10 XP'); } };
  };
})();

/* ===== Hekayə və dərsdəki sözləri lüğətə əlavə etmək ===== */
(function () {
  'use strict';
  const D = window.D, esc = D.esc, L = (az, en, ru) => D.tr([az, en, ru]), has = w => D.p.myWords.some(x => x.w === w);
  document.head.insertAdjacentHTML('beforeend', `<style>.tip{pointer-events:auto}.tip .btn{margin-top:7px}.tapw{border:0;background:none;padding:1px 2px;border-radius:6px;font:inherit;color:inherit;border-bottom:1.5px dashed var(--accent)}.tapw:hover,.tapw.on{background:var(--hover)}.turn .say .ko{display:inline}.turn .say .tr{display:block}.turn .say .iconbtn{margin-left:6px;vertical-align:middle}.wordcell .addw{left:7px;right:auto}</style>`);
  // Lüğət: əlavə olunan dərs sözləri də "Öz sözlərim"də görünür
  const words = D.words, del = D.acts.delWord;
  D.words = () => words().map(w => has(w.w) ? { ...w, mine: true } : w);
  D.acts.delWord = b => { const s = D.p.srs[b.dataset.w]; del(b); if (s && words().some(x => x.w === b.dataset.w)) { D.p.srs[b.dataset.w] = s; D.saveProgress(); } };
  const save = w => { if (has(w.w)) return; D.p.myWords.unshift({ w: w.w, tr: w.tr.slice(), ...(w.lat ? { lat: w.lat } : {}), c: D.settings.course }); if (!D.p.srs[w.w]) { D.srs.add(w.w); D.p.srs[w.w].due = D.day(); } D.saveProgress(); D.renderChrome(); D.toast('📚 ' + w.w + ' — ' + L('lüğətə əlavə edildi', 'added to your dictionary', 'добавлено в словарь')); };
  // Sözə toxunanda açılan pəncərə
  let tip = null, y = 0;
  const hide = () => { if (tip) tip.remove(); tip = null; D.$$('[data-word].on').forEach(b => b.classList.remove('on')); };
  const open = b => {
    const was = b.classList.contains('on'); hide(); if (was) return;
    const c = b.dataset.word.replace(/[.,!?:;«»"“”()。、！？「」『』（）]/g, '').trim(); if (!c) return;
    const [v, id] = D.route(), s = v === 'stories' && (D.stories().find(x => x.id === id) || D.stories()[0]), r = D.lookup(c, s && D.parseStory(s).gloss);
    b.classList.add('on'); D.audio.say(D.settings.course === 'ja' && r && !D.audio.packed(c, 'ja') && D.audio.packed(r.w, 'ja') ? r.w : c); y = scrollY; tip = document.createElement('div'); tip.className = 'tip';
    tip.innerHTML = `<b class="ko">${esc(r ? r.w + (r.tail ? ' + ' + r.tail : '') : c)}</b> ${esc(D.readOf(c))}<br>${r ? esc(D.tr(r.tr)) : L('Lüğətdə yoxdur', 'Not in the dictionary', 'Нет в словаре')}<br><button class="btn soft sm"></button>`;
    const k = D.$('button', tip), ok = () => { k.disabled = true; k.textContent = '✅ ' + L('Lüğətinizdədir', 'In your dictionary', 'Уже в вашем словаре'); };
    k.textContent = '➕ ' + (r ? L('Lüğətə əlavə et', 'Add to my dictionary', 'Добавить в словарь') : L('Mənasını özüm yazım', 'Write the meaning myself', 'Написать значение самостоятельно')); if (r && has(r.w)) ok();
    k.onclick = () => { if (r) { save(r); ok(); return; } hide(); D.acts.addWord(); const f = D.$('#modal form'); f.w.value = c; f.m.focus(); };
    document.body.appendChild(tip); const q = b.getBoundingClientRect(), w = tip.offsetWidth / 2 + 8, up = q.top - tip.offsetHeight - 6;
    tip.style.left = Math.min(innerWidth - w, Math.max(w, q.left + q.width / 2)) + 'px'; tip.style.top = (up > 6 ? q.top - 6 : q.bottom + tip.offsetHeight + 6) + 'px';
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-word]'), a = e.target.closest('.addw');
    if (b || a) { e.stopPropagation(); e.preventDefault(); }
    if (b) open(b); else if (a) { const w = D.words().find(x => x.w === a.dataset.w); if (w) save(w); a.textContent = '✅'; } else if (!e.target.closest('.tip')) hide();
  }, true);
  addEventListener('scroll', () => { if (Math.abs(scrollY - y) > 60) hide(); }, { passive: true }); addEventListener('hashchange', hide);
  // Dialoq, qrammatika və söz kartlarına düymələri qoy
  const dress = () => {
    D.$$('#main .turn button.say').forEach(b => { const d = document.createElement('div'); d.className = 'say'; d.innerHTML = b.innerHTML; D.$('.ko', d).insertAdjacentHTML('afterend', D.sayBtn(b.dataset.text, { sm: 1 })); b.replaceWith(d); });
    D.$$('#main .turn .say .ko:not(.taps), #main .ex .grow > .ko:not(.taps)').forEach(k => { k.classList.add('taps'); k.innerHTML = D.toks(k.textContent).filter(Boolean).map(x => `<button class="tapw" data-word="${esc(x)}">${esc(x)}</button>`).join(' '); });
    D.$$('#main .words .wordcell:not(.dressed)').forEach(c => { c.classList.add('dressed'); const w = D.$('.flip', c).dataset.say; c.insertAdjacentHTML('afterbegin', `<button class="iconbtn sm addw" data-w="${esc(w)}" aria-label="${L('Lüğətə əlavə et', 'Add to my dictionary', 'Добавить в словарь')}: ${esc(w)}">${has(w) ? '✅' : '➕'}</button>`); });
    if (tip && !D.$('[data-word].on')) hide();
  };
  new MutationObserver(dress).observe(D.$('#main') || document.body, { childList: true, subtree: true });
})();
