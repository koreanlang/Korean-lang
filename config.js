/* ============================================================
   DİLCATE — ƏSAS AYARLAR
   Saytın adını, linkləri, dilləri və girişləri buradan dəyişin.
   ============================================================ */
window.DILCATE_CONFIG = {
  title: 'dilcate',
  year: '2026',
  copyright: '© 2026 mehfam',
  policy: '2026-12-28',   // Gizlilik müqaviləsinin tarixi. Dəyişsəniz, hamıdan yenidən razılıq istənəcək
  instagram: 'https://instagram.com/dilcate.az/',

  /* İnterfeys dilləri. SIRA VACİBDİR: dərs fayllarında tərcümələr də bu sıradadır.
     Yeni dil: 1) i18n/en.js faylını kopyalayın (məs. i18n/tr.js), 2) bura { id:'tr', name:'Türkçe' } əlavə edin. */
  languages: [
    { id: 'az', name: 'Azərbaycanca' },
    { id: 'en', name: 'English' },
    { id: 'ru', name: 'Русский' }
  ],

  /* Öyrədilən dillər. Yeni kurs: bura əlavə edin, dərs faylında  course: 'fr'  yazın.
     tts — səsləndirmə dilinin kodu. levels — səviyyələr: dərs faylında  level: 'middle'  yazılmasa, dərs birinci səviyyəyə düşür. */
  courses: [
    { id: 'ko', icon: '🍜', name: { az: 'Koreya dili', en: 'Korean', ru: 'Корейский язык' }, native: '한국어', tts: 'ko-KR', hello: '안녕하세요', welcome: '천만에요',
      labels: { lessons: '수업', topics: '주제', dict: '단어장', test: '시험', stories: '이야기' },
      levels: [{ id: 'basic', name: 'Başlanğıc | Beginner | Начальный', native: '초급' }, { id: 'middle', name: 'Orta | Intermediate | Средний', native: '중급' }, { id: 'high', name: 'Yüksək | Advanced | Высокий', native: '고급' }] },
    { id: 'fr', icon: '🥐', name: { az: 'Fransız dili', en: 'French', ru: 'Французский язык' }, native: 'Français', tts: 'fr-FR', hello: 'Bonjour !', welcome: 'De rien !',
      say: { az: 'fransız', en: 'French', ru: 'французск' },   // yazılarda "koreya" sözünün yerinə
      labels: { lessons: 'Leçons', topics: 'Thèmes', dict: 'Vocabulaire', test: 'Examen', stories: 'Histoires' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' }, { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' }, { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' }, { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'ja', icon: '🍣', name: { az: 'Yapon dili', en: 'Japanese', ru: 'Японский язык' }, native: '日本語', tts: 'ja-JP', hello: 'こんにちは', welcome: 'どういたしまして',
      say: { az: 'yapon', en: 'Japanese', ru: 'японск' },
      labels: { lessons: '授業', topics: 'テーマ', dict: '単語帳', test: 'テスト', stories: '物語' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc (N5) | A1 · Beginner (N5) | A1 · Начальный (N5)' }, { id: 'a2', name: 'A2 · Əsas (N4) | A2 · Elementary (N4) | A2 · Базовый (N4)' }, { id: 'b1', name: 'B1 · Orta (N3) | B1 · Intermediate (N3) | B1 · Средний (N3)' }, { id: 'b2', name: 'B2 · Yüksək (N2) | B2 · Upper intermediate (N2) | B2 · Выше среднего (N2)' }] },
    { id: 'ru', icon: '🪆', name: { az: 'Rus dili', en: 'Russian', ru: 'Русский язык' }, native: 'Русский', tts: 'ru-RU', hello: 'Здравствуйте!', welcome: 'Пожалуйста!',
      say: { az: 'rus', en: 'Russian', ru: 'русск' },
      labels: { lessons: 'Уроки', topics: 'Темы', dict: 'Словарь', test: 'Тест', stories: 'Рассказы' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' },
        { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' },
        { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'es', icon: '💃', name: { az: 'İspan dili', en: 'Spanish', ru: 'Испанский язык' }, native: 'Español', tts: 'es-ES', hello: '¡Hola!', welcome: '¡De nada!',
      say: { az: 'ispan', en: 'Spanish', ru: 'испанск' },
      labels: { lessons: 'Lecciones', topics: 'Temas', dict: 'Vocabulario', test: 'Examen', stories: 'Historias' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' },
        { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' },
        { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'de', icon: '🥨', name: { az: 'Alman dili', en: 'German', ru: 'Немецкий язык' }, native: 'Deutsch', tts: 'de-DE', hello: 'Hallo!', welcome: 'Bitte!',
      say: { az: 'alman', en: 'German', ru: 'немецк' },
      labels: { lessons: 'Lektionen', topics: 'Themen', dict: 'Wortschatz', test: 'Prüfung', stories: 'Geschichten' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' },
        { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' },
        { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'ar', icon: '🕌', name: { az: 'Ərəb dili', en: 'Arabic', ru: 'Арабский язык' }, native: 'العربية', tts: 'ar-SA', hello: 'مرحبا!', welcome: 'أهلا!',
      say: { az: 'ərəb', en: 'Arabic', ru: 'арабск' },
      labels: { lessons: 'الدروس', topics: 'المواضيع', dict: 'القاموس', test: 'الاختبار', stories: 'القصص' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' },
        { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' },
        { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'fa', icon: '🌹', name: { az: 'Fars dili', en: 'Persian', ru: 'Персидский язык' }, native: 'فارسی', tts: 'fa-IR', hello: 'سلام!', welcome: 'خوش آمدید!',
      say: { az: 'fars', en: 'Persian', ru: 'персидск' },
      labels: { lessons: 'درس‌ها', topics: 'موضوع‌ها', dict: 'واژه‌نامه', test: 'آزمون', stories: 'داستان‌ها' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' },
        { id: 'b1', name: 'B1 · Orta | B1 · Intermediate | B1 · Средний' },
        { id: 'b2', name: 'B2 · Yüksək | B2 · Upper intermediate | B2 · Выше среднего' }] },
    { id: 'he', icon: '🕊️', name: { az: 'İvrit', en: 'Hebrew', ru: 'Иврит' }, native: 'עברית', tts: 'he-IL', hello: 'שלום!', welcome: 'ברוכים הבאים!',
      say: { az: 'ivrit', en: 'Hebrew', ru: 'ивритск' },
      labels: { lessons: 'שיעורים', topics: 'נושאים', dict: 'מילון', test: 'מבחן', stories: 'סיפורים' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' }] },
    { id: 'zh', icon: '🐼', name: { az: 'Çin dili', en: 'Chinese', ru: 'Китайский язык' }, native: '中文', tts: 'zh-CN', hello: '你好！', welcome: '欢迎！',
      say: { az: 'çin', en: 'Chinese', ru: 'китайск' },
      labels: { lessons: '课程', topics: '话题', dict: '词典', test: '考试', stories: '故事' },
      levels: [{ id: 'a1', name: 'A1 · Başlanğıc | A1 · Beginner | A1 · Начальный' },
        { id: 'a2', name: 'A2 · Əsas | A2 · Elementary | A2 · Базовый' }] }
  ],

  /* Hansı giriş düymələri görünsün. Facebook və GitHub əvvəlcə Firebase-də açılmalıdır (OXU-MENI.md, 3-cü addım). */
  logins: { google: true, facebook: true, github: true, email: true },

  /* Firebase layihəniz (köhnə saytınızdakı ilə eynidir). */
  firebase: {
    apiKey: 'AIzaSyB9MDyfWS9c6G9kdVLvgSmp-zMwSxQdafk',
    authDomain: 'dilcate-57cda.firebaseapp.com',
    projectId: 'dilcate-57cda',
    storageBucket: 'dilcate-57cda.firebasestorage.app',
    messagingSenderId: '999069826800',
    appId: '1:999069826800:web:ca82b4fae58fe2c1e70c35'
  },

  /* AI müəllim. enabled:false olanda müəllim dərslərdən cavab verir (offline, pulsuz).
     Açmaq üçün OXU-MENI.md, 5-ci addım. */
  ai: {
    enabled: false,
    model: 'gemini-3.7-flash',
    appCheckKey: ''          // reCAPTCHA Enterprise sayt açarı
  },

  /* Zənglər. STUN pulsuzdur; bəzi mobil şəbəkələrdə zəng bağlanmırsa, TURN server əlavə edin. */
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }
    // { urls: 'turn:SERVER:3478', username: '...', credential: '...' }
  ]
};
