addLesson({
  id: 'zh-pinyin',
  course: 'zh',
  level: 'a1',
  order: 1,
  icon: '🔤',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '1. Pinyin və dörd ton | 1. Pinyin and the four tones',
  native: '妈 麻 马 骂',
  goal: 'Pinyini oxumaq, tonları fərqləndirmək və ilk ieroqlifləri tanımaq | Read pinyin, tell the tones apart and recognise your first characters',

  text: `
az: Çin dilində əlifba yoxdur: hər **ieroqlif** (汉字) bir hecadır və öz mənası var. Oxunuşu isə latın hərfləri ilə yazırlar: bu, **pinyin**dir.

Ən vacibi **tondur**. Eyni heca fərqli tonla fərqli söz olur: **mā** 妈 (ana), **má** 麻 (kətan), **mǎ** 马 (at), **mà** 骂 (söymək).

Çin mətnində sözlərin arasında boşluq qoyulmur. Burada sözləri asan seçəsiniz deyə boşluqla ayırmışıq.
en: Chinese has no alphabet: each **character** (汉字) is one syllable with its own meaning. The pronunciation is written in Latin letters called **pinyin**.

The key is **tone**. The same syllable with a different tone is a different word: **mā** 妈 (mum), **má** 麻 (hemp), **mǎ** 马 (horse), **mà** 骂 (to scold).

Real Chinese text has no spaces between words. We add them here so that you can see where each word ends.
`,

  words: `
人 | insan, adam | person
大 | böyük | big
小 | kiçik | small
山 | dağ | mountain
水 | su | water
火 | od | fire
日 | gün, günəş | sun, day
月 | ay | moon, month
口 | ağız | mouth
木 | ağac | tree, wood
马 | at | horse
妈妈 | ana | mum
爸爸 | ata | dad
茶 | çay | tea
书 | kitab | book
家 | ev, ailə | home, family
中国 | Çin | China
好 | yaxşı | good
是 | -dır, olmaq | to be
不 | deyil, -mır | not
`,

  grammar: `
# Dörd ton | The four tones
az: **1-ci ton ā**: yüksək və düz, mahnı notu kimi.
**2-ci ton á**: qalxan, "hə?" deyə təəccüblə soruşan kimi.
**3-cü ton ǎ**: aşağı enib qalxan.
**4-cü ton à**: kəskin enən, "yox!" əmri kimi.
İşarəsiz heca yüngül və qısa deyilir: māma.
en: **1st tone ā**: high and level, like a sung note.
**2nd tone á**: rising, as in a surprised "huh?".
**3rd tone ǎ**: dips low and comes up.
**4th tone à**: falls sharply, like a firm "No!".
A syllable with no mark is light and short: māma.
> 妈妈 好 | Ana yaxşıdır. | Mum is well.

# Aldadan pinyin hərfləri | Tricky pinyin letters
az: **q** = yumşaq "ç" · **x** = yumşaq "ş" · **zh** = "c/ç" arası, dil geri · **c** = "ts" · **z** = "dz" · **r** = "j"yə yaxın "r" · **ü** = ü
en: **q** = a light "ch" · **x** = a light "sh" · **zh** = "j" with the tongue curled back · **c** = "ts" · **z** = "dz" · **r** = between "r" and the "s" in "measure" · **ü** = say "ee" with rounded lips
> 小 山 | kiçik dağ | a small mountain

# 是: "-dır" | 是: "to be"
az: A **是** B = "A B-dir". Söz sırası: kim — 是 — nə. İnkar: **不是**. Fel heç vaxt dəyişmir, nə şəxsə, nə zamana görə!
en: A **是** B = "A is B". Negative: **不是**. The verb never changes, neither for person nor for tense!
> 这 是 茶 | Bu, çaydır. | This is tea.
> 这 不 是 水 | Bu, su deyil. | This is not water.
`,

  drill: `
# Bu ton hansıdır? | Which tone is it?
? mā
+ 1-ci: düz | 1st: level
- 2-ci: qalxan | 2nd: rising
- 4-cü: enən | 4th: falling
? mǎ
+ 3-cü: enib-qalxan | 3rd: dipping
- 1-ci: düz | 1st: level
- 4-cü: enən | 4th: falling
? mà
+ 4-cü: enən | 4th: falling
- 2-ci: qalxan | 2nd: rising
- 3-cü: enib-qalxan | 3rd: dipping
# Hansı ieroqlifdir? | Which character is it?
? su | water
+ 水
- 火
- 木
? böyük | big
+ 大
- 小
- 人
? ay | moon
+ 月
- 日
- 口
# Cümləni yığın | Build the sentence
~ 这 是 书 | Bu, kitabdır. | This is a book.
`,

  dialogue: `
小明: 这 是 茶 吗？ | Bu, çaydır? | Is this tea?
丽丽: 不 是，这 是 水。 | Xeyr, bu, sudur. | No, this is water.
小明: 这 是 书 吗？ | Bu, kitabdır? | Is this a book?
丽丽: 是，这 是 书。 | Bəli, bu, kitabdır. | Yes, this is a book.
`,

  note: `
az: Bəzi ieroqliflər əslində şəkildir: 山 üç zirvəli dağ, 口 açıq ağız, 木 ağacdır. İki ağac 林 "meşəlik", üç ağac 森 "sıx meşə" deməkdir. Cavabı yazanda pinyini tonsuz da yaza bilərsiniz, məsələn: shui.
en: Some characters are really pictures: 山 is a mountain with three peaks, 口 an open mouth, 木 a tree. Two trees 林 make a "wood" and three 森 a "forest". When typing an answer here you may use pinyin without tones, for example: shui.
`
});
