addLesson({
  id: 'ru-prichastiya',
  course: 'ru',
  level: 'b2',
  order: 30,
  icon: '📚',
  unit: 'B2 · Yazılı dil | B2 · Written Russian',
  title: '1. Oxuyan, yazan: feli sifət | 1. Participles: reading, having read',
  native: 'Человек, читающий книгу',
  goal: 'Qəzet və kitab dilini başa düşmək, "который" əvəzinə feli sifət işlətmək | Understand written style and use participles instead of «который»',

  text: `
az: B2-yə xoş gəlmisiniz! Azərbaycan dilindəki **"oxuyan adam"** quruluşu rus dilində də var: человек, **читающий** книгу. Danışıqda **который** deyirlər, yazıda isə feli sifət.
en: Welcome to B2! Russian can turn a clause into one word: человек, **читающий** книгу (the person reading a book). In speech people say **который**, in writing they use participles.
`,

  words: `
читающий | oxuyan | reading
живущий | yaşayan | living
работающий | işləyən | working
бывший | keçmiş, sabiq | former
следующий | növbəti | following
окружающий | ətrafdakı | surrounding
образованный | təhsilli | educated
общество | cəmiyyət | society
читатель | oxucu | reader
автор | müəllif | author
текст | mətn | text
содержание | məzmun | content
значение | məna, əhəmiyyət | meaning
выражение | ifadə | expression
язык | dil | language
перевод | tərcümə | translation
переводчик | tərcüməçi | translator
издать | nəşr etmək | to publish
выражать | ifadə etmək | to express
использовать | istifadə etmək | to use
сложный | mürəkkəb | complex
`,

  grammar: `
# İndiki: -щий | Present: -щий
az: "Onlar" formasından **-т** düşür, **-щий** gəlir: читаю**т** → читаю**щий**, живу**т** → живу**щий**, говоря**т** → говоря**щий**. Sifət kimi hallanır.
en: Take the "they" form, drop **-т**, add **-щий**: читаю**т** → читаю**щий**, живу**т** → живу**щий**, говоря**т** → говоря**щий**. It declines like an adjective.
> Студенты, живущие в общежитии, получают скидку. | Yataqxanada yaşayan tələbələr endirim alır. | Students living in the dormitory get a discount.

# Keçmiş: -вший | Past: -вший
az: Keçmiş zamandan **-л** düşür, **-вший** gəlir: написа**л** → написа**вший** (yazmış olan), прочита**л** → прочита**вший**. Həm bitmiş, həm bitməmiş feldən olur.
en: From the past, replace **-л** with **-вший**: написа**л** → написа**вший** (who wrote), прочита**л** → прочита**вший**. It works for both aspects.
> Автор, написавший этот роман, живёт в Париже. | Bu romanı yazan müəllif Parisdə yaşayır. | The author who wrote this novel lives in Paris.

# Vergül | The comma
az: İsimdən **sonra** gələn feli sifət tərkibi vergüllə ayrılır, **əvvəl** gələn ayrılmır: **читающий книгу** человек.
en: A participle phrase **after** the noun is set off by commas; **before** the noun it is not: **читающий книгу** человек.
> Я знаю девушку, работающую в этом музее. | Bu muzeydə işləyən qızı tanıyıram. | I know the girl who works in this museum.
`,

  drill: `
# Feli sifəti seçin | Choose the participle
? человек, который читает = человек, …
+ читающий
- читавший
- прочитанный
? писатель, который написал = писатель, …
+ написавший
- пишущий
- написанный
? люди, которые живут = люди, …
+ живущие
- живущий
- жившая
# Boşluğu doldurun | Fill in the blank
_ Мой {бывший} начальник стал писателем. | Keçmiş müdirim yazıçı oldu. | My former boss became a writer.
# Cümləni yığın | Build the sentence
~ Студент сдавший экзамен получил диплом | İmtahan verən tələbə diplom aldı. | The student who passed the exam received a diploma.
`,

  dialogue: `
Анна: Что ты переводишь? | Nə tərcümə edirsən? | What are you translating?
Марк: Рассказ автора, живущего в Баку. | Bakıda yaşayan bir müəllifin hekayəsini. | A story by an author living in Baku.
Анна: Сложный текст? | Mətn mürəkkəbdir? | Is it a complex text?
Марк: Да, много выражений, не имеющих точного перевода. | Hə, dəqiq tərcüməsi olmayan çoxlu ifadə var. | Yes, there are many expressions with no exact translation.
Анна: Спроси самого автора! | Müəllifin özündən soruş! | Ask the author himself!
Марк: Уже спросил. Он сказал: «Главное не слова, а смысл». | Artıq soruşmuşam. Dedi ki, əsas söz yox, mənadır. | I already have. He said: "What matters is not the words but the meaning."
`,

  read: `
Люди, говорящие на двух языках, думают по-другому. | İki dildə danışan insanlar başqa cür düşünür. | People who speak two languages think differently.
Учёные, изучавшие этот вопрос, сделали интересный вывод. | Bu məsələni öyrənən alimlər maraqlı nəticəyə gəldilər. | Scientists who studied this question reached an interesting conclusion.
Человек, знающий несколько языков, легче решает сложные задачи. | Bir neçə dil bilən adam mürəkkəb məsələləri daha asan həll edir. | A person who knows several languages solves complex problems more easily.
Кроме того, он лучше понимает окружающих. | Bundan əlavə, ətrafdakıları daha yaxşı başa düşür. | Besides, they understand those around them better.
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Знать языки полезно. | Dil bilmək faydalıdır. | Knowing languages is useful.
`,

  note: `
az: Bəzi feli sifətlər adi sözə çevrilib: **будущий** (gələcək), **настоящий** (əsl), **бывший** (keçmiş), **учащийся** (şagird). Deməli, siz onları çoxdan bilirsiniz!
en: Some participles have become everyday words: **будущий** (future), **настоящий** (real), **бывший** (former), **учащийся** (pupil). You have been using them all along!
`
});
