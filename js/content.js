/* Dərs və hekayə formatını oxuyur. Formatın izahı: lessons/_SABLON.js */
(function () {
  'use strict';
  const D = window.D, langs = D.cfg.languages.map(l => l.id), H = D.hangul;
  const files = D.fileLessons = {}; D.remoteLessons = {}; D.fileStories = []; D.remoteStories = []; D.site = D.store.get('site', {}); D.lessonErrors = [];
  const tr = s => String(s || '').split('|').map(x => x.trim());
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('//'));

  // "안녕 [annyeong] | Salam | Hello"
  D.parseWord = s => { const [a, ...t] = tr(s), m = a.match(/^(.*?)\s*\[(.+)\]$/); return { w: m ? m[1] : a, lat: m ? m[2] : '', tr: t }; };
  // "az: ...  en: ..."
  const texts = s => {
    const r = {}; let cur = langs[0];
    String(s || '').trim().split('\n').forEach(l => { const m = l.trim().match(/^([a-z]{2}):\s?(.*)$/); if (m && langs.includes(m[1])) { cur = m[1]; r[cur] = (r[cur] ? r[cur] + '\n' : '') + m[2]; } else r[cur] = (r[cur] == null ? '' : r[cur] + '\n') + l.trim(); });
    for (const k in r) r[k] = r[k].trim(); return r;
  };
  D.parseLesson = raw => {
    const L = { raw, id: String(raw.id), order: +raw.order || 999, course: raw.course || 'ko', unit: tr(raw.unit), title: tr(raw.title), native: raw.native || '', icon: raw.icon || '', goal: tr(raw.goal), text: texts(raw.text), note: texts(raw.note), audio: raw.audio || {}, image: raw.image || '' };
    L.letters = String(raw.letters || '').split(/[\s,]+/).filter(Boolean);
    L.words = lines(raw.words).map(D.parseWord).filter(w => w.w);
    L.grammar = []; let g = null, buf = [];
    const end = () => { if (g) { g.text = texts(buf.join('\n')); L.grammar.push(g); } buf = []; };
    String(raw.grammar || '').split('\n').forEach(l => { const s = l.trim(); if (s.startsWith('# ')) { end(); g = { title: tr(s.slice(2)), ex: [] }; } else if (g && s.startsWith('> ')) g.ex.push(D.parseWord(s.slice(2))); else if (g) buf.push(l); }); end();
    L.dialogue = lines(raw.dialogue).map(l => { const i = l.indexOf(':'); return { who: l.slice(0, i).trim(), ...D.parseWord(l.slice(i + 1)) }; }).filter(x => x.w);
    L.quiz = []; lines(raw.quiz).forEach(l => { const c = l[0], t = tr(l.slice(1)); if (c === '?') L.quiz.push({ q: t, wrong: [] }); else { const q = L.quiz[L.quiz.length - 1]; if (q && c === '+') q.a = t; else if (q && c === '-') q.wrong.push(t); } });
    L.quiz = L.quiz.filter(q => q.a && q.wrong.length);
    return L;
  };
  D.checkLesson = raw => { // redaktor üçün: səhvləri insan dilində qaytarır
    const e = []; if (!String(raw.title || '').trim()) e.push(D.t('Başlıq yazılmayıb'));
    let L; try { L = D.parseLesson(raw); } catch (x) { return [x.message]; }
    if (!L.words.length && !L.letters.length && !L.grammar.length) e.push(D.t('Ən azı söz, hərf və ya qrammatika əlavə edin'));
    L.words.forEach(w => { if (!w.tr.some(Boolean)) e.push(D.t('Tərcüməsi yoxdur: {w}', { w: w.w })); });
    return e;
  };
  window.addLesson = raw => { try { const l = D.parseLesson(raw); files[l.id] = l; Object.assign(D.audio.clips, l.audio); } catch (e) { D.lessonErrors.push((raw && raw.id) + ': ' + e.message); } };
  window.addStories = a => a.forEach(s => D.fileStories.push(s));
  D.setRemoteLessons = arr => { D.remoteLessons = {}; arr.forEach(r => { try { const l = D.parseLesson(r); l.remote = r; D.remoteLessons[l.id] = l; if (r.status === 'published') Object.assign(D.audio.clips, l.audio); } catch (e) { console.warn('dərs', r.id, e); } }); };
  D.lessons = () => {
    const m = { ...files }; for (const id in D.remoteLessons) if (D.remoteLessons[id].remote.status === 'published') m[id] = D.remoteLessons[id];
    const hid = new Set(D.site.hidden || []);
    return Object.values(m).filter(l => l.course === D.settings.course && !hid.has(l.id)).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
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
  D.latin = x => { const w = typeof x === 'string' ? { w: x } : x; if (D.settings.course !== 'ko' || !H.has(w.w)) return w.lat || ''; return w.lat && D.settings.latin === 'rr' ? w.lat : H.latin(w.w); };
  D.lat = x => { const l = D.settings.showLatin && D.latin(x); return l ? `<span class="lat">${D.esc(l)}</span>` : ''; };

  // Redaktordan lessons/ qovluğu üçün hazır fayl
  D.lessonFile = raw => {
    const q = s => '`' + String(s || '').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`', one = s => JSON.stringify(String(s || ''));
    const blk = k => raw[k] && String(raw[k]).trim() ? `\n  ${k}: ${q('\n' + String(raw[k]).trim() + '\n')},\n` : '';
    return `addLesson({\n  id: ${one(raw.id)},\n  order: ${+raw.order || 999},\n${raw.course && raw.course !== 'ko' ? `  course: ${one(raw.course)},\n` : ''}  unit: ${one(raw.unit)},\n  title: ${one(raw.title)},\n  icon: ${one(raw.icon)},\n  native: ${one(raw.native)},\n  goal: ${one(raw.goal)},\n${raw.letters ? `  letters: ${one(raw.letters)},\n` : ''}${['text', 'words', 'grammar', 'dialogue', 'note', 'quiz'].map(blk).join('')}${raw.audio && Object.keys(raw.audio).length ? `\n  audio: ${JSON.stringify(raw.audio)}\n` : ''}});\n`;
  };
})();
