addLesson({
  id: 'de-arzt',
  course: 'de',
  level: 'a2',
  order: 12,
  icon: '🩺',
  unit: 'A2 · Şəhərdə | A2 · Around town',
  title: '4. Həkimdə | 4. At the doctor\'s',
  native: 'Was fehlt Ihnen?',
  goal: 'Harada ağrıdığını demək, məsləhət və əmr vermək | Say what hurts, give advice and instructions',

  text: `
az: "Başım ağrıyır" iki cür deyilir: **Mein Kopf tut weh** və ya **Ich habe Kopfschmerzen**. İkincisi hər yerə uyğundur: bədən üzvü + **schmerzen**.
en: "My head hurts" can be said two ways: **Mein Kopf tut weh** or **Ich habe Kopfschmerzen**. The second works for any part of the body: body part + **schmerzen**.
`,

  words: `
der Kopf | baş | head
der Hals | boğaz, boyun | throat, neck
der Bauch | qarın | stomach
der Rücken | kürək | back
das Bein | ayaq (qıç) | leg
der Arm | qol | arm
das Auge | göz | eye
der Zahn | diş | tooth
wehtun | ağrımaq | to hurt
die Schmerzen | ağrı | pain
das Fieber | qızdırma | fever
der Husten | öskürək | cough
die Erkältung | soyuqdəymə | cold
krank | xəstə | ill
gesund | sağlam | healthy
das Medikament | dərman | medicine
der Termin | görüş, qəbul vaxtı | appointment
sollen | gərək, tövsiyə olunur | should, to be supposed to
dürfen | icazəsi olmaq, olar | to be allowed to
rauchen | siqaret çəkmək | to smoke
sich ausruhen | dincəlmək | to rest
seit | -dan bəri | since, for
gute Besserung | tez sağalın | get well soon
`,

  grammar: `
# Əmr: Komm! Kommen Sie! | Commands: Komm! Kommen Sie!
az: du üçün: fel **sonluqsuz**, əvəzliksiz: **Komm!** **Trink!** **Nimm!** (nehmen) **Schlaf!**
Sie üçün: **Kommen Sie!** **Trinken Sie!** Bir neçə dosta: **Kommt!**
en: For du: the verb **without an ending** and without a pronoun: **Komm!** **Trink!** **Nimm!** (nehmen) **Schlaf!**
For Sie: **Kommen Sie!** **Trinken Sie!** To several friends: **Kommt!**
> Trinken Sie viel Wasser! | Çox su için! | Drink a lot of water!
> Bleib im Bett! | Yataqda qal! | Stay in bed!

# sollen və dürfen | sollen and dürfen
az: **sollen**: ich soll, du sollst (kimsə tövsiyə edib). **dürfen**: ich darf, du darfst (icazə var). İkinci fel **sonda** gəlir.
en: **sollen**: ich soll, du sollst (someone advised it). **dürfen**: ich darf, du darfst (it is allowed). The second verb goes to the **end**.
> Ich soll viel schlafen. | Çox yatmalıyam (həkim deyib). | I am supposed to sleep a lot.
> Sie dürfen hier nicht rauchen. | Burada siqaret çəkmək olmaz. | You must not smoke here.
`,

  drill: `
# Düzgün əmr formasını seçin | Choose the right command
? (du) … viel Tee!
+ Trink
- Trinkst
- Trinken
? (Sie) … bitte herein!
+ Kommen Sie
- Komm
- Kommt
# sollen, yoxsa dürfen? | sollen or dürfen?
? Hier … man nicht rauchen.
+ darf
- soll
? Der Arzt sagt, ich … im Bett bleiben.
+ soll
- darf
# Boşluğu doldurun | Fill in the blank
_ Mein Kopf tut {weh}. | Başım ağrıyır. | My head hurts.
_ Ich bin {seit} gestern krank. | Dünəndən xəstəyəm. | I have been ill since yesterday.
# Cümləni yığın | Build the sentence
~ Nehmen Sie dieses Medikament am Abend | Bu dərmanı axşam qəbul edin. | Take this medicine in the evening.
`,

  dialogue: `
Ärztin: Guten Morgen! Was fehlt Ihnen? | Sabahınız xeyir! Nədən şikayətçisiniz? | Good morning! What is the matter?
Emre: Mein Hals tut weh, und ich habe Husten. | Boğazım ağrıyır və öskürürəm. | My throat hurts and I have a cough.
Ärztin: Seit wann sind Sie krank? | Nə vaxtdan xəstəsiniz? | How long have you been ill?
Emre: Seit zwei Tagen. Gestern hatte ich auch Fieber. | İki gündür. Dünən qızdırmam da var idi. | For two days. Yesterday I also had a fever.
Ärztin: Das ist eine Erkältung. Bleiben Sie zu Hause und trinken Sie viel Tee. | Soyuqdəymədir. Evdə qalın və çox çay için. | It is a cold. Stay at home and drink a lot of tea.
Emre: Darf ich Sport machen? | İdmanla məşğul ola bilərəm? | May I do sport?
Ärztin: Nein, Sie sollen sich ausruhen. Gute Besserung! | Xeyr, dincəlməlisiniz. Tez sağalın! | No, you should rest. Get well soon!
`,

  listen: `
Anna: Hallo, Paul! Kommst du heute ins Kino? | Salam, Paul! Bu gün kinoya gəlirsən? | Hi, Paul! Are you coming to the cinema today?
Paul: Nein, ich habe Zahnschmerzen. | Xeyr, dişim ağrıyır. | No, I have toothache.
Anna: Oh! Hast du einen Termin beim Arzt? | Ay! Həkimdə qəbulun var? | Oh! Do you have a doctor's appointment?
Paul: Ja, morgen um neun. | Bəli, sabah doqquzda. | Yes, tomorrow at nine.
Anna: Gute Besserung! | Tez sağal! | Get well soon!
---
# Dinlədiyinizə görə seçin | Choose according to the conversation
? Paulun nəyi ağrıyır? | What hurts Paul?
+ Dişi | His tooth
- Başı | His head
- Kürəyi | His back
X Paul geht heute ins Kino. | Paul bu gün kinoya gedir. | Paul is going to the cinema today.
`,

  read: `
Lieber Herr Weber, ich kann heute nicht zur Schule kommen. | Hörmətli cənab Veber, bu gün məktəbə gələ bilmirəm. | Dear Mr Weber, I cannot come to school today.
Ich bin krank und habe Kopfschmerzen und Fieber. | Xəstəyəm, başım ağrıyır və qızdırmam var. | I am ill and have a headache and a fever.
Ich war schon beim Arzt. Ich soll drei Tage im Bett bleiben. | Artıq həkimdə olmuşam. Üç gün yataqda qalmalıyam. | I have already been to the doctor. I am supposed to stay in bed for three days.
Am Montag bin ich wieder gesund. | Bazar ertəsi yenə sağlam olacağam. | On Monday I will be well again.
Viele Grüße, Aysel | Salamlarla, Aysel | Best wishes, Aysel
---
# Mətnə görə doğru, yoxsa yanlış? | True or false, according to the text?
O Aysel war beim Arzt. | Aysel həkimdə olub. | Aysel has been to the doctor.
X Aysel hat Zahnschmerzen. | Ayselin dişi ağrıyır. | Aysel has toothache.
`,

  speak: `
? Was fehlt dir? | Nə olub sənə? | What is the matter?
> Ich habe Kopfschmerzen. | Başım ağrıyır. | I have a headache.
? Was soll man bei Fieber machen? | Qızdırma olanda nə etmək lazımdır? | What should you do with a fever?
> Man soll viel trinken und schlafen. | Çox içmək və yatmaq lazımdır. | You should drink a lot and sleep.
`,

  note: `
az: Kimsə asqıranda almanlar **Gesundheit!** (sağlamlıq!) deyirlər, cavabı isə **Danke!** olur. Təcili yardım nömrəsi **112**-dir.
en: When someone sneezes Germans say **Gesundheit!** (health!) and the answer is **Danke!** The emergency number is **112**.
`
});
