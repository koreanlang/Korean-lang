/* Dərs və hekayə formatını oxuyur. Formatın izahı: lessons/_SABLON.js */
(function () {
  'use strict';
  const D = window.D, langs = D.cfg.languages.map(l => l.id), H = D.hangul;
  const files = D.fileLessons = {}; D.remoteLessons = {}; D.fileStories = []; D.remoteStories = []; D.site = D.store.get('site', {}); D.lessonErrors = [];
  const tr = s => String(s || '').split('|').map(x => x.trim());
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('//'));

  // "안녕 [annyeong] | Salam | Hello"
  D.parseWord = s => { const [a, ...t] = tr(s), m = a.match(/^(.*?)\s*\[(.+)\]$/); if (m && D.ja && D.ja.has(m[2])) D.ja.learn(m[1], m[2]); return { w: m ? m[1] : a, lat: m ? m[2] : '', tr: t }; };
  // "az: ...  en: ..."
  const texts = s => {
    const r = {}; let cur = langs[0];
    String(s || '').trim().split('\n').forEach(l => { const m = l.trim().match(/^([a-z]{2}):\s?(.*)$/); if (m && langs.includes(m[1])) { cur = m[1]; r[cur] = (r[cur] ? r[cur] + '\n' : '') + m[2]; } else r[cur] = (r[cur] == null ? '' : r[cur] + '\n') + l.trim(); });
    for (const k in r) r[k] = r[k].trim(); return r;
  };
  // Tapşırıqlar. Sətrin ilk işarəsi növünü bildirir (izahı: lessons/_SABLON.js):
  //  # başlıq   @ səsləndiriləcək mətn   ? sual, + düz, - səhv   _ cümlə{boşluq}   ~ yığılacaq cümlə   O düz / X səhv cümlə
  D.parseTasks = s => {
    const out = [], bad = []; let head = [], ear = '', q = null; const put = x => { q = null; out.push({ head, ear, ...x }); ear = ''; };
    lines(s).forEach(l => {
      const m = l.match(/^([#@?+\-_~]|[OXox](?=\s))\s*(.+)$/); if (!m) return bad.push(l); const c = m[1].toUpperCase(), v = m[2];
      if (c === '#') { head = tr(v); q = null; } else if (c === '@') { ear = tr(v)[0]; q = null; }
      else if (c === '?') { put({ t: 'mc', q: tr(v), wrong: [] }); q = out[out.length - 1]; }
      else if (c === '+' || c === '-') { if (!q) bad.push(l); else if (c === '+') q.a = tr(v); else q.wrong.push(tr(v)); }
      else if (c === '_') { const w = D.parseWord(v), k = w.w.match(/^(.*?)\{(.+?)\}(.*)$/); if (!k) bad.push(l); else put({ t: 'fill', gap: k[1] + '____' + k[3], ans: k[2], w: k[1] + k[2] + k[3], tr: w.tr }); }
      else if (c === '~') put({ t: 'build', ...D.parseWord(v) }); else put({ t: 'tf', yes: c === 'O', ...D.parseWord(v) });
    });
    const ok = out.filter(x => x.t !== 'mc' || (x.a && x.wrong.length) || (bad.push('? ' + x.q[0]), false)); ok.bad = bad; return ok;
  };
  const turn = l => { const i = l.search(/[:：]/); return i > 0 && i < 20 ? { who: l.slice(0, i).trim(), ...D.parseWord(l.slice(i + 1)) } : { who: '', ...D.parseWord(l) }; };
  // Mətn, sonra "---", sonra tapşırıqlar
  const part = s => { const [a, ...b] = String(s || '').split(/^\s*-{3,}\s*$/m); return { lines: lines(a).map(turn).filter(x => x.w), tasks: D.parseTasks(b.join('\n')) }; };
  D.lessonTasks = L => [...L.drill, ...L.listen.tasks, ...L.read.tasks];

  D.parseLesson = raw => {
    const L = { raw, id: String(raw.id), order: +raw.order || 999, course: raw.course || 'ko', level: raw.level || '', unit: tr(raw.unit), title: tr(raw.title), native: /[\u0590-\u06ff]/.test(raw.native || '') ? '\u2067' + raw.native + '\u2069' : raw.native || '', icon: raw.icon || '', goal: tr(raw.goal), text: texts(raw.text), note: texts(raw.note), audio: raw.audio || {}, image: raw.image || '' };
    const lv = D.levels(L.course); if (!lv.some(x => x.id === L.level)) L.level = (lv[0] || {}).id || '';
    L.letters = String(raw.letters || '').split(/[\s,]+/).filter(Boolean);
    L.words = lines(raw.words).map(D.parseWord).filter(w => w.w);
    L.grammar = []; let g = null, buf = [];
    const end = () => { if (g) { g.text = texts(buf.join('\n')); L.grammar.push(g); } buf = []; };
    String(raw.grammar || '').split('\n').forEach(l => { const s = l.trim(); if (s.startsWith('# ')) { end(); g = { title: tr(s.slice(2)), ex: [] }; } else if (g && s.startsWith('> ')) g.ex.push(D.parseWord(s.slice(2))); else if (g) buf.push(l); }); end();
    L.dialogue = lines(raw.dialogue).map(l => { const i = l.indexOf(':'); return { who: l.slice(0, i).trim(), ...D.parseWord(l.slice(i + 1)) }; }).filter(x => x.w);
    L.drill = D.parseTasks(raw.drill); L.listen = part(raw.listen); L.read = part(raw.read);
    L.speak = []; lines(raw.speak).forEach(l => { const q = L.speak[L.speak.length - 1]; if (l[0] === '>') q && q.ex.push(D.parseWord(l.slice(1).trim())); else L.speak.push({ ...D.parseWord(l.replace(/^\?\s*/, '')), ex: [] }); });
    L.write = { ex: [] }; L.write.text = texts(String(raw.write || '').split('\n').filter(l => { const m = l.trim().match(/^>\s*(.+)$/); if (m) L.write.ex.push(D.parseWord(m[1])); return !m; }).join('\n'));
    L.quiz = []; lines(raw.quiz).forEach(l => { const c = l[0], t = tr(l.slice(1)); if (c === '?') L.quiz.push({ q: t, wrong: [] }); else { const q = L.quiz[L.quiz.length - 1]; if (q && c === '+') q.a = t; else if (q && c === '-') q.wrong.push(t); } });
    L.quiz = L.quiz.filter(q => q.a && q.wrong.length);
    return L;
  };
  D.checkLesson = raw => { // redaktor üçün: səhvləri insan dilində qaytarır
    const e = []; if (!String(raw.title || '').trim()) e.push(D.t('Başlıq yazılmayıb'));
    let L; try { L = D.parseLesson(raw); } catch (x) { return [x.message]; }
    if (!L.words.length && !L.letters.length && !L.grammar.length && !D.lessonTasks(L).length && !L.read.lines.length) e.push(D.t('Ən azı söz, hərf və ya qrammatika əlavə edin'));
    L.words.forEach(w => { if (!w.tr.some(Boolean)) e.push(D.t('Tərcüməsi yoxdur: {w}', { w: w.w })); });
    [L.drill, L.listen.tasks, L.read.tasks].forEach(x => x.bad.forEach(l => e.push(D.t('Tapşırıq sətri başa düşülmədi: {w}', { w: l }))));
    return e;
  };
  window.addLesson = raw => { try { const l = D.parseLesson(raw); files[l.id] = l; Object.assign(D.audio.clips, l.audio); } catch (e) { D.lessonErrors.push((raw && raw.id) + ': ' + e.message); } };
  window.addStories = a => a.forEach(s => D.fileStories.push(s));
  D.setRemoteLessons = arr => { D.remoteLessons = {}; arr.forEach(r => { try { const l = D.parseLesson(r); l.remote = r; D.remoteLessons[l.id] = l; if (r.status === 'published') Object.assign(D.audio.clips, l.audio); } catch (e) { console.warn('dərs', r.id, e); } }); };
  D.lessons = () => {
    const m = { ...files }; for (const id in D.remoteLessons) if (D.remoteLessons[id].remote.status === 'published') m[id] = D.remoteLessons[id];
    const hid = new Set(D.site.hidden || []), lvs = D.levels().map(x => x.id), lvi = l => lvs.indexOf(l.level);
    return Object.values(m).filter(l => l.course === D.settings.course && !hid.has(l.id)).sort((a, b) => lvi(a) - lvi(b) || a.order - b.order || a.id.localeCompare(b.id));
  };
  D.lesson = id => { const p = D.lessons().find(l => l.id === id); return p || D.remoteLessons[id] || files[id]; };
  D.stories = () => { const r = new Set(D.remoteStories.map(s => s.id)); return [...D.fileStories.filter(s => !r.has(s.id)), ...D.remoteStories].filter(s => (s.course || 'ko') === D.settings.course && s.status !== 'pending' && !(D.site.hiddenStories || []).includes(s.id)); };
  D.parseStory = s => ({ ...s, title: tr(s.title), lines: lines(s.text).map(D.parseWord), gloss: Object.fromEntries(lines(s.words).map(D.parseWord).map(w => [w.w, w])) });

  D.words = () => { // kursun bütün sözləri, təkrarsız
    const m = new Map();
    D.lessons().forEach(l => l.words.forEach(w => { if (!m.has(w.w)) m.set(w.w, { ...w, lesson: l.id }); }));
    D.p.myWords.filter(w => (w.c || 'ko') === D.settings.course).forEach(w => { if (!m.has(w.w)) m.set(w.w, { ...w, mine: true }); });
    return [...m.values()];
  };
  D.latin = x => { const w = typeof x === 'string' ? { w: x } : x; if (D.settings.course === 'ja') return D.ja.latin(w.w); if (D.settings.course !== 'ko') return w.lat || (D.readers && D.readers[D.settings.course] ? D.readers[D.settings.course](w.w) : ''); if (!H.has(w.w)) return w.lat || ''; return w.lat && D.settings.latin === 'rr' ? w.lat : H.latin(w.w); };
  // Oxunuş: azərbaycan (və ya beynəlxalq) hərfləri ilə; yazılışdan fərqlidirsə, koreya hərfləri ilə də: kaçi [가치]
  D.readOf = x => { const w = typeof x === 'string' ? x : x.w, l = D.latin(x); if (l && D.settings.course === 'ja') { const k = D.ja.furi(w); return k ? `${l} [${k}]` : l; } if (!l || D.settings.course !== 'ko') return l; const p = H.pron(w); return p !== w && !H.isJamo(w) ? `${l} [${p}]` : l; };
  D.lat = x => { const l = D.readOf(x); return l ? `<span class="lat rd">${D.esc(l)}</span>` : ''; };
  D.rd = w => { const l = D.settings.course === 'ko' ? H.has(w) && H.latin(w) : D.latin(w); const k = l && D.settings.course === 'ja' && D.ja.furi(w); return l ? `<span class="lat rd rdl">${k ? `<span class="furi" lang="ja">${D.esc(k)}</span>` : ''}${D.esc(l)}</span>` : ''; };
  D.rdBtn = () => `<button class="btn soft sm" data-act="rd" aria-pressed="${!!D.settings.showLatin}">🔤 ${D.t('Oxunuş')}</button>`;
  const rdSet = () => document.documentElement.classList.toggle('no-rd', !D.settings.showLatin);
  D.acts && (D.acts.rd = () => { D.settings.showLatin = !D.settings.showLatin; D.saveSettings(); rdSet(); D.$$('[data-act=rd]').forEach(b => b.setAttribute('aria-pressed', D.settings.showLatin)); });
  D.onEvent && D.onEvent('settings', rdSet); if (typeof document !== 'undefined') rdSet();

  // Redaktordan lessons/ qovluğu üçün hazır fayl
  D.lessonFile = raw => {
    const q = s => '`' + String(s || '').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`', one = s => JSON.stringify(String(s || ''));
    const blk = k => raw[k] && String(raw[k]).trim() ? `\n  ${k}: ${q('\n' + String(raw[k]).trim() + '\n')},\n` : '';
    return `addLesson({\n  id: ${one(raw.id)},\n  order: ${+raw.order || 999},\n${raw.course && raw.course !== 'ko' ? `  course: ${one(raw.course)},\n` : ''}${raw.level ? `  level: ${one(raw.level)},\n` : ''}  unit: ${one(raw.unit)},\n  title: ${one(raw.title)},\n  icon: ${one(raw.icon)},\n  native: ${one(raw.native)},\n  goal: ${one(raw.goal)},\n${raw.letters ? `  letters: ${one(raw.letters)},\n` : ''}${['text', 'words', 'grammar', 'drill', 'dialogue', 'listen', 'read', 'speak', 'write', 'note', 'quiz'].map(blk).join('')}${raw.audio && Object.keys(raw.audio).length ? `\n  audio: ${JSON.stringify(raw.audio)}\n` : ''}});\n`;
  };
})();
