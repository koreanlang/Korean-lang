addLesson({
  id: 'ar-elifba-2',
  course: 'ar',
  level: 'a1',
  order: 2,
  icon: '✍️',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '2. Əlifba: qalan hərflər | 2. Alphabet: the other letters',
  native: 'س ع ق',
  goal: 'Bütün hərfləri tanımaq və "bu, …-dır" demək | Know all the letters and say "this is…"',
  letters: 'س ش ص ض ط ظ ع غ ف ق ك ل م ه',

  text: `
az: Bu dərsdə qalan hərflər var. Bir neçəsi Azərbaycan dilində yoxdur:

**ص ض ط ظ** (ṣ, ḍ, ṭ, ẓ): s, d, t, z-nin **qalın** variantı. Dilin arxasını qaldırıb deyin.
**ع** (ʿ): boğazdan gələn sıxılmış səs. **غ** = ğ, **ق** = q, boğazın dərinliyindən.
**ة** sözün sonunda "a" oxunur və adətən qadın cinsini bildirir.
en: Here are the remaining letters. Some have no English equivalent:

**ص ض ط ظ** (ṣ, ḍ, ṭ, ẓ): "**heavy**" versions of s, d, t, z, said with the back of the tongue raised.
**ع** (ʿ): a squeezed sound from the throat. **غ** (ğ) is like a French r, **ق** (q) a "k" from deep in the throat.
**ة** at the end of a word sounds like "a" and usually marks the feminine.
`,

  words: `
شمس | günəş | sun
قمر | ay (səmada) | moon
كتاب | kitab | book
قلم | qələm | pen
مدرسة | məktəb | school
سيارة | maşın | car
غرفة | otaq | room
ماء | su | water
طعام | yemək | food
عين | göz | eye
هاتف | telefon | phone
كلب | it | dog
قطة | pişik | cat
صورة | şəkil | picture
مدينة | şəhər | city
صغير | kiçik | small
هذا | bu (kişi cinsi) | this (masculine)
هذه | bu (qadın cinsi) | this (feminine)
ما هذا؟ | bu nədir? | what is this?
`,

  grammar: `
# "Bu, …-dır" | "This is…"
az: Ərəb dilində indiki zamanda "-dır" yazılmır. **هذا** (hādhā) kişi, **هذه** (hādhihi) qadın cinsi üçündür. Sonu **ة** ilə bitən sözlər qadın cinsindədir.
en: Arabic has no word for "is" in the present. **هذا** (hādhā) is for masculine and **هذه** (hādhihi) for feminine words. Words ending in **ة** are feminine.
> هذا كتاب | Bu, kitabdır. | This is a book.
> هذه سيارة | Bu, maşındır. | This is a car.

# Müəyyənlik: ال | The definite article: ال
az: **ال** (al-) sözü müəyyən edir: بيت (bir ev) → **ال**بيت (həmin ev).
Bəzi hərflərdən əvvəl "l" oxunmur, növbəti hərf qoşalaşır: الشمس → a**ş-ş**ams. Belə hərflərə **günəş hərfləri** deyirlər: ت د ر ز س ش ص ط ن və s.
en: **ال** (al-) means "the": بيت (a house) → **ال**بيت (the house).
Before some letters the "l" is silent and the next letter is doubled: الشمس → a**sh-sh**ams. These are the **sun letters**: ت د ر ز س ش ص ط ن and others.
> البيت كبير | Ev böyükdür. | The house is big.
> الشمس والقمر | günəş və ay | the sun and the moon

# Sifət isimdən sonra gəlir | Adjectives follow the noun
az: Sifət isimdən **sonra** gəlir və qadın cinsində **ة** alır: كتاب جديد, سيارة جديد**ة**.
en: The adjective comes **after** the noun and takes **ة** in the feminine: كتاب جديد, سيارة جديد**ة**.
> هذه مدرسة كبيرة | Bu, böyük məktəbdir. | This is a big school.
`,

  drill: `
# هذا, yoxsa هذه? | هذا or هذه?
? … كتاب
+ هذا
- هذه
? … مدرسة
+ هذه
- هذا
? … قلم
+ هذا
- هذه
# Düzgün sifəti seçin | Choose the right adjective
? سيارة …
+ جديدة
- جديد
? بيت …
+ كبير
- كبيرة
# Boşluğu doldurun | Fill in the blank
_ هذه {قطة} | Bu, pişikdir. | This is a cat.
_ هذا {كلب} | Bu, itdir. | This is a dog.
# Cümləni yığın | Build the sentence
~ هذه غرفة صغيرة | Bu, kiçik otaqdır. | This is a small room.
`,

  dialogue: `
ليلى: ما هذا؟ | Bu nədir? | What is this?
سامي: هذا كتاب جديد. | Bu, yeni kitabdır. | This is a new book.
ليلى: وهذه؟ | Bəs bu? | And this?
سامي: هذه صورة. هذه مدينة كبيرة. | Bu, şəkildir. Bu, böyük şəhərdir. | This is a picture. This is a big city.
`,

  listen: `
سامي: هذه قطة؟ | Bu, pişikdir? | Is this a cat?
ليلى: لا، هذا كلب صغير. | Xeyr, bu, kiçik itdir. | No, this is a small dog.
سامي: وهذا هاتف؟ | Bəs bu, telefondur? | And is this a phone?
ليلى: نعم، هذا هاتف جديد. | Bəli, bu, yeni telefondur. | Yes, this is a new phone.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
X هذه قطة | Bu, pişikdir. | This is a cat.
O هذا هاتف جديد | Bu, yeni telefondur. | This is a new phone.
`,

  speak: `
? ما هذا؟ | Bu nədir? | What is this?
> هذا كتاب | Bu, kitabdır. | This is a book.
`,

  note: `
az: Ərəb rəqəmləri bir çox ölkədə belə yazılır: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ (0–9). Maraqlısı odur ki, hərflər sağdan sola, rəqəmlər isə soldan sağa oxunur.
en: In many Arab countries numbers look like this: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ (0–9). Letters go from right to left, but numbers are read from left to right.
`
});
