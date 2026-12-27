addLesson({
  id: 'ja-kaimono',
  course: 'ja', level: 'a1', order: 5, icon: '🛍️',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '5. Bu neçəyədir? | 5. How much is this?',
  native: 'いくらですか',
  goal: 'Əşyaları göstərmək, rəqəmləri bilmək və alış-veriş etmək | Point at things, count and shop',
  letters: '一 二 三 四 五 六 七 八 九 十 百 千 万 円',
  text: `
az: Yapon rəqəmləri sadədir: 11 = on-bir (十一), 20 = iki-on (二十), 25 = iki-on-beş (二十五). Yalnız 1-dən 10-a qədər və 100, 1000, 10 000 sözlərini bilmək kifayətdir.
en: Japanese numbers are simple: 11 = ten-one (十一), 20 = two-ten (二十), 25 = two-ten-five (二十五). You only need 1 to 10 plus the words for 100, 1,000 and 10,000.
`,
  words: `
一 [いち] | bir | one
二 [に] | iki | two
三 [さん] | üç | three
四 [よん] | dörd | four
五 [ご] | beş | five
六 [ろく] | altı | six
七 [なな] | yeddi | seven
八 [はち] | səkkiz | eight
九 [きゅう] | doqquz | nine
十 [じゅう] | on | ten
百 [ひゃく] | yüz | hundred
千 [せん] | min | thousand
一万 [いちまん] | on min | ten thousand
円 [えん] | yen | yen
いくら | neçəyə | how much
お金 [おかね] | pul | money
店 [みせ] | mağaza | shop
水 [みず] | su | water
傘 [かさ] | çətir | umbrella
かばん | çanta | bag
高い [たかい] | baha; hündür | expensive; tall
安い [やすい] | ucuz | cheap
ください | verin, zəhmət olmasa | please give me
`,
  grammar: `
# これ・それ・あれ | これ・それ・あれ
az: **これ** bu (mənim yanımda), **それ** o (sizin yanınızda), **あれ** o (hər ikimizdən uzaqda), **どれ** hansı.
İsimdən əvvəl **この, その, あの** işlənir: この 傘 = bu çətir.
en: **これ** this (near me), **それ** that (near you), **あれ** that over there, **どれ** which one.
Before a noun use **この, その, あの**: この 傘 = this umbrella.
> これは 何ですか。 | Bu nədir? | What is this?
> その かばんは いくらですか。 | O çanta neçəyədir? | How much is that bag?

# Qiymətlər | Prices
az: Üç səs dəyişikliyini yadda saxlayın: 300 = 三百 (sam**b**yaku), 600 = 六百 (ro**pp**yaku), 800 = 八百 (ha**pp**yaku).
10 000-in öz adı var: **一万**. 25 000 = 二万五千, yəni "iki on-min beş min".
en: Remember three sound changes: 300 = 三百 (sam**b**yaku), 600 = 六百 (ro**pp**yaku), 800 = 八百 (ha**pp**yaku).
10,000 has its own word: **一万**. 25,000 = 二万五千, literally "two ten-thousands five thousand".
> 三百円です。 | Üç yüz yendir. | It is 300 yen.
> 二万五千円です。 | İyirmi beş min yendir. | It is 25,000 yen.

# …を ください | …を ください
az: Bir şey istəyəndə: **əşya + を (o) ください**.
en: To ask for something: **item + を (read "o") ください**.
> 水を ください。 | Su verin, zəhmət olmasa. | Water, please.
> これを 二つ ください。 | Bundan iki dənə verin. | Two of these, please.
`,
  drill: `
# Rəqəmi tapın | Find the number
? 十五
+ 15
- 50
- 105
? 三千
+ 3000
- 300
- 1003
? 四万
+ 40 000
- 4000
- 400
# Boşluğu doldurun | Fill in the blank
_ これは {いくら}ですか。 | Bu neçəyədir? | How much is this?
_ 水を {ください}。 | Su verin, zəhmət olmasa. | Water, please.
_ {その} 傘は 千円です。 | O çətir (sizin yanınızdakı) min yendir. | That umbrella (near you) is 1,000 yen.
# Dinləyin | Listen
@ 八百円です。
? Neçəyədir? | How much is it?
+ 800
- 100
- 8000
# Cümləni yığın | Build the sentence
~ この かばんは 安いです。 | Bu çanta ucuzdur. | This bag is cheap.
`,
  dialogue: `
店員: いらっしゃいませ。 | Xoş gəlmisiniz. | Welcome.
アリ: すみません、その 傘は いくらですか。 | Bağışlayın, o çətir neçəyədir? | Excuse me, how much is that umbrella?
店員: これは 二千円です。 | Bu, iki min yendir. | This one is 2,000 yen.
アリ: ちょっと 高いですね。あれは いくらですか。 | Bir az bahadır. Bəs o birisi neçəyədir? | That is a little expensive. How much is that one over there?
店員: あれは 八百円です。 | O, səkkiz yüz yendir. | That one is 800 yen.
アリ: 安いですね。じゃあ、あれを ください。 | Ucuzdur. Onda onu verin. | That is cheap. Then I will take that one.
店員: ありがとうございます。 | Təşəkkür edirik. | Thank you very much.
`,
  listen: `
レイラ: すみません、これは 何ですか。 | Bağışlayın, bu nədir? | Excuse me, what is this?
店員: それは お茶です。 | O, çaydır. | That is tea.
レイラ: いくらですか。 | Neçəyədir? | How much is it?
店員: 百五十円です。 | Yüz əlli yendir. | It is 150 yen.
レイラ: じゃあ、三つ ください。 | Onda üç dənə verin. | Then three, please.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Leyla nə alır? | What does Leyla buy?
+ お茶
- 水
- 傘
? Bir dənəsi neçəyədir? | How much is one?
+ 150
- 115
- 350
`,
  speak: `
? いくらですか。 | Neçəyədir? | How much is it?
> 五百円です。 | Beş yüz yendir. | It is 500 yen.
? これは 何ですか。 | Bu nədir? | What is this?
> それは 傘です。 | O, çətirdir. | That is an umbrella.
`,
  write: `
az: Mağazada qısa söhbət yazın: əşyanı soruşun, qiymətini öyrənin, alın.
en: Write a short conversation in a shop: ask about an item, ask the price and buy it.
> すみません、これは いくらですか。じゃあ、これを ください。 | Bağışlayın, bu neçəyədir? Onda bunu verin. | Excuse me, how much is this? Then I will take this.
`,
  note: `
az: Yapon mağazasında pulu satıcının əlinə yox, kassadakı kiçik nimçəyə qoyurlar. 4 rəqəmi (し) "ölüm" sözü ilə eyni səsləndiyi üçün よん deyirlər, bəzi binalarda isə 4-cü mərtəbə nömrəsi olmur.
en: In Japanese shops you put the money on a small tray, not into the cashier's hand. The number 4 can be read し, which sounds like "death", so people say よん, and some buildings skip the fourth floor.
`
});
