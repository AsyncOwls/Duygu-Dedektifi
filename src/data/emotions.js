/* Duygu aileleri — 7 aile × 10 duygu ("7 rengi tamamla" bonusu buna bağlı).
   Psikolog revizyonu: yaklaşma duyguları (Aşk, Hayranlık, Arzu, Tutku) öfke
   ailesinden çıkarıldı; değer/tutum/yetenek olan kartlar (Sorumluluk, Adalet,
   Rekabet, Yaratıcılık, İnat, Empati, Bağışlama, Şevk, Gözü Kalmak) yerine
   gerçek duygular kondu; Lacivert "Güç Ailesi" oldu (güçlü/değerli hissetme).
   Gradyanlar beyaz metin kontrastı için koyulaştırıldı. */
export var GROUPS = [
  {
    key: 'red',
    name: 'Kırmızı',
    emoji: '❤️',
    family: 'Öfke Ailesi',
    grad: 'linear-gradient(155deg,#F2495C,#C62835)',
    tint: '#FFF0F2',
    text: 'white',
    emotions: [
      'Kızgınlık', 'Nefret', 'Hınç', 'Sabırsızlık', 'İsyan', 'Kıskançlık', 'Haset', 'Tiksinti', 'Bıkkınlık', 'Küskünlük'
    ]
  },
  {
    key: 'orange',
    name: 'Turuncu',
    emoji: '🧡',
    family: 'Heyecan Ailesi',
    grad: 'linear-gradient(155deg,#FF8A3D,#E05500)',
    tint: '#FFF3E8',
    text: 'white',
    emotions: [
      'Heyecan', 'Coşku', 'Merak', 'Şaşkınlık', 'Heves', 'İlham', 'Büyülenme', 'Tutku', 'Arzu', 'Beklenti'
    ]
  },
  {
    key: 'yellow',
    name: 'Sarı',
    emoji: '💛',
    family: 'Mutluluk Ailesi',
    grad: 'linear-gradient(155deg,#FFD95E,#FFB300)',
    tint: '#FFF9E5',
    text: '#3a2a00',
    emotions: [
      'Mutluluk', 'Sevinç', 'Neşe', 'Umut', 'Gurur', 'Özgürlük', 'Tatmin', 'Keyif', 'Rahatlama', 'Zafer'
    ]
  },
  {
    key: 'green',
    name: 'Yeşil',
    emoji: '💚',
    family: 'Sevgi Ailesi',
    grad: 'linear-gradient(155deg,#2FC46F,#0E8F45)',
    tint: '#E8FBF0',
    text: 'white',
    emotions: [
      'Sevgi', 'Aşk', 'Şefkat', 'Merhamet', 'Güven', 'Şükran', 'Huzur', 'Sakinlik', 'Aidiyet', 'Hayranlık'
    ]
  },
  {
    key: 'blue',
    name: 'Mavi',
    emoji: '💙',
    family: 'Üzüntü Ailesi',
    grad: 'linear-gradient(155deg,#3A9BF0,#0A63B0)',
    tint: '#E8F4FE',
    text: 'white',
    emotions: [
      'Üzüntü', 'Özlem', 'Yalnızlık', 'Pişmanlık', 'Hayal Kırıklığı',
      'Dışlanmışlık', 'Boşluk', 'Tükenmişlik', 'Çaresizlik', 'Melankoli'
    ]
  },
  {
    key: 'navy',
    name: 'Lacivert',
    emoji: '🔷',
    family: 'Güç Ailesi',
    grad: 'linear-gradient(155deg,#4A5BE0,#1A2A9E)',
    tint: '#ECEEFF',
    text: 'white',
    emotions: [
      'Kararlılık', 'Cesaret', 'Özgüven', 'Onur', 'Sadakat', 'Hırs', 'Kibir', 'Yetkinlik', 'Haklılık', 'Değerlilik'
    ]
  },
  {
    key: 'purple',
    name: 'Mor',
    emoji: '💜',
    family: 'Korku Ailesi',
    grad: 'linear-gradient(155deg,#B05CF0,#7A1FD0)',
    tint: '#F5EBFE',
    text: 'white',
    emotions: [
      'Korku', 'Kaygı', 'Utanç', 'Suçluluk', 'Kafa Karışıklığı', 'Güvensizlik', 'Yetersizlik', 'Mahcubiyet', 'Tedirginlik', 'Panik'
    ]
  }
];
