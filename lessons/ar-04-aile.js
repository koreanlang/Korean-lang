addLesson({
  id: 'ar-aile',
  course: 'ar',
  level: 'a1',
  order: 4,
  icon: '🌍',
  unit: 'A1 · İlk addımlar | A1 · First steps',
  title: '4. Haradansan? Ailən var? | 4. Where are you from? Your family',
  native: 'عائلتي',
  goal: 'Haradan olduğunuzu, peşənizi demək və ailənizi təqdim etmək | Say where you are from, what you do and introduce your family',

  text: `
az: "Məndə var" ərəb dilində **عندي** ilə deyilir. Yəni ayrıca fel yox, "yanımda" sözüdür: عندي أخ = qardaşım var.

Peşə adlarının qadın forması çox sadədir: sona **ة** əlavə edin. طالب (tələbə oğlan) → طالب**ة** (tələbə qız).
en: "I have" in Arabic is **عندي**. It is not a verb but means "with me": عندي أخ = I have a brother.

The feminine of jobs is easy: add **ة**. طالب (male student) → طالب**ة** (female student).
`,

  words: `
من أين أنت؟ | haradansan? | where are you from?
من | -dan (haradan) | from
أذربيجان | Azərbaycan | Azerbaijan
باكو | Bakı | Baku
مصر | Misir | Egypt
طالب | tələbə (oğlan) | student (male)
طالبة | tələbə (qız) | student (female)
معلم | müəllim | teacher (male)
معلمة | müəllimə | teacher (female)
طبيب | həkim | doctor
مهندس | mühəndis | engineer
عائلة | ailə | family
ابن | oğul | son
ابنة | qız (övlad) | daughter
صديق | dost | friend
عندي | məndə var | I have
عندك | səndə var | you have
هو | o (kişi) | he
هي | o (qadın) | she
العربية | ərəb dili | Arabic
أتكلم | danışıram | I speak
`,

  grammar: `
# Haradansan? | Where are you from?
az: **من أين أنت؟** — **أنا من** باكو. Yer adı dəyişmir.
en: **من أين أنت؟** — **أنا من** باكو. The place name does not change.
> أنا من أذربيجان | Mən Azərbaycandanam. | I am from Azerbaijan.
> هو من مصر | O, Misirdəndir. | He is from Egypt.

# Məndə var: عندي | I have: عندي
az: عند**ي** (məndə), عند**ك** (səndə), عند**ه** (onda, kişi), عند**ها** (onda, qadın).
Yoxdur = **ليس عندي**.
en: عند**ي** (I have), عند**ك** (you have), عند**ه** (he has), عند**ها** (she has).
"I do not have" = **ليس عندي**.
> عندي أخ وأخت | Bir qardaşım və bir bacım var. | I have a brother and a sister.
> ليس عندي سيارة | Maşınım yoxdur. | I do not have a car.

# Atam, bacım: -ي | My father, my sister: -ي
az: "-ım" = **-ي**: أمي (anam), أخي (qardaşım), أختي (bacım), أبي (atam). Sonu ة ilə bitəndə o, **ت**-ya çevrilir: عائلة → عائل**تي**.
en: "My" = **-ي**: أمي (my mother), أخي (my brother), أختي (my sister), أبي (my father). A final ة becomes **ت**: عائلة → عائل**تي**.
> أبي طبيب وأمي معلمة | Atam həkim, anam müəllimədir. | My father is a doctor and my mother is a teacher.
`,

  drill: `
# Düzgün formanı seçin | Choose the right form
? أمي …
+ معلمة
- معلم
? أخي …
+ طالب
- طالبة
? أنا … باكو
+ من
- ما
- عندي
# Boşluğu doldurun | Fill in the blank
_ {عندي} أخت | Bacım var. | I have a sister.
_ أبي {طبيب} | Atam həkimdir. | My father is a doctor.
_ من {أين} أنت؟ | Haradansan? | Where are you from?
# Cümləni yığın | Build the sentence
~ أنا طالبة من باكو | Mən Bakıdan olan tələbəyəm. | I am a student from Baku.
`,

  dialogue: `
سامي: من أين أنت، يا ليلى؟ | Haradansan, Leyla? | Where are you from, Leyla?
ليلى: أنا من باكو، من أذربيجان. وأنت؟ | Bakıdan, Azərbaycandanam. Bəs sən? | I am from Baku, from Azerbaijan. And you?
سامي: أنا من مصر. هل أنت طالبة؟ | Mən Misirdənəm. Tələbəsən? | I am from Egypt. Are you a student?
ليلى: نعم، أنا طالبة. وأنت؟ | Bəli, tələbəyəm. Bəs sən? | Yes, I am a student. And you?
سامي: أنا مهندس. هل عندك إخوة؟ | Mən mühəndisəm. Qardaşların var? | I am an engineer. Do you have brothers?
ليلى: عندي أخ صغير. | Kiçik qardaşım var. | I have a little brother.
`,

  listen: `
مريم: هل عندك ابن، يا أحمد؟ | Oğlun var, Əhməd? | Do you have a son, Ahmad?
أحمد: لا، عندي ابنة. هي طالبة. | Xeyr, qızım var. O, tələbədir. | No, I have a daughter. She is a student.
مريم: وأنا عندي ابن. هو طبيب في مصر. | Mənim isə oğlum var. O, Misirdə həkimdir. | And I have a son. He is a doctor in Egypt.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Məryəmin oğlu kimdir? | What does Maryam's son do?
+ Həkim | Doctor
- Tələbə | Student
- Mühəndis | Engineer
O عندي ابن | Oğlum var. (Məryəm) | I have a son. (Maryam)
`,

  read: `
هذه عائلتي. | Bu, mənim ailəmdir. | This is my family.
أبي مهندس وأمي معلمة. | Atam mühəndis, anam müəllimədir. | My father is an engineer and my mother is a teacher.
عندي أخت كبيرة. هي طبيبة. | Böyük bacım var. O, həkimdir. | I have an older sister. She is a doctor.
أنا طالب. أتكلم العربية قليلا. | Mən tələbəyəm. Bir az ərəbcə danışıram. | I am a student. I speak a little Arabic.
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O أبي مهندس | Atam mühəndisdir. | My father is an engineer.
X أمي طبيبة | Anam həkimdir. | My mother is a doctor.
`,

  speak: `
? من أين أنت؟ | Haradansan? | Where are you from?
> أنا من أذربيجان | Mən Azərbaycandanam. | I am from Azerbaijan.
? هل عندك أخت؟ | Bacın var? | Do you have a sister?
> نعم، عندي أخت صغيرة | Bəli, kiçik bacım var. | Yes, I have a little sister.
`,

  note: `
az: Kiməsə adı ilə müraciət edəndə qabağına **يا** (yā) qoyurlar: يا سامي! Hə/yox sualı isə **هل** (hal) sözü ilə başlayır.
en: When you call someone by name, put **يا** (yā) before it: يا سامي! Yes/no questions begin with the word **هل** (hal).
`
});
