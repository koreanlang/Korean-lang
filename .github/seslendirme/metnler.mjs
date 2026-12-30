// Saytın bütün mətnlərini (lessons/, content/ və PMS-də dərc olunanlar) yığır,
// ses/ qovluğunda səsi olmayanları yeni.json faylına yazır.
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(f, 'utf8'), out = process.env.YENI || 'yeni.json';

const D = { store: { get: (k, d) => d }, hangul: { has: () => false }, settings: { course: 'ko' }, audio: { clips: {} }, levels: () => [], french: { setForms() {}, setTwo() {} }, p: { myWords: [] }, t: s => s };
const win = { D }; win.window = win; win.console = console; const ctx = vm.createContext(win);
const run = f => vm.runInContext(read(f), ctx, { filename: f });
run('config.js'); D.cfg = win.DILCATE_CONFIG; run('js/japanese.js'); run('js/french.js'); run('js/russian.js'); run('js/latin.js'); run('js/serq.js'); run('js/elifba.js'); run('js/content.js'); run('lessons/index.js');
for (const n of win.DILCATE_LESSON_FILES) run(`lessons/${n}.js`);
run('content/stories.js'); run('content/fransiz.js'); run('content/yapon.js');
for (const f of ['rus', 'ispan', 'alman', 'ereb', 'fars', 'ivrit', 'cin']) run(`content/${f}.js`);

// PMS-də dərc olunanlar (açıq məlumat, giriş tələb etmir)
const val = v => 'mapValue' in v ? obj(v.mapValue.fields) : 'arrayValue' in v ? (v.arrayValue.values || []).map(val) : 'nullValue' in v ? null : Object.values(v)[0];
const obj = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
const published = async c => {
  if (process.env.SINAQ) return JSON.parse(read(process.env.SINAQ))[c] || [];
  const f = D.cfg.firebase, r = await fetch(`https://firestore.googleapis.com/v1/projects/${f.projectId}/databases/(default)/documents:runQuery?key=${f.apiKey}`, {
    method: 'POST', headers: { 'content-type': 'application/json', referer: 'https://koreanlang.github.io/' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: c }], where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'published' } } } } }) });
  if (!r.ok) throw new Error(`${c}: Firestore ${r.status} ${(await r.text()).slice(0, 300)}`);
  return (await r.json()).filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...obj(x.document.fields) }));
};
const [lessons, stories] = await Promise.all(['lessons', 'stories'].map(published));
D.setRemoteLessons(lessons.map(l => ({ ...l, status: 'published' }))); D.remoteStories = stories;

// js/audio.js ilə eyni qayda: mətn → fayl adı
const key = s => s.replace(/[.,!~"“”'‘’()。、！「」『』]/g, ' ').replace(/？/g, '?').replace(/\s+/g, ' ').replace(/ \?/g, '?').trim();
const name = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
const all = new Map(); let c = 'ko'; const pre = () => c === 'ko' ? '' : c + ':', put = s => { const k = pre() + key(s); if (!all.has(k)) all.set(k, { s, c, ...(c === 'ja' ? { r: D.ja.kana(s) } : READ.includes(c) ? { r: oxu(s) } : {}) }); };
// Saitləri yazılmayan dillər: səs oxunuşdan düzəlir. Durğu işarəsi qalır ki, fasilə olsun
const READ = ['ar', 'fa', 'he'], oxu = s => s.split(/(?<=[.,!?،؛؟:;…])\s*/).filter(x => x.trim()).map(x => D.readers[c](x) + ({ '،': ',', '؛': ',', '؟': '?', '…': '.' }[x.trim().slice(-1)] || (/[.,!?:;]$/.test(x.trim()) ? x.trim().slice(-1) : ''))).join(' ');
const ALF = { ko: /[가-힣]/, ja: /[ぁ-ヶ一-龯]/, zh: /[一-鿿]/, ar: /[\u0621-\u064a]/, fa: /[\u0621-\u06cc]/, he: /[א-ת]/, ru: /[а-яё]/i };
const ko = s => (ALF[c] || /[a-zà-ÿœ]/i).test(s) && !/[<>{}_+→]/.test(s) && s.length <= 200;
const add = (s, split) => {
  s = String(s || '').trim(); if (!ko(s)) return;
  if (!D.audio.clips[s] && key(s)) put(s);
  if (split && c !== 'ja') for (const w of (c === 'zh' ? s.replace(/[，。！？、：；]/g, ' ') : s).split(/\s+/)) { const x = w.replace(c === 'ko' ? /[.,!?"“”()‘’'~]/g : /[.,!?:;«»"“”()~¿¡،؛؟。，！？：；、]/g, ''); if (ko(x)) put(x); }
};
for (const course of D.cfg.courses) { c = D.settings.course = course.id;
Object.values(D.elifba[c] || {}).forEach(l => add(l.name));
add(course.hello); add(course.welcome);
for (const l of D.lessons()) { l.letters.forEach(x => D.elifba[c] || c === 'ja' && !D.ja.isKana(x) || add(x)); l.words.forEach(w => add(w.w)); l.dialogue.forEach(w => add(w.w, true)); l.grammar.forEach(g => g.ex.forEach(w => add(w.w, true)));
  [...l.listen.lines, ...l.read.lines, ...l.write.ex, ...l.speak.flatMap(q => [q, ...q.ex])].forEach(w => add(w.w, true));
  D.lessonTasks(l).forEach(x => { add(x.ear); add(x.w); }); }
for (const s of D.stories().map(D.parseStory)) { s.lines.forEach(w => add(w.w, true)); Object.keys(s.gloss).forEach(w => add(w)); }
}

const skipFile = '.github/seslendirme/alinmayanlar.json', skip = new Set(fs.existsSync(skipFile) ? JSON.parse(read(skipFile)) : []);
const missing = [...all].map(([k, v]) => ({ f: name(k), k, ...v })).filter(x => !fs.existsSync(`ses/${x.f}.mp3`) && !skip.has(x.k));
const SIRA = ['ko', 'fr', 'ja', ...READ, 'zh']; missing.sort((a, b) => (SIRA.indexOf(a.c) + 1 || 99) - (SIRA.indexOf(b.c) + 1 || 99)); // tez hazırlananlar əvvəl
fs.writeFileSync(out, JSON.stringify(missing.slice(0, +process.env.SAY || 400)));
console.log(`PMS: ${lessons.length} dərs, ${stories.length} hekayə. Cəmi ${all.size} mətn, səsi olmayan: ${missing.length}`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `say=${missing.length}\n`);
