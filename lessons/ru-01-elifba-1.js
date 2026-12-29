addLesson({
  id: 'ru-elifba-1',
  course: 'ru',
  level: 'a1',
  order: 1,
  icon: '🔤',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '1. Əlifba: tanış hərflər | 1. Alphabet: familiar letters',
  native: 'А Б В',
  goal: 'Kiril hərflərinin çoxunu tanımaq və ilk sözləri oxumaq | Recognise most Cyrillic letters and read your first words',

  text: `
az: Rus əlifbasında 33 hərf var. Onları üç qrupa bölsəniz, asan olacaq:

**Tanış hərflər:** А, Е, К, М, О, Т latın hərflərinə oxşayır və səsi də yaxındır.
**Aldadan hərflər:** görünüşü tanışdır, səsi isə başqadır. **В** = v, **Н** = n, **Р** = r, **С** = s, **У** = u, **Х** = x.
**Yeni hərflər:** Б = b, Г = q, Д = d, З = z, И = i, Й = y, Л = l, П = p, Ф = f, Э = e.

Sözlərin altında oxunuş azərbaycan hərfləri ilə yazılıb. İşarəli sait (**á**) vurğunu göstərir.
en: The Russian alphabet has 33 letters. It is easier in three groups:

**Friends:** А, Е, К, М, О, Т look like Latin letters and sound close to them.
**False friends:** they look familiar but sound different. **В** = v, **Н** = n, **Р** = r, **С** = s, **У** = oo, **Х** = kh.
**New letters:** Б = b, Г = g, Д = d, З = z, И = ee, Й = y, Л = l, П = p, Ф = f, Э = e.

Under each word the reading is written in Azerbaijani letters. The marked vowel (**á**) is the stressed one.
`,

  words: `
мама | ana | mum
папа | ata | dad
дом | ev | house, home
кот | pişik (erkək) | cat
вода | su | water
суп | şorba | soup
сок | şirə | juice
рука | əl, qol | hand, arm
нос | burun | nose
окно | pəncərə | window
хлеб | çörək | bread
банан | banan | banana
парк | park | park
метро | metro | metro
такси | taksi | taxi
музей | muzey | museum
зима | qış | winter
лампа | lampa | lamp
кофе | qəhvə | coffee
это | bu, budur | this is
да | bəli | yes
нет | xeyr; yoxdur | no; there is not
`,

  grammar: `
# Aldadan hərflər | False friends
az: Bu altı hərfi ayrıca əzbərləyin:
**В** → v: **в**ода
**Н** → n: **н**ос
**Р** → r: **р**ука
**С** → s: **с**ок
**У** → u: с**у**п
**Х** → x: **х**леб
en: Learn these six by heart:
**В** → v: **в**ода
**Н** → n: **н**ос
**Р** → r: **р**ука
**С** → s: **с**ок
**У** → oo: с**у**п
**Х** → kh, like "ch" in "loch": **х**леб
> Это суп. | Bu, şorbadır. | This is soup.
> Это рука. | Bu, əldir. | This is a hand.

# Vurğusuz "о" "a" kimi oxunur | Unstressed "о" sounds like "a"
az: Rus dilində bir sait güclü deyilir: bu, **vurğudur**. **О** hərfi yalnız vurğu altında "o"dur. Vurğusuz olanda "a" kimi səslənir: в**о**да → vadá, **о**кно → aknó.
Sözün sonunda cingiltili samit karlaşır: хле**б** → xlep.
en: In every Russian word one vowel is said strongly: that is the **stress**. The letter **О** is "o" only when stressed. Otherwise it sounds like "a": в**о**да → vadá, **о**кно → aknó.
At the end of a word a voiced consonant becomes voiceless: хле**б** → khlep.
> Это вода. | Bu, sudur. | This is water.
> Это окно. | Bu, pəncərədir. | This is a window.

# "Это": ən asan cümlə | "Это": the easiest sentence
az: **Это** + söz = "bu, …-dır". Rus dilində indiki zamanda "-dır" yazılmır. Sual da eyni cümlədir, yalnız səs tonu qalxır.
en: **Это** + word = "this is…". Russian has no word for "is" in the present. A question is the same sentence with a rising voice.
> Это дом. | Bu, evdir. | This is a house.
> Это кофе? | Bu, qəhvədir? | Is this coffee?
> Да, это кофе. | Bəli, bu, qəhvədir. | Yes, this is coffee.
> Нет, это сок. | Xeyr, bu, şirədir. | No, this is juice.
`,

  drill: `
# Bu hərf necə səslənir? | How does this letter sound?
? В
+ v
- b
? Н
+ n
- h
? Р
+ r
- p
? С
+ s
- k
? У
+ u
- y

# Hansı sözdür? | Which word is it?
@ вода
? Nə eşitdiniz? | What did you hear?
+ вода
- зима
- окно
@ сок
? Nə eşitdiniz? | What did you hear?
+ сок
- нос
- кот

# Çatmayan hərfi yazın | Write the missing letter
_ Это {д}ом. | Bu, evdir. | This is a house.
_ Это {х}леб. | Bu, çörəkdir. | This is bread.
_ Это {в}ода. | Bu, sudur. | This is water.

# Cümləni yığın | Build the sentence
~ Нет, это сок. | Xeyr, bu, şirədir. | No, this is juice.
`,

  dialogue: `
Анна: Это кофе? | Bu, qəhvədir? | Is this coffee?
Иван: Нет, это сок. | Xeyr, bu, şirədir. | No, this is juice.
Анна: А это? Это вода? | Bəs bu? Bu, sudur? | And this? Is this water?
Иван: Да, это вода. | Bəli, bu, sudur. | Yes, this is water.
`,

  listen: `
Анна: Это музей? | Bu, muzeydir? | Is this a museum?
Иван: Нет, это метро. | Xeyr, bu, metrodur. | No, this is the metro.
Анна: А это парк? | Bəs bu, parkdır? | And is this a park?
Иван: Да, это парк. | Bəli, bu, parkdır. | Yes, this is a park.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
O Это метро. | Bu, metrodur. | This is the metro.
X Это музей. | Bu, muzeydir. | This is a museum.
O Это парк. | Bu, parkdır. | This is a park.
`,

  speak: `
? Это кофе? | Bu, qəhvədir? | Is this coffee?
> Да, это кофе. | Bəli, bu, qəhvədir. | Yes, this is coffee.
? Это дом? | Bu, evdir? | Is this a house?
> Нет, это музей. | Xeyr, bu, muzeydir. | No, this is a museum.
`,

  note: `
az: Kitab və lüğətlərdə vurğu hərfin üstündəki xətlə göstərilir: вод**а́**. Adi mətndə isə yazılmır, ona görə hər yeni sözü vurğusu ilə birlikdə öyrənin. Məsələn, з**а́**мок "qəsr", зам**о́**к isə "qıfıl" deməkdir.
en: In textbooks and dictionaries the stress is shown with a mark above the vowel: вод**а́**. Ordinary texts do not show it, so learn each new word together with its stress. For example, з**а́**мок is "castle" but зам**о́**к is "lock".
`
});
