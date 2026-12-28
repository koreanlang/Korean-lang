/* Başlanğıc: üst panel, mövzu, dərslərin yüklənməsi, offline, quraşdırma */
(function () {
  'use strict';
  const D = window.D, esc = D.esc, t = D.t;
  D.THEMES = {
    sakura: { bg: '#ffeaf4', accent: '#c94a78', ink: '#4a2533', line: '#8c4a62', side: '#b07c55', out: '#f7bfd8', n: 'Sakura', e: '🌸' },
    night: { bg: '#13203f', accent: '#5fa8ff', ink: '#e6f0ff', line: '#6ea8fe', side: '#2d467a', out: '#0b132b', n: 'Gecə', e: '🌙' },
    lilac: { bg: '#f3ecff', accent: '#7a4cc2', ink: '#33254f', line: '#6d5796', side: '#a7794f', out: '#dccdf5', n: 'Yasəmən', e: '💜' },
    mint: { bg: '#e7f8f2', accent: '#2a8f6c', ink: '#173a2e', line: '#2c6f58', side: '#c58c45', out: '#d3efe4', n: 'Nanə', e: '🌿' },
    persimmon: { bg: '#f3e3c8', accent: '#6b2d0c', ink: '#4a200c', line: '#6b3418', side: '#a86a3a', out: '#fbd0b8', n: 'Payız', e: '🍂' },
    plum: { bg: '#2a1724', accent: '#ff9dbf', ink: '#ffeaf2', line: '#c47a97', side: '#5d3350', out: '#1b0d17', n: 'Gavalı', e: '🍇' },
    notebook: { bg: '#fdfcf6', accent: '#3467b1', ink: '#24324a', line: '#5876a3', side: '#b07c55', out: '#e6edf6', n: 'Dəftər', e: '📓' },
    icecream: { bg: '#fff1ec', accent: '#d6456f', ink: '#4d2a2a', line: '#a8606a', side: '#a8724c', out: '#ffd3cf', n: 'Dondurma', e: '🍦' },
    latte: { bg: '#f4e8da', accent: '#8a5230', ink: '#3f2618', line: '#7d5a42', side: '#a5714a', out: '#dfc6a8', n: 'Kofe', e: '☕' },
    sea: { bg: '#e3f4fb', accent: '#0f6f9e', ink: '#12384c', line: '#3b7894', side: '#3f86a3', out: '#b9e1f0', n: 'Dəniz', e: '🌊' },
    flowers: { bg: '#fff3f7', accent: '#c2447c', ink: '#3e2a35', line: '#6f8a55', side: '#5f8a52', out: '#e3efd3', n: 'Çiçəklər', e: '🌷' },
    pearl: { bg: '#f8f5f1', accent: '#8d6f86', ink: '#3d3440', line: '#a393a4', side: '#9a8298', out: '#e6dfe4', n: 'İnci', e: '🦪' },
    lavender: { bg: '#efeefc', accent: '#5b58b8', ink: '#2b2a4c', line: '#6d6ba8', side: '#7c78b8', out: '#d3d3f4', n: 'Lavanda', e: '🪻' },
    strawberry: { bg: '#fff0ee', accent: '#cf3346', ink: '#4a1f22', line: '#a24a50', side: '#5f8f4d', out: '#ffcdc9', n: 'Çiyələk', e: '🍓' },
    peach: { bg: '#fff0e4', accent: '#c9552f', ink: '#4c2a1c', line: '#a86a4e', side: '#c07a4e', out: '#ffd2b5', n: 'Şaftalı', e: '🍑' },
    lemon: { bg: '#fffbe0', accent: '#8f6b00', ink: '#40360f', line: '#8c7a2c', side: '#a5842a', out: '#f7eda6', n: 'Limon', e: '🍋' },
    matcha: { bg: '#f0f5e2', accent: '#54752d', ink: '#29381a', line: '#65804a', side: '#8c7a4a', out: '#d5e3b8', n: 'Matça', e: '🍵' },
    sky: { bg: '#edf6ff', accent: '#2f6fc4', ink: '#1d3350', line: '#5a82b3', side: '#5b8ac0', out: '#c9e2fb', n: 'Səma', e: '☁️' },
    sunset: { bg: '#ffe9df', accent: '#b8406a', ink: '#47233a', line: '#99506c', side: '#bf6b45', out: '#ffc3a6', n: 'Qürub', e: '🌇' },
    rose: { bg: '#fbe9ea', accent: '#a32842', ink: '#431c24', line: '#8b4552', side: '#97604f', out: '#efc2c7', n: 'Qızılgül', e: '🌹' },
    chocolate: { bg: '#2b1a14', accent: '#f0a868', ink: '#fbeadb', line: '#b07a56', side: '#6b4229', out: '#1c100b', n: 'Şokolad', e: '🍫' },
    ocean: { bg: '#0d2a33', accent: '#4fd0c8', ink: '#e0f7f6', line: '#3f9a9b', side: '#1f5d67', out: '#071c23', n: 'Dərin dəniz', e: '🐬' },
    space: { bg: '#17142e', accent: '#b79bff', ink: '#efeaff', line: '#8674c9', side: '#40377a', out: '#0d0b1e', n: 'Kosmos', e: '🌌' },
    dark: { bg: '#17181c', accent: '#c9ccd6', ink: '#f1f2f5', line: '#7d818e', side: '#3a3d47', out: '#0c0d10', n: 'Qaranlıq', e: '🌑' },
    hacker: { bg: '#07130b', accent: '#35e06f', ink: '#c9ffd9', line: '#239a4c', side: '#14502a', out: '#020704', n: 'Xaker', e: '💻' },
    math: { bg: '#fbfdff', accent: '#1f55b5', ink: '#1a2c52', line: '#5b7fb8', side: '#5877ad', out: '#eaf2fc', n: 'Riyaziyyat dəftəri', e: '📐' },
    cake: { bg: '#fff6ee', accent: '#c23a6b', ink: '#4a2430', line: '#a3645a', side: '#9a6242', out: '#ffdfe6', n: 'Tort', e: '🎂' },
    gold: { bg: '#fff9e6', accent: '#8a6410', ink: '#3b2c0a', line: '#a8842f', side: '#a37a1e', out: '#f3dd9a', n: 'Qızıl', e: '👑' },
    goldfall: { bg: '#fff3da', accent: '#a84a0c', ink: '#45230b', line: '#a4652a', side: '#b8791f', out: '#f6cd84', n: 'Qızıl payız', e: '🍁' },
    winter: { bg: '#eef4fa', accent: '#2f5f8f', ink: '#1d3044', line: '#6d8aa6', side: '#5d7f9e', out: '#c4d7e8', n: 'Qış', e: '⛄' },
    snow: { bg: '#f8fbff', accent: '#3d6fae', ink: '#22344d', line: '#8ea9c9', side: '#7390b5', out: '#dbe8f6', n: 'Qar', e: '❄️' },
    spring: { bg: '#f3fbe9', accent: '#b23c78', ink: '#26391f', line: '#6b9455', side: '#5f8f49', out: '#d3efbc', n: 'Yaz', e: '🌱' },
    sun: { bg: '#fff7d9', accent: '#a75300', ink: '#46290a', line: '#b9802a', side: '#b9762a', out: '#ffdc7a', n: 'Günəş', e: '☀️' },
    moon: { bg: '#1c2033', accent: '#f1dc9b', ink: '#f4f1e6', line: '#9a93a8', side: '#4a4a63', out: '#0f1220', n: 'Ay', e: '🌕' },
    sand: { bg: '#fbf1dd', accent: '#8f5a20', ink: '#40301a', line: '#a98a5a', side: '#a5814d', out: '#ecd6a8', n: 'Qum', e: '🏖️' }
  };
  // Rəng menyusunun bölmələri. Burada olmayan rənglər "Rənglər" bölməsinə düşür
  const GROUPS = [['Rejimlər', ['night', 'dark', 'hacker', 'math', 'notebook', 'cake', 'gold']], ['Fəsillər və təbiət', ['spring', 'persimmon', 'goldfall', 'winter', 'snow', 'sun', 'moon', 'sand', 'sea', 'ocean', 'sky', 'sunset', 'space']]];
  const lum = c => { const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  D.contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  D.paint = c => { const r = document.documentElement; ['bg', 'accent', 'ink', 'line'].forEach(k => /^#[0-9a-f]{6}$/i.test(c[k]) && r.style.setProperty('--' + k, c[k])); r.toggleAttribute('data-dark', lum(c.bg) < .2); ['side', 'out'].forEach(k => c[k] ? r.style.setProperty('--' + k, c[k]) : r.style.removeProperty('--' + k)); r.style.setProperty('--on-accent', D.contrast('#ffffff', c.accent) >= 3.4 ? '#fff' : '#1c1018'); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = c.accent; };
  D.colors = () => { const s = D.settings; if (s.theme === 'custom' && s.custom) return s.custom; if (s.theme === 'sakura' && D.site.theme) return { ...D.THEMES.sakura, ...D.site.theme }; return D.THEMES[s.theme] || D.THEMES.sakura; };
  D.applyTheme = () => { const c = D.colors(); document.documentElement.dataset.theme = D.settings.theme; D.paint(c); D.favicon(c); if (D.setBackdrop) D.setBackdrop(); };
  D.fxPicker = () => `<h3>${t('Hərəkətli fon')}</h3><div class="themes">${Object.entries(D.FX).map(([k, [e, n]]) => `<button data-act="fx" data-id="${k}" style="padding:6px 14px" aria-pressed="${(D.settings.fx || 'auto') === k}">${e} ${t(n)}</button>`).join('')}</div>`;
  // Fonda istifadəçinin öz şəkli: yalnız bu cihazda (IndexedDB) saxlanır
  const PIC = () => Object.assign({ on: false, show: 60, blur: 0 }, D.settings.pic); let picUrl = '';
  const picBox = () => { const p = PIC(); return `<h3>${t('Fonda öz şəkliniz')}</h3><div class="stack s"><div class="row">${D.fileBtn('data-bgpic', p.on ? t('Şəkli dəyiş') : t('Şəkil seç'))}${p.on ? `<button class="btn soft sm" data-act="picOff">🗑️ ${t('Şəkli sil')}</button>` : ''}</div>${p.on ? `<label class="f">${t('Şəkil nə qədər görünsün')}<input type="range" min="20" max="100" step="5" value="${p.show}" data-pic="show"></label><label class="f">${t('Bulanıqlıq')}<input type="range" min="0" max="20" value="${p.blur}" data-pic="blur"></label>` : ''}<p class="muted" style="font-size:.88rem">${t('Şəkil yalnız bu cihazda qalır, başqaları onu görmür.')}</p></div>`; };
  D.setPic = () => {
    const p = PIC(), r = document.documentElement, on = p.on && !!picUrl; let b = D.$('#bgpic'); r.toggleAttribute('data-pic', on);
    if (!on) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'bgpic'; b.innerHTML = '<i></i>'; document.body.prepend(b); }
    b.firstChild.style.backgroundImage = `url("${picUrl}")`; b.firstChild.style.filter = p.blur ? `blur(${p.blur}px)` : ''; b.style.setProperty('--show', p.show / 100);
  };
  if (PIC().on) D.big.get('bgpic').then(v => { picUrl = D.safeImg(v || ''); D.setPic(); });
  D.acts.picOff = () => { D.settings.pic = { ...PIC(), on: false }; D.saveSettings(); picUrl = ''; D.big.set('bgpic', ''); D.setPic(); recolor(); };
  document.addEventListener('change', async e => { const i = e.target; if (!i.matches || !i.matches('[data-bgpic]') || !i.files[0]) return; try { const v = await D.shrink(i.files[0], 1600, .8); picUrl = v; D.big.set('bgpic', v); D.settings.pic = { ...PIC(), on: true }; D.saveSettings(); D.setPic(); recolor(); D.toast(t('Şəkil fona qoyuldu')); } catch (x) { D.toast(t('Bu şəkil açılmadı')); } });
  document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.pic; if (k) { D.settings.pic = { ...PIC(), [k]: +e.target.value }; D.saveSettings(); D.setPic(); } });
  const recolor = () => { const h = D.$('#themebox'); if (h) h.innerHTML = D.themePicker() + D.fxPicker(); if (D.current === 'profile') D.render(true); else D.renderChrome(); };
  D.acts.fx = b => { D.settings.fx = b.dataset.id; D.saveSettings(); D.setBackdrop(); recolor(); };
  D.acts.themeMenu = () => D.modal('🎨 ' + t('Saytın rəngi'), '<div id="themebox" class="stack"></div>', { wide: 1 }) && recolor();
  D.themePicker = () => {
    const c = D.settings.custom || D.colors(), T = D.THEMES, now = D.settings.theme, used = GROUPS.flatMap(g => g[1]);
    const b = (k, v, n) => `<button data-act="theme" data-id="${k}" aria-pressed="${now === k}"><i style="background:linear-gradient(135deg,${v.bg} 50%,${v.accent} 50%)"></i>${n}</button>`;
    const one = k => b(k, T[k], `${T[k].e} ${k === 'sakura' && D.site.theme ? t('Saytın rəngi') : t(T[k].n)}`);
    return picBox() + [...GROUPS, ['Rənglər', Object.keys(T).filter(k => !used.includes(k))]].map(([n, ks], i) => `<h4>${t(n)}</h4><div class="themes">${ks.map(one).join('')}${i === GROUPS.length ? b('custom', c, t('Öz rənglərim')) : ''}</div>`).join('') + (now === 'custom' ? `<div class="row">${[['bg', t('Fon')], ['accent', t('Əsas rəng')], ['ink', t('Yazı')], ['line', t('Çərçivə')]].map(([k, n]) => `<label class="f" style="align-items:flex-start">${n}<input type="color" data-col="${k}" value="${c[k]}"></label>`).join('')}</div>` : '');
  };
  D.acts.theme = b => { if (b.dataset.id === 'custom' && !D.settings.custom) { const { bg, accent, ink, line } = D.colors(); D.settings.custom = { bg, accent, ink, line }; } D.settings.theme = b.dataset.id; if (b.dataset.id !== 'custom') D.settings.day = D.THEMES[b.dataset.id] && lum(D.THEMES[b.dataset.id].bg) > .2 ? b.dataset.id : D.settings.day; D.saveSettings(); D.applyTheme(); recolor(); };
  document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.col; if (k) { D.settings.custom[k] = e.target.value; D.saveSettings(); D.applyTheme(); } });

  // ---------- üst panel ----------
  const NAV = [['', 'home', 'Dərslər', '📖'], ['words', 'words', 'Lüğət', '📚'], ['stories', 'stories', 'Hekayələr', '🌙'], ['test', 'test', 'Test', '📝'], ['friends', 'friends', 'Dostlar', '🏆']];
  const themeE = () => (D.THEMES[D.settings.theme] || { e: '🎨' }).e;
  // Bildirişlər
  const ns = Object.assign({ read: [], gone: [], mute: false }, D.store.get('notes', {})), keep = () => { ns.read = ns.read.slice(-300); ns.gone = ns.gone.slice(-300); D.store.set('notes', ns); };
  D.onEvent('reset', () => { ns.read = []; ns.gone = []; keep(); });
  D.notes = () => { const a = []; if (D.user) { D.inRequests().forEach(x => a.push({ id: 'req:' + x.id, e: '👋', x: t('{n} sizə dostluq sorğusu göndərib', { n: x.n }), to: 'friends/chat' })); D.unreadFrom().forEach(x => a.push({ id: 'msg:' + x.id, e: '💬', x: t('{n} sizə yazıb', { n: x.n }), to: 'friends/chat' })); if (D.support.unread()) a.push({ id: 'sup:' + D.support.at(), e: '💌', x: t('Komandamız sizə yazıb'), to: 'yaz' }); const wt = D.support.waiting(); if (wt) a.push({ id: `supw:${wt}:${D.day()}`, e: '💌', x: t('{n} istifadəçi cavab gözləyir', { n: wt }), to: 'panel/msgs' }); D.tasksOpen().forEach(x => a.push({ id: `task:${x.c.id}:${x.lesson}:${x.at || 0}`, e: '📌', x: `${t('Tapşırıq')}: ${D.tr(x.l.title)}`, to: 'lesson/' + encodeURIComponent(x.lesson) })); } const d = D.srs.due().length; if (d) a.push({ id: 'due:' + D.day(), e: '🔁', x: t('{n} sözün təkrar vaxtı çatıb', { n: d }), to: 'words/review' }); return a.filter(n => !ns.gone.includes(n.id)).map(n => ({ ...n, read: ns.read.includes(n.id) })); };
  D.ping = m => { if (!ns.mute) D.toast(m); };   // səssiz rejimdə ekrana çıxmır
  const bellBox = () => { const h = D.$('#bellbox'); if (!h) return; const a = D.notes(); h.innerHTML = `<div class="row"><button class="btn soft sm" data-act="note" data-do="mute" aria-pressed="${ns.mute}">${ns.mute ? '🔔 ' + t('Səsi aç') : '🔕 ' + t('Səssizə al')}</button>${a.length ? `<button class="btn soft sm" data-act="note" data-do="readall">✔️ ${t('Hamısı oxundu')}</button><button class="btn soft sm" data-act="note" data-do="delall">🗑️ ${t('Hamısını sil')}</button>` : ''}</div>${ns.mute ? `<p class="muted">${t('Səssizdir: bildirişlər ekrana çıxmır, amma burada qalır. Zənglər yenə gəlir.')}</p>` : ''}${a.map(n => `<div class="item note-i ${n.read ? 'read' : ''}"><button class="grow nt" data-act="note" data-do="open" data-id="${esc(n.id)}" data-to="${esc(n.to)}"><span style="font-size:22px">${n.e}</span> <b>${esc(n.x)}</b></button>${n.read ? '' : `<button class="btn soft sm" data-act="note" data-do="read" data-id="${esc(n.id)}">✔️ ${t('Oxundu')}</button>`}<button class="iconbtn sm" data-act="note" data-do="del" data-id="${esc(n.id)}" aria-label="${t('Bildirişi sil')}">🗑️</button></div>`).join('') || `<p class="empty">${t('Yeni bildiriş yoxdur')} ✨</p>`}`; };
  D.acts.note = b => { const { do: w, id } = b.dataset, all = D.notes().map(n => n.id); if (w === 'mute') ns.mute = !ns.mute; if (w === 'read' || w === 'open') ns.read.push(id); if (w === 'readall') ns.read.push(...all); if (w === 'del') ns.gone.push(id); if (w === 'delall') ns.gone.push(...all); keep(); if (w === 'open') { D.closeModal(); return D.go(b.dataset.to); } D.renderChrome(); bellBox(); };
  D.acts.bell = () => { D.modal('🔔 ' + t('Bildirişlər'), '<div id="bellbox" class="stack s"></div>'); bellBox(); };
  D.acts.contact = () => D.go('yaz');
  // Gizlilik müqaviləsi: mətn gizlilik.html faylındadır (oradan həm ayrıca səhifə, həm də bu bölmə oxuyur)
  D.views.gizlilik = async main => {
    main.innerHTML = `<p class="muted">${t('Yüklənir…')}</p>`; const box = main.firstChild;
    try {
      const a = await D.policyText(); if (box.isConnected) box.replaceWith(a);
    } catch (e) { if (box.isConnected) box.innerHTML = `<a href="gizlilik.html">${t('Gizlilik müqaviləsi')}</a>`; }
  };
  const LANG = () => D.cfg.languages.length > 1 ? `<button class="iconbtn" data-act="lang" style="font-weight:700;font-size:.85rem" aria-label="${t('Saytın dili')}">${D.settings.lang.toUpperCase()}</button>` : '';
  D.renderChrome = () => {
    const dark = document.documentElement.hasAttribute('data-dark'), s = D.site, title = s.title || D.cfg.title, n = D.socialCount ? D.socialCount() : 0, cus = D.safeImg(dark ? s.logoNight : s.logoDay), logo = cus ? `<img src="${cus}" alt="">` : D.logoSvg(), word = title.toLowerCase() === 'dilcate' ? D.wordSvg() : `<span>${esc(title)}</span>`;
    if (D.portal) { const P = { pms: ['PMS', t('Personal məlumat sistemi')], tms: ['TMS', t('Tələbə məlumat sistemi')], admin: ['Admin', t('Saytın idarəsi')] }[D.portal];
      D.$('#top').innerHTML = `<a class="brand" href="#/" aria-label="${esc(title)}">${logo}</a><div class="grow"><b style="font-size:1.35rem">${P[0]}</b><div class="muted">${P[1]}</div></div><div class="top-r"><button class="btn soft sm" data-act="portal" data-id="">🏠 ${t('Sayta keç')}</button>${LANG()}<button class="iconbtn theme-b" data-act="themeMenu" aria-label="${t('Saytın rəngi')}">${themeE()}</button>${D.portal !== 'tms' && D.user ? `<button class="btn soft sm" data-act="logout">${t('Çıxış')}</button>` : ''}</div>`;
      D.$('#foot').innerHTML = `<a href="#/gizlilik">${t('Gizlilik müqaviləsi')}</a><span>${esc(D.cfg.copyright)}</span>`; document.title = `${P[0]} — ${title}`; D.renderMia(); return; }
    const nn = ns.mute ? 0 : D.notes().filter(n => !n.read).length;
    D.$('#top').innerHTML = `<a class="brand" href="#/" aria-label="${esc(title)}">${logo}${word}</a><nav class="nav" aria-label="${t('Əsas menyu')}">${NAV.map(([to, v, l, e]) => `<a href="#/${to}" ${D.current === v || (v === 'home' && D.current === 'lesson') ? 'aria-current="page"' : ''}><span class="ne ${v === 'friends' ? 'on' : ''}">${e}</span>${t(l)}${v === 'friends' && n ? `<span class="dot">${n}</span>` : ''}</a>`).join('')}</nav><div class="top-r"><button class="iconbtn" data-act="bell" aria-label="${t('Bildirişlər')}">${ns.mute ? '🔕' : '🔔'}${nn ? `<span class="dot">${nn}</span>` : ''}</button><button class="pill" data-act="person" data-id="me" title="${t('XP və təqvim')}">🔥 ${D.p.xp} XP</button><button class="ava" data-act="cabinet" aria-label="${t('Kabinet')}">${D.user && D.me ? D.avaHtml(D.me) : '👤'}</button><button class="iconbtn" data-act="themeMenu" aria-label="${t('Saytın rəngi')}">${themeE()}</button></div>`;
    D.$('#foot').innerHTML = `<button class="fpill sm" data-act="contact">💌 ${t('Bizə yazın')}</button><a href="${esc(D.cfg.instagram)}" target="_blank" rel="noopener">📷 Instagram</a><a href="#/gizlilik">🔒 ${t('Gizlilik müqaviləsi')}</a>${D.cfg.languages.length > 1 ? `<button class="fpill sm" data-act="lang" aria-label="${t('Saytın dili')}">🌐 ${D.settings.lang.toUpperCase()}</button>` : ''}<span>${esc(D.cfg.copyright)}</span>`;
    D.renderMia();
    document.title = `${title} — ${D.tr(D.course().name)}`;
  };
  const net = () => { const b = D.$('#offline'); b.hidden = navigator.onLine; b.textContent = t('İnternet yoxdur. Dərslər işləyir, irəliləyişiniz bağlantı qayıdanda göndəriləcək.'); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) D.visit(); });
  addEventListener('online', () => { net(); D.saveProgress(); }); addEventListener('offline', net);
  let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => D.onResize && D.onResize(), 150); });

  // ---------- quraşdırma ----------
  let prompt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  D.acts.install = () => { if (matchMedia('(display-mode: standalone)').matches) return D.toast(t('Tətbiq artıq quraşdırılıb')); if (prompt) { prompt.prompt(); prompt = null; return; }
    D.modal(t('Tətbiq kimi quraşdır'), `<p><b>iPhone, iPad:</b> ${t('Safari-də Paylaş düyməsinə, sonra "Ana ekrana əlavə et"ə toxunun.')}</p><p><b>Android:</b> ${t('Chrome menyusunda (üç nöqtə) "Tətbiqi quraşdır" seçin.')}</p><p><b>${t('Kompüter')}:</b> ${t('Chrome və ya Edge-də ünvan sətrinin sağındakı quraşdırma işarəsinə basın.')}</p>`); };

  // ---------- başla ----------
  const load = f => new Promise(ok => { const s = document.createElement('script'); s.src = `lessons/${f}.js`; s.async = false; const n = Object.keys(D.fileLessons).length; s.onload = () => { if (Object.keys(D.fileLessons).length === n && !D.lessonErrors.some(e => e.startsWith(f))) D.lessonErrors.push(`${f}.js: ${t('faylda yazı səhvi var və ya id təkrarlanır')}`); ok(); }; s.onerror = () => { D.lessonErrors.push(`${f}.js: ${t('fayl tapılmadı')}`); ok(); }; document.head.appendChild(s); });
  document.documentElement.lang = D.settings.lang; D.applyTheme(); net(); const lp = window.DILCATE_IMG ? Promise.resolve() : Promise.all((window.DILCATE_LESSON_FILES || []).map(load));
  lp.then(() => { D.visit(); D.render(); if (D.lessonErrors.length) console.warn('Dərs faylları:', D.lessonErrors); setTimeout(D.startCloud, 300); });
  if (!window.DILCATE_IMG && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(e => console.warn('sw', e));
})();
