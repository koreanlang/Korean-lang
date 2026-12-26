/* Səsli və görüntülü zəng: WebRTC (səs və görüntü birbaşa iki cihaz arasında gedir) */
(function () {
  'use strict';
  const D = window.D, esc = D.esc, t = D.t; let F, C = null, ring = null;
  const me = () => D.user.uid;
  const tone = on => { clearInterval(ring); ring = null; if (on) { D.audio.beep(true); ring = setInterval(() => D.audio.beep(true), 1800); if (navigator.vibrate) navigator.vibrate([300, 200, 300]); } };
  D.onEvent('login', () => { F = D.F; D.track(F.onQuery('calls', { where: [['to', '==', me()], ['status', '==', 'ringing']] }, a => { a.forEach(c => { const age = Date.now() - (D.when(c.at) || Date.now()); if (age > 60000) return; if (C) { if (C.id !== c.id) F.update('calls/' + c.id, { status: 'busy' }).catch(() => {}); return; } incoming(c); }); })); });
  D.onEvent('logout', () => C && end(''));

  const ui = () => { let el = D.$('#call'); if (!el) { el = document.createElement('div'); el.id = 'call'; el.className = 'call'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', t('Zəng')); document.body.appendChild(el); } return el; };
  const draw = (state, btns) => { ui().innerHTML = `<video class="far" autoplay playsinline ${C.video ? '' : 'style="opacity:0"'}></video><video class="near" autoplay playsinline muted ${C.video ? '' : 'hidden'}></video><div class="info"><div class="ava" style="width:110px;height:110px;font-size:54px;margin:0 auto 14px;color:#4a2533;background:#ffd6e8" ${C.live && C.video ? 'hidden' : ''}>${D.avaHtml(C.peer)}</div><h2>${esc(C.peer.nick)}</h2><p data-st>${state}</p></div><div class="ctl">${btns}</div>`; hook(); };
  const hook = () => { const f = D.$('#call .far'), n = D.$('#call .near'); if (f && C.far) f.srcObject = C.far; if (n && C.near) n.srcObject = C.near; };
  const B = (act, ic, c, label) => `<button data-act="${act}" class="${c}" aria-label="${label}">${D.icon(ic, '', 1)}</button>`;
  const liveBtns = () => B('callMic', C.mute ? 'micoff' : 'mic', C.mute ? 'off' : '', t('Mikrofon')) + (C.video ? B('callCam', C.dark ? 'videooff' : 'video', C.dark ? 'off' : '', t('Kamera')) : '') + B('callEnd', 'phone', 'hang', t('Zəngi bitir'));

  const media = async video => { try { return await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: video ? { width: { ideal: 960 }, facingMode: 'user' } : false }); } catch (e) { if (video && e.name !== 'NotAllowedError') { try { return await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (x) { e = x; } } throw new Error(e.name === 'NotAllowedError' ? t('Mikrofona və ya kameraya icazə verilməyib. Brauzerin ünvan sətrindən icazə verin.') : t('Mikrofon tapılmadı')); } };
  const peer = (mine, theirs) => {
    const c = C, pc = c.pc = new RTCPeerConnection({ iceServers: D.cfg.iceServers }), q = []; c.near.getTracks().forEach(x => pc.addTrack(x, c.near)); c.far = new MediaStream();
    pc.ontrack = e => { c.far.addTrack(e.track); hook(); };
    pc.onicecandidate = e => { if (e.candidate) F.add(`calls/${c.id}/${mine}`, { c: JSON.stringify(e.candidate) }).catch(() => {}); };
    pc.onconnectionstatechange = () => { if (C !== c) return; const s = pc.connectionState; if (s === 'connected' && !c.live) { c.live = Date.now(); tone(false); draw('0:00', liveBtns()); c.clock = setInterval(() => { const x = D.$('#call [data-st]'), n = (Date.now() - c.live) / 1000 | 0; if (x) x.textContent = `${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; }, 1000); } else if (s === 'failed') end(t('Bağlantı qurulmadı. Başqa şəbəkə ilə yoxlayın.')); else if (s === 'disconnected') { const x = D.$('#call [data-st]'); if (x) x.textContent = t('Bağlantı zəiflədi…'); } };
    const seen = new Set(), put = x => pc.addIceCandidate(JSON.parse(x.c)).catch(() => {});
    c.offs.push(F.onQuery(`calls/${c.id}/${theirs}`, {}, a => a.forEach(x => { if (seen.has(x.id)) return; seen.add(x.id); pc.remoteDescription ? put(x) : q.push(x); })));
    c.flush = () => { q.splice(0).forEach(put); }; return pc;
  };
  D.acts.call = async b => {
    if (C) return; if (!navigator.onLine) return D.toast(t('Zəng üçün internet lazımdır')); if (!navigator.mediaDevices || !window.RTCPeerConnection) return D.toast(t('Bu brauzer zəngi dəstəkləmir'));
    const id = b.dataset.id, video = !!b.dataset.video; C = { id: F.newId('calls'), peer: D.person(id) || { id, nick: b.dataset.nick || '' }, video, offs: [], out: true }; const c = C;
    draw(t('Mikrofon hazırlanır…'), B('callEnd', 'phone', 'hang', t('Zəngi bitir')));
    try {
      c.near = await media(video); if (C !== c) return c.near.getTracks().forEach(x => x.stop()); hook(); const pc = peer('fromIce', 'toIce'), o = await pc.createOffer();
      await F.set('calls/' + c.id, { from: me(), to: id, fromNick: D.me.nick, video, status: 'ringing', classId: b.dataset.cls || '', offer: JSON.stringify(o), at: F.now() }); c.saved = true;
      await pc.setLocalDescription(o); if (C !== c) return; draw(t('Zəng gedir…'), liveBtns()); tone(true); c.wait = setTimeout(() => C === c && !c.live && end(t('Cavab verilmədi'), 'missed'), 45000);
      c.offs.push(F.on('calls/' + c.id, async d => { if (C !== c || !d) return; if (d.answer && !pc.currentRemoteDescription) { tone(false); clearTimeout(c.wait); await pc.setRemoteDescription(JSON.parse(d.answer)); c.flush(); const x = D.$('#call [data-st]'); if (x && !c.live) x.textContent = t('Qoşulur…'); } if (d.status === 'declined') end(t('Zəng rədd edildi'), null); if (d.status === 'busy') end(t('Xətt məşğuldur'), null); if (d.status === 'ended') end(t('Zəng bitdi'), null); }));
    } catch (e) { console.warn(e); if (C === c) end(e.code ? (e.code === 'permission-denied' ? t('Yalnız dostlarınıza və sinfinizə zəng edə bilərsiniz') : D.errText(e)) : e.message); }
  };
  const incoming = d => { C = { id: d.id, doc: d, peer: D.person(d.from) || { id: d.from, nick: d.fromNick }, video: d.video, offs: [], saved: true }; const c = C; draw(d.video ? t('Görüntülü zəng gəlir') : t('Səsli zəng gəlir'), B('callEnd', 'phone', 'hang', t('Rədd et')) + B('callAnswer', d.video ? 'video' : 'phone', 'ans', t('Cavab ver'))); tone(true); D.$('#call .ans').focus();
    c.offs.push(F.on('calls/' + c.id, x => { if (C === c && (!x || ['ended', 'missed'].includes(x.status))) end(x && x.status === 'missed' ? t('Buraxılmış zəng') : t('Zəng bitdi'), null); })); };
  D.acts.callAnswer = async () => { const c = C; if (!c || c.answered) return; c.answered = true; tone(false); draw(t('Qoşulur…'), B('callEnd', 'phone', 'hang', t('Zəngi bitir'))); try { c.near = await media(c.video); if (C !== c) return c.near.getTracks().forEach(x => x.stop()); hook(); const pc = peer('toIce', 'fromIce'); await pc.setRemoteDescription(JSON.parse(c.doc.offer)); const a = await pc.createAnswer(); await pc.setLocalDescription(a); c.flush(); await F.update('calls/' + c.id, { answer: JSON.stringify(a), status: 'live' }); if (C === c && !c.live) draw(t('Qoşulur…'), liveBtns()); } catch (e) { console.warn(e); if (C === c) end(e.message); } };
  D.acts.callEnd = () => { if (C) end('', C.out ? 'ended' : C.answered ? 'ended' : 'declined'); };
  D.acts.callMic = () => { C.mute = !C.mute; C.near.getAudioTracks().forEach(x => { x.enabled = !C.mute; }); btns(); };
  D.acts.callCam = () => { C.dark = !C.dark; C.near.getVideoTracks().forEach(x => { x.enabled = !C.dark; }); btns(); };
  const btns = () => { D.$('#call .ctl').innerHTML = liveBtns(); };
  const end = (msg, status = 'ended') => { const c = C; if (!c) return; C = null; tone(false); clearInterval(c.clock); clearTimeout(c.wait); c.offs.forEach(f => f()); if (c.pc) c.pc.close(); if (c.near) c.near.getTracks().forEach(x => x.stop()); const el = D.$('#call'); if (el) el.remove(); if (status && c.saved) F.update('calls/' + c.id, { status }).catch(() => {}); if (msg) D.toast(msg); };
  window.addEventListener('pagehide', () => C && end(''));
})();
