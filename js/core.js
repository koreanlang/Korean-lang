/* Əsas alətlər: yaddaş, dil, ikonlar, səhifə keçidi, bildiriş, irəliləyiş */
(function () {
  'use strict';
  const D = window.D = { cfg: window.DILCATE_CONFIG, views: {}, acts: {}, i18n: {}, hooks: {} };
  const PRE = 'dilcate2_';

  // ---------- yaddaş ----------
  D.store = {
    get(k, def) { try { const v = localStorage.getItem(PRE + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); } catch (e) { console.warn('store', k, e.name); } },
    del(k) { try { localStorage.removeItem(PRE + k); } catch (e) {} }
  };
  // Böyük şeylər (admin dərsləri, səs yazıları) üçün IndexedDB
  const idb = new Promise(res => {
    try {
      const r = indexedDB.open('dilcate2', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  D.big = {
    async get(k) { const db = await idb; if (!db) return null; return new Promise(r => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => r(q.result ?? null); q.onerror = () => r(null); }); },
    async set(k, v) { const db = await idb; if (db) db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); }
  };

  // ---------- hadisələr ----------
  D.onEvent = (n, f) => (D.hooks[n] = D.hooks[n] || []).push(f);
  D.emit = (n, a) => (D.hooks[n] || []).forEach(f => { try { f(a); } catch (e) { console.error(n, e); } });

  // ---------- dil ----------
  const langIds = D.cfg.languages.map(l => l.id);
  D.settings = Object.assign({ lang: langIds[0], course: D.cfg.courses[0].id, theme: 'sakura', custom: null, latin: 'az', showLatin: true, sfx: true, rate: 0.85, goal: 30 }, D.store.get('settings', {}));
  // Sayt həmişə birinci dildə (Azərbaycan) açılır; başqa dil yalnız istifadəçi özü seçəndə
  if (!D.settings.langChosen || !langIds.includes(D.settings.lang)) D.settings.lang = langIds[0];
  D.portal = window.DILCATE_PORTAL || '';           // 'pms' və ya 'tms' səhifəsi
  D.setLang = l => { D.settings.lang = l; D.settings.langChosen = true; D.saveSettings(); document.documentElement.lang = l; D.render(true); };
  D.acts.lang = () => D.setLang(langIds[(langIds.indexOf(D.settings.lang) + 1) % langIds.length]);
  D.saveSettings = () => { D.store.set('settings', D.settings); D.emit('settings'); };
  // Oxunuş bir dəfə azərbaycan hərflərinə keçir; sonra seçim istifadəçinindir
  if (!D.settings.latin2) { D.settings.latin2 = 1; if (D.settings.lang === 'az') D.settings.latin = 'az'; }
  D.t = (s, v) => {
    let r = (D.i18n[D.settings.lang] || {})[s] || s; const c = D.course().say;
    if (c) r = D.settings.lang === 'az' ? r.replace(/oreyaca/g, m => 'oreya' + (/[eəiöü][^aıoueəiöü]*$/.test(c.az) ? 'cə' : 'ca')).replace(/koreya/g, c.az).replace(/Koreya/g, c.az[0].toUpperCase().replace('I', 'İ') + c.az.slice(1)) : D.settings.lang === 'ru' && c.ru ? r.replace(/корейск/g, c.ru).replace(/Корейск/g, c.ru[0].toUpperCase() + c.ru.slice(1)) : r.replace(/Korean/g, c[D.settings.lang] || c.en);
    // Rus dilində söz rəqəmə görə dəyişir: {n:слово|слова|слов}
    if (v) r = r.replace(/\{(\w+):([^|}]*)\|([^|}]*)\|([^}]*)\}/g, (m, k, one, few, many) => { const n = Math.abs(parseInt(v[k], 10)) || 0, a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; });
    if (v) for (const k in v) r = r.split('{' + k + '}').join(v[k]);
    return r;
  };
  // Tərcümə: ['Salam','Hello'] və ya {az:'',en:''} və ya sadə mətn
  D.tr = o => {
    if (o == null) return '';
    if (typeof o !== 'object') return String(o);
    if (Array.isArray(o)) return o[langIds.indexOf(D.settings.lang)] || o.find(Boolean) || '';
    return o[D.settings.lang] || o[langIds[0]] || Object.values(o).find(Boolean) || '';
  };
  D.course = () => D.cfg.courses.find(c => c.id === D.settings.course) || D.cfg.courses[0];
  if (!D.cfg.courses.some(c => c.id === D.settings.course)) D.settings.course = D.cfg.courses[0].id;
  const face = () => { const r = document.documentElement; r.dataset.course = D.settings.course; }; face(); D.onEvent('settings', face);
  D.lbl = k => (D.course().labels || {})[k] || '';
  // Səviyyələr
  D.levels = c => (D.cfg.courses.find(x => x.id === (c || D.settings.course)) || {}).levels || [];
  D.level = () => { const l = D.levels(), v = (D.settings.levels || {})[D.settings.course]; return (l.find(x => x.id === v) || l[0] || {}).id; };
  D.setLevel = id => { D.settings.levels = { ...(D.settings.levels || {}), [D.settings.course]: id }; D.saveSettings(); };
  D.setCourse = id => { if (id === D.settings.course || !D.cfg.courses.some(c => c.id === id)) return; D.audio.stop(); D.settings.course = id; D.saveSettings(); D.emit('course', id); };
  // Cümləni sözlərə böl: "Ça va ?" → Ça, va ?
  D.toks = s => String(s).replace(/([。、！？，：；]+[」』）“”]*)(?=[^\s。、！？，：；」』）“”])/g, '$1 ').trim().split(/[\s\u00a0]+(?![?!:;»])/);
  D.bare = s => s.replace(/[\s\u00a0]*[.,!?:;…。、！？，：；؟،؛]+$/, '');

  // ---------- kiçik köməkçilər ----------
  D.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Mətn: boş sətir = yeni abzas, **qalın**
  D.rich = s => D.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  D.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  D.$ = (s, r) => (r || document).querySelector(s);
  D.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  D.day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  D.addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return D.day(d); };
  D.debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
  D.slug = s => String(s).toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  D.safeImg = s => /^(data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"'<>]+)$/.test(s || '') ? s : '';
  D.when = v => { const d = v && v.toDate ? v.toDate() : v ? new Date(v) : null; return d && !isNaN(d) ? d : null; };
  D.ago = v => {
    const d = D.when(v); if (!d) return '';
    const m = Math.max(0, (Date.now() - d) / 60000 | 0);
    if (m < 2) return D.t('indicə'); if (m < 60) return D.t('{n} dəq əvvəl', { n: m });
    if (m < 1440) return D.t('{n} saat əvvəl', { n: m / 60 | 0 }); return D.t('{n} gün əvvəl', { n: m / 1440 | 0 });
  };
  D.download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  // Brauzerin öz ingiliscə "Choose File" yazısı əvəzinə öz düyməmiz
  D.fileBtn = (attrs, label) => `<label class="btn soft sm" style="align-self:flex-start">${D.icon('upload')} <span>${label || D.t('Şəkil seç')}</span><input type="file" accept="image/*" class="vh" ${attrs}></label>`;
  document.addEventListener('change', e => { const i = e.target; if (i.type === 'file' && i.classList.contains('vh') && i.files[0]) i.previousElementSibling.textContent = i.files[0].name.slice(0, 24); });
  D.shrink = (file, max, q = .82) => new Promise((ok, no) => {
    const i = new Image(), u = URL.createObjectURL(file);
    i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; const x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL(file.type === 'image/png' ? 'image/webp' : 'image/jpeg', q)); };
    i.onerror = no; i.src = u;
  });

  // ---------- ikonlar ----------
  const I = {
    book: 'M4 5.5A2.5 2.5 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 21H20v-3M9 7.500h6',
    cards: 'M8 4h11a1 1 0 0 1 1 1v11M4 8h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z',
    pen: 'M4 20l1-4.500L16.500 4a2 2 0 0 1 3 0l.500.500a2 2 0 0 1 0 3L8.500 19zM14 6.500l3.500 3.500',
    story: 'M12 6.500C10 5 7 4.500 3 4.500v14c4 0 7 .500 9 2 2-1.500 5-2 9-2v-14c-4 0-7 .500-9 2zM12 6.500v14',
    chat: 'M4 5h16v11H10l-5 4v-4H4z', people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.800 3.500 2.700 3.500 5.500',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.500 3.500-7 8-7s8 2.500 8 7', sound: 'M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
    slow: 'M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 12h5', mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3', micoff: 'M9 9v3a3 3 0 0 0 4.500 2.600M15 11V6a3 3 0 0 0-5.700-1.300M5.500 11.500a6.500 6.500 0 0 0 10.500 5M18.500 11.500c0 .900-.200 1.700-.500 2.500M12 18v3M3 3l18 18',
    video: 'M3 7h12v10H3zM15 10.500l6-3.500v10l-6-3.500z', videooff: 'M3 7h8M15 11V7M15 10.500l6-3.500v10l-3-1.700M13 17H3V7M3 3l18 18', phone: 'M6 3h3l1.500 5L8 9.500c1 2.700 3.800 5.500 6.500 6.500l1.500-2.500 5 1.500v3c0 1.500-1.200 2.500-2.500 2.500C10.500 20 4 13.500 3.500 5.500 3.500 4.200 4.500 3 6 3z',
    flame: 'M12 3c.500 3.500 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2.500 1.200-3.800 2-5 .500 1.500 1.200 2 2 2.200C10.200 8.500 10.500 5.500 12 3z', star: 'M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.800z',
    left: 'M14.500 5l-7 7 7 7', right: 'M9.500 5l7 7-7 7', check: 'M4.500 12.500l5 5 10-11', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', gear: 'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100',
    sun: 'M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400', moon: 'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',
    trash: 'M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5', play: 'M7 4.500v15l12-7.500z', repeat: 'M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3', send: 'M4 12L20 4l-5 16-3.500-6.500z', upload: 'M12 16V4M7 9l5-5 5 5M4 20h16', image: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15 9.500h.010',
    edit: 'M4 20h16M6 16l1-3.500L15.500 4 18 6.500 9.500 15z', eraser: 'M8 20h12M4.500 14.500l9-9a1.500 1.500 0 0 1 2 0l4 4a1.500 1.500 0 0 1 0 2L11 20H8.500l-4-4a1 1 0 0 1 0-1.500zM9.500 9.500l6 6', shield: 'M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z', shirt: 'M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z', down: 'M12 4v12M7 11l5 5 5-5M4 20h16', cap: 'M12 5L2 10l10 5 10-5zM6 12.500V17c3 2.500 9 2.500 12 0v-4.500'
  };
const EM = { sound: '🔊', slow: '🐢', mic: '🎤', play: '▶️', repeat: '🔁', pen: '✍️', edit: '✏️', trash: '🗑️', flame: '🔥', star: '⭐', phone: '📞', video: '🎥', upload: '📤', down: '💾', people: '👥', cards: '📚', chat: '💬', book: '📖', cap: '🎓', shield: '🛡️', shirt: '👗', eraser: '🧽', user: '👤' };
  // Dizayn emoji ilədir; raw=true olanda xətti ikon (zəng düymələri üçün)
  D.icon = (n, c, raw) => EM[n] && !raw ? `<span class="em-i" aria-hidden="true">${EM[n]}</span>` : `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n] || ''}"/></svg>`;
  D.bow = c => `<svg class="bow ${c || ''}" viewBox="0 0 48 34" aria-hidden="true"><path class="b1" d="M22 15C16 6 7 2 4 5s-2 16 1 19 11-2 17-7zM26 15c6-9 15-13 18-10s2 16-1 19-11-2-17-7z"/><path class="b2" d="M20 19l-7 13 6-1 4 2 2-13zM28 19l7 13-6-1-4 2-2-13z"/><rect class="b3" x="19" y="10" width="10" height="11" rx="4"/></svg>`;

  // ---------- bildiriş və pəncərə ----------
  let toastT;
  D.toast = msg => { const b = D.$('#toast'); b.textContent = msg; b.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove('show'), 3200); };
  D.modal = (title, html, opt = {}) => {
    D.closeModal();
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'modal';
    m.innerHTML = `<div class="modal-box ${opt.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${D.esc(title)}"><header><h2>${D.esc(title)}</h2><button class="iconbtn" data-act="closeModal" aria-label="${D.t('Bağla')}">${D.icon('x')}</button></header><div class="modal-body">${html}</div></div>`;
    m.addEventListener('pointerdown', e => { if (e.target === m && !opt.sticky) D.closeModal(); });
    m._back = document.activeElement; m._onClose = opt.onClose;
    document.body.appendChild(m);
    const f = m.querySelector('.modal-body input,.modal-body textarea,.modal-body button'); (f || m.querySelector('button')).focus();
    return m;
  };
  D.closeModal = () => { const m = D.$('#modal'); if (!m) return; m.remove(); if (m._onClose) m._onClose(); if (m._back && m._back.isConnected) m._back.focus(); };
  D.acts.closeModal = () => D.closeModal();
  D.ask = (title, text, yes) => new Promise(res => {
    let done = false;
    const m = D.modal(title, `<p>${D.esc(text)}</p><div class="row end"><button class="btn soft" data-no>${D.t('Ləğv et')}</button><button class="btn" data-yes>${D.esc(yes)}</button></div>`, { onClose: () => { if (!done) res(false); } });
    m.querySelector('[data-no]').onclick = () => D.closeModal();
    m.querySelector('[data-yes]').onclick = () => { done = true; D.closeModal(); res(true); };
  });

  // ---------- düymələr və səhifələr ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    const f = D.acts[b.dataset.act]; if (f) f(b, e);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return D.closeModal();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-act][role=button]')) { e.preventDefault(); e.target.click(); }
  });
  D.go = p => { const h = '#/' + p; if (location.hash === h) D.render(); else location.hash = h; };
  D.acts.go = b => D.go(b.dataset.to || '');
  // Kabinetlər: PMS və TMS ayrı səhifədir, tək fayllıq versiyada isə eyni pəncərədə açılır
  D.openPortal = k => { if (!window.DILCATE_IMG) { location.href = k ? k + '.html' : 'index.html'; return; } D.portal = k; D.closeModal(); D.go(''); D.render(); };
  D.acts.portal = b => D.openPortal(b.dataset.id || '');
  D.route = () => location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  let leave = null;
  D.onLeave = f => { leave = f; };
  D.render = keepScroll => {
    if (leave) { const f = leave; leave = null; f(); }
    if (D.syncGate) D.syncGate();
    let [name, ...args] = D.route(); const main = D.$('#main'); if (D.locked && D.locked()) { name = ''; args = []; }
    const home = { pms: 'panel', admin: 'panel', tms: 'tms' }[D.portal] || 'home', can = { pms: ['panel', 'lesson', 'gizlilik'], admin: ['panel', 'lesson', 'gizlilik'], tms: ['tms', 'lesson', 'stories', 'yaz', 'gizlilik'] }[D.portal];
    if (!D.portal && name === 'panel') { const pg = D.role === 'admin' ? 'admin' : 'pms'; if (window.DILCATE_IMG) D.portal = pg; else return location.replace(pg + '.html' + (args[0] ? '#/panel/' + args[0] : '')); }
    if (D.closeMia) D.closeMia();
    if (!D.views[name] || (can && !can.includes(name))) name = home;
    const v = D.views[name]; D.current = name;
    main.innerHTML = ''; main.dataset.view = D.current;
    v(main, ...args);
    D.renderChrome();
    if (!keepScroll) window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', () => { D.closeModal(); D.render(); });
  // Bulud məlumatı gələndə yalnız uyğun səhifələri yenilə (dərsin ortasında yox)
  D.refresh = D.debounce((...names) => { if (D.busy && D.busy() && ['home', 'words', 'lesson', 'test'].includes(D.current)) return; if ((names.includes(D.current) || (D.current === 'tms' && names.some(n => n === 'profile' || n === 'home'))) && !D.$('#modal') && !D.$('#miabox')) D.render(true); }, 120);

  // ---------- irəliləyiş ----------
  const blank = () => ({ xp: 0, streak: 0, best: 0, lastDay: '', days: {}, lessons: {}, srs: {}, myWords: [], letters: {}, weak: {} });
  D.p = Object.assign(blank(), D.store.get('progress', {}));
  D.resetProgress = () => { D.p = blank(); D.store.set('progress', D.p); D.emit('reset'); };
  D.saveProgress = () => { D.p.ts = Date.now(); D.store.set('progress', D.p); D.emit('progress'); };
  D.streakNow = () => (D.p.lastDay === D.day() || D.p.lastDay === D.addDays(-1)) ? D.p.streak : 0;
  // Sayta girilən hər gün təqvimə yazılır
  D.visit = () => { const d = D.day(); if (D.p.days[d] == null) { D.p.days[d] = 0; D.saveProgress(); } };
  D.addXP = n => {
    const d = D.day();
    if (D.p.lastDay !== d) { D.p.streak = D.streakNow() + 1; D.p.best = Math.max(D.p.best || 0, D.p.streak); D.p.lastDay = d; }
    const was = D.p.days[d] || 0;
    D.p.xp += n; D.p.days[d] = was + n;
    const ks = Object.keys(D.p.days).sort(); while (ks.length > 400) delete D.p.days[ks.shift()];
    D.saveProgress(); D.renderChrome();
    if (was < D.settings.goal && was + n >= D.settings.goal) setTimeout(() => D.toast(D.t('Bugünkü hədəf tamamlandı!')), 900);
  };
  // Aralıqlı təkrar: hər düzgün cavab sözü daha uzağa atır, səhv cavab geri qaytarır
  const STEP = [0, 1, 3, 7, 16, 35, 90];
  D.srs = {
    add(w) { if (!D.p.srs[w]) D.p.srs[w] = { b: 1, due: D.addDays(1), ts: Date.now(), c: D.settings.course }; },
    grade(w, ok) {
      const s = D.p.srs[w] || { b: 0, c: D.settings.course };
      // eyni gündə düzgün cavab sözü yalnız vaxtı çatıbsa irəli aparır
      if (ok) { if (!s.due || s.due <= D.day()) s.b = Math.min(STEP.length - 1, s.b + 1); else { s.ts = Date.now(); D.p.srs[w] = s; return; } }
      else { s.b = Math.max(0, s.b - 2); s.miss = (s.miss || 0) + 1; }
      s.due = D.addDays(STEP[s.b]); s.ts = Date.now(); D.p.srs[w] = s;
    },
    // "Öyrəndim": söz dərhal öyrənilənlərə keçir (16 gündən sonra yoxlanılır)
    learn(w) { const s = D.p.srs[w] || { b: 0, c: D.settings.course }, first = !s.got; s.b = Math.max(4, s.b); s.due = D.addDays(STEP[s.b]); s.got = 1; s.ts = Date.now(); D.p.srs[w] = s; return first; },
    // "Təkrar": söz bu günkü təkrara düşür
    again(w) { const s = D.p.srs[w] || { c: D.settings.course }; s.b = 0; s.due = D.day(); s.ts = Date.now(); D.p.srs[w] = s; },
    due() { const d = D.day(), has = new Set(D.words().map(w => w.w)); return Object.keys(D.p.srs).filter(w => { const s = D.p.srs[w]; return has.has(w) && s.due <= d && (s.c || 'ko') === D.settings.course; }); },
    level(w) { const s = D.p.srs[w]; return s ? s.b : -1; }
  };
  D.mergeProgress = (a, b) => {
    if (!b) return a;
    const m = Object.assign(blank(), a);
    m.xp = Math.max(a.xp || 0, b.xp || 0); m.best = Math.max(a.best || 0, b.best || 0);
    const n = (b.lastDay || '') > (a.lastDay || '') || ((b.lastDay === a.lastDay) && (b.streak || 0) > (a.streak || 0)) ? b : a; m.lastDay = n.lastDay || ''; m.streak = n.streak || 0;
    m.days = { ...(b.days || {}) }; for (const k in a.days) m.days[k] = Math.max(a.days[k], m.days[k] || 0);
    m.lessons = { ...(b.lessons || {}) }; for (const k in a.lessons) { const x = a.lessons[k], y = m.lessons[k]; m.lessons[k] = !y || (x.score || 0) >= (y.score || 0) ? x : y; }
    m.srs = { ...(b.srs || {}) }; for (const k in a.srs) if (!m.srs[k] || (a.srs[k].ts || 0) > (m.srs[k].ts || 0)) m.srs[k] = a.srs[k];
    m.letters = { ...(b.letters || {}), ...(a.letters || {}) }; m.weak = { ...(b.weak || {}), ...(a.weak || {}) };
    const seen = new Set(); m.myWords = [...(a.myWords || []), ...(b.myWords || [])].filter(w => !seen.has(w.w) && seen.add(w.w));
    return m;
  };
})();
