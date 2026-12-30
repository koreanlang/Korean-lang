addLesson({
  id: 'ru-pristavki',
  course: 'ru',
  level: 'b1',
  order: 20,
  icon: '🧭',
  unit: 'B1 · Hərəkət və iş | B1 · Movement and work',
  title: '1. Girdi, çıxdı, keçdi | 1. In, out and across',
  native: 'Вошёл, вышел, перешёл',
  goal: 'Hərəkət fellərini önşəkilçilərlə işlətmək və yolu dəqiq izah etmək | Use verbs of motion with prefixes and explain a route precisely',

  text: `
az: B1-ə xoş gəlmisiniz! Rus dilində hərəkətin istiqamətini felin **önünə** qoyulan kiçik hissə göstərir: **в**ойти (girmək), **вы**йти (çıxmaq), **пере**йти (keçmək). Bir kök, onlarla məna!
en: Welcome to B1! In Russian a small piece at the **front** of the verb shows the direction: **в**ойти (go in), **вы**йти (go out), **пере**йти (go across). One root, dozens of meanings!
`,

  words: `
войти | girmək (piyada) | to go in
выйти | çıxmaq (piyada) | to go out
перейти | keçmək (küçəni) | to cross
подойти | yaxınlaşmaq | to come up to
отойти | uzaqlaşmaq, kənara çəkilmək | to step away
уйти | çıxıb getmək | to leave
зайти | baş çəkmək, yolüstü girmək | to drop in
дойти | gedib çatmaq (piyada) | to get to (on foot)
уехать | çıxıb getmək (nəqliyyatla) | to leave (by transport)
проехать | keçib getmək, ötmək | to drive past
вернуться | qayıtmaq | to come back
вход | giriş | entrance
выход | çıxış | exit
угол | künc, tin | corner
мост | körpü | bridge
перекрёсток | yol ayrıcı | crossroads
светофор | işıqfor | traffic lights
пробка | tıxac | traffic jam
пассажир | sərnişin | passenger
мимо | yanından | past
вокруг | ətrafında | around
`,

  grammar: `
# Önşəkilçilərin mənası | What the prefixes mean
az: **в-** içəri · **вы-** çölə · **при-** gəlmək · **у-** getmək · **под-** yaxınlaşmaq · **от-** uzaqlaşmaq · **пере-** o biri tərəfə · **до-** çatana qədər · **за-** yolüstü · **про-** yanından
Bu fellərdə **-йти** (piyada) və **-ехать** (nəqliyyatla) bitmiş aspektdir.
en: **в-** in · **вы-** out · **при-** arrive · **у-** leave · **под-** up to · **от-** away from · **пере-** across · **до-** as far as · **за-** on the way · **про-** past
Here **-йти** (on foot) and **-ехать** (by transport) are perfective.
> Анна вышла из дома в восемь. | Anna evdən səkkizdə çıxdı. | Anna left the house at eight.
> Перейдите улицу и дойдите до моста. | Küçəni keçin və körpüyə qədər gedin. | Cross the street and walk as far as the bridge.
> Я зайду к тебе вечером. | Axşam sənə baş çəkərəm. | I will drop in on you this evening.

# Aspekt cütü: войти, входить | The aspect pair: войти, входить
az: Bitməmiş aspekt **-ходить** və **-езжать** ilə düzəlir: войти → в**ходить**, уехать → у**езжать**. Bir dəfə: Он **ушёл**. Hər gün: Он **уходит** в девять.
en: The imperfective uses **-ходить** and **-езжать**: войти → в**ходить**, уехать → у**езжать**. Once: Он **ушёл**. Every day: Он **уходит** в девять.
> Папа всегда уходит рано. | Atam həmişə tezdən gedir. | Dad always leaves early.
`,

  drill: `
# Düzgün önşəkilçini seçin | Choose the right prefix
? Он … из комнаты.
+ вышел
- вошёл
- перешёл
? Осторожно, … от двери!
+ отойдите
- подойдите
- войдите
? Мы … мимо театра.
+ проехали
- приехали
- уехали
# Bir dəfə, yoxsa həmişə? | Once or always?
? Каждый день она … с работы в шесть.
+ уходит
- ушла
# Boşluğu doldurun | Fill in the blank
_ {Перейдите} улицу на светофоре. | Küçəni işıqforda keçin. | Cross the street at the traffic lights.
_ Они {уехали} в Москву вчера. | Onlar dünən Moskvaya getdilər. | They left for Moscow yesterday.
# Cümləni yığın | Build the sentence
~ Он подошёл к окну и открыл его | O, pəncərəyə yaxınlaşıb onu açdı. | He went up to the window and opened it.
`,

  dialogue: `
Лейла: Алло, Борис! Я вышла из метро. Куда мне идти? | Alo, Boris! Metrodan çıxdım. Hara gedim? | Hello, Boris! I have come out of the metro. Where do I go?
Борис: Перейди улицу и иди до светофора. | Küçəni keç və işıqfora qədər get. | Cross the street and walk to the traffic lights.
Лейла: Я уже прошла мимо аптеки. | Artıq aptekin yanından keçdim. | I have already passed the pharmacy.
Борис: Тогда вернись! Наш дом на углу, вход справа. | Onda qayıt! Bizim ev tindədir, giriş sağdadır. | Then come back! Our house is on the corner, the entrance is on the right.
Лейла: Вижу! А Анна уже пришла? | Görürəm! Bəs Anna artıq gəlib? | I see it! Has Anna arrived yet?
Борис: Нет, она уехала с работы поздно и стоит в пробке. | Yox, işdən gec çıxıb, tıxacda qalıb. | No, she left work late and is stuck in traffic.
`,

  listen: `
Прохожий: Извините, как дойти до театра? | Bağışlayın, teatra necə getmək olar? | Excuse me, how do I get to the theatre?
Анна: Перейдите мост, потом идите прямо до угла. | Körpünü keçin, sonra tinə qədər düz gedin. | Cross the bridge, then go straight to the corner.
Прохожий: Это далеко? | Uzaqdır? | Is it far?
Анна: Десять минут пешком. Но вход закрыт, зайдите с улицы Пушкина. | Piyada on dəqiqə. Amma giriş bağlıdır, Puşkin küçəsindən girin. | Ten minutes on foot. But the entrance is closed; go in from Pushkin Street.
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Teatra çatmaq üçün əvvəlcə nə etmək lazımdır? | What must he do first?
+ Körpünü keçmək | Cross the bridge
- Metroya minmək | Take the metro
- Geri qayıtmaq | Turn back
X До театра час пешком. | Teatra piyada bir saatdır. | The theatre is an hour's walk.
`,

  read: `
Сегодня у Олега был трудный день. | Bu gün Oleqin çətin günü idi. | Oleg had a difficult day today.
Он вышел из дома поздно и не взял телефон. | Evdən gec çıxdı və telefonunu götürmədi. | He left home late and did not take his phone.
Автобус уже уехал, и Олег пошёл пешком. | Avtobus artıq getmişdi və Oleq piyada getdi. | The bus had already gone, and Oleg set off on foot.
Он перешёл мост, прошёл мимо парка и наконец дошёл до работы. | Körpünü keçdi, parkın yanından ötdü və nəhayət işə çatdı. | He crossed the bridge, passed the park and finally got to work.
Он вошёл и увидел: в комнате никого нет. Была суббота! | İçəri girib gördü ki, otaqda heç kim yoxdur. Şənbə idi! | He went in and saw that the room was empty. It was Saturday!
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Олег шёл пешком. | Oleq piyada getdi. | Oleg went on foot.
X Олег взял телефон. | Oleq telefonu götürdü. | Oleg took his phone.
`,

  speak: `
? Как дойти от вашего дома до магазина? | Evinizdən mağazaya necə getmək olar? | How do you get from your home to the shop?
> Нужно выйти из дома, перейти улицу и дойти до угла. | Evdən çıxmaq, küçəni keçmək və tinə qədər getmək lazımdır. | You leave the house, cross the street and walk to the corner.
? Когда вы обычно уходите на работу? | Adətən işə nə vaxt çıxırsınız? | When do you usually leave for work?
> Обычно я ухожу в восемь. | Adətən səkkizdə çıxıram. | I usually leave at eight.
`,

  note: `
az: Metroda **«Осторожно, двери закрываются!»** ("Ehtiyatlı olun, qapılar bağlanır!") elanını eşidəcəksiniz. Qapıda kiməsə yaxınlaşıb **«Вы выходите?»** (Düşürsünüz?) soruşmaq adi nəzakətdir.
en: In the metro you will hear **«Осторожно, двери закрываются!»** ("Careful, the doors are closing!"). Asking the person by the door **«Вы выходите?»** (Are you getting off?) is normal politeness.
`
});
