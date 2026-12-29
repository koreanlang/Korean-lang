/* Fransız dili: oxunuş (azərbaycan hərfləri ilə), sözün formalarını tanıma, é è ç klaviaturası.
   Digər latın qrafikalı dillər (ispan, alman…) də eyni klaviaturadan istifadə edir. */
(function () {
  'use strict';
  const D = window.D, F = D.french = {};
  const low = s => String(s || '').toLowerCase().replace(/[‘’`]/g, "'").replace(/oe(?=u|il)/g, 'œ');

  // ---------- oxunuş ----------
  // Qaydaya sığmayan sözlər. ⁿ = "n" ayrıca deyilmir, sait burunda səslənir
  const X = Object.fromEntries(`les le|des de|mes me|tes te|ses se|ces se|est e|et e|es e|un öⁿ|deux dö|six sis|sept set|huit üit|dix dis|cinq seⁿk|neuf nöf|vingt veⁿ|cent saⁿ|onze oⁿz|quatorze katorz|soixante suasaⁿt|deuxième dözyem
    monsieur mösyö|messieurs mesyö|femme fam|femmes fam|fils fis|fille fiy|filles fiy|famille famiy|ville vil|villes vil|mille mil|tranquille traⁿkil|aujourd'hui ojurdüi|oui ui|hier yer|hiver iver|mer mer|cher şer|fer fer|avec avek|sœur sör|œuf öf|œufs ö|beurre bör
    août ut|automne oton|second söqoⁿ|eu ü|pays pei|paysage peizaj|examen eqzameⁿ|souvent suvaⁿ|argent arjaⁿ|dent daⁿ|vent vaⁿ|parent paraⁿ|parents paraⁿ|content koⁿtaⁿ|patient pasyaⁿ|accent aksaⁿ|différent diferaⁿ|présent prezaⁿ|client kliyaⁿ|excellent ekselaⁿ
    aiment em|aime em|dorment dorm|tabac taba|porc por|estomac estoma|bus büs|tennis tenis|autobus otobüs|plus plü|tous tus|sens saⁿs|ours urs|mars mars|gens jaⁿ|ouest uest|sud süd|net net|août ut|chef şef|clef kle|gentil jaⁿti|persil persi|fusil füzi|jus jü
    addition adisyoⁿ|dessert deser|faim feⁿ|parfum parföⁿ|thé te|café kafe|lycée lise|musée müze|second söqoⁿ|yaourt yaurt|week-end uikend|foot fut|football futbol|jean cin|sandwich saⁿduiç|pizza pidza|internet eⁿternet|film film|euro öro|euros öro
    leyla leyla|rachid raşid|paul pol|nina nina|bakou baku|azerbaïdjan azerbaycaⁿ|azerbaïdjanais azerbaycane|azerbaïdjanaise azerbaycanez|marseille marsey|paris pari|lyon lyoⁿ|nice nis|maroc marok|madrid madrid|londres loⁿdr|espagne espany|espagnol espanyol|espagnole espanyol|japon japoⁿ|corée kore|coréen koreeⁿ|coréenne koreen|petite pötit|petites pötit|petit pöti|petits pöti|venir vönir|demain dömeⁿ|semaine sömen|regarde röqard|regarder röqarde|regardez röqarde|regardons röqardoⁿ|relire rölir|repas röpa|depuis döpüi
    fait fe|faire fer|faites fet|font foⁿ|sont soⁿ|ont oⁿ|vont voⁿ|a a|à a|y i|ai e|as a|êtes et|sommes som|suis süi|mademoiselle madmuazel|madame madam|bonhomme bonom|comment komaⁿ|combien koⁿbyeⁿ|bien byeⁿ|rien ryeⁿ|chien şyeⁿ|moyen muayeⁿ|enfant aⁿfaⁿ|ennui aⁿnüi|emmener aⁿmne|appartement apartömaⁿ|maintenant meⁿtnaⁿ|médecin medseⁿ|cuisine küizin|ingénieur eⁿjenyör|ingénieure eⁿjenyör|nez ne|chez şe|assez ase|riz ri|sac sak|avril avril|lait le|café-crème kafe-krem|croissant kruasaⁿ|croissants kruasaⁿ|aiguille eqüiy|guitare qitar|chocolat şokola|zéro zero|quinze keⁿz|seize sez|treize trez|douze duz|je jö|le lö|me mö|te tö|se sö|ce sö|ne nö|de dö|que kö|qui ki|quoi kua|où u|alphabet alfabe|hôtel otel|homme om|hommes om|église eqliz|serveur servör|serveuse servöz|mercredi merkrödi|vendredi vaⁿdrödi|appelle apel|appelles apel|appellent apel|s'appellent sapel|quel kel|quelle kel|quels kel|quelles kel|belle bel|elle el|elles el|merci mersi|premier prömye|première prömyer|leçon lösoⁿ|menu mönü|secret sökre|cheveu şövö|cheveux şövö|fenêtre fönetr|exercice eqzersis|exemple eqzaⁿpl|taxi taksi|texte tekst|boxe boks|sixième sizyem|dixième dizyem|bleu blö|bleue blö|bleus blö|appeler aple|appelez aple|appelons aploⁿ|est-ce es|qu'est-ce kes|jazz caz|elçin elçin|sevda sevda|samir samir|mimi mimi|emma ema|pied pye|pieds pye|quatre-vingt katrveⁿ|quatre-vingts katrveⁿ|quatre-vingt-dix katrveⁿdis|quatre-vingt-deux katrveⁿdö|super süper|dix-huit dizüit|dix-neuf diznöf|dix-neuvième diznövyem|village vilaj|villages vilaj|faisais föze|faisait föze|faisaient föze|faisons fözoⁿ|faisant fözaⁿ|vie vi|vies vi|jouaient jue|étions etyoⁿ|étiez etye|gentils jaⁿti|longtemps loⁿtaⁿ|long loⁿ|longs loⁿ|peut-être pötetr|soient sua|aient e|ennuie aⁿnüi|ennuyer aⁿnüiye|ennuyeux aⁿnüiyö|karim karim|pluie plüi|perfectionniste perfeksyonist|réceptionniste resepsyonist|accueillerez aköyre|accueillir aköyir|compte koⁿt|comptes koⁿt|comptable koⁿtabl|cv seve|exact eqzakt|match maç|outil uti|outils uti|accepter aksepte|accepte aksept|ressemblent rösaⁿbl|ressembler rösaⁿble|technologie teknoloji|technique teknik|appartient apartyeⁿ|au-dessus odösü|linguistique leⁿqüistik|essentiel esaⁿsyel|convient koⁿvyeⁿ|absent absaⁿ|récent resaⁿ|évident evidaⁿ|inconvénient eⁿkoⁿvenyaⁿ|conséquent koⁿsekaⁿ|informent eⁿform|prie pri|soutient sutyeⁿ|patients pasyaⁿ|stationnement stasyonmaⁿ|parking parking|examens eqzameⁿ|blanc blaⁿ|blancs blaⁿ|bonheur bonör|jouet jue|jouets jue|sculpture skültür|chef-d'œuvre şedövr|citoyen situayeⁿ|aperçue apersü|aperçu apersü|asseyez aseye|contient koⁿtyeⁿ|devient dövyeⁿ|revient rövyeⁿ|vient vyeⁿ|tient tyeⁿ|chais şe|t'as ta|cet set|clients kliyaⁿ|paysages peizaj|gandja qaⁿca|bruyant brüiyaⁿ|bruyante brüiyaⁿt|jouer jue|louer lue|créer kree|crier kriye|trier triye|écrier ekriye|publier pübliye|publié pübliye|publiés pübliye|oublier ubliye|oublié ubliye|oubliait ubliye|inoubliable inubliyabl|néanmoins neaⁿmueⁿ|quatrième katriyem|expérience eksperyaⁿs|propriétaire propriyeter|riant riyaⁿ|février fevriye|bibliothèque bibliyotek|remercier römersye`.split(/[|\n]/).map(x => x.trim()).filter(Boolean).map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), x.slice(i + 1)]; }));
  const V = 'aeiouyéèêëàâîïôöûùüœ', nv = `(?![${V}#nm])`;
  const R = [['stion', 'styoⁿ'], ['tion', 'syoⁿ'], ['ouill', 'uy'], ['ouil$', 'uy'], ['euill?', 'öy'], ['œill?', 'öy'], ['aill', 'ay'], ['ail$', 'ay'], ['eill', 'ey'], ['eil$', 'ey'], ['ill(?=[#eéèao])', 'iy'],
    ['oin' + nv, 'ueⁿ'], ['oy(?=[' + V + '])', 'uay'], ['o[iîy]', 'ua'], ['o[uùû]', 'u'], ['eau|au', 'o'], ['[œe]u|eû|œ', 'ö'], ['(?:ai|ei|aî)[nm]' + nv, 'eⁿ'], ['i[eé]n' + nv, 'yeⁿ'], ['éen' + nv, 'eeⁿ'], ['ay(?=[' + V + '])', 'ey'], ['a[iîy]|ei', 'e'],
    ['[ae][nm]' + nv, 'aⁿ'], ['[iîy][nm]' + nv, 'eⁿ'], ['o[nm]' + nv, 'oⁿ'], ['u[nm]' + nv, 'öⁿ'],
    ['ex(?=[' + V + 'h])', 'eqz'], ['[éèêë]', 'e'], ['e(?=([' + 'bcdfgjklmnpqrstvxz])\\1)', 'e'], ['e(?=[lrsxc][bcdfgkmnpqstvz])', 'e'], ['e(?=[bcdfgjklmnpqrstvxz]$)', 'e'], ['e', 'ö'],
    ['[àâa]', 'a'], ['[iîïy](?=[' + V + '])', 'y'], ['[iîïy]', 'i'], ['[oôö]', 'o'], ['[uûùü]', 'ü'],
    ['ch', 'ş'], ['ph', 'f'], ['gn', 'ny'], ['th', 't'], ['qu', 'k'], ['q', 'k'], ['gu(?=[eiéèêîy#])', 'q'], ['ge(?=[aouôâ])', 'j'], ['g(?=[eiéèêîy#])', 'j'], ['gg?', 'q'], ['cc(?=[eiéèê])', 'ks'], ['sc(?=[eiéèêî])', 's'], ['c(?=[eiéèêîy#])', 's'], ['ç', 's'], ['cc?k?', 'k'], ['ss', 's'], ['s', 's'], ['x', 'ks'], ['h', ''], ['w', 'v'], ['([bdfklmnprtvzj])\\1?', '$'], ['#', '']].map(([a, b]) => [new RegExp(a, 'y'), b]);
  const one = w => {
    if (!w) return ''; if (X[w]) return X[w]; if (F.lat && F.lat[w]) return F.lat[w];
    let s = w; const many = (w.match(/[aeiouyéèêàâîôûœ]+/g) || []).length > 1;
    if (/ment$/.test(s)) s = s.slice(0, -1); else if (many && /[^aeiouéèi]ent$|[aiou]ent$/.test(s)) s = s.slice(0, -3) + '#';
    else if (many && /ers?$/.test(s) && !/[aeiou]er/.test(s.slice(-3, -2))) s = s.replace(/ers?$/, 'é'); else if (many && /iers?$/.test(s)) s = s.replace(/iers?$/, 'ié'); else if (/ez$/.test(s)) s = s.slice(0, -2) + 'é'; else if (many && /ets?$/.test(s)) s = s.replace(/ets?$/, 'è');
    else if (many && /es?$/.test(s)) s = s.replace(/es?$/, '#'); else s = s.replace(/[dpstxz]+$/, x => s.length - x.length > 1 ? '' : x);
    let o = '', i = 0;
    while (i < s.length) {
      // iki sait arasında s → z; VCeCV-də zəif e düşür
      if (s[i] === 's' && i && V.includes(s[i - 1]) && s[i + 1] && (V + '#').includes(s[i + 1])) { o += 'z'; i++; continue; }
      if (s[i] === 'e' && i > 2 && V.includes(s[i - 2]) && !V.includes(s[i - 1]) && s[i + 1] && !V.includes(s[i + 1]) && s[i + 2] && V.includes(s[i + 2])) { i++; continue; }
      let hit = false; for (const [r, b] of R) { r.lastIndex = i; const m = r.exec(s); if (m) { o += b === '$' ? m[0][0] : b; i += m[0].length; hit = true; break; } }
      if (!hit) { if (/[a-z]/.test(s[i])) o += s[i]; i++; }
    }
    return o;
  };
  F.word = w => { const m = w.match(/^(c|d|j|l|m|n|s|t|qu)'(.+)$/); if (X[w]) return X[w]; return m ? ({ c: 's', qu: 'k' }[m[1]] || m[1]) + F.word(m[2]) : one(w); };
  const LINK = { z: /^(les|des|mes|tes|ses|ces|nous|vous|ils|elles|deux|trois|six|dix|très|chez|dans|aux|nos|vos|leurs|sans|plus|quatre-vingts)$/, t: /^(est|petit|grand|sont|ont|quand|vingt|c'est|font)$/, n: /^(un|mon|ton|son|en|on|aucun|bien|bon)$/ };
  const vowel = w => /^[aeiouéèêàâîïôûœ]|^y$|^h/.test(w) && !/^(huit|onze|oui|hamburger|haut|haute|haricot|haricots|hockey|héros|hollande)$/.test(w);
  F.read = text => { // cümlə: les amis → lez‿ami
    const ws = low(text).replace(/[.,!?:;«»"()…–]/g, m => /[,.!?]/.test(m) ? ' | ' : ' ').split(/[\s\u00a0]+/).filter(Boolean); let o = '';
    ws.forEach((w, i) => { if (w === '|') return; const parts = X[w] ? [w] : w.split(/-(?=.)/), nx = ws[i + 1] || '|'; const r = parts.map((p, k) => { const n = parts[k + 1] || (k === parts.length - 1 ? nx : ''); let t = F.word(p); if (k < parts.length - 1 && p !== 't' && /[td]$/.test(p) && /^(il|elle|on|ils|elles)$/.test(parts[k + 1])) return t + 't‿'; let last = p.replace(/^(c|d|j|l|m|n|s|t|qu)'(?=..)/, (a) => a === "c'" ? "c'" : ''); if (n && n !== '|' && vowel(n)) for (const l in LINK) if (LINK[l].test(last)) { const q = l === 'z' && /^(six|dix)$/.test(last) ? t.slice(0, -1) : t; t = (l === 'n' && /ⁿ$/.test(q) ? q.slice(0, -1) : q) + l + '‿'; } return t; }).join('-').replace(/‿-/g, '‿'); o += r + (r.endsWith('‿') ? '' : ' '); });
    return o.trim();
  };
  D.readers = { ...(D.readers || {}), fr: F.read };

  // ---------- söz formaları: habite → habiter, amis → un ami ----------
  F.forms = {}; F.setForms = s => s.split('\n').forEach(l => { const [a, b] = l.split(':'); if (b) b.trim().split(/\s+/).forEach(f => { F.forms[f] = F.forms[f] || a.trim(); }); });
  F.two = {}; F.setTwo = s => s.split('\n').forEach(l => { const w = D.parseWord(l); if (w.w) F.two[w.w] = w; });
  F.lookup = (word, hit) => { // hit(açar) → söz və ya undefined
    const c = low(word).replace(/[.,!?:;«»"()…]/g, '').trim(); if (!c) return null; if (F.two[c]) return F.two[c];
    const t1 = x => { const k = [x, F.forms[x]].filter(Boolean); const er = x.match(/^(.+?)(e|es|ons|ez|ent|é|ée|és|ées)$/); if (er) k.push(er[1] + 'er', er[1].replace(/e$/, '') + 'er'); k.push(x.replace(/s$/, ''), x.replace(/x$/, ''), x.replace(/es?$/, ''), x.replace(/(.)\1es?$/, '$1'), x.replace(/s$/, '') + 'e'); for (const y of k) { const r = y && hit(y); if (r) return r; } return null; };
    const direct = hit(c); if (direct) return direct; const m = c.match(/^(?:c|d|j|l|m|n|s|t|qu|jusqu|lorsqu|puisqu)'(.+)$/), h = c.match(/^(.+?)-(je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|leur|t-il|t-elle|t-on|ce|ci|là)$/);
    return t1(c) || (h && F.lookup(h[1], hit)) || (m && F.lookup(m[1], hit)) || null;
  };

  // ---------- klaviatura: adi xana + vurğulu hərflər ----------
  const ACC = [...'éèêëàâçîïôœùû'];
  F.keyboard = (host, onText, input) => {
    const own = !input; host.innerHTML = `${own ? `<input class="ltin" lang="${D.settings.course}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${D.t('Koreyaca yazın')}">` : ''}<div class="kb">${((D.kbRows || {})[D.settings.course] || [ACC]).map(r => `<div>${[...r].map(c => `<button type="button" data-k="${c}">${c}</button>`).join('')}</div>`).join('')}</div>`;
    const el = input || host.querySelector('.ltin'); if (own) { el.addEventListener('input', () => onText(el.value)); if (matchMedia('(pointer:fine)').matches) setTimeout(() => el.focus({ preventScroll: true }), 0); }
    host.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const a = el.selectionStart ?? el.value.length, z = el.selectionEnd ?? a; el.value = el.value.slice(0, a) + b.dataset.k + el.value.slice(z); el.focus({ preventScroll: true }); el.setSelectionRange(a + 1, a + 1); el.dispatchEvent(new Event('input', { bubbles: true })); if (!own) onText(el.value); });
    return { input: el, key: () => false };
  };
  // Yazılı cavab: "ok", "vurğu" (hərflər düz, işarə səhv) və ya ""
  F.check = (a, b) => { if (D.serq && D.serq.is()) return D.serq.check(a, b); const n = s => low(s).replace(/œ/g, 'oe').replace(/ß/g, 'ss').replace(/[¿¡]/g, '').replace(/[\s\u00a0.,!?'-]/g, ''), f = s => n(s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return n(a) === n(b) ? 'ok' : f(a) === f(b) ? 'vurğu' : ''; };
})();
