/* ============================================================
   DİLCATE — ƏSAS AYARLAR
   Saytın adını, linkləri, dilləri və girişləri buradan dəyişin.
   ============================================================ */
window.DILCATE_CONFIG = {
  title: 'dilcate',
  creator: 'koreanlang',
  year: '2026',
  copyright: '© 2026 traccoon',
  instagram: 'https://instagram.com/koreanlang',

  /* İnterfeys dilləri. SIRA VACİBDİR: dərs fayllarında tərcümələr də bu sıradadır.
     Yeni dil: 1) i18n/en.js faylını kopyalayın (məs. i18n/ru.js), 2) bura { id:'ru', name:'Русский' } əlavə edin. */
  languages: [
    { id: 'az', name: 'Azərbaycanca' },
    { id: 'en', name: 'English' }
  ],

  /* Öyrədilən dillər. Yeni kurs (məs. yapon): bura əlavə edin, dərs faylında  course: 'ja'  yazın.
     tts — səsləndirmə dilinin kodu. */
  courses: [
    { id: 'ko', name: { az: 'Koreya dili', en: 'Korean' }, native: '한국어', tts: 'ko-KR' }
    // { id: 'ja', name: { az: 'Yapon dili', en: 'Japanese' }, native: '日本語', tts: 'ja-JP' }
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
