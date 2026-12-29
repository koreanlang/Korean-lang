addLesson({
  id: 'de-familie',
  course: 'de',
  level: 'a1',
  order: 4,
  icon: '👨‍👩‍👧',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '4. Mənim ailəm | 4. My family',
  native: 'Meine Familie',
  goal: 'Ailənizi təqdim etmək, nəyinsə sizdə olduğunu və yaşınızı demək | Introduce your family, say what you have and how old you are',

  text: `
az: Alman dilində üç cins var: kişi (**der**), qadın (**die**) və orta (**das**). Çox vaxt sözün mənasından bilinmir: das Mädchen (qız) orta cinsdir!

Ona görə qızıl qayda: hər ismi **artikli ilə birlikdə** öyrənin. "Haus" yox, "**das** Haus".
en: German has three genders: masculine (**der**), feminine (**die**) and neuter (**das**). The meaning often does not help: das Mädchen (girl) is neuter!

So the golden rule: learn every noun **with its article**. Not "Haus" but "**das** Haus".
`,

  words: `
die Familie | ailə | family
die Eltern | valideynlər | parents
der Vater | ata | father
die Mutter | ana | mother
der Bruder | qardaş | brother
die Schwester | bacı | sister
der Sohn | oğul | son
die Tochter | qız (övlad) | daughter
der Großvater | baba | grandfather
die Großmutter | nənə | grandmother
die Kinder | uşaqlar | children
der Freund | dost | friend (male)
die Freundin | rəfiqə | friend (female)
der Hund | it | dog
die Katze | pişik | cat
haben | sahib olmaq (məndə var) | to have
alt | yaşlı; köhnə | old
jung | cavan | young
eins | bir | one
zwei | iki | two
drei | üç | three
zehn | on | ten
zwanzig | iyirmi | twenty
kein | heç bir; yoxdur | no, not a
`,

  grammar: `
# Der, die, das və ein, eine | Der, die, das and ein, eine
az: Müəyyən: **der** Vater, **die** Mutter, **das** Kind; cəm hamısında **die** Kinder.
Qeyri-müəyyən: **ein** Vater, **eine** Mutter, **ein** Kind.
Bir neçə kömək: **-ung, -heit, -in, çox vaxt -e** → die; **-chen** → das; adamın cinsi adətən uyğundur.
en: Definite: **der** Vater, **die** Mutter, **das** Kind; plural always **die** Kinder.
Indefinite: **ein** Vater, **eine** Mutter, **ein** Kind.
A few hints: **-ung, -heit, -in, often -e** → die; **-chen** → das; people usually match their sex.
> Das Kind ist klein. | Uşaq kiçikdir. | The child is small.
> Anna ist eine Freundin. | Anna rəfiqədir. | Anna is a friend.

# Mein, dein, sein, ihr | Mein, dein, sein, ihr
az: **mein** (mənim), **dein** (sənin), **sein** (onun, kişi), **ihr** (onun, qadın), **unser** (bizim), **Ihr** (sizin)
Qadın cinsi və cəmdə **-e** əlavə olunur: mein Bruder, mein**e** Schwester, mein**e** Eltern.
en: **mein** (my), **dein** (your), **sein** (his), **ihr** (her), **unser** (our), **Ihr** (your, polite)
Add **-e** for feminine and plural: mein Bruder, mein**e** Schwester, mein**e** Eltern.
> Das ist meine Mutter. | Bu, mənim anamdır. | This is my mother.
> Wie heißt dein Bruder? | Qardaşının adı nədir? | What is your brother's name?

# Haben və yaş | Haben and age
az: ich **habe** · du **hast** · er **hat** · wir **haben** · ihr **habt** · sie / Sie **haben**
Kişi cinsi felin obyekti olanda dəyişir: ein → **einen**, kein → **keinen**, mein → mein**en**: Ich habe **einen** Bruder.
"Yoxdur" = **kein(e)**: Ich habe **keine** Kinder.
Yaş isə **sein** ilə deyilir: Ich **bin** 20 (Jahre alt).
en: ich **habe** · du **hast** · er **hat** · wir **haben** · ihr **habt** · sie / Sie **haben**
The masculine changes when it is the object: ein → **einen**, kein → **keinen**, mein → mein**en**: Ich habe **einen** Bruder.
"No, not any" = **kein(e)**: Ich habe **keine** Kinder.
Age uses **sein**, as in English: Ich **bin** 20 (Jahre alt).
> Ich habe einen Bruder und eine Schwester. | Bir qardaşım və bir bacım var. | I have a brother and a sister.
> Wir haben keinen Hund. | İtimiz yoxdur. | We do not have a dog.
> Wie alt bist du? | Neçə yaşın var? | How old are you?
`,

  drill: `
# Der, die, yoxsa das? | Der, die or das?
? … Schwester
+ die
- der
- das
? … Mädchen
+ das
- die
- der
? … Bruder
+ der
- die
- das

# Düzgün formanı seçin | Choose the right form
? Ich habe … Hund.
+ einen
- ein
- eine
? Das ist … Mutter.
+ meine
- mein
- meinen
? Er … eine Katze.
+ hat
- habe
- haben

# Boşluğu doldurun | Fill in the blank
_ Ich habe {keine} Kinder. (kein) | Uşağım yoxdur. | I have no children.
_ Wie {alt} bist du? | Neçə yaşın var? | How old are you?
_ Mein Bruder {ist} zehn Jahre alt. | Qardaşımın on yaşı var. | My brother is ten years old.

# Cümləni yığın | Build the sentence
~ Meine Eltern haben eine Katze. | Valideynlərimin pişiyi var. | My parents have a cat.
~ Hast du einen Bruder? | Qardaşın var? | Do you have a brother?
`,

  dialogue: `
Anna: Ist das deine Familie? | Bu, sənin ailəndir? | Is this your family?
Leyla: Ja, das sind meine Eltern und mein Bruder. | Bəli, bunlar valideynlərim və qardaşımdır. | Yes, these are my parents and my brother.
Anna: Wie alt ist dein Bruder? | Qardaşının neçə yaşı var? | How old is your brother?
Leyla: Er ist zwölf. Hast du Geschwister? | On iki. Bacı-qardaşın var? | He is twelve. Do you have brothers or sisters?
Anna: Ja, ich habe eine Schwester. Sie hat zwei Kinder. | Bəli, bir bacım var. Onun iki uşağı var. | Yes, I have a sister. She has two children.
Leyla: Und wer ist das? | Bəs bu kimdir? | And who is this?
Anna: Das ist Max, mein Hund! | Bu, itim Maksdır! | This is Max, my dog!
`,

  listen: `
Paul: Frau Weber, haben Sie Kinder? | Xanım Veber, uşaqlarınız var? | Mrs Weber, do you have children?
Frau Weber: Ja, ich habe einen Sohn und eine Tochter. | Bəli, bir oğlum və bir qızım var. | Yes, I have a son and a daughter.
Paul: Wie alt sind sie? | Neçə yaşları var? | How old are they?
Frau Weber: Mein Sohn ist acht und meine Tochter ist fünf. | Oğlumun səkkiz, qızımın beş yaşı var. | My son is eight and my daughter is five.
Paul: Ich habe keine Kinder, aber ich habe eine Katze. | Mənim uşağım yoxdur, amma pişiyim var. | I have no children, but I have a cat.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Oğlanın neçə yaşı var? | How old is the son?
+ 8
- 5
- 18
O Paul hat eine Katze. | Paulun pişiyi var. | Paul has a cat.
X Paul hat einen Sohn. | Paulun oğlu var. | Paul has a son.
`,

  read: `
Meine Familie ist groß. | Ailəm böyükdür. | My family is big.
Ich habe zwei Brüder und eine Schwester. | İki qardaşım və bir bacım var. | I have two brothers and a sister.
Mein Vater ist Ingenieur und meine Mutter ist Ärztin. | Atam mühəndis, anam həkimdir. | My father is an engineer and my mother is a doctor.
Meine Schwester Aysel ist zwanzig Jahre alt. Sie ist Studentin. | Bacım Ayselin iyirmi yaşı var. O, tələbədir. | My sister Aysel is twenty years old. She is a student.
Meine Großmutter wohnt in Schäki. Sie hat drei Katzen. | Nənəm Şəkidə yaşayır. Onun üç pişiyi var. | My grandmother lives in Sheki. She has three cats.
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Der Vater ist Ingenieur. | Ata mühəndisdir. | The father is an engineer.
X Aysel ist zwölf Jahre alt. | Ayselin on iki yaşı var. | Aysel is twelve years old.
O Die Großmutter hat Katzen. | Nənənin pişikləri var. | The grandmother has cats.
`,

  speak: `
? Haben Sie Geschwister? | Bacı-qardaşınız var? | Do you have brothers or sisters?
> Ja, ich habe eine Schwester. Sie ist zwanzig. | Bəli, bir bacım var. Onun iyirmi yaşı var. | Yes, I have a sister. She is twenty.
? Wie alt sind Sie? | Neçə yaşınız var? | How old are you?
> Ich bin zwanzig Jahre alt. | İyirmi yaşım var. | I am twenty years old.
`,

  write: `
az: Ailəniz haqqında yazın: kim var, adları, yaşları, peşələri.
en: Write about your family: who is in it, their names, ages and jobs.
> Ich habe einen Bruder. Er heißt Elchin. | Bir qardaşım var. Adı Elçindir. | I have a brother. His name is Elchin.
> Meine Mutter ist Lehrerin. | Anam müəllimədir. | My mother is a teacher.
`,

  note: `
az: Rəqəmlərdə alman məntiqi fərqlidir: 21 = **einundzwanzig**, yəni "bir və iyirmi". Əvvəl təklik, sonra onluq deyilir. Telefon nömrəsi yazanda ehtiyatlı olun!
en: German numbers work backwards: 21 = **einundzwanzig**, "one and twenty". The unit comes before the ten, so be careful when writing down phone numbers!
`
});
