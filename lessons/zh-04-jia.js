addLesson({
  id: 'zh-jia',
  course: 'zh',
  level: 'a1',
  order: 4,
  icon: '👨‍👩‍👧',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '4. Ailə və rəqəmlər | 4. Family and numbers',
  native: '我的家',
  goal: 'Saymaq, ailənizi təqdim etmək və yaşınızı demək | Count, introduce your family and say how old you are',

  text: `
az: Çin rəqəmləri tam məntiqlidir: 11 = 十一 (on-bir), 20 = 二十 (iki-on), 35 = 三十五 (üç-on-beş). 1-dən 10-a qədər bilsəniz, 99-a qədər sayırsınız!

Çinlilər böyük və kiçik qardaşı, bacını **ayrı sözlərlə** adlandırırlar.
en: Chinese numbers are perfectly logical: 11 = 十一 (ten-one), 20 = 二十 (two-ten), 35 = 三十五 (three-ten-five). Learn 1 to 10 and you can count to 99!

Chinese uses **different words** for older and younger brothers and sisters.
`,

  words: `
一 | bir | one
二 | iki | two
三 | üç | three
四 | dörd | four
五 | beş | five
六 | altı | six
七 | yeddi | seven
八 | səkkiz | eight
九 | doqquz | nine
十 | on | ten
两 | iki (dənə) | two (of something)
几 | neçə | how many
有 | sahib olmaq, var | to have, there is
没有 | yoxdur | not have, there is not
哥哥 | böyük qardaş | elder brother
弟弟 | kiçik qardaş | younger brother
姐姐 | böyük bacı | elder sister
妹妹 | kiçik bacı | younger sister
孩子 | uşaq | child
个 | dənə | (general counter)
岁 | yaş | years old
和 | və, ilə | and, with
狗 | it | dog
猫 | pişik | cat
`,

  grammar: `
# Var və yoxdur: 有, 没有 | Having: 有, 没有
az: 我 **有** 哥哥 (böyük qardaşım var). İnkarı 不 yox, **没** ilədir: 我 **没有** 哥哥.
en: 我 **有** 哥哥 (I have an elder brother). The negative takes **没**, never 不: 我 **没有** 哥哥.
> 你 有 孩子 吗？ | Uşağın var? | Do you have children?
> 我 没有 猫 | Pişiyim yoxdur. | I do not have a cat.

# Say sözləri: 个 | Counters: 个
az: Rəqəmlə ismin arasına say sözü girir, bizdəki "iki **dənə** alma" kimi. Ən ümumisi **个**: 三 **个** 人. "İki dənə" üçün 二 yox, **两**: 两 个.
en: Between a number and a noun goes a counter, like "two **cups** of tea". The general one is **个**: 三 **个** 人. For "two of something" say **两**, not 二: 两 个.
> 我 有 两 个 妹妹 | İki kiçik bacım var. | I have two younger sisters.
> 我 家 有 四 口 人 | Ailəmiz dörd nəfərdir. | There are four people in my family.

# Yaş | Age
az: 你 **几 岁**？ (uşağa) · 你 **多 大**？ (böyüyə). Cavabda 是 lazım deyil: 我 二十 岁.
en: 你 **几 岁**？ (to a child) · 你 **多 大**？ (to an adult). No 是 in the answer: 我 二十 岁.
> 我 弟弟 十 岁 | Kiçik qardaşımın on yaşı var. | My younger brother is ten.
`,

  drill: `
# Bu rəqəm neçədir? | What number is it?
? 八
+ 8
- 6
- 9
? 十二
+ 12
- 20
- 2
? 三十五
+ 35
- 53
- 305
# 二, yoxsa 两? | 二 or 两?
? … 个 人
+ 两
- 二
? … 十 岁
+ 二
- 两
# Boşluğu doldurun | Fill in the blank
_ 我 {有} 哥哥 | Böyük qardaşım var. | I have an elder brother.
_ 我 {没有} 狗 | İtim yoxdur. | I do not have a dog.
# Cümləni yığın | Build the sentence
~ 我 家 有 五 口 人 | Ailəmiz beş nəfərdir. | There are five people in my family.
~ 他 有 两 个 孩子 | Onun iki uşağı var. | He has two children.
`,

  dialogue: `
小明: 丽娜，你 家 有 几 口 人？ | Lina, ailəniz neçə nəfərdir? | Lina, how many people are in your family?
丽娜: 四 口 人：爸爸、妈妈、弟弟 和 我。 | Dörd nəfər: atam, anam, kiçik qardaşım və mən. | Four: my dad, my mum, my younger brother and I.
小明: 你 弟弟 几 岁？ | Qardaşının neçə yaşı var? | How old is your brother?
丽娜: 他 八 岁。你 有 弟弟 吗？ | Səkkiz yaşı var. Sənin kiçik qardaşın var? | He is eight. Do you have a younger brother?
小明: 没有。我 有 一 个 姐姐。 | Yox. Bir böyük bacım var. | No. I have one elder sister.
`,

  listen: `
丽丽: 王 老师，您 有 孩子 吗？ | Müəllim Vanq, uşağınız var? | Teacher Wang, do you have children?
王 老师: 有，我 有 两 个 孩子。 | Bəli, iki uşağım var. | Yes, I have two children.
丽丽: 他们 几 岁？ | Onların neçə yaşı var? | How old are they?
王 老师: 哥哥 九 岁，妹妹 五 岁。 | Qardaşın doqquz, bacının beş yaşı var. | The brother is nine and the sister is five.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Qızın neçə yaşı var? | How old is the girl?
+ 5
- 9
- 2
O 王 老师 有 两 个 孩子 | Müəllim Vanqın iki uşağı var. | Teacher Wang has two children.
`,

  read: `
我 家 有 五 口 人。 | Ailəmiz beş nəfərdir. | There are five people in my family.
我 爸爸 是 医生，我 妈妈 是 老师。 | Atam həkim, anam müəllimədir. | My dad is a doctor and my mum is a teacher.
我 有 一 个 哥哥 和 一 个 妹妹。 | Bir böyük qardaşım və bir kiçik bacım var. | I have an elder brother and a younger sister.
哥哥 二十五 岁，妹妹 十 岁。 | Qardaşımın iyirmi beş, bacımın on yaşı var. | My brother is twenty-five and my sister is ten.
我 家 也 有 一 个 小 猫。 | Evimizdə balaca bir pişik də var. | We also have a little cat at home.
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O 妈妈 是 老师 | Ana müəllimədir. | Mum is a teacher.
X 我 有 两 个 哥哥 | İki böyük qardaşım var. | I have two elder brothers.
`,

  speak: `
? 你 家 有 几 口 人？ | Ailəniz neçə nəfərdir? | How many people are in your family?
> 我 家 有 四 口 人 | Ailəmiz dörd nəfərdir. | There are four people in my family.
? 你 有 哥哥 吗？ | Böyük qardaşın var? | Do you have an elder brother?
> 没有，我 有 一 个 妹妹 | Yox, bir kiçik bacım var. | No, I have a younger sister.
`,

  note: `
az: Çində 8 (八 bā) uğurlu rəqəmdir, çünki "varlanmaq" (发 fā) sözünə oxşayır. 4 (四 sì) isə "ölüm" (死 sǐ) kimi səslənir, ona görə bəzi binalarda 4-cü mərtəbə yazılmır.
en: In China 8 (八 bā) is lucky because it sounds like "to get rich" (发 fā). 4 (四 sì) sounds like "death" (死 sǐ), so some buildings have no fourth floor.
`
});
