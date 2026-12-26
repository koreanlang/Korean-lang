addLesson({
  id: 'bu-nedir',
  order: 8,
  icon: '❓',
  unit: 'İlk söhbət | First conversations',
  title: 'Bu nədir? | What is this?',
  native: '이거 뭐예요?',
  goal: 'Əşyaların adını soruşmaq və "deyil" demək | Ask what things are and say "is not"',

  text: `
az: Bu bir cümlə ilə bütün Koreyanı söz dəftərinizə çevirə bilərsiniz: **이거 뭐예요?** Mağazada, küçədə, yemək masasında barmağınızla göstərin və soruşun.
en: One sentence turns all of Korea into your vocabulary notebook: **이거 뭐예요?** In a shop, on the street or at the table, point and ask.
`,

  words: `
이거 | bu | this
그거 | o (sizin yanınızdakı) | that (near you)
저거 | o (uzaqdakı) | that (over there)
가방 | çanta | bag
전화 | telefon | phone
시계 | saat (əşya) | clock, watch
안경 | eynək | glasses
우산 | çətir | umbrella
연필 | karandaş | pencil
컴퓨터 | kompüter | computer
`,

  grammar: `
# 이거, 그거, 저거 | 이거, 그거, 저거
az: Koreya dilində üç məsafə var. **이거**: mənim yanımda. **그거**: sizin yanınızda, və ya indicə danışdığımız şey. **저거**: ikimizdən də uzaqda.
en: Korean has three distances. **이거**: near me. **그거**: near you, or something we just mentioned. **저거**: far from both of us.
> 이거 뭐예요? | Bu nədir? | What is this?
> 그거는 제 가방이에요 | O mənim çantamdır | That is my bag
> 저거는 시계예요 | O saatdır | That over there is a clock

# 이/가 아니에요 — "deyil" | 이/가 아니에요 — "is not"
az: Samitdən sonra **이**, saitdən sonra **가** qoyun, ardınca **아니에요** deyin.
en: Add **이** after a consonant or **가** after a vowel, then say **아니에요**.
> 이거는 커피가 아니에요 | Bu qəhvə deyil | This is not coffee
> 저는 선생님이 아니에요 | Mən müəllim deyiləm | I am not a teacher
`,

  dialogue: `
레일라: 이거 뭐예요? | Bu nədir? | What is this?
민지: 그거는 우산이에요. | O, çətirdir. | That is an umbrella.
레일라: 저거는 뭐예요? 컴퓨터예요? | Bəs o nədir? Kompüterdir? | And that over there? Is it a computer?
민지: 아니요, 컴퓨터가 아니에요. 시계예요. | Yox, kompüter deyil. Saatdır. | No, it is not a computer. It is a clock.
`,

  quiz: `
? Əşya qarşınızdakı adamın əlindədir. Hansını deyirsiniz? | The object is in the other person's hand. Which do you say?
+ 그거
- 이거
- 저거
? 학생__ 아니에요. | 학생__ 아니에요.
+ 이
- 가
- 은
`
});
