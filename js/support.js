/* "Bizə yaz": istifadəçi ilə saytın sahibi arasında birbaşa yazışma.
   support/{uid} — yazışmanın başlığı, support/{uid}/messages — mesajlar. Cavabı yalnız admin yazır. */
(function () {
  'use strict';
  const D = window.D, esc = D.esc, t = D.t; let F, mine = null, all = [], open = null, offAdmin = null;
  const me = () => D.user.uid, adm = () => D.role === 'admin', ms = v => +D.when(v) || 0;
  const S = D.support = {};
  S.unread = () => !!(D.user && mine && mine.lastFrom === 'team' && ms(mine.lastAt) > ms(mine.readUser));
  const waits = m => m.lastFrom === 'user' && ms(m.lastAt) > ms(m.readTeam);
  S.waiting = () => adm() ? all.filter(waits).length : 0;
  S.at = () => ms(mine && mine.lastAt);

  S.send = async (uid, text, nick) => {
    const team = adm() && uid !== me(); text = text.trim().slice(0, 1000); if (!text) return;
    if (!navigator.onLine) throw { code: 'unavailable' };
    await F.set('support/' + uid, { nick: String(nick || '').slice(0, 24), lastText: text.slice(0, 80), lastFrom: team ? 'team' : 'user', lastAt: F.now(), [team ? 'readTeam' : 'readUser']: F.now() }, true);
    await F.add(`support/${uid}/messages`, { from: me(), team, text, createdAt: F.now() });
  };
  S.sendMine = text => S.send(me(), text, D.me && D.me.nick);

  D.onEvent('logout', () => { mine = null; all = []; offAdmin = null; });
  D.onEvent('login', u => {
    F = D.F;
    D.track(F.on('support/' + u.uid, d => {
      mine = d; D.renderChrome();
      if (S.unread() && !(open && open.uid === u.uid) && D.store.get('supSeen', 0) < S.at()) { D.store.set('supSeen', S.at()); D.ping('💌 ' + t('Komandamız sizə yazıb')); D.emit('teamReply', d.lastText); }
    }));
  });
  D.onEvent('role', () => {
    if (!adm() || offAdmin) return; let first = true;
    offAdmin = D.track(F.onQuery('support', { order: ['lastAt', 'desc'], limit: 200 }, a => {
      const n = a.filter(x => waits(x) && !all.some(y => y.id === x.id && ms(y.lastAt) === ms(x.lastAt)) && !(open && open.uid === x.id)); all = a;
      if (n.length && !first) D.ping(`💌 ${n[0].nick}: ${n[0].lastText}`); first = false; D.renderChrome(); drawList(); const c = D.$('[data-act=ptab][data-id=msgs]'); if (c) c.textContent = S.tab();
    }));
  });
  S.tab = () => `💌 ${t('Mesajlar')}${S.waiting() ? ` (${S.waiting()})` : ''}`;

  // ---------- yazışma pəncərəsi ----------
  const room = (h, uid, nick) => {
    if (open) open.off(); const team = adm() && uid !== me(), KINDS = team ? [] : [['💡', t('Təklif')], ['🐞', t('Problem')], ['❓', t('Sual')]]; let kind = '';
    h.innerHTML = `${team ? `<div class="say-bar" style="border-top:0;border-bottom:2px solid var(--line)"><b class="grow">${esc(nick)}</b><button class="btn soft sm" data-act="studentCard" data-id="${esc(uid)}">${t('Kartı aç')}</button></div>` : ''}<div class="log" role="log" aria-live="polite"><p class="empty">${t('Yüklənir…')}</p></div>${KINDS.length ? `<div class="chips">${KINDS.map(([e, n]) => `<button type="button" class="btn soft sm" data-k="${e}" aria-pressed="false">${e} ${n}</button>`).join('')}</div>` : ''}<form class="say-bar"><input name="q" autocomplete="off" maxlength="1000" placeholder="${t('Yazın…')}" aria-label="${t('Yazın…')}"><button class="btn" aria-label="${t('Göndər')}">${D.icon('send')}</button></form>`;
    const log = D.$('.log', h), seen = () => { const m = team ? all.find(x => x.id === uid) : mine; if (m && document.visibilityState === 'visible' && (team ? waits(m) : S.unread())) F.set('support/' + uid, { [team ? 'readTeam' : 'readUser']: F.now() }, true).catch(() => {}); };
    const o = open = { uid, off: F.onQuery(`support/${uid}/messages`, { order: ['createdAt', 'desc'], limit: 100 }, a => {
      if (!log.isConnected) { o.off(); if (open === o) open = null; return; }
      log.innerHTML = a.reverse().map(m => `<div class="msg ${m.team === team ? 'me' : ''}">${m.team === team ? '' : `<small><b>${team ? esc(nick) : t('dilcate komandası')}</b></small>`}${esc(m.text)}<small>${(D.when(m.createdAt) || new Date()).toLocaleString('az-AZ', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</small></div>`).join('') || `<p class="empty">${team ? t('Hələ mesaj yoxdur. İlk siz yazın.') : t('Fikrinizi, probleminizi və ya sualınızı yazın. Cavab da buraya gələcək.')}</p>`; log.scrollTop = log.scrollHeight; setTimeout(seen, 300);
    }, e => { log.innerHTML = `<p class="err" style="padding:14px">${D.errText(e)}</p>`; }) };
    D.$$('[data-k]', h).forEach(b => b.onclick = () => { kind = kind === b.dataset.k ? '' : b.dataset.k; D.$$('[data-k]', h).forEach(x => x.setAttribute('aria-pressed', x.dataset.k === kind)); D.$('input', h).focus(); });
    D.$('form', h).onsubmit = async e => { e.preventDefault(); const i = e.target.q, x = i.value.trim(); if (!x) return; i.value = ''; try { await S.send(uid, (kind ? kind + ' ' : '') + x, team ? nick : D.me.nick); kind = ''; D.$$('[data-k]', h).forEach(z => z.setAttribute('aria-pressed', false)); } catch (z) { console.warn(z); i.value = x; D.toast(D.errText(z)); } };
    return () => { o.off(); if (open === o) open = null; };
  };

  // ---------- istifadəçinin səhifəsi ----------
  D.views.yaz = main => {
    main.innerHTML = `<div class="stack" style="max-width:720px;margin:0 auto"><div class="panel"><h1>💌 ${t('Bizə yazın')}</h1><p class="muted">${t('Yazdıqlarınızı yalnız siz və saytın admini görür.')}</p></div>${D.user ? '<div class="panel chat" data-r></div>' : `<div class="panel empty"><p style="margin-bottom:14px;color:var(--ink)">${t('Sizə cavab yaza bilməyimiz üçün hesabınıza daxil olun.')}</p><button class="btn big" data-act="login">${t('Daxil ol / Qeydiyyat')}</button></div>`}</div>`;
    if (D.user) D.onLeave(room(D.$('[data-r]', main), me(), ''));
  };
  D.acts.writeUs = () => D.go('yaz');

  // ---------- PMS: bütün mesajlar (yalnız admin) ----------
  let host = null;
  const drawList = () => { const l = host && host.isConnected && D.$('[data-list]', host); if (!l) return; l.innerHTML = all.map(m => `<div class="item"><button class="grow" data-u="${esc(m.id)}" data-n="${esc(m.nick)}" style="border:0;background:none;text-align:left;padding:0"><b>${esc(m.nick || '?')}</b> ${waits(m) ? `<span class="tag" style="background:var(--accent);color:var(--on-accent)">${t('yeni')}</span>` : ''}<div class="muted">${m.lastFrom === 'team' ? '↩︎ ' : ''}${esc(m.lastText)}</div><small class="muted">${D.ago(m.lastAt)}</small></button><button class="iconbtn sm" data-del="${esc(m.id)}" aria-label="${t('Yazışmanı sil')}: ${esc(m.nick)}">${D.icon('trash')}</button></div>`).join('') || `<p class="empty">${t('Hələ heç kim yazmayıb. İstifadəçiyə ilk siz yazmaq üçün Tələbələr bölməsində onun kartını açın.')}</p>`; };
  S.adminTab = h => {
    host = h; h.innerHTML = `<div class="two"><div class="panel stack s" data-list></div><div class="panel chat" data-r><div class="empty" style="margin:auto">${t('Yazışmaq üçün soldan seçin.')}</div></div></div>`; drawList();
    D.onLeave(() => { if (open) { open.off(); open = null; } });
    D.$('[data-list]', h).onclick = async e => { const d = e.target.closest('[data-del]'), b = e.target.closest('[data-u]');
      if (b) { room(D.$('[data-r]', h), b.dataset.u, b.dataset.n); if (innerWidth < 900) D.$('[data-r]', h).scrollIntoView({ block: 'start' }); }
      if (d && await D.ask(t('Yazışmanı sil'), t('Bu yazışma hər iki tərəf üçün silinəcək.'), t('Sil'))) { try { await S.wipe(d.dataset.del); D.toast(t('Silindi')); D.render(true); } catch (x) { D.toast(D.errText(x)); } } };
  };
  S.wipe = async uid => { for (const m of await F.list(`support/${uid}/messages`)) await F.del(`support/${uid}/messages/${m.id}`); await F.del('support/' + uid); };
  D.acts.supportTo = b => { const m = D.modal('💌 ' + b.dataset.n, '<div class="panel chat" style="height:min(60dvh,520px);min-height:0" data-r></div>', { wide: 1, onClose: () => off && off() }); const off = room(D.$('[data-r]', m), b.dataset.id, b.dataset.n); };
})();
