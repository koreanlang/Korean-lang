/* Qapı: sayt yalnız Gizlilik müqaviləsini qəbul edib hesaba girəndən sonra açılır. O vaxta qədər sayt büllurlanır.
   Müqavilənin mətni gizlilik.html-dədir. Mətn ciddi dəyişəndə config.js-də policy tarixini dəyişin: hamıdan yenidən razılıq istənəcək. */
(function () {
  'use strict';
  const D = window.D, t = D.t, esc = D.esc; let state = '', said = false;
  const V = () => D.cfg.policy, agreed = () => D.store.get('razi', {}).v === V();
  // Firebase cavab verənə qədər bu cihazdakı son girişə inan (internetsiz də dərslər açılsın)
  const signed = () => D.authKnown ? !!D.user : !!D.store.get('owner', '');
  D.locked = () => !agreed() ? 'consent' : !D.portal && !signed() ? 'login' : '';   // PMS, TMS və admin səhifəsinin öz giriş pəncərəsi var
  const box = html => { let g = D.$('#gate'); if (!g) { g = document.createElement('div'); g.id = 'gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); document.body.appendChild(g); } g.innerHTML = `<div class="gate-box">${html}</div>`; return g; };
  const lang = () => D.cfg.languages.length > 1 ? `<button type="button" class="fpill sm" data-act="lang" aria-label="${t('Saytın dili')}">🌐 ${D.settings.lang.toUpperCase()}</button>` : '';
  D.policyText = async () => { const r = await fetch('gizlilik.html'); if (!r.ok) throw r.status; const x = new DOMParser().parseFromString(await r.text(), 'text/html'); return document.adoptNode(x.querySelector(`article[lang="${D.settings.lang}"]`) || x.querySelector('article')); };

  const AGES = () => [['15', t('16-dan kiçik')], ['17', '16–17'], ['18', t('18 və yuxarı')]];
  const consent = () => {
    const g = box(`<div class="row between"><b class="gate-t">🔒 ${t('Əvvəlcə müqaviləni oxuyun')}</b>${lang()}</div><div class="gate-text" tabindex="0"><p class="muted">${t('Yüklənir…')}</p></div>
      <form class="stack s"><label class="row"><input type="checkbox" name="a"> <span class="grow">${t('Gizlilik müqaviləsini oxudum və qəbul edirəm')}</span></label><div class="stack s" role="group" aria-label="${t('Neçə yaşınız var?')}"><b>${t('Neçə yaşınız var?')}</b><div class="row" style="gap:8px">${AGES().map(([k, n]) => `<label class="fpill sm age"><input type="radio" name="age" value="${k}"> ${n}</label>`).join('')}</div></div><div class="stack s" data-minor hidden></div><div class="row end"><button type="button" class="btn plain" data-no>${t('Qəbul etmirəm')}</button><button class="btn" disabled>${t('Qəbul edirəm')}</button></div></form>`);
    const h = D.$('.gate-text', g), f = D.$('form', g);
    D.policyText().then(a => { a.classList.remove('panel'); h.replaceChildren(a); }, () => { h.innerHTML = `<p>${t('Mətn yüklənmədi. İnternetinizi yoxlayın və ya buradan açın:')} <a href="gizlilik.html" target="_blank" rel="noopener">${t('Gizlilik müqaviləsi')}</a></p>`; });
    const m = D.$('[data-minor]', f), ok = () => f.a.checked && f.age.value && (f.age.value === '18' || (f.b && f.b.checked)), tel = (k, n) => `<label class="f">${n}<input name="${k}" type="tel" maxlength="40" autocomplete="off" inputmode="tel"></label>`;
    f.onchange = e => {
      if (e.target.name === 'age') { const a = f.age.value; m.hidden = a === '18';   // nömrələr məcburi deyil: boş qalsa da davam etmək olur
        m.innerHTML = a === '18' ? '' : `<label class="row"><input type="checkbox" name="b"> <span class="grow">${t('Valideynimin razılığı var')}</span></label>${a === '15' ? `<div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))"><label class="f">${t('Valideynin adı')}<input name="parent" maxlength="80" autocomplete="off"></label>${tel('parentPhone', t('Valideynin telefonu'))}</div>` : tel('phone', t('Telefon'))}<p class="muted" style="font-size:.85rem">${t('Bunları yazmaq məcburi deyil. Yalnız siz, admin və qoşulduğunuz sinfin müəllimi görür.')}</p>`;
        if (a !== '18') m.lastElementChild.scrollIntoView({ block: 'nearest' }); }
      D.$('.btn:not([data-no])', f).disabled = !ok();
    };
    f.onsubmit = e => { e.preventDefault(); if (!ok()) return; const x = {}; ['parent', 'parentPhone', 'phone'].forEach(k => { const v = f.elements[k] && f.elements[k].value.trim(); if (v) x[k] = v; });
      D.store.set('razi', { v: V(), at: Date.now(), age: f.age.value }); D.store.set('elaqe', x); said = false; keep(); D.render(); };
    D.$('[data-no]', g).onclick = refuse;
  };
  const refuse = () => { const g = box(`<b class="gate-t">${t('Müqavilə qəbul olunmadı')}</b><p>${t('Müqaviləni qəbul etmədən saytdan istifadə etmək olmur. Fikriniz dəyişsə, ona qayıda bilərsiniz.')}</p><p class="muted">${t('Sualınız varsa:')} <a href="${esc(D.cfg.instagram)}" target="_blank" rel="noopener">Instagram</a></p><div class="row"><button class="btn" data-back>${t('Müqaviləyə qayıt')}</button>${D.user ? `<button class="btn soft" data-act="logout">${t('Hesabdan çıx')}</button><button class="btn danger" data-act="deleteMe">${t('Hesabı sil')}</button>` : ''}</div>`); D.$('[data-back]', g).onclick = consent; };

  const login = () => {
    const web = /FBAN|FBAV|Instagram|; wv\)/.test(navigator.userAgent);   // tətbiqin içindəki pəncərədə Google girişə icazə vermir
    const g = box(`<div class="row between"><b class="gate-t">👋 ${t('Dərslər üçün hesabınıza daxil olun')}</b>${lang()}</div><p class="muted">${t('Hesab pulsuzdur və irəliləyişinizi bütün cihazlarda saxlayır.')}</p>${web ? `<div class="note" style="margin:0">${t('Google ilə giriş bu pəncərədə işləməyə bilər. Menyudan səhifəni brauzerdə açın və ya e-poçtla hesab açın.')}</div>` : ''}<div data-l><p class="muted">${t('Yüklənir…')}</p></div>`);
    D.cloudReady.then(() => { const h = D.$('[data-l]', g); if (h && state.startsWith('login')) D.loginForm(h, D.store.get('hadAcc', 0) ? 'in' : 'up', () => {}); });
  };

  // Hər səhifə çəkiləndə çağırılır (D.render)
  D.syncGate = () => {
    const s = D.locked(), k = s && s + D.settings.lang; document.body.classList.toggle('gated', !!s); const app = D.$('#app'); if (app) app.inert = !!s;
    if (k === state) return; state = k; if (!s) { const g = D.$('#gate'); if (g) g.remove(); return; } s === 'consent' ? consent() : login();
  };
  // Razılıq hesabda da saxlanılır: başqa cihazda və ya mübahisədə tarixi görünsün
  const keep = () => { if (!D.user || !D.F || D.cloudWait() || said || !agreed()) return; said = true; const r = D.store.get('razi', {}); if ((D.consentDoc || {}).v !== r.v) D.F.set('progress/' + D.user.uid, { consent: { v: r.v, at: r.at, age: r.age || '' } }, true).catch(e => { said = false; console.warn('razılıq', e.code); });
    const x = D.store.get('elaqe', {}); if (Object.keys(x).length) D.F.set('info/' + D.user.uid, x, true).then(() => D.store.del('elaqe'), e => console.warn('əlaqə', e.code)); };
  D.onEvent('login', () => { D.store.set('hadAcc', 1); const c = D.consentDoc; if (c && c.v === V()) D.store.set('razi', { v: c.v, at: c.at, age: c.age || '' }); keep(); });
  // Çıxanda razılıq bu cihazdan silinir: növbəti adam öz adından qəbul etsin
  D.forgetConsent = () => { said = false; state = ''; D.consentDoc = null; D.store.del('razi'); D.store.del('elaqe'); };
})();
