addLesson({
  id: 'ru-dom',
  course: 'ru',
  level: 'b1',
  order: 27,
  icon: '🔧',
  unit: 'B1 · Gündəlik həyat | B1 · Everyday life',
  title: '8. Ev və təmir | 8. Home and repairs',
  native: 'Почините, пожалуйста!',
  goal: 'Evdəki problemi izah etmək, düzgün əmr və xahiş forması seçmək | Explain a problem at home and choose the right form of command',

  text: `
az: Əmr verəndə aspekt vacibdir. Bir dəfə, konkret iş → **bitmiş**: Закрой дверь! Ümumi və ya mənfi əmr → **bitməmiş**: **Не** закры**вай** дверь!
en: Aspect matters in commands. One specific action → **perfective**: Закрой дверь! General or negative → **imperfective**: **Не** закры**вай** дверь!
`,

  words: `
ремонт | təmir | repairs
мебель | mebel | furniture
кухня | mətbəx | kitchen
ванная | hamam otağı | bathroom
холодильник | soyuducu | fridge
кран | kran | tap
свет | işıq | light
сосед | qonşu | neighbour
мастер | usta | repairman
сломаться | xarab olmaq | to break down
починить | təmir etmək | to fix
включить | yandırmaq, qoşmaq | to switch on
выключить | söndürmək | to switch off
убирать | yığışdırmaq | to tidy up
вешать | asmaq | to hang
ставить | qoymaq (dik) | to put (upright)
класть | qoymaq (uzadıb) | to put (lying)
снимать | kirayə götürmək; çıxarmaq | to rent; to take off
шумный | səs-küylü | noisy
уютный | rahat, isti (ev) | cosy
срочно | təcili | urgently
`,

  grammar: `
# Əmr: aspekt seçimi | Commands: choosing the aspect
az: Позвон**и** мастеру! (bir dəfə) · Звон**и** мне каждый день! (təkrar) · **Не** звони так поздно! (inkar → bitməmiş).
Xəbərdarlıqda isə inkar **bitmiş** olur: **Не забудь** ключ! **Не упади**!
en: Позвон**и** мастеру! (once) · Звон**и** мне каждый день! (repeated) · **Не** звони так поздно! (negative → imperfective).
In warnings the negative is **perfective**: **Не забудь** ключ! **Не упади**!
> Выключи свет, пожалуйста. | İşığı söndür, zəhmət olmasa. | Switch off the light, please.
> Не забудь закрыть кран! | Kranı bağlamağı unutma! | Do not forget to turn off the tap!

# ставить, класть, вешать | ставить, класть, вешать
az: Hara qoyuruq? (təsirlik hal) dik → **ставить / поставить**, uzadılmış → **класть / положить**, asılı → **вешать / повесить**.
en: Where to? (accusative) upright → **ставить / поставить**, lying → **класть / положить**, hanging → **вешать / повесить**.
> Поставь стул в угол и положи книгу на стол. | Stulu küncə, kitabı masanın üstünə qoy. | Put the chair in the corner and the book on the table.
`,

  drill: `
# Düzgün əmri seçin | Choose the right command
? Не … окно, холодно!
+ открывай
- открой
? …, пожалуйста, мастеру. Кран сломался!
+ Позвони
- Не звони
? Не … ключ!
+ забудь
- забыл
- забывать
# ставить, класть, yoxsa вешать? | ставить, класть or вешать?
? Я … картину на стену.
+ вешаю
- кладу
- ставлю
# Boşluğu doldurun | Fill in the blank
_ {Выключи} свет, пожалуйста. | İşığı söndür, zəhmət olmasa. | Switch off the light, please.
# Cümləni yığın | Build the sentence
~ У нас на кухне сломался холодильник | Mətbəxdə soyuducumuz xarab olub. | Our fridge in the kitchen has broken down.
`,

  dialogue: `
Лейла: Алло! Здравствуйте! У меня сломался кран. | Alo! Salam! Kranım xarab olub. | Hello! My tap has broken.
Мастер: Где, на кухне или в ванной? | Harada, mətbəxdə, yoxsa hamamda? | Where, in the kitchen or in the bathroom?
Лейла: В ванной. Вода везде! Приходите срочно! | Hamamda. Hər yer sudur! Təcili gəlin! | In the bathroom. There is water everywhere! Come quickly!
Мастер: Не волнуйтесь. Закройте воду и ждите меня. | Narahat olmayın. Suyu bağlayın və məni gözləyin. | Do not worry. Turn off the water and wait for me.
Лейла: Когда вы будете? | Nə vaxt gələcəksiniz? | When will you be here?
Мастер: Через полчаса. Скажите адрес. | Yarım saata. Ünvanı deyin. | In half an hour. Tell me the address.
`,

  read: `
Мы снимаем квартиру в центре. | Mərkəzdə mənzil kirayələyirik. | We rent a flat in the centre.
Квартира уютная, но старая, и здесь нужен ремонт. | Mənzil rahatdır, amma köhnədir və təmir lazımdır. | The flat is cosy but old, and it needs repairs.
Вчера сломался холодильник, а сегодня нет света. | Dünən soyuducu xarab olub, bu gün isə işıq yoxdur. | Yesterday the fridge broke down and today there is no electricity.
Зато у нас добрый сосед, который всё умеет чинить. | Əvəzində hər şeyi təmir etməyi bacaran mehriban qonşumuz var. | But we have a kind neighbour who can fix everything.
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Сосед умеет чинить. | Qonşu təmir etməyi bacarır. | The neighbour can fix things.
X Квартира новая. | Mənzil təzədir. | The flat is new.
`,

  speak: `
? Что у вас сломалось? | Nəyiniz xarab olub? | What has broken?
> У меня не работает холодильник. | Soyuducum işləmir. | My fridge does not work.
`,

  note: `
az: Rus evinə girəndə **ayaqqabını çıxarırlar**, ev sahibi qonağa **тапочки** (başmaq) verir. Astanada əl vermək olmaz: uğursuzluq sayılır.
en: In a Russian home people **take off their shoes**, and the host offers **тапочки** (slippers). Never shake hands across the doorstep: it is considered bad luck.
`
});
