/* Söhbət: offline rejimdə dərslərdən cavab verir, AI açıqdırsa sərbəst danışır */
(function () {
  'use strict';
  const D = window.D, H = D.hangul, esc = D.esc, t = D.t;
  let log = D.store.get('chat', []), busy = false, game = null, moodT;
  const aiReady = () => D.cfg.ai.enabled && D.user && navigator.onLine;
  D.aiState = () => ({ on: D.cfg.ai.enabled, ready: aiReady(), adult: D.store.get('ai18', false) });
  const isKo = () => D.settings.course === 'ko';
  const useAI = () => aiReady() && D.store.get('ai18', false);

  // ================= OFFLINE BEYİN =================
  const low = s => s.toLocaleLowerCase(D.settings.lang === 'az' ? 'az' : 'en').replace(/ё/g, 'е').trim();
  const wl = w => `${w.w}${D.latin(w) ? ` [${D.latin(w)}]` : ''} — ${D.tr(w.tr)}`;
  const findTr = q => { const all = D.words(), f = x => low(D.tr(x.tr)).split(/[;,()]/).map(s => s.trim()); return all.find(w => f(w).includes(q)) || (q.length > 2 && all.find(w => f(w).some(s => s.startsWith(q)))); };
  const sentences = () => D.lessons().flatMap(l => [...l.grammar.flatMap(g => g.ex), ...l.dialogue]);
  // Yazılan mətn öyrənilən dildədirmi? Koreyada hərflərdən, başqa dillərdə dərslərdəki sözlərdən bilinir
  const flat = s => D.settings.course === 'ja' ? D.ja.flat(s) : D.bare(s).toLowerCase().replace(/[‘’]/g, "'").replace(/[\s\u00a0.,!?-]+/g, ' ').trim();
  const isJa = () => D.settings.course === 'ja';
  const own = text => { if (isJa()) return (text.match(/[\u3040-\u30ff\u3400-\u9fff々〇][\u3000-\u30ff\u3400-\u9fff々〇！？\s]*/) || [])[0]; if (isKo()) return (text.match(/[ㄱ-ㅣ가-힣]+(?:\s+[가-힣]+)*/) || [])[0]; const c = text.trim(); if (!c || (D.settings.course === 'de' ? /[əğış]/i : /[əğışöü]/i).test(c) || findTr(low(c))) return undefined; if (game && game.type === 'role') return c; const f = flat(c); if (sentences().some(x => flat(x.w) === f)) return c; const p = D.toks(c); return p.length && p.every(x => D.lookup(x)) ? c : undefined; };
  const brain = text => {
    const q = low(text).replace(/[?!."“”«»]/g, '').trim(), kor = own(text);
    if (game) {
      if (/^(dayan|bəsdir|stop|dur|enough|стоп|хватит)$/.test(q)) { const g = game; game = null; if (g.type === 'fb') return { text: t('Yaxşı, heç nə göndərmədim.') }; return { text: g.n ? t('Yaxşı oynadıq! {a} / {n} düzgün.', { a: g.ok, n: g.n }) : t('Yaxşı, sonra davam edərik.') }; }
      if (game.type === 'quiz') { const w = game.w, ok = game.dir ? (isKo() ? H.has(text) && text.replace(/[\s.!?]/g, '') === w.w.replace(/\s/g, '') : !!D.french.check(text, w.w)) : low(D.tr(w.tr)).split(/[;,()]/).map(s => s.trim()).some(s => s && (s === q || (q.length > 2 && s.startsWith(q)))); game.n++; if (ok) game.ok++; D.srs.grade(w.w, ok); if (ok) D.addXP(2); else D.saveProgress(); D.audio.beep(ok); const head = ok ? t('Düzdür!') : t('Düzgün cavab: {a}', { a: wl(w) }); if (game.n >= 6) { const g = game; game = null; return { text: head + '\n\n' + t('Oyun bitdi: {a} / {n}. Bir də oynayaq?', { a: g.ok, n: g.n }), mood: 'happy' }; } return { text: head + '\n\n' + ask(), mood: ok ? 'happy' : 'oops', say: game.dir ? '' : game.w.w }; }
      if (game.type === 'role') { const L = game.L, line = L.dialogue[game.i], sc = kor ? D.audio.similar(text, line.w) : 0, ok = sc >= .75; if (!ok && !game.miss) { game.miss = 1; return { text: t('Yaxınlaşdınız. Bunu deməlisiniz: {a}', { a: D.tr(line.tr) }) + '\n' + t('İpucu: {a}', { a: line.w.split(' ')[0] + ' …' }), mood: 'think' }; } game.miss = 0; game.i++; return role(ok ? t('Əla!') : t('Düzgünü: {a}', { a: line.w })); }
    }
    if (/(bizə yaz|sizə yaz|rəy(im)?\b|fikrim var|şikayət|təklif|feedback|komanda|admin|əlaqə|problem|işləmir|написать (вам|нам)|жалоб|отзыв|предложение|проблем|админ|не работает)/.test(q) && !kor && !/(koreya|yapon|fransız|rusca|ispanca|almanca|ərəbcə|farsca|ivritcə|çincə|necə deyilir|nə demək|корейск|японск|французск|как сказать|что значит)/.test(q)) return D.user ? (game = { type: 'fb' }, { text: t('Buyurun, fikrinizi və ya probleminizi yazın. Komandamıza çatdıracağam, cavab da burada görünəcək. Fikrinizi dəyişsəniz, "dayan" yazın.'), mood: 'happy' }) : { text: t('Fikrinizi komandamıza çatdıra bilərəm. Cavab yaza bilməyimiz üçün əvvəlcə hesabınıza daxil olun.'), act: ['login', t('Daxil ol / Qeydiyyat')] };
    if (/^(salam|hi|hello|hey|привет|здравствуй|bonjour|salut|hola|hallo|안녕|안녕하세요|こんにちは|konnichiwa)/.test(q)) return { text: D.course().hello + (isKo() ? '! ' : ' ') + t('Bu gün nə edək? Söz soruşun, oyun oynayaq və ya dialoq quraq.'), say: D.course().hello, mood: 'happy' };
    if (/(təşəkkür|sağ ol|çox sağ|thank|спасибо|merci|gracias|danke|감사|고마|ありがとう|arigato)/.test(q)) return { text: D.course().welcome + (isKo() ? '! ' : ' ') + t('(Dəyməz!) Sizinlə öyrənmək xoşdur.'), say: D.course().welcome, mood: 'happy' };
    if (/(oyun|yoxla|test|quiz|sorğu|игр|сыгра|тест|викторин)/.test(q)) { game = { type: 'quiz', n: 0, ok: 0 }; const a = ask(); return { text: t('Oynayaq! 6 sual. Dayandırmaq üçün "dayan" yazın.') + '\n\n' + a, say: game.dir ? '' : game.w.w, mood: 'happy' }; }
    if (/(dialoq|rol|role|söhbət quraq|диалог)/.test(q)) { const ls = D.lessons().filter(l => l.dialogue.length), d = ls.filter(l => D.p.lessons[l.id]); const L = (d.length ? D.shuffle(d) : ls)[0]; if (!L) return { text: t('Bu kursda hələ dialoq yoxdur.') }; game = { type: 'role', L, i: 0, me: L.dialogue[1].who }; return role(t('"{a}" dərsinin dialoqu. Siz {b} rolundasınız.', { a: D.tr(L.title), b: game.me })); }
    const num = q.match(/\d[\d\s,]*/); if (num && isJa()) { const n = +num[0].replace(/[\s,]/g, ''); if (n < 1e8) { const s = D.ja.num(n), k = D.ja.numKana(n); return { text: `${n}\n${s} [${k}]\n${D.ja.latin(k)}`, say: s }; } } if (num && D.settings.course === 'ko') { const n = +num[0].replace(/[\s,]/g, ''); if (n < 1e8) { const s = H.sino(n), nt = H.native(n); return { text: `${n}\n${t('Pul, tarix, dəqiqə')}: ${s} [${H.latin(s)}]${nt ? `\n${t('Əşya, yaş, saat')}: ${nt} [${H.latin(nt)}]` : ''}`, say: s }; } }
    // qrammatika
    const gr = D.lessons().flatMap(l => l.grammar.map(g => ({ g, l }))), gt = kor && gr.find(x => D.tr(x.g.title).split(isKo() ? /[^ㄱ-ㅣ가-힣]+/ : isJa() ? /[^\u3040-\u30ff\u3400-\u9fff々]+/ : /[^a-zà-ÿœ']+/i).filter(Boolean).includes(kor.replace(/\s/g, ''))), gq = !kor && q.length > 3 && gr.find(x => low(D.tr(x.g.title)).includes(q) || low(D.tr(x.l.title)).includes(q));
    if (gt || gq) { const { g, l } = gt || gq; return { text: `${D.tr(g.title)}\n\n${D.tr(g.text).replace(/\*\*/g, '')}\n\n${g.ex.slice(0, 2).map(x => `${x.w}\n${D.tr(x.tr)}`).join('\n\n')}`, to: l, say: (g.ex[0] || {}).w }; }
    if (kor) {
      const s = sentences().find(x => isKo() ? x.w.replace(/[\s.!?,]/g, '') === kor.replace(/\s/g, '') : flat(x.w) === flat(kor)); if (s) return { text: wl(s), say: s.w };
      const parts = [...new Set(!isKo() && D.lookup(kor) ? [kor] : isJa() ? D.ja.split(kor, D.lookup) : D.toks(kor))].map(x => ({ x, r: D.lookup(x) })), hit = parts.filter(p => p.r);
      if (hit.length) { const r = hit[0].r, l = D.lesson(r.lesson); return { text: hit.map(p => (p.r.tail ? `${p.x} = ${p.r.w} + ${p.r.tail}\n` : '') + wl(p.r)).join('\n\n'), say: kor, to: hit.length === 1 && l }; }
      return { text: t('"{a}" [{b}] sözü dərslərdə yoxdur, amma oxunuşunu dinlədə bilərəm. Hərfləri: {c}', { a: kor, b: D.latin(kor), c: [...kor].map(c => H.is(c) ? H.split(c).filter(Boolean).join('+') : c).join('  ') }), say: kor, mood: 'think' };
    }
    const core = q.replace(/\b(koreyaca|koreya dilində|yaponca|yapon dilində|rusca|rus dilində|ispanca|ispan dilində|almanca|alman dilində|ərəbcə|ərəb dilində|farsca|fars dilində|ivritcə|ivritdə|çincə|çin dilində|fransızca|fransız dilində|necə deyilir|nə deməkdir|nədir|necədir|necə yazılır|sözü|how do you say|how to say|what is|what does|mean|in korean|in japanese|in french|in russian|in spanish|in german|in arabic|in persian|in hebrew|in chinese)\b/g, '').replace(/(koreyaca|koreya dilində|yaponca|yapon dilində|rusca|rus dilində|ispanca|ispan dilində|almanca|alman dilində|ərəbcə|ərəb dilində|farsca|fars dilində|ivritcə|ivritdə|çincə|çin dilində|fransızca|fransız dilində|necə deyilir|nə deməkdir|necə yazılır)/g, '').replace(/(^|\s)(как (будет|сказать|пишется)|как|на (корейском|японском|французском|русском|испанском|немецком|арабском|персидском|иврите|китайском)|по-(корейски|японски|французски|русски|испански|немецки|арабски|персидски|китайски)|что (значит|означает|такое)|слово)(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    const w = core && findTr(core); if (w) return { text: wl(w), say: w.w, to: D.lesson(w.lesson), mood: 'happy' };
    const s = core.length > 3 && sentences().find(x => low(D.tr(x.tr)).includes(core)); if (s) return { text: wl(s), say: s.w };
    return { text: t('Bunu dərslərdə tapmadım. Mən bunları bacarıram: sözün tərcüməsi ("alma koreyaca"), koreyaca sözün mənası, qrammatika mövzusu, "oyun" və "dialoq".'), mood: 'think' };
  };
  const ask = () => { const seen = D.words().filter(w => D.srs.level(w.w) >= 0), pool = seen.length >= 6 ? seen : D.words().slice(0, 30), w = D.shuffle(pool.filter(x => !game.w || x.w !== game.w.w))[0]; game.w = w; game.dir = Math.random() < .4 && (!isKo() || H.has(w.w)); return game.dir ? t('Koreyaca necə deyilir: {a}?', { a: D.tr(w.tr) }) : t('Bu nə deməkdir: {a}?', { a: w.w }); };
  const role = pre => { const out = [pre]; let say = ''; const d = game.L.dialogue; while (game.i < d.length && d[game.i].who !== game.me) { out.push(`${d[game.i].who}: ${d[game.i].w}\n(${D.tr(d[game.i].tr)})`); say += d[game.i].w + ' '; game.i++; } if (game.i >= d.length) { game = null; D.addXP(8); out.push(t('Dialoq bitdi. Çox yaxşı! +8 XP')); return { text: out.join('\n\n'), say, mood: 'happy' }; } out.push(t('Sizin növbəniz. Koreyaca deyin: {a}', { a: D.tr(d[game.i].tr) })); return { text: out.join('\n\n'), say }; };

  // ================= AI =================
  const system = () => { const o = D.avatar.current(), lang = D.cfg.languages.find(l => l.id === D.settings.lang).name, done = D.lessons().filter(l => D.p.lessons[l.id]), known = Object.keys(D.p.srs).slice(-80).join(', ');
    return `You are ${o.name}, a cheerful, patient ${D.course().name.en || D.course().native} teacher inside the learning app "${D.cfg.title}". Always explain in ${lang}. The learner is a beginner who finished ${done.length} lessons: ${done.map(l => l.title[1] || l.title[0]).join('; ') || 'none yet'}. Words they know: ${known || 'none yet'}.
Rules: Keep replies under 90 words. Prefer words they know and introduce at most 2 new ones. Write every ${D.course().native} sentence on its own line, followed by its translation. When the learner writes in the target language, first correct mistakes gently, showing the corrected sentence and one short reason, then continue with one simple question. If you are unsure about a fact, say so. Plain text only, no markdown.
You are a teacher, not a companion: do not take part in romantic, sexual or violent role-play, do not ask for personal data, and bring the talk back to language learning. If the learner seems to be in danger or distress, tell them kindly to contact someone they trust or local emergency services.`; };

  // ================= GÖRÜNÜŞ =================
  const setMood = (m, ms) => { const g = D.$('.stage .girl'); if (!g) return; clearTimeout(moodT); g.innerHTML = D.avatar.html(m); if (ms) moodT = setTimeout(() => setMood('calm'), ms); };
  const speak = async s => { const g = D.$('.stage .girl'); if (g) g.classList.add('talk'); await D.audio.say(s); const h = D.$('.stage .girl'); if (h) h.classList.remove('talk'); };
  const koreanOf = s => !isKo() ? '' : (s.match(/[가-힣][가-힣\s.,!?~0-9]*/g) || []).join(' ').trim();
  const bubble = m => { const k = m.me ? '' : (m.say || koreanOf(m.text)); return `<div class="msg ${m.me ? 'me' : ''}">${esc(m.text)}${k ? `<button class="iconbtn sm" data-act="tutorSay" data-text="${esc(k)}" aria-label="${t('Dinlə')}">${D.icon('sound')}</button>` : ''}${m.to ? `<div style="margin-top:7px"><button class="btn soft sm" data-act="go" data-to="lesson/${encodeURIComponent(m.to.id)}">${D.icon('book')} ${esc(D.tr(m.to.title))}</button></div>` : ''}${m.act ? `<div style="margin-top:7px"><button class="btn soft sm" data-act="${esc(m.act[0])}">${esc(m.act[1])}</button></div>` : ''}</div>`; };
  D.acts.tutorSay = b => speak(b.dataset.text);
  const draw = () => { const l = D.$('.tutor .log'); if (!l) return; l.innerHTML = log.map(bubble).join(''); l.scrollTop = l.scrollHeight; };
  const add = m => { log.push(m); if (log.length > 60) log = log.slice(-60); D.store.set('chat', log); draw(); };
  const say = async text => {
    text = text.trim(); if (!text || busy) return; add({ me: 1, text }); busy = true; setMood('think');
    if (game && game.type === 'fb' && !/^(dayan|bəsdir|stop|dur|стоп|хватит)[.!]?$/i.test(text)) { // rəyi komandaya çatdır
      try { await D.support.sendMine(text); game = null; add({ text: t('Çatdırdım! Cavab gələn kimi sizə deyəcəyəm.'), act: ['writeUs', t('Yazışmanı aç')] }); setMood('happy', 3500); }
      catch (e) { console.warn(e); add({ text: t('Göndərə bilmədim: {e}', { e: D.errText(e) }) }); setMood('oops', 3000); }
      busy = false; return;
    }
    if (useAI() && !game) {
      const m = { text: '…' }; log.push(m); draw(); let got = '';
      try { const h = log.slice(0, -2).slice(-12); while (h.length && !h[0].me) h.shift(); for await (const c of FB.ai(D.cfg.ai.model, system(), h, text)) { got += c; m.text = got; draw(); } D.store.set('chat', log); setMood('happy', 3500); }
      catch (e) { console.warn('AI', e); if (!got) { log.pop(); const r = brain(text); add({ ...r, text: t('AI indi cavab vermir, dərslərdən cavab verirəm.') + '\n\n' + r.text }); } setMood('oops', 3000); }
    } else { await new Promise(r => setTimeout(r, 350)); const r = brain(text); add(r); setMood(r.mood || 'calm', r.mood ? 3500 : 0); if (r.say && D.settings.sfx) speak(r.say); }
    busy = false;
  };
  D.tutorSay = say;
  D.onEvent('course', () => { game = null; if (log.length < 2) log = []; });
  D.onEvent('reset', () => { log = []; game = null; D.store.del('chat'); D.store.del('ai18'); });
  let host = null; const paint = main => {
    host = main; const isBox = main.id === 'miabox';
    const o = D.avatar.current(), ai = D.aiState();
    if (!log.length) log = [{ text: D.course().hello + (isKo() ? '! ' : ' ') + t('Mən {n}. Sizə koreya dilini öyrənməkdə kömək edirəm. Söz soruşun və ya aşağıdakı düymələrdən birini seçin.', { n: o.name }), say: D.course().hello }];
    const chips = [t('Bizə yaz'), t('Oyun oynayaq'), t('Dialoq quraq'), t('"dost" koreyaca necə deyilir'), ...(isKo() ? ['은/는', '학교', '2026'] : isJa() ? ['学校', '2026'] : D.words().slice(0, 1).map(w => w.w))];
    main.innerHTML = `<div class="tutor"><div class="stage"><div class="girl">${D.avatar.html('calm')}</div><div class="plate"><div><h2>${esc(o.name)}</h2><span class="muted">${useAI() ? t('AI rejimi') : t('Dərs rejimi, offline işləyir')}</span></div><div class="row"><button class="btn soft sm" data-act="tutorSex">${o.sex === 'm' ? '👧 ' + t('Qız olsun') : '👦 ' + t('Oğlan olsun')}</button><button class="btn soft sm" data-act="avatarMaker">${D.icon('shirt')} ${t('Görünüşü')}</button>${ai.on ? `<button class="btn soft sm" data-act="aiToggle">${useAI() ? t('AI-ı söndür') : t('AI-ı aç')}</button>` : ''}</div></div></div>
      <div class="panel chat"><div class="log" role="log" aria-live="polite"></div><div class="chips">${chips.map(c => `<button class="btn soft sm" data-act="chip" data-text="${esc(c)}">${esc(c)}</button>`).join('')}</div><form class="say-bar"><button type="button" class="iconbtn" data-act="tutorMic" aria-label="${t('Koreyaca danış')}">${D.icon('mic')}</button><input name="q" autocomplete="off" maxlength="500" placeholder="${t('Yazın…')}" aria-label="${t('Yazın…')}"><button class="btn" aria-label="${t('Göndər')}">${D.icon('send')}</button><button type="button" class="iconbtn" data-act="chatClear" aria-label="${t('Söhbəti sil')}">${D.icon('trash')}</button></form></div></div>`;
    draw(); D.$('.say-bar', main).onsubmit = e => { e.preventDefault(); const v = e.target.q.value; e.target.q.value = ''; say(v); }; if (isBox) main.insertAdjacentHTML('beforeend', `<button class="iconbtn sm miax" data-act="mia" aria-label="${t('Bağla')}">✕</button>`);
  };
  const again = () => { if (host && host.isConnected) paint(host); D.renderMia(); };
  D.acts.tutorSex = () => { D.setTutor(D.avatar.current().sex === 'm' ? 'f' : 'm'); add({ text: D.course().hello + (isKo() ? '! ' : ' ') + t('Mən {n}.', { n: D.avatar.current().name }), say: D.course().hello }); again(); };
  D.onEvent('teamReply', x => add({ text: t('Komandamız sizə yazdı:') + ' ' + x, act: ['writeUs', t('Yazışmanı aç')] }));
  D.views.tutor = main => { paint(main); D.onLeave(() => D.audio.stop()); };
  // Küncdəki dairə: toxunanda söhbət pəncərəsi açılır, səhifə itmir
  D.renderMia = () => { let b = D.$('#mia'); if (D.portal || D.settings.noHelper || D.current === 'tutor') { if (b) b.remove(); return; } if (!b) { b = document.createElement('button'); b.id = 'mia'; b.dataset.act = 'mia'; document.body.appendChild(b); } const k = JSON.stringify(D.avatar.current()); if (b._k !== k) { b._k = k; b.innerHTML = D.avatar.html('calm'); b.setAttribute('aria-label', t('{n} ilə söhbət', { n: D.avatar.current().name })); } };
  D.closeMia = () => { const p = D.$('#miabox'); if (p) { p.remove(); D.audio.stop(); } };
  D.acts.mia = () => { if (D.$('#miabox')) return D.closeMia(); const p = document.createElement('div'); p.id = 'miabox'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', D.avatar.current().name); document.body.appendChild(p); paint(p); const i = D.$('input', p); if (innerWidth > 900) i.focus(); };
  D.acts.chip = b => say(b.dataset.text);
  D.acts.chatClear = async () => { if (await D.ask(t('Söhbəti sil'), t('Bu söhbət cihazınızdan silinəcək.'), t('Sil'))) { log = []; game = null; D.store.del('chat'); again(); } };
  D.acts.tutorMic = async b => { if (b.classList.contains('on')) return; b.classList.add('on'); try { say((await D.audio.listen())[0]); } catch (e) { D.toast(D.micError(e)); } b.classList.remove('on'); };
  D.acts.aiToggle = async () => {
    if (useAI()) { D.store.set('ai18', false); return again(); }
    if (!D.user) { D.toast(t('AI ilə danışmaq üçün hesaba girin')); return D.acts.login(); }
    if (!navigator.onLine) return D.toast(t('AI üçün internet lazımdır'));
    if (await D.ask(t('AI müəllim'), t('Yazdıqlarınız Google Gemini xidmətinə göndərilir, ona görə şəxsi məlumat yazmayın. AI səhv edə bilər. Bu xidmət yalnız 18 yaşdan yuxarı istifadəçilər üçündür.'), t('18 yaşım tamam olub, aç'))) { D.store.set('ai18', true); again(); }
  };

  // ================= GÖRÜNÜŞ REDAKTORU =================
  D.avatarEditor = (host, o, onSave, label) => {
    const O = D.avatar.opts, pick = (k, n) => `<div><h3 style="margin-bottom:6px">${n}</h3><div class="seg">${Object.entries(O[k]).map(([v, l]) => `<button data-k="${k === 'hairM' ? 'hair' : k}" data-v="${v}" aria-pressed="${o[k === 'hairM' ? 'hair' : k] === v}">${t(l)}</button>`).join('')}</div></div>`, col = (k, n) => `<div><h3 style="margin-bottom:6px">${n}</h3><div class="row">${O[k].map(c => `<button class="sw" style="background:${c}" data-k="${k}" data-v="${c}" aria-pressed="${o[k] === c}" aria-label="${n} ${c}"></button>`).join('')}<input type="color" data-c="${k}" value="${o[k]}" aria-label="${n}: ${t('öz rəngim')}"></div></div>`;
    const sexRow = () => `<div class="seg">${[['f', '👧 ' + t('Qız')], ['m', '👦 ' + t('Oğlan')]].map(([v, l]) => `<button data-sex="${v}" aria-pressed="${(o.sex || 'f') === v}">${l}</button>`).join('')}</div>`;
    const draw = () => { host.innerHTML = `<div class="maker"><div><div class="girl">${D.avatar.html('happy', o)}</div><div class="stack s" style="margin-top:10px"><label class="f">${t('Adı')}<input data-name maxlength="20" value="${esc(o.name)}"></label><div class="row"><button class="btn soft sm" data-rnd>${D.icon('repeat')} ${t('Təsadüfi')}</button><label class="btn soft sm">${D.icon('upload')} ${t('Öz şəklim')}<input type="file" accept="image/*" data-img hidden></label>${o.image ? `<button class="btn soft sm" data-noimg>${t('Şəkli sil')}</button>` : ''}</div><button class="btn" data-save>${label || t('Yadda saxla')}</button></div></div><div class="stack">${sexRow()}${pick(o.sex === 'm' ? 'hairM' : 'hair', t('Saç'))}${col('hairColor', t('Saçın rəngi'))}${col('eyes', t('Göz'))}${col('skin', t('Dəri'))}${pick('outfit', t('Geyim'))}${col('outfitColor', t('Geyimin rəngi'))}${pick('acc', t('Aksesuar'))}</div></div>`; };
    host.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.sex) { if ((o.sex || 'f') !== b.dataset.sex) Object.assign(o, D.avatar.preset(b.dataset.sex)); draw(); } else if (b.dataset.k) { o[b.dataset.k] = b.dataset.v; o.image = ''; draw(); } else if ('rnd' in b.dataset) { for (const k in O) { if (k === (o.sex === 'm' ? 'hair' : 'hairM')) continue; const a = Array.isArray(O[k]) ? O[k] : Object.keys(O[k]); o[k === 'hairM' ? 'hair' : k] = a[Math.random() * a.length | 0]; } o.image = ''; draw(); } else if ('noimg' in b.dataset) { o.image = ''; draw(); } else if ('save' in b.dataset) { o.name = o.name.trim() || D.avatar.preset(o.sex).name; onSave(o); } };
    host.oninput = e => { if ('name' in e.target.dataset) o.name = e.target.value; };
    host.onchange = async e => { if (e.target.dataset.c) { o[e.target.dataset.c] = e.target.value; o.image = ''; draw(); } if ('img' in e.target.dataset && e.target.files[0]) { try { o.image = await D.shrink(e.target.files[0], 480); draw(); } catch (x) { D.toast(t('Bu şəkil açılmadı')); } } }; draw();
  };
  D.acts.avatarMaker = () => { const m = D.modal(t('Müəllimin görünüşü'), '<div data-e></div>', { wide: 1 }); D.avatarEditor(D.$('[data-e]', m), { ...D.avatar.current() }, o => { D.store.set('tutor', o); D.closeModal(); D.toast(t('Yeni görünüş yadda saxlanıldı')); again(); }); };
})();
