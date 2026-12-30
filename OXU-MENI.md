# dilcate — qurmaq və idarə etmək

Zip-ə sağ düymə ilə basıb **Extract All** seçin, sonra yeni qovluqdakı `index.html`-i açın. (Zip-in içindən açsanız, boş səhifə görünəcək.) Dərslər, yazı, sözlər və müəllim qız dərhal işləyir.
Giriş, dostlar, zənglər və admin paneli üçün aşağıdakı addımları bir dəfə edin.

## 1. Saytı yayınlayın
**Yol A: GitHub Pages.** github.com → reponuz → **Add file → Upload files** → bu qovluğun içindəki hər şeyi sürükləyin → **Commit changes**. Sonra **Settings → Pages → Deploy from a branch → main / (root) → Save**.

**Yol B: Firebase Hosting** (ünvan: `dilcate.web.app`). Artıq qurulub: `main` budağında hər dəyişiklik GitHub → Actions → "dilcate.web.app" ilə özü yüklənir. Quraşdırma: `.github/firebase-qur.sh`, ayarlar: `firebase.json`. `firestore.rules` faylı bununla yüklənmir, onu Firebase Console-da əl ilə dəyişin.

## 2. Admin olun (vacibdir)
1. `firestore.rules` faylını açın, `SIZIN-EMAIL@gmail.com` yerinə öz e-poçtunuzu **kiçik hərflərlə** yazın.
2. [Firebase Console](https://console.firebase.google.com) → layihəniz → **Firestore Database → Rules**: faylın bütün mətnini ora yapışdırın, **Publish** basın.
3. Saytda həmin e-poçtla (Google ilə) daxil olun: hesabınız özü admin olur, kabinetdə **Admin paneli** düyməsi çıxır (birbaşa ünvan: `admin.html`).

**Səhifələr**
| Səhifə | Kim üçün | Linki harada görünür |
|---|---|---|
| `index.html` | hamı | – |
| `tms.html` (TMS) | tələbələr | kabinet ikonuna (👤) basanda |
| `admin.html` (Admin) | yalnız siz | kabinetdəki "Admin paneli" düyməsi |
| `pms.html` (PMS) | yalnız müəllimlər | kabinet ikonuna (👤) basanda |

**Səlahiyyət:** admin yalnız `firestore.rules`-dakı e-poçtdur. Hekayələr, personal, mesajlar, dizayn, rollar və bütün tələbələr yalnız admindədir. Müəllim yalnız dərsləri, öz tələbələrini, öz siniflərini və qrupları görür. Bunu Firebase qaydaları qoruyur, yəni ünvanı bilən kənar adam da içəri girə bilmir.

Müəllim əlavə etmək: müəllim `pms.html`-də hesab açır → siz **Admin paneli → Tələbələr** bölməsində "Müəllim et" basırsınız.

## 3. Giriş üsulları
Firebase Console → **Authentication → Sign-in method**:

| Üsul | Nə etməli |
|---|---|
| Google (Gmail) | Enable basın |
| E-poçt və şifrə | Enable basın |
| GitHub | github.com → Settings → Developer settings → OAuth Apps → yeni tətbiq. Firebase-in verdiyi callback ünvanını ora, Client ID və Secret-i Firebase-ə yazın |
| Facebook | developers.facebook.com → yeni tətbiq → Facebook Login. App ID və Secret-i Firebase-ə, Firebase-in OAuth redirect ünvanını Facebook-a yazın |

**Authentication → Settings → Authorized domains** siyahısına saytınızın ünvanını əlavə edin (`dilcate.web.app`, `koreanlang.github.io`).
Hazır olmayan üsulu `config.js` → `logins` hissəsində `false` edin, düyməsi gizlənəcək.

## 4. Dərs əlavə etmək
**Asan yol:** PMS → Dərslər → **Yeni dərs**. Sözləri belə yazın: `날씨 | hava | weather`. "Dərc et" basan kimi hamıda görünür.

**Müəllimlər** də dərs əlavə edə və istənilən dərsdə düzəliş edə bilir. Hər düzəlişdən əvvəlki variant tarixçədə qalır, bir düyməyə basıb geri qaytarmaq olur. İstəsəniz, Admin paneli → Dərslər-dəki işarəni götürün: onda müəllimin dərsi əvvəl sizin təsdiqinizə gələcək.

**Fayl ilə:** hər dərs `lessons/` qovluğunda ayrıca fayldır.
1. `lessons/_SABLON.js` faylını kopyalayın, məs. `17-hava.js`
2. İçini doldurun
3. Adını `lessons/index.js` siyahısına yazın: `'17-hava',`

Bir faylda səhv olsa, yalnız o dərs açılmır, sayt işləyir. Səhvin adı Profil səhifəsində görünür.
Latın oxunuşu, xətt ardıcıllığı və söz məşqləri özü yaranır.

## Tələbə və personal sistemi
- **Tələbələr** (admin: hamısı, müəllim: öz sinfi): şəxsi məlumat, dərs nəticələri, qiymət, davamiyyət, müəllim qeydi. Siyahı Excel üçün yüklənir.
- **Siniflər:** "Davamiyyət" və "Qiymət yaz" düymələri. Tələbə öz jurnalını Profil səhifəsində görür.
- **Personal** (yalnız admin): vəzifə, telefon, iş qrafiki, işə başlama tarixi, rol.
- Tələbələr yetkinlik yaşına çatmayıbsa, telefon və doğum tarixini yazmaq üçün valideynin razılığını alın.

## 5. AI müəllim (istəyə bağlı)
Hazırda müəllim qız dərslərdən cavab verir: pulsuz və offline. Sərbəst danışan AI üçün:
1. Firebase Console → **AI Logic** → Get started → **Gemini Developer API**
2. Firebase Console → **App Check** → saytı reCAPTCHA Enterprise ilə qeydiyyata alın
3. `config.js` → `ai`: `enabled: true`, `appCheckKey: 'açarınız'`

**Diqqət:** Google-un şərtlərinə görə Gemini API 18 yaşdan kiçiklərə yönəlmiş və ya onların istifadə edə biləcəyi saytlarda işlədilə bilməz. Şagirdləriniz arasında yetkinlik yaşına çatmayanlar varsa, bunu açmayın.

## 6. Dil əlavə etmək
- **Saytın dili:** hazırda Azərbaycan, ingilis və rus dilləri var. Dərslərdə tərcümə sırası: `안녕 | salam | hi | привет`, izah mətnlərində isə `az:`, `en:`, `ru:`. Rusca tərcüməsi olmayan yerdə azərbaycanca mətn görünür.
- **Yeni sayt dili** (məs. türk): `i18n/en.js` faylını `tr.js` adı ilə kopyalayıb tərcümə edin, `config.js` → `languages` siyahısının sonuna əlavə edin.
- **Öyrədilən dil** və **səviyyələr**: `config.js` → `courses`. Dərs faylında `course: 'fr'` və `level: 'a2'` yazın; yazılmasa, dərs koreya dilinin birinci səviyyəsinə düşür. Fransızca oxunuş: `js/french.js`, əlavə sözlər: `content/fransiz.js`.
- **Yapon dili:** səviyyələr `a1`–`b2`. Cümlədə sözlərin arasına boşluq qoyun: `私は 学生です。` Kancili yeni sözün oxunuşunu kvadrat mötərizədə yazın: `学生 [がくせい] | tələbə | student`. Mətnə toxunanda çıxan əlavə sözlər və kancilərin oxunuşu: `content/yapon.js`. Xətt ardıcıllığı (`content/yapon-xett.js`) KanjiVG layihəsindəndir (© Ulrich Apel, CC BY-SA 3.0).
- **İspan və alman dilləri:** A1, A2, B1 və B2 səviyyələri var. Oxunuş qaydaları və xüsusi hərflər: `js/latin.js`. Mətnlərdə toxunanda çıxan əlavə sözlər, qaydasız formalar və oxunuşlar: `content/ispan.js`, `content/alman.js`.
- **Ərəb, fars, ivrit və çin dilləri:** ərəb və fars dilləri A1–B2, ivrit və çin A1 və A2. Fars felinin şəxs formalarını və ها، ـم، ـت kimi sonluqları da proqram özü oxuyur (fellərin kökləri `content/fars.js` faylındakı `verbs` siyahısındadır). Ərəb sözünə yapışan hissələrin (و، ال، ل، ب، ـي، ـها…) oxunuşunu proqram özü düzəldir, onları lüğətə yazmaq lazım deyil. Bu dillərdə yazıdan oxunuş çıxmır, ona görə dərsdə və hekayədə işlənən **hər söz** lüğətdə olmalıdır: `content/ereb.js`, `content/fars.js`, `content/ivrit.js`, `content/cin.js` (sətir: `söz oxunuş | azərbaycanca | ingiliscə`). Çin cümlələrində sözlərin arasına boşluq qoyun. Kod: `js/serq.js`.
- **Rus dili:** A1, A2, B1 və B2 səviyyələri var. Oxunuş qaydaları və klaviatura: `js/russian.js`. Yeni dərsin sözlərinin vurğusunu (`водА`), qaydasız formalarını və mətnlərdə toxunanda çıxan sözləri `content/rus.js` faylına yazın. 

## 7. Tez-tez lazım olanlar
- **Rəfdəki kartın emojisi:** dərsdə `icon: '🌸'`, paneldə "Kartın emojisi".
- **Söz toplamaq:** hekayədə, dialoqda və qrammatika nümunəsində sözə toxunub "Lüğətə əlavə et" basılır. Sözlər Lüğət → "Öz sözlərim" mövzusuna düşür.
- **Yazı dəftəri (ərəb, fars, ivrit):** hərflərin xətləri, adları və səsi `js/elifba.js` faylındadır.
- **Səslər:** `ses/` qovluğu, dərs və hekayələrin hazır səs yazılarıdır. PMS-də dərc etdiyiniz yeni dərs və hekayələri GitHub hər 3 saatdan bir özü səsləndirir (Actions → "Yeni sözləri səsləndir"). O vaxta qədər cihazın öz səsi oxuyur. Səslər: Supertonic 2 və 3 (OpenRAIL-M; koreya, fransız, yapon, rus, ispan, alman), Kokoro (Apache 2.0; çin), Piper (ərəb, fars, ivrit; oxunuş `content/` lüğətlərindən götürülür: `.github/seslendirme/oxunus.py`).
- **Lüğətin mövzuları:** `content/topics.js`. **Hərflərin izahı:** `content/letters.js`.
- **Rəng, loqo, ad:** Admin paneli → Dizayn.
- **Köhnə saytın dərsləri:** Admin paneli → Köhnə sayt → "Axtar və köçür".
- **Loqo və ya şrift faylını dəyişdiniz, amma köhnəsi görünür:** `sw.js` içində `VERSION` rəqəmini artırın.
- **Bəzi mobil şəbəkələrdə zəng bağlanmır:** `config.js` → `iceServers` hissəsinə TURN server yazın.
- **Koreya səsi yoxdur:** cihazın ayarlarından koreya dilinin səsini yükləyin, və ya panelin dərs redaktorunda sözləri öz səsinizlə yazın.

## Qovluqlar
`config.js` ayarlar · `lessons/` dərslər · `content/stories.js` hekayələr · `i18n/` sayt dilləri · `js/` proqram · `css/` görünüş · `firestore.rules` təhlükəsizlik

## Mesajlar və tələbə nömrəsi

- **Bizə yazın:** istifadəçi Hanaya "Bizə yaz" deyir və ya saytın altındakı düyməyə basır. Mesaj Admin paneli → **Mesajlar** bölməsinə düşür, cavabı oradan yazırsınız. Bunu yalnız admin görür.
  İşləməsi üçün `firestore.rules` faylındakı `match /support/{uid}` bloku Firebase → Firestore → Rules bölməsində olmalıdır.
- **Tələbə nömrəsi ilə hesab:** e-poçtla girişdən istifadə edir (Firebase → Authentication → Email/Password açıq olmalıdır). Belə hesabın şifrəsi e-poçtla bərpa olunmur.
- **Oxunuş:** avtomatik yaranır, dərsə ayrıca yazmaq lazım deyil. Cümlədə mənası çıxmayan sözü `content/topics.js` faylındakı `D.extraWords` siyahısına əlavə edin.
