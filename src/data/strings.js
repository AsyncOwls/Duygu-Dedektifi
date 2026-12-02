export var STRINGS = {

  tutorial: {
    skip:    'Atla',
    next:    'İleri →',
    play:    'Oynayalım 🎮',
    slides: [
      // Karşılama slaytı yok: hemen ardından gelen ana ekran aynı başlığı gösterir.
      {
        visual:  'draw',
        bar:     'var(--emo-purple)',
        tag:     'ADIM 1',
        title:   'Salla',
        titleIos:'Döndür',
        caption: 'Duygu + 3 ipucu kelime gelsin',
      },
      {
        visual:  'play',
        bar:     'var(--emo-green)',
        tag:     'ADIM 2',
        title:   'Oyna',
        caption: 'İpuçlarıyla hikâye kur',
        pills:   ['⏱️ 90 sn', '🙊 duygu söyleme'],
      },
      {
        visual:  'guess',
        bar:     'var(--emo-blue)',
        tag:     'ADIM 3',
        title:   'Tahmin Et',
        caption: null,
        scoring: [
          ['🎯', 'Doğru tahmin',    '+2'],
          ['🎤', 'İyi anlatım',     '+1'],
          ['🌈', '7 rengi tamamla', '+5'],
        ],
      },
    ],
  },

  welcome: {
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
    steps:           ['Salla', 'Oyna', 'Tahmin'],
    stepRotate:      'Döndür',
    newGame:      'Yeni Oyun →',
    continueGame: 'Haydi Oynayalım! →',
  },

  playerSetup: {
    titleLine1:          'Kim',
    titleLine2:          'oynuyor?',
    gameNamePlaceholder: 'Oyun adı (opsiyonel)',
    playerPlaceholder:   'İsim gir...',
    startBtn:            'Oynayalım! →',
    needMoreBtn:         (n) => `${n} oyuncu daha ekle`,
    needMoreGroupBtn:    'Her takıma 2+ kişi ekle',
  },

  scene: {
    ageBadge: { yetiskin:'YETİŞKİN', genc:'GENÇ', cocuk:'ÇOCUK' },
  },

  turn: {
    // Bekleme ekranı: oyuncu adı başlıkta, altında eylem
    shakeHint:    'Telefonu salla, duygu kartın gelsin',
    rotateHint:   'Telefonu döndür, duygu kartın gelsin',
    shakeTap:     'veya desteye dokun',
    finishBtn:    'Tamamla',
    // Kelime kartı: 3 ipucu kelime, Başla ile sayaç
    startBtn:     'Başla →',
    storyTitle:   'Hikâyeni kur',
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
    timerLabel: 'SÜRE',
  },

};
