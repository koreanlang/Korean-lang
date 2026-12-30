addLesson({
  id: 'ru-problemy',
  course: 'ru',
  level: 'b1',
  order: 29,
  icon: '🧳',
  unit: 'B1 · Gündəlik həyat | B1 · Everyday life',
  title: '10. Səyahətdə problem | 10. Trouble on a trip',
  native: 'Кто-нибудь поможет?',
  goal: 'Şikayət etmək, itən əşyanı izah etmək, "kimsə, nəsə" demək | Complain, report something lost and say "someone, something"',

  text: `
az: "Kimsə" rus dilində iki cürdür. **кто-то**: kimsə var, amma kim olduğunu bilmirik. **кто-нибудь**: fərqi yoxdur, kim olsa.
en: Russian has two kinds of "someone". **кто-то**: a certain person we cannot name. **кто-нибудь**: anyone at all.
`,

  words: `
багаж | baqaj | luggage
рейс | reys | flight
документ | sənəd | document
полиция | polis | police
посольство | səfirlik | embassy
жалоба | şikayət | complaint
очередь | növbə | queue
расписание | cədvəl | timetable
опоздание | gecikmə | delay
украсть | oğurlamaq | to steal
пропасть | itmək, yoxa çıxmaq | to go missing
жаловаться | şikayət etmək | to complain
поменять | dəyişmək | to change, to exchange
отменить | ləğv etmək | to cancel
объявить | elan etmək | to announce
извиниться | üzr istəmək | to apologise
обратиться | müraciət etmək | to turn to
кто-то | kimsə (məlum deyil) | someone
что-то | nəsə (məlum deyil) | something
кто-нибудь | kimsə (kim olsa) | anyone
где-нибудь | haradasa (harada olsa) | anywhere
никто | heç kim | nobody
ничего | heç nə | nothing
`,

  grammar: `
# -то və -нибудь | -то and -нибудь
az: Olub-bitmiş, konkret → **-то**: **Кто-то** взял мой чемодан. Sual, xahiş, gələcək → **-нибудь**: **Кто-нибудь** говорит по-английски?
en: A fact, a specific person → **-то**: **Кто-то** взял мой чемодан. Questions, requests, the future → **-нибудь**: **Кто-нибудь** говорит по-английски?
> Тебе кто-то звонил. | Sənə kimsə zəng etmişdi. | Someone called you.
> Купи что-нибудь вкусное. | Dadlı bir şey al. | Buy something tasty.

# İkiqat inkar | The double negative
az: никто, ничего, никогда, нигде ilə fel də **не** alır, bizdəki kimi: **Никто не** знает (heç kim bilmir).
en: With никто, ничего, никогда, нигде the verb also takes **не**: **Никто не** знает (nobody knows).
> Я ничего не понимаю. | Heç nə başa düşmürəm. | I do not understand anything.
> Здесь никого нет. | Burada heç kim yoxdur. | There is nobody here.
`,

  drill: `
# -то, yoxsa -нибудь? | -то or -нибудь?
? … здесь говорит по-русски?
+ Кто-нибудь
- Кто-то
? Смотри, … забыл сумку.
+ кто-то
- кто-нибудь
? Хочешь … выпить?
+ что-нибудь
- что-то
# Düzgün cümləni seçin | Choose the correct sentence
? "Heç nə görmürəm" | "I see nothing"
+ Я ничего не вижу
- Я ничего вижу
# Boşluğu doldurun | Fill in the blank
_ Никто {не} знает. | Heç kim bilmir. | Nobody knows.
# Cümləni yığın | Build the sentence
~ Мой багаж пропал и никто мне не помогает | Baqajım itib və heç kim mənə kömək etmir. | My luggage is missing and nobody is helping me.
`,

  dialogue: `
Лейла: Извините, кто-нибудь может мне помочь? Мой чемодан пропал! | Bağışlayın, kimsə mənə kömək edə bilər? Çamadanım itib! | Excuse me, can anyone help me? My suitcase is missing!
Сотрудник: Каким рейсом вы прилетели? | Hansı reyslə gəlmisiniz? | What flight did you arrive on?
Лейла: Рейсом из Баку. Все уже получили багаж. | Bakı reysi ilə. Hamı baqajını artıq alıb. | On the flight from Baku. Everyone else has their luggage.
Сотрудник: Какой у вас чемодан? | Çamadanınız necədir? | What is your suitcase like?
Лейла: Синий, большой. Там документы и одежда. | Göy, böyük. İçində sənədlər və geyim var. | Blue, large. It has documents and clothes in it.
Сотрудник: Напишите заявление. Мы обязательно позвоним. | Ərizə yazın. Mütləq zəng edəcəyik. | Fill in a form. We will certainly call.
`,

  read: `
Уважаемая администрация! Я хочу пожаловаться на ваш отель. | Hörmətli müdiriyyət! Otelinizdən şikayət etmək istəyirəm. | Dear management! I would like to complain about your hotel.
В номере не было горячей воды, а кондиционер не работал. | Nömrədə isti su yox idi, kondisioner də işləmirdi. | There was no hot water in the room and the air conditioner did not work.
Я три раза обращался к администратору, но никто ничего не сделал. | Üç dəfə inzibatçıya müraciət etdim, amma heç kim heç nə etmədi. | I went to reception three times but nobody did anything.
Прошу вернуть мне деньги. С уважением, Рауф Алиев | Pulumu qaytarmağınızı xahiş edirəm. Hörmətlə, Rauf Əliyev | Please refund my money. Yours sincerely, Rauf Aliyev
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Кондиционер не работал. | Kondisioner işləmirdi. | The air conditioner did not work.
X Администратор помог. | İnzibatçı kömək etdi. | The receptionist helped.
`,

  speak: `
? У вас что-нибудь пропало в поездке? | Səyahətdə nəyinizsə itib? | Have you ever lost anything on a trip?
> Да, однажды я потерял паспорт. | Bəli, bir dəfə pasportumu itirmişəm. (kişi) | Yes, once I lost my passport. (a man)
`,

  note: `
az: Rəsmi məktub **Уважаемый / Уважаемая** ("hörmətli") sözü ilə başlayır, **С уважением** ("hörmətlə") ilə bitir. Rusiyada təcili yardım və polis üçün vahid nömrə **112**-dir.
en: A formal letter opens with **Уважаемый / Уважаемая** ("respected") and closes with **С уважением** ("with respect"). The general emergency number in Russia is **112**.
`
});
