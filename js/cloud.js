/* Bulud: giriş, profil, irəliləyişin sinxronu, admin dərsləri. İnternet olmasa sayt onsuz işləyir. */
(function () {
  'use strict';
  const D = window.D, esc = D.esc, t = D.t; let F = null, unsub = [], ready;
  D.user = null; D.role = ''; D.roleReady = false; D.me = null; D.friends = []; D.classes = [];
  D.cloudReady = new Promise(r => { ready = r; });
  const isStaff = () => D.role === 'admin' || D.role === 'teacher'; D.isStaff = isStaff;
  const track = u => { unsub.push(u); return u; }; D.track = track;
  D.errText = e => { const c = (e && e.code) || ''; return ({ 'auth/invalid-credential': t('E-poçt və ya şifrə səhvdir'), 'auth/wrong-password': t('E-poçt və ya şifrə səhvdir'), 'auth/user-not-found': t('E-poçt və ya şifrə səhvdir'), 'auth/email-already-in-use': t('Bu e-poçtla hesab artıq var. Giriş edin.'), 'auth/invalid-email': t('E-poçt ünvanı düzgün deyil'), 'auth/weak-password': t('Şifrə ən azı 6 simvol olmalıdır'), 'auth/popup-closed-by-user': t('Giriş pəncərəsi bağlandı'), 'auth/cancelled-popup-request': '', 'auth/popup-blocked': t('Brauzer giriş pəncərəsini blokladı. Bu sayt üçün icazə verin.'), 'auth/network-request-failed': t('İnternet bağlantısı yoxdur'), 'auth/too-many-requests': t('Çox cəhd edildi. Bir neçə dəqiqə gözləyin.'), 'auth/operation-not-allowed': t('Bu giriş üsulu hələ aktiv deyil'), 'auth/unauthorized-domain': t('Bu sayt ünvanı Firebase-də icazəli deyil (Authentication → Settings → Authorized domains)'), 'auth/account-exists-with-different-credential': t('Bu e-poçtla başqa üsulla qeydiyyatdan keçmisiniz. Həmin üsulla girin.'), 'auth/requires-recent-login': t('Təhlükəsizlik üçün çıxıb yenidən girin, sonra təkrar edin'), 'permission-denied': t('Buna icazəniz yoxdur'), unavailable: t('İnternet bağlantısı yoxdur') })[c] ?? t('Alınmadı. Bir də cəhd edin.') + (c ? ` (${c})` : ''); };

  // Tələbə nömrəsi ilə hesab: Firebase e-poçt istədiyi üçün nömrədən layihənin öz ünvanı düzəlir (ora məktub getmir)
  const NUM = '@telebe.' + D.cfg.firebase.authDomain, cleanNo = v => v.trim().toLowerCase().replace(/\s+/g, '');
  D.isNumber = () => !!D.user && D.user.email.endsWith(NUM);
  D.loginName = () => D.isNumber() ? D.user.email.slice(0, -NUM.length).toUpperCase() : D.user.email;
  const loginMail = v => { v = cleanNo(v); if (v.includes('@')) return v; if (!/^(?=.*\d)[a-z0-9-]{4,20}$/.test(v)) throw { msg: t('Tələbə nömrəsi 4–20 simvoldur: rəqəm, latın hərfi və ya "-"') }; return v + NUM; };
  let newNick = '';

  D.startCloud = async () => {
    // əvvəlcə yaddaşdakı son nüsxə (offline)
    const [l, s] = await Promise.all([D.big.get('lessons'), D.big.get('stories')]);
    if (l) D.setRemoteLessons(l); if (s) D.remoteStories = s; if (l || s) D.refresh('home', 'words', 'stories');
    try {
      if (!window.FB) await new Promise((ok, no) => { const x = document.createElement('script'); x.src = 'vendor/firebase.js'; x.onload = ok; x.onerror = no; document.head.appendChild(x); });
      FB.init(D.cfg); F = D.F = FB;
    } catch (e) { console.warn('Bulud yüklənmədi:', e); ready(false); return; }
    ready(true);
    F.on('settings/site', d => { if (!d) return; D.site = d; D.store.set('site', d); D.applyTheme(); D.renderChrome(); D.refresh('home', 'panel'); });
    F.onQuery('lessons', { where: [['status', '==', 'published']] }, a => { pub = a; mergeLessons(); D.big.set('lessons', a); });
    F.onQuery('stories', { where: [['status', '==', 'published']] }, a => { D.remoteStories = a; D.big.set('stories', a); D.refresh('stories'); });
    F.onAuth(u => onUser(u).catch(e => console.warn('giriş', e)));
  };
  let pub = [], own = [];
  const mergeLessons = () => { const m = new Map(pub.map(l => [l.id, l])); own.forEach(l => m.set(l.id, l)); D.setRemoteLessons([...m.values()]); D.refresh('home', 'words'); D.emit('lessons'); };
  D.staffLessons = () => { const m = new Map(pub.map(l => [l.id, l])); own.forEach(l => m.set(l.id, l)); return [...m.values()]; };

  let wait = false;   // giriş var, amma bulud hələ oxunmayıb (internetsiz açılış) və ya hesab silinir: buluda yazma
  D.cloudWait = () => wait;
  const onUser = async u => {
    unsub.forEach(f => { try { f(); } catch (e) {} }); unsub = []; own = []; D.role = ''; D.roleReady = false; D.me = null; D.friends = []; D.classes = []; D.emit('logout');
    const prev = D.store.get('owner', null); D.user = u; D.authKnown = true;
    if (!u) { D.render(true); return; }
    if (prev && prev !== u.uid) D.resetProgress(); // başqa adamın irəliləyişi qarışmasın
    D.store.set('owner', u.uid);
    let me = null, rp = null; wait = false;
    try { [me, rp] = await Promise.all([F.get('people/' + u.uid), F.get('progress/' + u.uid)]); } catch (e) { console.warn(e.code || e); wait = true; }   // internet yoxdur: buluda heç nə yazma, yoxsa köhnə məlumatın üstünə düşər
    if (D.user !== u) return; D.consentDoc = rp && rp.consent;
    if (wait) me = D.store.get('me', null) || { nick: u.name || u.email.split('@')[0], avatar: '🐰', xp: D.p.xp };
    let rd = null; if (rp) { try { rd = JSON.parse(rp.data); } catch (e) {} }
    if (!me) { // yeni istifadəçi, və ya köhnə saytdan gələn
      let old = null; try { old = await F.get('users/' + u.uid); } catch (e) {}
      if (old) D.p.xp = Math.max(D.p.xp, old.xp || 0);
      const nick = String((old && (old.nickname || old.name)) || newNick || u.name || (D.isNumber() ? '' : u.email.split('@')[0]) || t('İstifadəçi')).slice(0, 24), av = old && old.avatar && (D.safeImg(old.avatar) ? old.avatar.length < 60000 : old.avatar.length < 9) ? old.avatar : '🐰';
      me = { nick, nickLower: nick.toLowerCase(), avatar: av, xp: D.p.xp, streak: D.streakNow(), lastSeen: F.now() }; F.set('people/' + u.uid, me).catch(e => console.warn('people', e.code));
    }
    D.p = D.mergeProgress(D.p, rd); D.visit(); D.store.set('progress', D.p); D.me = { ...me, id: u.uid }; if (!wait) D.store.set('me', me); pushNow();
    track(F.on('people/' + u.uid, d => { if (d) { D.me = d; D.store.set('me', d); D.renderChrome(); } }));
    track(F.on('roles/' + u.uid, d => { const r = (d && d.role) || '', was = D.roleReady; D.roleReady = true; if (!r) D.claimAdmin(); if (r === D.role) { if (!was) D.refresh('panel'); return; } D.role = r; own = []; if (isStaff()) { track(F.onQuery('lessons', r === 'admin' ? {} : { where: [['authorUid', '==', u.uid]] }, a => { own = a; mergeLessons(); D.refresh('panel'); })); } D.emit('role', r); D.renderChrome(); D.refresh('panel', 'profile'); }));
    D.emit('login', u); D.renderChrome(); D.render(true);
  };

  // Saytın sahibi: e-poçtu firestore.rules-da yazılan hesab girən kimi özü admin olur. Qalan hər kəsə Firebase rədd cavabı verir.
  // Rədd cavabı bir gün yadda qalır ki, hər girişdə yenidən soruşulmasın (panel səhifəsində həmişə soruşulur).
  let tried = '';
  D.claimAdmin = async force => {
    const u = D.user; if (!u || !u.verified || !D.me || tried === u.uid || (!force && D.store.get('notOwner', '') === u.uid + D.day())) return; tried = u.uid;
    try { await F.set('roles/' + u.uid, { role: 'admin', nick: D.me.nick }); D.store.del('notOwner'); D.toast(t('Admin rolu aktivləşdi')); } catch (e) { if (e.code === 'permission-denied') D.store.set('notOwner', u.uid + D.day()); }
  };

  // ---------- irəliləyişi göndər ----------
  // Dostların gördüyü kart: yalnız giriş günləri və ümumi rəqəmlər
  D.publicCard = () => ({ days: D.p.days, best: D.p.best || 0, lessons: Object.keys(D.p.lessons).filter(x => !x.startsWith('story:')).length, known: Object.values(D.p.srs).filter(s => s.b >= 4).length });
  const pushNow = () => { if (!F || !D.user || !D.me || wait) return; const id = D.user.uid; F.set('progress/' + id, { data: JSON.stringify(D.p), at: F.now() }, true).catch(e => console.warn('progress', e.code)); F.set('people/' + id, { xp: D.p.xp, streak: D.streakNow(), lastSeen: F.now() }, true).catch(e => console.warn('people', e.code)); F.set('cards/' + id, D.settings.hideCal ? { hidden: true } : D.publicCard()).catch(e => console.warn('cards', e.code)); };
  addEventListener('online', () => { if (wait && D.user) setTimeout(() => wait && D.user && onUser(D.user).catch(() => {}), 1500); });
  const push = D.debounce(pushNow, 4000); D.onEvent('progress', push);
  setInterval(() => { if (D.user && F && !wait && document.visibilityState === 'visible' && navigator.onLine) F.set('people/' + D.user.uid, { lastSeen: F.now() }, true).catch(() => {}); }, 180000);
  D.isOnline = p => { const d = D.when(p && p.lastSeen); return !!d && Date.now() - d < 300000; };

  // ================= GİRİŞ PƏNCƏRƏSİ =================
  const LOGO = {
    google: '<svg class="ic" viewBox="0 0 24 24" style="stroke:none"><path fill="#4285F4" d="M22.500 12.200c0-.800-.100-1.500-.200-2.200H12v4.200h5.900a5 5 0 0 1-2.200 3.300v2.700h3.500c2.100-1.900 3.300-4.700 3.300-8z"/><path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.700l-3.500-2.700c-1 .700-2.300 1.100-3.800 1.100-2.900 0-5.300-2-6.200-4.600H2.200v2.800A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.800 14.100a6.600 6.600 0 0 1 0-4.200V7.100H2.200a11 11 0 0 0 0 9.800z"/><path fill="#EA4335" d="M12 5.300c1.600 0 3.100.600 4.200 1.700l3.100-3.200A11 11 0 0 0 2.200 7.100l3.600 2.800C6.700 7.300 9.100 5.300 12 5.300z"/></svg>',
    facebook: '<svg class="ic" viewBox="0 0 24 24" style="stroke:none"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.200 2.700.200v3h-1.500c-1.500 0-2 .900-2 1.900V12h3.400l-.500 3.500h-2.900v8.400A12 12 0 0 0 24 12z"/></svg>',
    github: '<svg class="ic" viewBox="0 0 24 24" style="stroke:none"><path fill="currentColor" d="M12 1a11 11 0 0 0-3.500 21.400c.600.100.800-.200.800-.500v-2c-3.100.700-3.700-1.300-3.700-1.300-.500-1.300-1.200-1.600-1.200-1.600-1-.700.100-.700.100-.700 1.100.100 1.700 1.100 1.700 1.100 1 1.700 2.600 1.200 3.200.900.100-.700.400-1.200.700-1.500-2.400-.300-5-1.200-5-5.400 0-1.200.400-2.200 1.100-2.900-.100-.300-.500-1.400.100-2.900 0 0 .900-.300 3 1.100a10.500 10.500 0 0 1 5.500 0c2.100-1.400 3-1.100 3-1.100.600 1.500.200 2.600.100 2.900.700.800 1.100 1.700 1.100 2.900 0 4.200-2.600 5.100-5 5.400.400.300.800 1 .800 2v3c0 .300.200.600.800.500A11 11 0 0 0 12 1z"/></svg>'
  };
  const NAMES = { google: 'Google (Gmail)', facebook: 'Facebook', github: 'GitHub' };
  D.loginForm = (host, tab = 'in', then) => {
    const L = D.cfg.logins; let err, by = 'mail';
    const draw = () => {
      host.innerHTML = `<div class="stack">${tab !== 'reset' ? `<div class="stack s">${Object.keys(NAMES).filter(k => L[k]).map(k => `<button type="button" class="btn soft" data-p="${k}">${LOGO[k]} ${t('{n} ilə davam et', { n: NAMES[k] })}</button>`).join('')}</div>` : ''}
      ${L.email ? `<form class="stack s">${tab === 'up' ? `<div class="seg" role="group"><button type="button" data-by="mail" aria-pressed="${by === 'mail'}">✉️ ${t('E-poçt ilə')}</button><button type="button" data-by="no" aria-pressed="${by === 'no'}">🎓 ${t('Tələbə nömrəsi ilə')}</button></div>${by === 'no' ? `<div class="cols" style="grid-template-columns:1fr 1fr"><label class="f">${t('Ad')}<input name="first" required maxlength="40" autocomplete="given-name"></label><label class="f">${t('Soyad')}<input name="last" required maxlength="40" autocomplete="family-name"></label></div>` : ''}<label class="f">${t('Ləqəb')}<input name="nick" required maxlength="24" autocomplete="nickname"></label>` : ''}${tab === 'in' ? `<label class="f">${t('E-poçt və ya tələbə nömrəsi')}<input name="email" required maxlength="80" autocomplete="username" autocapitalize="none" spellcheck="false"></label>` : tab === 'up' && by === 'no' ? `<label class="f">${t('Tələbə nömrəsi')}<input name="email" required maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label>` : `<label class="f">${t('E-poçt')}<input name="email" type="email" required autocomplete="email"></label>`}${tab !== 'reset' ? `<label class="f">${t('Şifrə')}<input name="pass" type="password" required minlength="6" autocomplete="${tab === 'up' ? 'new-password' : 'current-password'}"></label>` : `<p class="muted">${t('Tələbə nömrəsi ilə açılan hesabın şifrəsi e-poçtla bərpa olunmur. Müəlliminizə müraciət edin.')}</p>`}${tab === 'up' && by === 'no' ? `<p class="muted">${t('Şifrənizi yazıb saxlayın: bu hesabda onu e-poçtla bərpa etmək olmur.')}</p>` : ''}<div class="err" role="alert"></div><button class="btn">${{ in: t('Daxil ol'), up: t('Qeydiyyatdan keç'), reset: t('Bərpa linki göndər') }[tab]}</button></form><div class="row mid">${tab !== 'in' ? `<button class="btn plain sm" data-t="in">${t('Hesabım var')}</button>` : `<button class="btn plain sm" data-t="up">${t('Yeni hesab aç')}</button><button class="btn plain sm" data-t="reset">${t('Şifrəni unutmuşam')}</button>`}</div>` : '<div class="err"></div>'}${tab !== 'reset' ? `<p class="muted" style="font-size:.85rem;text-align:center">🔒 <a href="gizlilik.html" target="_blank" rel="noopener">${t('Gizlilik müqaviləsi')}</a></p>` : ''}</div>`; err = D.$('.err', host);
      const f = D.$('form', host); if (f) f.onsubmit = async e => { e.preventDefault(); const b = D.$('.btn:not([type])', f); b.disabled = true; err.className = 'err'; err.textContent = ''; try { if (tab === 'reset') { await F.resetPass(f.email.value.trim()); err.className = 'err okmsg'; err.textContent = t('Link göndərildi. E-poçtunuzu yoxlayın.'); } else { const no = tab === 'up' && by === 'no', mail = loginMail(no ? f.email.value.replace(/@/g, '?') : f.email.value); if (tab === 'up') { newNick = f.nick.value.trim(); const who = no && { studentNo: cleanNo(f.email.value).toUpperCase(), first: f.first.value.trim(), last: f.last.value.trim() }; await F.register(mail, f.pass.value, newNick); if (no) await F.set('info/' + F.user().uid, who, true).catch(z => console.warn('info', z.code)); D.toast(no ? t('Hesab açıldı') : t('Hesab açıldı. E-poçtunuza təsdiq linki göndərdik.')); } else { newNick = ''; await F.login(mail, f.pass.value); } then(); } } catch (x) { err.textContent = x.msg || (x.code === 'auth/email-already-in-use' && by === 'no' ? t('Bu tələbə nömrəsi ilə hesab artıq var. Giriş edin və ya müəlliminizə yazın.') : x.code === 'auth/invalid-credential' ? t('E-poçt, tələbə nömrəsi və ya şifrə səhvdir') : D.errText(x)); } b.disabled = false; };
      D.$$('[data-by]', host).forEach(b => b.onclick = () => { by = b.dataset.by; draw(); });
      D.$$('[data-t]', host).forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
      D.$$('[data-p]', host).forEach(b => b.onclick = async () => { err.textContent = ''; try { await F.loginWith(b.dataset.p); then(); } catch (x) { err.textContent = D.errText(x); } });
    }; if (!F) { host.innerHTML = `<p>${t('Giriş üçün internet lazımdır. Bir dəfə daxil olandan sonra dərslər internetsiz də açılır.')}</p>`; return; } draw();
  };
  // Kabinet seçimi: TMS və PMS
  D.cabinets = () => `<div class="cabs">${[['tms', '🎓', t('Tələbə kabineti'), t('Şəxsi məlumatlar, qiymətlər, davamiyyət, tapşırıqlar')], ['pms', '🧑‍🏫', t('Personal kabineti'), t('Müəllimlər üçün')]].map(([k, e, n, d]) => `<button data-act="portal" data-id="${k}"><span class="em">${e}</span><b>${k.toUpperCase()}</b><span>${n}</span><small>${d}</small></button>`).join('')}</div>`;
  D.acts.cabinet = async () => { if (D.user) return D.go('profile'); await Promise.race([D.cloudReady, new Promise(r => setTimeout(r, 2500))]); const m = D.modal(t('Kabinetə giriş'), `${D.cabinets()}<h3 style="text-align:center">${t('və ya sayta daxil olun')}</h3><div data-l></div>`); D.loginForm(D.$('[data-l]', m), 'in', () => D.closeModal()); };
  D.acts.login = async () => { await Promise.race([D.cloudReady, new Promise(r => setTimeout(r, 2500))]); const m = D.modal(t('Giriş'), `<p class="muted">${t('Hesab irəliləyişinizi bütün cihazlarda saxlayır, dostlar və zənglər üçün də lazımdır.')}</p><div data-l></div>`); D.loginForm(D.$('[data-l]', m), 'in', () => D.closeModal()); };
  D.acts.logout = async () => { pushNow(); D.forgetConsent(); D.store.del('owner'); D.store.del('me'); await F.logout(); D.resetProgress(); D.toast(t('Hesabdan çıxdınız')); D.go(''); };

  // ================= TƏQVİM =================
  const MON = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'], WD = ['Be', 'Ça', 'Ç', 'Ca', 'C', 'Ş', 'B'];
  D.calendar = (h, days, best) => {
    const now = new Date(); let y = now.getFullYear(), m = now.getMonth(); const keys = Object.keys(days).sort(), min = keys[0] || D.day();
    const draw = () => { const n = new Date(y, m + 1, 0).getDate(), off = (new Date(y, m, 1).getDay() + 6) % 7, pre = `${y}-${String(m + 1).padStart(2, '0')}`, inM = keys.filter(k => k.startsWith(pre)).length, last = y === now.getFullYear() && m === now.getMonth();
      h.innerHTML = `<div class="cal"><div class="row between"><button class="iconbtn sm" data-mv="-1" ${pre <= min.slice(0, 7) ? 'disabled' : ''} aria-label="${t('Əvvəlki ay')}">‹</button><b>${t(MON[m])} ${y}</b><button class="iconbtn sm" data-mv="1" ${last ? 'disabled' : ''} aria-label="${t('Növbəti ay')}">›</button></div><div class="cgrid">${WD.map(d => `<small>${t(d)}</small>`).join('')}${'<span></span>'.repeat(off)}${Array.from({ length: n }, (_, i) => { const k = `${pre}-${String(i + 1).padStart(2, '0')}`, v = days[k], l = v == null ? '' : v >= 60 ? 'l3' : v >= 20 ? 'l2' : 'l1'; return `<i class="${l} ${k === D.day() ? 'now' : ''}" title="${v == null ? t('Girilməyib') : v + ' XP'}">${i + 1}</i>`; }).join('')}</div><p class="muted">🔥 ${t('Bu ay {a} gün, cəmi {b} gün girilib', { a: inM, b: keys.length })}${best ? `. ${t('Ən uzun seriya')}: ${t('{n} gün', { n: best })}` : ''}</p></div>`; };
    h.onclick = e => { const b = e.target.closest('[data-mv]'); if (!b || b.disabled) return; m += +b.dataset.mv; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); }; draw();
  };

  // ================= PROFİL =================
  D.avaHtml = p => { const a = p && p.avatar, i = D.safeImg(a); return i ? `<img src="${i}" alt="">` : a && a.length < 9 ? esc(a) : D.icon('user'); };
  const EMO = ['🐰', '🐱', '🐻', '🦊', '🐼', '🐨', '🦝', '🐯', '🌸', '🌙', '🍓', '⭐'];
  D.views.profile = main => {
    const s = D.settings, u = D.user, k = Object.keys(D.p.srs), wk = Array.from({ length: 7 }, (_, i) => D.addDays(i - 6)), mx = Math.max(s.goal, ...wk.map(d => D.p.days[d] || 0)), dn = ['B', 'Be', 'Ça', 'Ç', 'Ca', 'C', 'Ş'];
    main.innerHTML = `<div class="stack"><div class="panel row"><span class="ava" style="width:72px;height:72px;font-size:36px">${u ? D.avaHtml(D.me) : D.icon('user')}</span><div class="grow"><h1>${u ? esc((D.me && D.me.nick) || u.name) : t('Şəxsi kabinet')}</h1><p class="muted">${u ? (D.isNumber() ? '🎓 № ' : '') + esc(D.loginName()) + (D.role ? ` <span class="tag">${D.role === 'admin' ? t('Admin') : t('Müəllim')}</span>` : '') : t('İrəliləyişiniz yalnız bu cihazda saxlanılır.')}</p></div>${u ? `<div class="row">${D.role === 'admin' ? `<button class="btn" data-act="portal" data-id="admin">🛡️ ${t('Admin paneli')}</button>` : D.role ? `<button class="btn" data-act="portal" data-id="pms">🧑‍🏫 PMS</button>` : ''}<button class="btn soft" data-act="editMe">${D.icon('edit')} ${t('Dəyiş')}</button><button class="btn soft" data-act="logout">${t('Çıxış')}</button></div>` : `<button class="btn big" data-act="login">${t('Giriş və ya qeydiyyat')}</button>`}</div>
      ${D.cabinets()}
      ${u && !u.verified && !D.isNumber() && u.providers.includes('password') ? `<div class="panel row"><span class="grow">${t('E-poçtunuzu təsdiqləyin: {e} ünvanına gələn linkə toxunun.', { e: esc(u.email) })}</span><button class="btn soft sm" data-act="resend">${t('Yenidən göndər')}</button><button class="btn sm" data-act="recheck">${t('Təsdiqlədim')}</button></div>` : ''}
      <div class="two"><div class="panel stack"><h2>${t('Bu həftə')}</h2><div class="week">${wk.map(d => { const v = D.p.days[d] || 0, day = new Date(d + 'T12:00'); return `<div><span>${v || ''}</span><i style="height:${v / mx * 100}%"></i><span>${t(dn[day.getDay()])}</span></div>`; }).join('')}</div><div class="cols" style="grid-template-columns:repeat(3,1fr)">${[[D.p.xp, 'XP'], [D.streakNow(), t('gün ardıcıl')], [k.filter(w => D.p.srs[w].b >= 4).length, t('öyrənilmiş söz')], [k.length, t('öyrənilən söz')], [Object.keys(D.p.lessons).filter(x => !x.startsWith('story:')).length, t('bitmiş dərs')], [D.p.best || 0, t('ən uzun seriya')]].map(([a, b]) => `<div><b style="font-size:1.4rem">${a}</b><div class="muted">${b}</div></div>`).join('')}</div></div>
      <div class="panel stack"><h2>${t('Ayarlar')}</h2><div class="cols"><label class="f">${t('Saytın dili')}<select data-set="lang">${D.cfg.languages.map(l => `<option value="${l.id}" ${l.id === s.lang ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>${D.cfg.courses.length > 1 ? `<label class="f">${t('Öyrəndiyim dil')}<select data-set="course">${D.cfg.courses.map(c => `<option value="${c.id}" ${c.id === s.course ? 'selected' : ''}>${esc(D.tr(c.name))}</option>`).join('')}</select></label>` : ''}${s.course === 'ko' ? '' : '<!--'}<label class="f">${t('Oxunuşun yazılışı')}<select data-set="latin"><option value="rr" ${s.latin === 'rr' ? 'selected' : ''}>${t('Beynəlxalq (annyeong)')}</option><option value="az" ${s.latin === 'az' ? 'selected' : ''}>${t('Azərbaycan hərfləri (annyŏng)')}</option></select></label>${s.course === 'ko' ? '' : '-->'}<label class="f">${t('Gündəlik hədəf')}<select data-set="goal">${[15, 30, 60, 100].map(g => `<option ${g === s.goal ? 'selected' : ''} value="${g}">${g} XP</option>`).join('')}</select></label><label class="f">${t('Səsin sürəti')}<input type="range" min="0.5" max="1.1" step="0.05" value="${s.rate}" data-set="rate"></label></div>
      <label class="row"><input type="checkbox" data-set="showLatin" ${s.showLatin ? 'checked' : ''}> ${t('Sözlərin və cümlələrin oxunuşunu göstər')}</label><label class="row"><input type="checkbox" data-set="sfx" ${s.sfx ? 'checked' : ''}> ${t('Səs siqnalları')}</label><label class="row"><input type="checkbox" data-set="hideCal" ${s.hideCal ? 'checked' : ''}> ${t('Təqvimimi dostlardan gizlət')}</label>
      <label class="f">${t('Köməkçi müəllim')}<select data-helper><option value="f" ${!s.noHelper && D.avatar.current().sex !== 'm' ? 'selected' : ''}>👧 ${t('Qız')}</option><option value="m" ${!s.noHelper && D.avatar.current().sex === 'm' ? 'selected' : ''}>👦 ${t('Oğlan')}</option><option value="" ${s.noHelper ? 'selected' : ''}>🚫 ${t('Olmasın')}</option></select></label>
      <h3>🎨 ${t('Saytın rəngi')}</h3>${D.themePicker()}${D.fxPicker()}<div class="row"><button class="btn soft" data-act="install">${D.icon('down')} ${t('Tətbiq kimi quraşdır')}</button></div></div></div>
      ${D.lessonErrors.length ? `<div class="panel"><h2>${t('Açılmayan dərs faylları')}</h2>${D.lessonErrors.map(e => `<p class="err">${esc(e)}</p>`).join('')}</div>` : ''}
      <div class="two" style="grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr))"><div class="panel stack s"><h2>📅 ${t('Giriş təqvimim')}</h2><div data-mycal></div></div>${u ? D.friendsBox() : ''}</div>
      ${u ? `<div class="panel stack"><h2>⚙️ ${t('Hesab')}</h2><div class="item"><div class="grow"><b>${esc(D.loginName())}</b><div class="muted">${t('Ləqəb və avatarı dəyişmək, çıxmaq və ya hesabı silmək')}</div></div><button class="btn soft sm" data-act="editMe">✏️ ${t('Dəyiş')}</button><button class="btn soft sm" data-act="logout">🚪 ${t('Çıxış')}</button><button class="btn danger sm" data-act="deleteMe">🗑️ ${t('Hesabı sil')}</button></div></div>` : ''}</div>`;
    D.calendar(D.$('[data-mycal]', main), D.p.days, D.p.best);
    D.$('[data-helper]', main).onchange = e => { const v = e.target.value; s.noHelper = !v; D.saveSettings(); if (v) D.setTutor(v); D.renderMia(); };
    D.$$('[data-set]', main).forEach(i => i.onchange = () => { const k = i.dataset.set; s[k] = i.type === 'checkbox' ? i.checked : ['goal', 'rate'].includes(k) ? +i.value : i.value; D.saveSettings(); if (k === 'rate') D.audio.say(D.course().hello); if (k === 'lang') D.setLang(i.value); if (k === 'course') { D.emit('course', i.value); D.render(true); } if (k === 'hideCal') D.saveProgress(); });
  };
  D.acts.resend = () => F.resendVerify().then(() => D.toast(t('Link göndərildi. E-poçtunuzu yoxlayın.')), e => D.toast(D.errText(e)));
  D.acts.recheck = async () => { D.user = await F.refreshUser(); D.toast(D.user.verified ? t('E-poçt təsdiqləndi') : t('Hələ təsdiqlənməyib')); D.render(true); };
  D.acts.editMe = () => { let av = D.me.avatar; const m = D.modal(t('Profili dəyiş'), `<form class="stack"><label class="f">${t('Ləqəb')}<input name="n" required maxlength="24" value="${esc(D.me.nick)}"></label><div class="row" data-e>${EMO.map(e => `<button type="button" class="ava" data-a="${e}">${e}</button>`).join('')}<label class="btn soft sm">${D.icon('upload')} ${t('Öz şəklim')}<input type="file" accept="image/*" hidden></label><span class="ava" data-cur style="border-width:3px">${D.avaHtml(D.me)}</span></div><button class="btn">${t('Yadda saxla')}</button></form>`), f = D.$('form', m), show = () => { D.$('[data-cur]', m).innerHTML = D.avaHtml({ avatar: av }); };
    f.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { av = b.dataset.a; show(); } }; D.$('[type=file]', f).onchange = async e => { try { av = await D.shrink(e.target.files[0], 128, .8); show(); } catch (x) { D.toast(t('Bu şəkil açılmadı')); } };
    f.onsubmit = async e => { e.preventDefault(); const n = f.n.value.trim(); if (!n) return; try { await F.set('people/' + D.user.uid, { nick: n, nickLower: n.toLowerCase(), avatar: av }, true); D.closeModal(); D.render(true); } catch (x) { D.toast(D.errText(x)); } }; };
  D.acts.deleteMe = async () => { if (!await D.ask(t('Hesabımı sil'), t('Hesabınız, profiliniz, irəliləyişiniz, dostluqlarınız və şəkilləriniz birdəfəlik silinəcək. Jurnaldakı qiymətlər müəllimdə qalır. Bunu geri qaytarmaq olmur.'), t('Hesabı sil'))) return; const id = D.user.uid; wait = true; try {
      for (const f of D.friendships || []) await F.del('friendships/' + f.id).catch(() => {});
      for (const g of await F.list('gallery', { where: [['authorUid', '==', id]] }).catch(() => [])) await F.del('gallery/' + g.id).catch(() => {});
      for (const c of D.classes) if (c.owner !== id) await F.update('classes/' + c.id, { members: F.remove(id) }).catch(() => {});
      await D.support.wipe(id).catch(e => console.warn('support', e.code));
      for (const p of ['cards/', 'info/', 'progress/', 'people/', 'users/']) await F.del(p + id).catch(e => console.warn(p, e.code)); D.forgetConsent(); D.store.del('owner'); D.store.del('me'); D.store.del('hadAcc'); await F.deleteUser(); D.resetProgress(); D.toast(t('Hesabınız silindi')); D.go(''); } catch (e) { wait = false; D.toast(D.errText(e)); } };
})();
