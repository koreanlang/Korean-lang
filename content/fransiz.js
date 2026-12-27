/* Fransız dili üçün əlavə məlumat.
   D.extra.fr — mətnlərdə toxunanda mənası çıxan sözlər (öyrənilən söz sayılmır): söz | azərbaycanca | ingiliscə
   setForms — qaydasız formalar:  lüğətdəki söz: formaları */
D.extra = D.extra || {};
D.extra.fr = `
je | mən | I
j' | mən | I
tu | sən | you
il | o (kişi) | he, it
elle | o (qadın) | she, it
on | biz, adamlar | we, one
nous | biz | we, us
vous | siz | you
ils | onlar | they
elles | onlar (qadınlar) | they (feminine)
moi | mən, məni | me
toi | sən, səni | you
le | müəyyən artikl (kişi cinsi) | the (masculine)
la | müəyyən artikl (qadın cinsi) | the (feminine)
les | müəyyən artikl (cəm) | the (plural)
un | bir (kişi cinsi) | a, one (masculine)
une | bir (qadın cinsi) | a, one (feminine)
des | bir neçə | some
du | bir az; -ın | some; of the
de | -ın, -dan | of, from
d' | -ın, -dan | of, from
au | -da, -a | at the, to the
en | -da (ölkə) | in
mon | mənim | my
ma | mənim (qadın cinsi) | my (feminine)
mes | mənim (cəm) | my (plural)
ton | sənin | your
ta | sənin (qadın cinsi) | your (feminine)
tes | sənin (cəm) | your (plural)
son | onun | his, her
sa | onun (qadın cinsi) | his, her (feminine)
ses | onun (cəm) | his, her (plural)
c'est | bu, …-dır | it is
ce | bu | this
ça | bu | this, that
voici | budur | here is
voilà | budur, buyurun | here you are
ne | inkarın birinci hissəsi | first part of "not"
n' | inkarın birinci hissəsi | first part of "not"
pas | inkarın ikinci hissəsi | second part of "not"
est-ce que | sual bildirir | marks a question
est-ce | sual bildirir | marks a question
qu'est-ce que | nə | what
que | nə; ki | what; that
quel | hansı | which
âge | yaş | age
comment | necə | how
aller | getmək; (hal) olmaq | to go; to be (health)
boire | içmək | to drink
vouloir | istəmək | to want
faire | etmək | to do, to make
coûter | qiyməti olmaq | to cost
il y a | var | there is
y | orada | there
pour | üçün | for
ou | və ya | or
alors | onda | then, so
sûr | əmin | sure
bien sûr | əlbəttə | of course
non merci | yox, sağ olun | no thank you
gentil | mehriban | kind
noir | qara | black
gros | iri | big, fat
matin | səhər | morning
soir | axşam | evening
école | məktəb | school
hôtel | otel | hotel
arabe | ərəb; ərəbcə | Arab; Arabic
anglais | ingilis; ingiliscə | English
espagnol | ispan; ispanca | Spanish
coréen | koreyalı; koreyaca | Korean
rock | rok | rock music
jazz | caz | jazz
orange | portağal | orange
cinquante | əlli | fifty
treize | on üç | thirteen
quatorze | on dörd | fourteen
seize | on altı | sixteen
dix-sept | on yeddi | seventeen
dix-huit | on səkkiz | eighteen
dix-neuf | on doqquz | nineteen
trente | otuz | thirty
mademoiselle | xanım qız | miss
bon | yaxşı, dadlı | good
petit | kiçik | small
grand | böyük | big, tall
chat | pişik | cat
montagne | dağ | mountain
bakou | Bakı | Baku
paris | Paris | Paris
lyon | Lion (şəhər) | Lyon (city)
marseille | Marsel (şəhər) | Marseille (city)
nice | Nitsa (şəhər) | Nice (city)
leyla | Leyla (ad) | Leyla (name)
nina | Nina (ad) | Nina (name)
paul | Pol (ad) | Paul (name)
rachid | Rəşid (ad) | Rachid (name)
samir | Samir (ad) | Samir (name)
sevda | Sevda (ad) | Sevda (name)
elçin | Elçin (ad) | Elchin (name)
marc | Mark (ad) | Marc (name)
anne | Anna (ad) | Anne (name)
julie | Jüli (ad) | Julie (name)
emma | Emma (ad) | Emma (name)
martin | Marten (soyad) | Martin (surname)
morel | Morel (soyad) | Morel (surname)
bientôt | tezliklə | soon
revoir | yenidən görmək | to see again
journée | gün | day
crème | qaymaq, krem | cream
appétit | iştaha | appetite
jus | şirə | juice
te | səni, sənə | you
donner | vermək | to give
jour | gün | day
parc | park | park
soleil | günəş | sun
s'il te plaît | zəhmət olmasa (dosta) | please (to a friend)
`;
D.french.setForms(`
être: suis es est sommes êtes sont
avoir: ai as a avons avez ont
aller: vais vas va allons allez vont allez-vous
s'appeler: appelle appelles appelez appellent m'appelle t'appelles s'appelle appelez-vous
prendre: prends prend prenons prenez prennent
boire: bois boit buvons buvez boivent
vouloir: veux veut voulons voulez veulent
faire: fais fait faisons faites font
préférer: préfère préfères préférons préférez préfèrent
manger: mangeons
voyager: voyageons
je voudrais: voudrais voudrait
s'il vous plaît: plaît
il y a: n'y
français: françaises
gentil: gentille gentils
âge: d'âge
`);

addStories([
  {
    id: 'fr-chat-paul', course: 'fr', level: 'A1',
    title: 'Polun pişiyi | Paul\'s cat',
    text: `
Paul a un chat. Le chat s'appelle Mimi. | Polun pişiyi var. Pişiyin adı Mimidir. | Paul has a cat. The cat is called Mimi.
Mimi est petite et noire. | Mimi balaca və qaradır. | Mimi is small and black.
Le matin, Paul mange du pain avec du beurre. | Səhər Pol kərə yağı ilə çörək yeyir. | In the morning Paul eats bread with butter.
Mimi regarde Paul. Elle aussi, elle aime le beurre ! | Mimi Pola baxır. O da yağı sevir! | Mimi looks at Paul. She likes butter too!
Paul écoute la musique. Où est le beurre ? | Pol musiqi dinləyir. Bəs yağ hanı? | Paul is listening to music. Where is the butter?
Il n'y a pas de beurre sur la table. | Masanın üstündə yağ yoxdur. | There is no butter on the table.
Mimi est très contente. | Mimi çox məmnundur. | Mimi is very happy.
`,
    words: `
mimi | Mimi (ad) | Mimi (name)
sur | üstündə | on
une table | masa | a table
content | məmnun | happy, pleased
`
  },
  {
    id: 'fr-dimanche', course: 'fr', level: 'A1',
    title: 'Lionda bazar günü | A Sunday in Lyon',
    text: `
C'est dimanche. Leyla est à Lyon avec Rachid. | Bazar günüdür. Leyla Rəşidlə Liondadır. | It is Sunday. Leyla is in Lyon with Rachid.
Ils regardent la rivière. L'eau est bleue. | Onlar çaya baxırlar. Su mavidir. | They look at the river. The water is blue.
Rachid aime beaucoup cette ville. | Rəşid bu şəhəri çox xoşlayır. | Rachid likes this city a lot.
Leyla voudrait un café et un gâteau. | Leyla qəhvə və tort istəyir. | Leyla would like a coffee and a cake.
Au café, il y a une petite fille avec un grand chien. | Kafedə yekə iti olan balaca bir qız var. | In the café there is a little girl with a big dog.
Bonjour ! Comment il s'appelle, ton chien ? | Salam! Sənin itinin adı nədir? | Hello! What is your dog called?
Il s'appelle Café ! | Onun adı Kafedir! | He is called Café!
`,
    words: `
dimanche | bazar günü | Sunday
une rivière | çay (axar su) | a river
cette | bu (qadın cinsi) | this (feminine)
bleu | mavi | blue
`
  }
]);
