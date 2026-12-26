/* ============================================================
   DƏRS ŞABLONU — kopyalayın, adını dəyişin, doldurun.
   Hər yerdə tərcümə sırası:  azərbaycanca | ingiliscə
   Lazım olmayan hissəni tam silə bilərsiniz.
   Latın yazılışı və xətt ardıcıllığı AVTOMATİK yaranır.
   ============================================================ */
addLesson({
  id: 'ders-adi',                    // yalnız kiçik latın hərfi, rəqəm, tire. Sonradan dəyişməyin!
  order: 17,                         // dərsin sırası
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

  /* Ad: cümlə | tərcümə */
  dialogue: `
민지: 안녕하세요? | Salam! | Hello!
준호: 네, 안녕하세요! | Bəli, salam! | Yes, hello!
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
