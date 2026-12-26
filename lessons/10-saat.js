addLesson({
  id: 'saat',
  order: 10,
  icon: '⏰',
  unit: 'İlk söhbət | First conversations',
  title: 'Saymaq və saat | Counting and telling time',
  native: '몇 시예요?',
  goal: 'Əşyaları, yaşı və saatı demək | Count things, say your age and tell the time',

  text: `
az: İkinci say sistemi əsl koreya sözləridir. **Əşya sayanda, yaş və saat** deyəndə bunu işlədirik. Dəqiqə isə keçən dərsdəki rəqəmlərlədir: 세 시 (üç, koreyaca) 십 분 (on, çin mənşəli).
en: The second system is native Korean. Use it for **counting things, ages and hours**. Minutes use last lesson's numbers: 세 시 (three, native) 십 분 (ten, Sino-Korean).
`,

  words: `
하나 | 1 (ədəd) | 1 (native)
둘 | 2 (ədəd) | 2 (native)
셋 | 3 (ədəd) | 3 (native)
넷 | 4 (ədəd) | 4 (native)
다섯 | 5 (ədəd) | 5 (native)
여섯 | 6 (ədəd) | 6 (native)
일곱 | 7 (ədəd) | 7 (native)
여덟 | 8 (ədəd) | 8 (native)
아홉 | 9 (ədəd) | 9 (native)
열 | 10 (ədəd) | 10 (native)
시 | saat (vaxt) | o'clock
분 | dəqiqə | minute
반 | yarım | half
지금 | indi | now
`,

  grammar: `
# Sayğaclar | Counters
az: Bizdəki "iki **nəfər**", "üç **ədəd**" kimi, koreyaca da sayanda sözün arxasına sayğac qoyulur: **개** (ədəd), **명** (nəfər), **잔** (fincan), **살** (yaş).

Sayğacdan əvvəl ilk dörd rəqəm qısalır: 하나 → **한**, 둘 → **두**, 셋 → **세**, 넷 → **네**. 스물 (20) → **스무**.
en: As in "two **cups** of tea", Korean puts a counter after the number: **개** (things), **명** (people), **잔** (cups), **살** (years of age).

Before a counter the first four numbers get shorter: 하나 → **한**, 둘 → **두**, 셋 → **세**, 넷 → **네**. 스물 (20) → **스무**.
> 커피 두 잔 주세요 | İki fincan qəhvə verin | Two coffees, please
> 저는 스무 살이에요 | Mənim 20 yaşım var | I am 20 years old

# Saat neçədir? | What time is it?
az: **[koreya rəqəmi] 시 [çin rəqəmi] 분**. Yarım üçün 삼십 분 və ya qısaca **반**.
en: **[native number] 시 [Sino number] 분**. For half past, say 삼십 분 or simply **반**.
> 지금 몇 시예요? | İndi saat neçədir? | What time is it now?
> 세 시 십 분이에요 | Üçü on dəqiqə keçir | It is ten past three
> 일곱 시 반이에요 | Səkkizin yarısıdır (7:30) | It is half past seven
`,

  dialogue: `
민지: 준호 씨, 지금 몇 시예요? | Cunho, indi saat neçədir? | Junho, what time is it now?
준호: 두 시 반이에요. | Üçün yarısıdır (2:30). | It is half past two.
민지: 영화는 몇 시예요? | Film saat neçədədir? | What time is the film?
준호: 세 시예요. | Saat üçdə. | At three.
`,

  quiz: `
? 4:20 necə deyilir? | How do you say 4:20?
+ 네 시 이십 분
- 사 시 이십 분
- 네 시 스무 분
? 3 fincan qəhvə: 커피 __ 잔 | 3 cups of coffee: 커피 __ 잔
+ 세
- 셋
- 삼
`
});
