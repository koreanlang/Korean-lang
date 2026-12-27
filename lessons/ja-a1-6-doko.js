addLesson({
  id: 'ja-doko',
  course: 'ja', level: 'a1', order: 6, icon: '🗺️',
  unit: 'A1 · Gündəlik həyat | A1 · Daily life',
  title: '6. Haradadır? | 6. Where is it?',
  native: 'どこですか',
  goal: 'Yer soruşmaq, nəyin harada olduğunu demək | Ask for places and say where things are',
  letters: '上 下 中 前 右 左 駅 店',
  text: `
az: Yapon dilində "var" üçün iki feil işlənir: canlılar üçün **います**, əşyalar üçün **あります**. Bu dərsdə yolu soruşmağı da öyrənəcəksiniz.
en: Japanese has two verbs for "there is": **います** for people and animals, **あります** for things. You will also learn to ask the way.
`,
  words: `
ここ | bura | here
そこ | ora (sizin yanınız) | there (near you)
あそこ | ora (uzaqda) | over there
どこ | hara | where
駅 [えき] | stansiya | station
銀行 [ぎんこう] | bank | bank
病院 [びょういん] | xəstəxana | hospital
学校 [がっこう] | məktəb | school
公園 [こうえん] | park | park
図書館 [としょかん] | kitabxana | library
部屋 [へや] | otaq | room
上 [うえ] | üst | on, above
下 [した] | alt | under, below
中 [なか] | iç | inside
前 [まえ] | ön, qabaq | in front
後ろ [うしろ] | arxa | behind
右 [みぎ] | sağ | right
左 [ひだり] | sol | left
隣 [となり] | yan, qonşu | next to
猫 [ねこ] | pişik | cat
机 [つくえ] | yazı masası | desk
椅子 [いす] | stul | chair
まっすぐ | düz (irəli) | straight ahead
`,
  grammar: `
# あります・います | あります・います
az: Yer + **に** + əşya + **が あります**. Yer + **に** + canlı + **が います**.
İnkar: **ありません / いません**.
en: Place + **に** + thing + **が あります**. Place + **に** + person or animal + **が います**.
Negative: **ありません / いません**.
> 公園に 猫が います。 | Parkda pişik var. | There is a cat in the park.
> 駅の 前に 銀行が あります。 | Stansiyanın qabağında bank var. | There is a bank in front of the station.
> 部屋に 椅子が ありません。 | Otaqda stul yoxdur. | There is no chair in the room.

# Yer sözləri | Position words
az: İsim + **の** + yer sözü: 机**の 上** = masanın üstü, 学校**の 隣** = məktəbin yanı. Azərbaycan dilindəki kimidir.
en: Noun + **の** + position word: 机**の 上** = on the desk, 学校**の 隣** = next to the school.
> 猫は 机の 下に います。 | Pişik masanın altındadır. | The cat is under the desk.

# …は どこですか | …は どこですか
az: Yer soruşmağın ən qısa yolu. Cavab: **あそこです** və ya **駅の 隣です**.
en: The shortest way to ask for a place. Answers: **あそこです** or **駅の 隣です**.
> トイレは どこですか。 | Tualet haradadır? | Where is the toilet?
> 図書館は 公園の 隣です。 | Kitabxana parkın yanındadır. | The library is next to the park.
`,
  drill: `
# あります, yoxsa います? | あります or います?
? 猫が …
+ います
- あります
? 本が …
+ あります
- います
? 先生が …
+ います
- あります
# Boşluğu doldurun | Fill in the blank
_ 机の {上}に 本が あります。 | Masanın üstündə kitab var. | There is a book on the desk.
_ 公園{に} 猫が います。 | Parkda pişik var. | There is a cat in the park.
_ すみません、駅は {どこ}ですか。 | Bağışlayın, stansiya haradadır? | Excuse me, where is the station?
# Cümləni yığın | Build the sentence
~ 銀行は 病院の 右に あります。 | Bank xəstəxananın sağındadır. | The bank is to the right of the hospital.
`,
  dialogue: `
レイラ: すみません、図書館は どこですか。 | Bağışlayın, kitabxana haradadır? | Excuse me, where is the library?
男の人: 図書館ですか。あそこに 公園が ありますね。 | Kitabxana? Orada park var, elə deyil? | The library? You see the park over there?
レイラ: はい。 | Bəli. | Yes.
男の人: 図書館は 公園の 後ろに あります。 | Kitabxana parkın arxasındadır. | The library is behind the park.
レイラ: 近くに カフェも ありますか。 | Yaxınlıqda kafe də var? | Is there a café nearby too?
男の人: はい、図書館の 中に ありますよ。 | Bəli, kitabxananın içində var. | Yes, there is one inside the library.
レイラ: ありがとうございます。 | Təşəkkür edirəm. | Thank you.
`,
  read: `
私の 部屋は 小さいです。 | Otağım kiçikdir. | My room is small.
部屋に 机と 椅子が あります。 | Otaqda masa və stul var. | There is a desk and a chair in the room.
机の 上に パソコンと 本が あります。 | Masanın üstündə kompüter və kitablar var. | On the desk there are a computer and books.
椅子の 下に 猫が います。 | Stulun altında pişik var. | Under the chair there is a cat.
猫の 名前は ミミです。 | Pişiyin adı Mimidir. | The cat's name is Mimi.
---
# Suallara cavab verin | Answer the questions
? 猫は どこに いますか。 | 猫は どこに いますか。
+ 椅子の 下
- 机の 上
- 公園
O 机の 上に 本が あります。 | Masanın üstündə kitab var. | There is a book on the desk.
X 部屋は 大きいです。 | Otaq böyükdür. | The room is big.
`,
  speak: `
? 駅は どこですか。 | Stansiya haradadır? | Where is the station?
> 駅は 銀行の 隣です。 | Stansiya bankın yanındadır. | The station is next to the bank.
? 部屋に 何が ありますか。 | Otağınızda nə var? | What is there in your room?
> 机と 椅子と テレビが あります。 | Masa, stul və televizor var. | There is a desk, a chair and a television.
`,
  write: `
az: Otağınızı 3-4 cümlə ilə təsvir edin.
en: Describe your room in 3 or 4 sentences.
> 部屋に 机が あります。机の 上に 本が あります。 | Otaqda masa var. Masanın üstündə kitab var. | There is a desk in my room. There are books on the desk.
`
});
