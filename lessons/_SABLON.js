/* ============================================================
   DƏRS ŞABLONU — kopyalayın, adını dəyişin, doldurun.
   Hər yerdə tərcümə sırası:  azərbaycanca | ingiliscə
   Lazım olmayan hissəni tam silə bilərsiniz.
   Latın yazılışı və xətt ardıcıllığı AVTOMATİK yaranır.
   ============================================================ */
addLesson({
  id: 'ders-adi',                    // yalnız kiçik latın hərfi, rəqəm, tire. Sonradan dəyişməyin!
  order: 17,                         // dərsin sırası
  // course: 'fr',                  // öyrədilən dil (config.js → courses). Yazılmasa: koreya dili
  // level: 'middle',               // səviyyə. Koreya: basic, middle, high. Fransız və yapon: a1, a2, b1, b2. Yazılmasa: birinci səviyyə
  icon: '🌦️',                       // rəfdəki kartın şəkli (emoji)
  unit: 'Gündəlik həyat | Daily life',
  title: 'Dərsin adı | Lesson title',
  native: '제목',                     // kitabın üzündə görünən koreyaca söz
  goal: 'Bu dərsdən sonra nə bacaracaqsınız | What you will be able to do',

  letters: '',                       // yazılacaq hərflər və ya hecalar: 'ㄱ ㄴ 가'

  text: `
az: Giriş mətni. **Qalın** yazmaq üçün ulduzdan istifadə edin.
en: Introduction text.
`,

  /* Hər sətir bir söz. Oxunuşu özünüz yazmaq istəsəniz: 몇 월 [myeo dwol] | hansı ay | which month */
  words: `
사과 | alma | apple
물 | su | water
`,

  /* "#" başlıq, "az:" / "en:" izah, ">" nümunə cümlə (məşqdə cümlə qurmaq üçün də işlənir) */
  grammar: `
# Mövzu | Topic
az: İzah.
en: Explanation.
> 저는 사과를 먹어요 | Mən alma yeyirəm | I eat an apple
`,

  /* TAPŞIRIQLAR. Sətrin ilk işarəsi növünü bildirir:
     #  başlıq (altındakı tapşırıqlara aiddir)
     _  boşluq doldurma: düzgün cavab { } içində
     ~  sözlərdən cümlə yığma
     O / X  düz və ya səhv cümlə
     ?  sual,  +  düzgün cavab,  -  səhv cavab
     @  sualdan əvvəl səsləndiriləcək mətn */
  drill: `
# Boşluğu doldurun | Fill in the blank
_ 저는 학생{이에요}. | Mən tələbəyəm. | I am a student.
# Cümləni yığın | Build the sentence
~ 저는 한국 사람이에요. | Mən koreyalıyam. | I am Korean.
`,

  /* Ad: cümlə | tərcümə */
  dialogue: `
민지: 안녕하세요? | Salam! | Hello!
준호: 네, 안녕하세요! | Bəli, salam! | Yes, hello!
`,

  /* DİNLƏMƏ: mətn gizli olur. "---" sətrindən sonra suallar (tapşırıqların işarələri ilə) */
  listen: `
민지: 이름이 뭐예요? | Adınız nədir? | What is your name?
준호: 저는 준호예요. | Mən Cunhoyam. | I am Junho.
---
O 이 사람은 준호 씨예요. | Bu adam Cunhodur. | This is Junho.
`,

  /* OXU: hər sətirdə bir cümlə, "---", suallar */
  read: `
저는 민지예요. | Mən Minciyəm. | I am Minji.
---
X 저는 준호예요. | Mən Cunhoyam. | I am Junho.
`,

  /* DANIŞIQ: "?" sual, ">" nümunə cavab */
  speak: `
? 이름이 뭐예요? | Adınız nədir? | What is your name?
> 저는 레일라예요. | Mən Leylayam. | I am Leyla.
`,

  /* YAZI: tapşırıq və ">" nümunə */
  write: `
az: Özünüzü təqdim edin.
en: Introduce yourself.
> 저는 레일라예요. | Mən Leylayam. | I am Leyla.
`,

  note: `
az: Mədəniyyət və ya maraqlı qeyd.
en: Culture note.
`,

  /* Öz sualınız: "?" sual, "+" düzgün cavab, "-" səhv cavab. (Söz məşqləri onsuz da avtomatik yaranır.) */
  quiz: `
? "물" nə deməkdir? | What does "물" mean?
+ su | water
- od | fire
- hava | air
`
});
