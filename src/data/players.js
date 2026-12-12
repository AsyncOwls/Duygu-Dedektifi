export var MAX_PLAYERS = 40;
// En az oyuncu: İkili Sahne'de 2 kişi sahnede, en az 2 kişi tahmin eder.
export var MIN_PLAYERS = 4;

// Yaş kategorileri — kart setleri (emotionCards.js) bu anahtarlarla seçilir.
export var AGES = ['cocuk', 'genc', 'yetiskin'];
// Karma modda oyuncu başına seçilebilen kategoriler (çocuk içeriği karışmaz).
export var MIXED_AGES = ['yetiskin', 'genc'];

// ageMode (yaş seçim ekranı) → sabit kategori; 'mixed' ise oyuncu başına seçilir.
export var AGE_BY_MODE = { child: 'cocuk', youth: 'genc', adult: 'yetiskin' };

// Oyuncunun yaş kategorisi (eski kayıtlar: isYouth boolean).
export function playerAge(p) {
  if (p && AGES.indexOf(p.age) !== -1) return p.age;
  return p && p.isYouth ? 'genc' : 'yetiskin';
}

// iOS tespiti (sallama yerine "döndür", titreşim/izin farkları için). Tüm ekranlar kullanır.
export var IS_IOS = typeof navigator !== 'undefined' && (
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
);

export var PLAYER_ANIMALS = [
  '🦊','🐸','🐯','🐧','🦄','🐙','🦁','🐺',
  '🐰','🐼','🐨','🐮','🐷','🐵','🐔','🦆',
  '🦅','🦉','🦇','🐝','🦋','🐬','🐳','🐠',
  '🐢','🐍','🦎','🦖','🦕','🦑','🦀','🐡',
  '🦓','🦒','🐘','🦏','🐪','🦘','🦔','🦦',
];

// Oyuncu renkleri (ilk versiyon tasarımı: avatar ve başlık gradyanları)
export var PLAYER_GRADS = [
  'linear-gradient(135deg,#FF6B7A,#E63946)',
  'linear-gradient(135deg,#FF8C42,#FF6B00)',
  'linear-gradient(135deg,#F4A400,#D98200)',
  'linear-gradient(135deg,#2ED573,#1DB954)',
  'linear-gradient(135deg,#2E9CFF,#0072F5)',
  'linear-gradient(135deg,#B14AED,#7B2FBE)',
  'linear-gradient(135deg,#FF4757,#B14AED)',
  'linear-gradient(135deg,#3D5AFE,#2E9CFF)',
  'linear-gradient(135deg,#00C2A8,#0091AD)',
  'linear-gradient(135deg,#F857A6,#FF5858)',
  'linear-gradient(135deg,#7B4DFF,#B14AED)',
  'linear-gradient(135deg,#14A88C,#1DB954)',
  'linear-gradient(135deg,#FFA62E,#FF6B7A)',
  'linear-gradient(135deg,#5C6BC0,#3D5AFE)',
  'linear-gradient(135deg,#FF7AC3,#B14AED)',
  'linear-gradient(135deg,#1E8FC0,#14A88C)',
  'linear-gradient(135deg,#FF8C42,#FFC93C)',
  'linear-gradient(135deg,#6A82FB,#FC5C7D)',
  'linear-gradient(135deg,#11998E,#1DB954)',
  'linear-gradient(135deg,#E84393,#6C5CE7)',
];
