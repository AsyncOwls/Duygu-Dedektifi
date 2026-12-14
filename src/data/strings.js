// Türkçe ilgi eki (Ayşe'nin, Mert'in, Can'ın, Duygu'nun): son ünlüye göre.
function genitive(name) {
  var w = String(name || '').toLocaleLowerCase('tr-TR');
  var v = (w.match(/[aıoueiöü]/g) || ['e']).pop();
  var suf = { a:'ın', 'ı':'ın', o:'un', u:'un', e:'in', i:'in', 'ö':'ün', 'ü':'ün' }[v];
  return (/[aıoueiöü]$/.test(w) ? 'n' : '') + suf;
}

export var STRINGS = {

  tutorial: {
    skip:    'Atla',
    next:    'İleri →',
    play:    'Oynayalım 🎮',
    slides: [
      {
        grad:    'linear-gradient(155deg,#FF6B7A 0%,#FF8C42 50%,#FFC93C 100%)',
        shadow:  'rgba(255,100,60,0.5)',
        tag:     'HOŞ GELDİN',
        title:   'Hangi Duygu?',
        caption: 'İki kişi, aynı olay, gizli duygular.',
        note:    'Oyun bir rol: kimse gerçek hayatını anlatmak zorunda değil. Bir kart iyi gelmezse geçmek her zaman serbest.',
      },
      {
        grad:    'linear-gradient(155deg,#B14AED,#3D5AFE)',
        shadow:  'rgba(100,60,220,0.5)',
        tag:     'ADIM 1',
        title:   'Gizli Kart',
        caption: 'Sahneye iki kişi çıkar. Telefon sırayla geçer; herkes kendi duygusunu gizlice görür.',
      },
      {
        grad:    'linear-gradient(155deg,#2ED573,#1DB954)',
        shadow:  'rgba(30,185,84,0.5)',
        tag:     'ADIM 2',
        title:   'Anlat',
        caption: 'Aynı olayı sen de yaşadın, partnerin de. Sırayla "ben ne yaptım?" diye anlat.',
        pills:   ['⏱️ kişi başı 45 sn', '🙊 duygunun adını söyleme'],
      },
      {
        grad:    'linear-gradient(155deg,#5FB8FF,#0B7ED8)',
        shadow:  'rgba(11,126,216,0.5)',
        tag:     'ADIM 3',
        title:   'Tahmin Et',
        caption: 'İki duygu da sahnedeki renklerden. Aynı mı, farklı mı? Her anlatıcı için tek tahmin.',
        scoring: [
          ['🎯', 'Bir duyguyu bil',   '+2'],
          ['⚖️', 'Aynı/farklıyı bil', '+1'],
          ['🎤', 'Duygun bulunursa',  '+1'],
          ['🌈', '7 rengi tamamla',   '+5'],
        ],
      },
    ],
  },

  welcome: {
    archiveLabel:    'Arşiv',
    archiveTitle:    'Kayıtlı Oyunlar',
    archiveEmpty:    'Henüz kayıtlı oyun yok',
    archiveEmptySub: 'Oyun bitince otomatik kaydedilir',
    archiveSwipeHint:'Silmek için sola kaydır',
    titleLine1:      'Hangi',
    titleLine2:      'Duygu?',
    tagline:         'Anlat. Hissettir. Tahmin et.',
    archiveBtn:      'Kayıtlı Oyunlar',
    settingsBtn:     'Ayarlar',
    emotionListBtn:  'Duygu Havuzu',
    themeLabel:      'Renk:',
    steps:           ['Gör', 'Anlat', 'Tahmin'],
    stepRotate:      'Döndür',
    newGame:      'Yeni Oyun →',
    continueGame: 'Haydi Oynayalım! →',
  },

  playerSetup: {
    titleLine1:          'Kim',
    titleLine2:          'oynuyor?',
    titleLine:           'Kim oynuyor?',
    statusEmpty:         'En az 4 kişiyle oynanır',
    statusNeedMore:      (n) => `${n} kişi daha ekle`,
    statusReady:         (n) => `${n} oyuncu hazır 🎉`,
    gameNamePlaceholder: 'Oyun adı (opsiyonel)',
    playerPlaceholder:   'İsim gir...',
    startBtn:            'Oynayalım! →',
    needMoreBtn:         (n) => `${n} oyuncu daha ekle`,
    needMoreGroupBtn:    'Her takıma 2+ kişi ekle',
  },

  scene: {
    ageAdult: 'YETİŞKİN',
    ageYouth: 'GENÇ',
    ageBadge: { yetiskin:'YETİŞKİN', genc:'GENÇ', cocuk:'ÇOCUK' },
  },

  turn: {
    shakeTitle:   'Telefonu Salla!',
    rotateTitle:  'Telefonu Döndür!',
    shakeSub:     'sahne kartın gelsin',
    // Bekleme ekranı: oyuncu adı başlıkta, altında eylem
    shakeHint:    'Telefonu salla, duygu kartın gelsin',
    rotateHint:   'Telefonu döndür, duygu kartın gelsin',
    shakeTap:     'veya desteye dokun',
    finishBtn:    'Tamamla',
    // Sahne kartı: Başla ile 3-2-1 ve sayaç
    startBtn:     'Başla →',
    possibleColors: 'Bu sahnede çıkabilecek renkler',
  },

  // İkili Sahne modu
  duet: {
    tapToSee:     'Dokun, kartını gör',
    handA:        'Telefonu al, kimse görmesin',
    handB:        'Sıra sende, kimse görmesin',
    secretLabel:  'Gizli duygun',
    secretHint:   'Kimseye gösterme',
    passTo:       (name) => `Gördüm · ${name} alsın →`,
    showScene:    'Gördüm · Sahneyi aç →',
    sceneLabel:   'Ortak sahne',
    order:        'Bu olayı sen de yaşadın, partnerin de',
    possibleColors: 'İki duygu da bu ailelerden',
    toGuesses:    'Tahminlere geç →',
    // Psikolog: anlatıcıya iskele + rol çerçevesi + geçme hakkı
    tellPrompt:   'Bedenin ne yaptı? Aklından ne geçti? Ne yaptın?',
    rule:         'Duygunun adını ya da eş anlamını söyleme.',
    roleHint:     'Bu bir rol: gerçek hayatından anlatmak zorunda değilsin.',
    passHint:     'Bu kart iyi gelmiyorsa değiştir, sebep söylemen gerekmez.',
    skipScene:    'Bu sahneyi geç',
    guessRule:    'Herkes her anlatıcı için tek duygu söyler.',
    reflectDiff:  'Aynı olay, iki farklı duygu. Sen olayın hangi yanına baktın?',
    reflectSame:  'Aynı duygu, farklı davranış. Sen neyi farklı yaptın?',
    colFor:       (name) => name + "'" + genitive(name),
    colSame:      'Aynı mı?',
    colOne:       'Duygu',
    // Geri tuşu onayı
    leaveTitle:   'Turdan çıkılsın mı?',
    leaveSub:     'Bu turun kartları iptal olur, skorlar korunur.',
    leaveStay:    'Tura devam',
    leaveRestart: 'Turu baştan başlat',
    leaveHome:    'Ana menüye dön',
    nextTeller:   'Sıradaki →',
    tellingNow:   'anlatıyor',
    nextTellerFull: (name) => `Sıra ${name}'de →`,
    sameBadge:    '= Aynı duygu',
    diffBadge:    '≠ Farklı duygular',
    whoKnew:      'Kim neyi bildi? İşaretle',
    legend:       'Duyguyu bildi +2 · Aynı/farklıyı bildi +1',
  },

  roundResult: {
    header:   'Tur bitti · Kim',
    headerHL: 'buldu?',
    telling:  'anlatıyordu',
    nobody:   'Kimse bilemedi',
    retry:    'Yeniden',
    confirm:  'Onayla →',
    noteTitle: 'Dedektif notu',
  },

  scoreboard: {
    label:    'Skor',
    progress: (a, b) => `${a}/${b}`,
    title:    'Sıralama',
    rounds:   'tur',
    rankUp:   (n) => `↑ ${n} sıra`,
    rankDown: (n) => `↓ ${n} sıra`,
    continueBtn: 'Devam →',
    nextBtn:     (name) => `Sıradaki: ${name} →`,
  },

  emotionList: {
    title:       'Duygu Havuzu',
    subtitle:    '70 duygu · 7 renk ailesi',
    groupSuffix: 'Duygular',
  },

  settings: {
    title:      'Ayarlar',
    modGroup:   'Grup',
    modSolo:    'Bireysel',
    soundLabel: 'Ses',
    vibLabel:   'Titreşim',
    // Karma mod: yalnız yetişkin ve genç
    ageOptions: [ { value:'yetiskin', label:'Yetişkin' }, { value:'genc', label:'Genç' } ],
    timerLabel: 'SÜRE (kişi başı)',
  },

};
