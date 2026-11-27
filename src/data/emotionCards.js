/**
 * emotionCards.js — duygu hikâye kartları (üç yaş kategorisi)
 *
 * Mekanik: Oyuncu bir duygu çeker, karttaki 5 öğeden 3'ünü seçer ve bu üçünü
 * birbirine bağlayan ~1 dakikalık bir hikâye kurgular (seçilmeyen 2 öğeyi
 * kullanmak yasak değil). Diğerleri duyguyu tahmin eder. Sahne kartı yoktur.
 *
 * Öğeler tek bir sahnenin parçaları DEĞİLDİR: her biri farklı bir dünyadan,
 * 1-3 kelimelik açık uçlu bir hikâye tohumudur (kişi, nesne, yer, olay, ses…).
 * Aynı 3'lüden birbirinden çok farklı hikâyeler kurulabilir; tek tek nötr
 * öğeler birlikte duyguya hafifçe yaslanır, duyguyu anlatıcının kurgusu taşır.
 *
 * Her duygu:
 *   kartlar   → birden fazla kart; her çekilişte biri rastgele gösterilir.
 *               Her kart 5 bağımsız hikâye tohumu; aynı duygunun kartları
 *               farklı motiflere / dünyalara yaslanır.
 *   not       → psikolog notu; yalnızca cevap açıklandıktan sonra gösterilir
 *   zorluk    → 1 kolay · 2 orta · 3 zor
 *   cocukModu → (yalnız cocuk) false ise bu duygu çocuk modunda çekilmez
 *
 * İçerik scratchpad'deki kart_genc / kart_yetiskin / kart_cocuk taslaklarından
 * birleştirildi; anahtarlar emotions.js'deki duygu adlarıyla birebir aynıdır.
 */

export var CARDS = {

  /* ════════════════════ GENÇ (13-17) ════════════════════ */
  genc: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Zorba", "Duvar", "Çöp kutusu", "Okul bahçesi", "Servis koltuğu"],
        ["Maske", "Çamur", "Kayıtlı ses", "Takım kaptanı", "Aile düğünü"],
        ["Diken", "Ezber", "Yaz okulu", "Zorunlu kurs", "Soğuk patates"],
      ],
      not: "Derin bir incinmenin sinyali; hissetmek normal, nasıl davranacağını sen seçersin.", zorluk: 2,
    },
    "Kızgınlık": {
      kartlar: [
        ["Kardeş", "Kapı", "Şarj kablosu", "Kuyruk", "Düdük"],
        ["Lafın yarısı", "Sessize alma", "Arka sıra", "Toplantı", "Grup ödevi"],
        ["Kum kalesi", "Maket", "Kahve lekesi", "Silinen dosya", "Lego kule"],
      ],
      not: "Sınırının aşıldığını haber verir; seni ve değerlerini korumak için var.", zorluk: 1,
    },
    "Arzu": {
      kartlar: [
        ["Harçlık", "Gece yarısı", "Sıcak ekmek", "Uzak ışıklar", "Fırın önü"],
        ["Çikolata", "Pastane", "Lunapark", "Parfüm", "Kalabalık masa"],
        ["Marina", "Dergi kapağı", "Uçak bileti", "Babanın kartı", "Otel lobisi"],
      ],
      not: "Neyi istediğini gösterir; hedeflerini bulmana yardım eden bir pusula.", zorluk: 3,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Kargo", "Durak", "Asansör", "Yarın", "Pencere önü"],
        ["Trafik", "Mikrodalga", "Dedenin hikâyesi", "Eski laptop", "Banka şubesi"],
        ["Takvim", "Oturma odası", "Fırındaki kek", "Son ders", "Dizi finali"],
      ],
      not: "Bir şeyi çok önemsediğini gösterir; derin bir nefes beklemeyi kolaylaştırır.", zorluk: 2,
    },
    "İnat": {
      kartlar: [
        ["Baba", "Akşam yemeği", "Soğuk çorba", "Duvar saati", "Kapalı kapı"],
        ["Anne", "Atkı", "Şemsiye", "Soğuk kış", "Eşik"],
        ["Bahis", "Yol tarifi", "Navigasyon", "Dede", "Dağ yolu"],
      ],
      not: "Sözünü korumaya çalışırsın; ama bazen esneyebilmek de bir güçtür.", zorluk: 2,
    },
    "İsyan": {
      kartlar: [
        ["Müdür", "Saç kesimi", "Forma", "Sabah töreni", "Makas"],
        ["Eve dönüş saati", "Tişört", "Sokak lambası", "Anahtar", "Mahalle parkı"],
        ["Okul meclisi", "Teneffüs iptali", "Gitar", "Garaj", "Kantin"],
      ],
      not: "Haksızlığa ses çıkarma isteği; doğru yolla kullanınca gerçek değişim yaratır.", zorluk: 2,
    },
    "Hınç": {
      kartlar: [
        ["Eski defter", "Ekran görüntüsü", "Yıllar sonra", "Mezunlar buluşması", "Kantin masası"],
        ["Sınıf grubu", "Yetenek yarışması", "Eski takım", "Seçme listesi", "Bir yıl sonra"],
        ["Ezilmiş oyuncak", "İlkokul", "Bisiklet zinciri", "Apartman bahçesi", "Eylül"],
      ],
      not: "Kin de denir. İncinen yanın adalet istiyor; konuşmak, biriktirmekten iyi gelir.", zorluk: 3,
    },
    "Tutku": {
      kartlar: [
        ["Gitar", "Nasır", "Usta", "Eski amfi", "Gün doğumu"],
        ["Krampon", "Antrenman", "Saha ışıkları", "Ter", "Kış sabahı"],
        ["Fırça", "Tuval", "Unutulan yemek", "Defalarca", "Sabaha karşı"],
      ],
      not: "Seni sen yapan şeyleri gösterir; hayatına anlam ve enerji katar.", zorluk: 2,
    },
    "Hırs": {
      kartlar: [
        ["Sıralama", "Kütüphane", "Kronometre", "Yaz kampı", "Gece lambası"],
        ["Limonata standı", "Hesap makinesi", "Mahalle", "Kuzen", "Patron"],
        ["Sakatlık", "Ekstra tur", "Spor salonu", "Antrenör", "İkinci sıra"],
      ],
      not: "Seni hedefe iten bir motor; arada dinlenirsen çok daha iyi çalışır.", zorluk: 3,
    },
    "Aşk": {
      kartlar: [
        ["Mektup", "Otobüs durağı", "Ödünç kalem", "Balkon", "Yaz akşamı"],
        ["Çevrim içi", "Emoji", "Şarkı listesi", "Yan koltuk", "Sabaha kadar"],
        ["Okul gezisi", "Sinema", "Patlamış mısır", "Yağmurluk", "Son otobüs"],
      ],
      not: "Birine yakınlık duymak çok doğal; kalbinin bağ kurma isteğini gösterir.", zorluk: 1,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Bavul", "Hazır çanta", "Perde", "Peron", "Sabah 5"],
        ["Zarf", "Kurdele", "Sahne arkası", "Kayıt tuşu", "Anons"],
        ["Çadır", "Dönme dolap", "İlk uçuş", "Nehir", "Kar yağışı"],
      ],
      not: "Bedende korkuya çok benzer; fark, beklediğin şeyin güzel olması.", zorluk: 1,
    },
    "Coşku": {
      kartlar: [
        ["Davul", "Kar tatili", "Kamyonet", "Dalga", "Mahalle maçı"],
        ["Düğün", "Korna sesi", "Bayram", "Amca", "Minibüs"],
        ["Konser", "Tribün", "Bayrak", "Nakarat", "Yağmur"],
      ],
      not: "Sevincin taşmasıdır; başkalarıyla paylaşınca daha da büyür.", zorluk: 2,
    },
    "Merak": {
      kartlar: [
        ["Harita", "Karşı pencere", "Fısıltı", "Uzay", "Yeni komşu"],
        ["Mikroskop", "Fosil", "Böcek", "Deney", "Arka bahçe"],
        ["Eski çekmece", "Kiracı", "Tavan arası", "Yarım cümle", "Sandık"],
      ],
      not: "Öğrenmenin motorudur; dünyayı keşfetmeni sağlar.", zorluk: 2,
    },
    "Cesaret": {
      kartlar: [
        ["Mikrofon", "Yüksek dal", "Söz hakkı", "Derin su", "Karanlık oda"],
        ["Tek ses", "El kaldırmak", "Koridor", "Büyük çocuk", "Kantin önü"],
        ["Yüzme havuzu", "Yabancı dil", "Telefon numarası", "Kulis", "Tırmanma duvarı"],
      ],
      not: "Korkmamak değil, korkuya rağmen adım atmaktır; herkesin içinde var.", zorluk: 2,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Kapı zili", "Sessiz arkadaş", "Yüz puan", "Matematik sınavı", "Kuzenin düğünü"],
        ["İkiz", "Papağan", "Final sahnesi", "Havaalanı", "Market kasası"],
        ["Eski öğretmen", "Çekiliş", "Kapalı kutu", "Okul gösterisi", "Ani yağmur"],
      ],
      not: "Beynin yeni bilgiyi işliyor; birkaç saniyelik doğal bir duraklama.", zorluk: 2,
    },
    "Heves": {
      kartlar: [
        ["Defter", "Pazartesi", "Spor ayakkabı", "Broşür", "Ocak ayı"],
        ["Boya seti", "Mat", "Video ders", "Kurs kaydı", "Deneme dersi"],
        ["Yılbaşı", "Yapılacaklar listesi", "Saksı", "Yeni dönem", "Kitap kulübü"],
      ],
      not: "Başlama enerjisi; bazen çabuk söner, küçük adımlar onu canlı tutar.", zorluk: 3,
    },
    "İlham": {
      kartlar: [
        ["Sokak müzisyeni", "Metro", "Peçete", "Duş", "Gece otobüsü"],
        ["Okyanus", "Yürüyüş", "Gün batımı", "Rüzgâr", "Kurşun kalem"],
        ["Müze", "Biyografi", "Belgesel", "Eskiz", "Tren camı"],
      ],
      not: "Bir andan gelen kıvılcım; içindeki potansiyeli uyandırır. Hemen not al!", zorluk: 2,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Karton kutu", "Boş sayfa", "Hurdalık", "Bulut", "Sıkıcı ders"],
        ["Mutfak", "Artık malzeme", "Tarif", "Kostüm", "Bant"],
        ["Oyun hamuru", "Kuklalar", "Uydurma dil", "Yağmurlu gün", "Masal"],
      ],
      not: "Herkeste vardır; hata yapmaya izin verince daha çok ortaya çıkar.", zorluk: 2,
    },
    "Şevk": {
      kartlar: [
        ["Kulüp", "Boya kovası", "Lokomotif", "Şenlik", "İmece"],
        ["Kürek", "Fidan", "Bahar", "Gönüllüler", "Hasat"],
        ["Robot", "Bilim fuarı", "Ekip", "Lehim", "Hafta sonu"],
      ],
      not: "İşe gönülden sarılmak; bulaşıcıdır, zor işleri bile keyifli kılar.", zorluk: 3,
    },
    "Büyülenme": {
      kartlar: [
        ["Kuzey ışıkları", "Akvaryum", "Teleskop", "Elektrik kesintisi", "Kar tanesi"],
        ["Bale", "Keman", "Sirk", "Işık gösterisi", "Kum sanatı"],
        ["Ateş böceği", "Mercan", "Kelebek kanadı", "Şelale", "Mağara"],
      ],
      not: "Dünyanın güzelliğine açılmak; zihnini hem dinlendirir hem genişletir.", zorluk: 2,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Yavru kedi", "Bahçe", "Güneş", "Uzun masa", "Yaz tatili"],
        ["Bayram sabahı", "Pijama partisi", "Kuzenler", "Aile arabası", "Dondurma"],
        ["Telefon", "Ilık rüzgâr", "Sabah kahvaltısı", "Piknik", "Kardeşler"],
      ],
      not: "Neyin sana iyi geldiğini gösterir; o şeyleri hayatında çoğalt.", zorluk: 1,
    },
    "Neşe": {
      kartlar: [
        ["Dayı", "Balon", "Okul servisi", "Tavuk sesi", "Video"],
        ["Su savaşı", "Palyaço", "Kar topu", "Kardeş", "Yastık"],
        ["Penguen", "Bilmece", "Maskot", "Taklit", "Hapşırık"],
      ],
      not: "Gülmek stresi azaltır ve insanları birbirine yaklaştırır.", zorluk: 1,
    },
    "Umut": {
      kartlar: [
        ["Tohum", "Yedek kulübesi", "Hastane koridoru", "Sezon sonu", "Mart ayı"],
        ["Mektup kutusu", "Telafi sınavı", "Babaanne", "Postacı", "Mutfak penceresi"],
        ["Kayık", "Liman", "Balıkçı", "Dürbün", "Kıyı"],
      ],
      not: "Zor zamanlarda devam etmeni sağlayan ışık; çok güçlü bir duygu.", zorluk: 2,
    },
    "Gurur": {
      kartlar: [
        ["Madalya", "İlk gol", "Aile fotoğrafı", "Sahne", "Küçük kardeş"],
        ["Kuş evi", "Sergi", "Diploma", "Okul koridoru", "Buzdolabı kapağı"],
        ["Tören", "Mezuniyet", "Gazete haberi", "Telefon kamerası", "Pano"],
      ],
      not: "Emeğin karşılığını görmek; kendini takdir etmek çok sağlıklıdır.", zorluk: 1,
    },
    "Özgürlük": {
      kartlar: [
        ["Bisiklet", "Ev anahtarı", "Sahil yolu", "Harita", "Yaz sabahı"],
        ["Uçurtma", "Açık deniz", "Çayır", "At", "Yalınayak"],
        ["Kendi odan", "Karavan", "Yaz işi", "Ehliyet", "Tatil köyü"],
      ],
      not: "Kendi seçimlerini yapma isteği ergenlikte çok doğal ve önemli.", zorluk: 1,
    },
    "Tatmin": {
      kartlar: [
        ["Yapboz", "Toplanmış oda", "Teslim günü", "Pazar akşamı", "Dolu kumbara"],
        ["Dikiş makinesi", "Vida", "Biten kitap", "Bahçe hortumu", "Kurulan raf"],
        ["Kontrol listesi", "Ödev dosyası", "Akşam güneşi", "Ayak uzatmak", "Tam not"],
      ],
      not: "Emeğinin yerini bulduğunu hissetmek; \"yeterince iyi\" demeyi öğretir.", zorluk: 3,
    },
    "Keyif": {
      kartlar: [
        ["Sıcak kakao", "Kedi", "Yağmur", "Hamak", "Uzun kahvaltı"],
        ["Karpuz", "Plaj havlusu", "Güneş gözlüğü", "Limonata", "Öğle uykusu"],
        ["Şömine", "Pijama", "Kestane", "Dizi maratonu", "Kalın çorap"],
      ],
      not: "Küçük zevkleri fark etmek ruh sağlığını güçlendirir.", zorluk: 2,
    },
    "Rahatlama": {
      kartlar: [
        ["Zil sesi", "Sınav çıkışı", "Kayıp kedi", "Ağır çanta", "Doktor"],
        ["Taksi", "Geri gelen mesaj", "Şarj aleti", "Yeşil ışık", "Varış"],
        ["Sıcak duş", "Gönder tuşu", "Tatil başlangıcı", "AVM anonsu", "Son ödev"],
      ],
      not: "Stres bitince beden kendini sıfırlar; bu anın tadını çıkar.", zorluk: 2,
    },
    "Özgüven": {
      kartlar: [
        ["Ayna", "Sunum", "Yeni ceket", "Dans pisti", "Yeni okul"],
        ["Kaleci", "Penaltı", "Kostüm partisi", "Kısa saç", "Sahne ışığı"],
        ["Sınıf başkanlığı", "Röportaj", "Podcast", "Toplantı salonu", "Kamera"],
      ],
      not: "Hata yapsan da değerli olduğunu bilmektir; zamanla inşa edilir.", zorluk: 3,
    },
    "Zafer": {
      kartlar: [
        ["Gece turnuvası", "Son saniye", "Dağ tepesi", "Bilgisayar oyunu", "Rakip"],
        ["Bitiş çizgisi", "Maraton", "Seviye", "Su şişesi", "Yağmurlu sabah"],
        ["Soyunma odası", "Final düdüğü", "Okul marşı", "Kale direği", "Dönüş otobüsü"],
      ],
      not: "Zorluğun üstesinden gelmenin coşkusu; emeğinin meyvesini kutla.", zorluk: 1,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Büyükanne", "Örgü atkı", "Kapı önü", "Sesli mesaj", "Sofra"],
        ["Pati", "Ev kokusu", "Veteriner", "Bebek", "Peluş"],
        ["Not kâğıdı", "Yol arkadaşı", "Doğum günü", "Eski kazak", "Mutfak"],
      ],
      not: "İnsanları birbirine bağlayan güçlü bir yapıştırıcı; hepimizin ihtiyacı.", zorluk: 1,
    },
    "Şefkat": {
      kartlar: [
        ["Kuş yavrusu", "Kâbus", "Yara bandı", "Battaniye", "Küçük el"],
        ["Ateş ölçer", "Ihlamur", "Çorba kâsesi", "Yaşlı kedi", "Hastane yatağı"],
        ["Mendil", "Fırtınalı gece", "Saç örgüsü", "Islak yavru", "Sıcak süt"],
      ],
      not: "Birini korumak ve kollamak istemek; aynısını kendine de gösterebilirsin.", zorluk: 2,
    },
    "Güven": {
      kartlar: [
        ["Köprü", "Sır", "Günlük", "Sıra arkadaşı", "Paraşüt"],
        ["Göz bağı", "Emniyet kemeri", "Pas", "Tırmanış ipi", "Ortak"],
        ["Yedek anahtar", "Şifre", "Babanın omzu", "Arka koltuk", "El sıkışma"],
      ],
      not: "İlişkilerin temeli; zamanla, tutulan küçük sözlerle büyür.", zorluk: 2,
    },
    "Merhamet": {
      kartlar: [
        ["Sokak kedisi", "Eldiven", "Yaşlı komşu", "Yağmurlu gece", "Düşen tepsi"],
        ["Yırtık ayakkabı", "Çatlak gözlük", "Unutulan beslenme", "Kenardaki çocuk", "Kış rüzgârı"],
        ["Barınak", "Güvercin", "Kar fırtınası", "Sel haberi", "Mama kabı"],
      ],
      not: "Başkasının acısına kalbinin açılması; dünyayı daha iyi bir yer yapar.", zorluk: 2,
    },
    "Şükran": {
      kartlar: [
        ["Ders notları", "Komşu teyze", "Yağmurlu durak", "Otobüs şoförü", "Sıcak çorba"],
        ["Beslenme çantası", "Gece nöbeti", "Anneanne", "Ütü", "Hazır kahvaltı"],
        ["Rehber öğretmen", "Ödünç kitap", "Tamirci", "Kargo kolisi", "Taksici"],
      ],
      not: "Minnettarlık da denir. İyiyi fark ettirir; mutluluğu gerçekten artırır.", zorluk: 3,
    },
    "Huzur": {
      kartlar: [
        ["Dede", "Göl", "Kapalı telefon", "Çay", "Pazar sabahı"],
        ["Orman yolu", "Dere sesi", "Çan sesi", "Çam kokusu", "Yosun"],
        ["Mum ışığı", "Kitap kokusu", "Akşam serinliği", "Kedi mırıltısı", "Bahçe salıncağı"],
      ],
      not: "Bedenin ve zihnin güvende olduğunu söyler; şarjını dolduran bir mola.", zorluk: 3,
    },
    "Bağışlama": {
      kartlar: [
        ["Eski dost", "Merdiven başı", "Aylar sonra", "Kafe", "Ödünç bisiklet"],
        ["Abla", "Okunan günlük", "Silinen kayıt", "Ortak oda", "Kapı tıklatması"],
        ["Yağmur sonrası", "Mevsim dönümü", "Dedenin dükkânı", "Eski kuzen", "Bahçe kapısı"],
      ],
      not: "Karşındakinden çok seni özgürleştirir; ama hazır olmadan kendini zorlama.", zorluk: 3,
    },
    "Aidiyet": {
      kartlar: [
        ["Forma", "Lakap", "Grup şakası", "Mahalle", "Kamp ateşi"],
        ["Soyadı", "Memleket", "Aile ağacı", "Kahvaltı masası", "Ninenin tarifi"],
        ["Oyun sunucusu", "Koro", "Gizli selam", "Okul yıllığı", "Kulüp rozeti"],
      ],
      not: "Bir gruba kendin olarak kabul edilmek; temel bir insan ihtiyacı.", zorluk: 2,
    },
    "Empati": {
      kartlar: [
        ["Gece telefonu", "Kulaklık", "Yeni öğrenci", "Otobüs camı", "Arka koridor"],
        ["Tekerlekli sandalye", "İşaret dili", "Başka dil", "Uzun yürüyüş", "Sessiz sofra"],
        ["Kanepe", "Çay bardağı", "Balkon sohbeti", "Ayrılık haberi", "Sorulmamış soru"],
      ],
      not: "Başkasının gözünden bakabilmek; dostlukları derinleştiren bir süper güç.", zorluk: 3,
    },
    "Sakinlik": {
      kartlar: [
        ["Deniz feneri", "Telaşlı kalabalık", "Bozuk araba", "Gece yolu", "Küçük kuzen"],
        ["Yangın tatbikatı", "Kayıp çocuk", "Ağlayan bebek", "İlk yardım", "Uzun kuyruk"],
        ["Pilot", "Rötar", "Bozuk plan", "Türbülans", "Kabin"],
      ],
      not: "Zor anlarda net düşünmeni sağlar; nefesle güçlenen bir kas gibi.", zorluk: 2,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Yaşlı köpek", "Boş oda", "Gelen haber", "Bahçe kulübesi", "Su kabı"],
        ["Koli", "Kamyon", "Son gün", "Boş sıra", "İstasyon"],
        ["Elenme", "Devrilen saksı", "Sessiz akşam", "Kulüp listesi", "Eve dönüş yolu"],
      ],
      not: "Kayıpları işlemeni sağlar; ağlamak zayıflık değil, iyileşmenin parçası.", zorluk: 1,
    },
    "Özlem": {
      kartlar: [
        ["Eski mahalle", "Fotoğraf albümü", "Görüntülü arama", "Tren", "O şarkı"],
        ["Parfüm şişesi", "Yazlık", "Kurabiye kokusu", "Bayram telefonu", "Kartpostal"],
        ["Almanya", "Havalimanı", "Saat farkı", "Eski forma", "Üst ranza"],
      ],
      not: "Birini ya da bir şeyi ne kadar değerli bulduğunu gösterir.", zorluk: 1,
    },
    "Yalnızlık": {
      kartlar: [
        ["Pizza kutusu", "Cumartesi akşamı", "Kalabalık kantin", "Sessiz telefon", "Yeni şehir"],
        ["Teneffüs", "Yemekhane", "Merdiven altı", "Uzun koridor", "Ekran ışığı"],
        ["Astronot", "Kutup", "Telsiz", "Deniz kabuğu", "Gece treni"],
      ],
      not: "Bağ kurma ihtiyacının sinyali; çok genç hisseder, küçük bir adım değiştirebilir.", zorluk: 2,
    },
    "Pişmanlık": {
      kartlar: [
        ["Saat 2", "Tartışma", "Yarım mektup", "Taksi", "Doğum günü pastası"],
        ["Başvuru formu", "Silgi", "Reddedilen teklif", "Kulüp tanıtımı", "Son tarih"],
        ["Açılmayan telefon", "Kapı aralığı", "Atlanan kutlama", "Taşınan arkadaş", "Otogar"],
      ],
      not: "Hatalarından ders almanı sağlar; kendini affetmek de bir sonraki adım.", zorluk: 2,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["Maç bileti", "İptal mesajı", "Yağmurlu cumartesi", "Pencere kenarı", "Fragman"],
        ["Paket", "Online sipariş", "Pasta", "Ertelenen gezi", "Fotoğraftaki otel"],
        ["İmza günü", "İdol", "Poster", "Gelmeyen misafir", "Aynı not"],
      ],
      not: "Beklentilerini gösterir; neyi önemsediğini anlamana yardım eder.", zorluk: 2,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["Grup fotoğrafı", "Cam arkası", "Takım seçimi", "Davetiye", "Bahçe partisi"],
        ["Mesaj grubu", "Gizli hesap", "Etiket", "Görüldü", "Parti fotoğrafları"],
        ["İp atlama", "Saklambaç", "Mahalle çocukları", "Kale arkası", "İç şaka"],
      ],
      not: "Beyin bunu fiziksel acı gibi işler; hissetmen çok doğal ve gerçek.", zorluk: 2,
    },
    "Boşluk": {
      kartlar: [
        ["Tavan", "Donmuş ekran", "Pazar öğleden sonra", "Çöl", "Yankı"],
        ["Gri gün", "Sonsuz kaydırma", "Soğuk çay", "Aynı sabah", "Kumanda"],
        ["Final sonrası", "Toplanmış çadır", "Issız stadyum", "Boş bardaklar", "Saatlerce"],
      ],
      not: "Zihin yorulunca bazen böyle durur; uzun sürerse güvendiğin biriyle konuş.", zorluk: 3,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Alarm", "Deneme sınavı", "Kum torbası", "Okul çantası", "Mutfak masası"],
        ["Dershane", "Ödev yığını", "Kahve", "Bitmeyen hafta", "Servis"],
        ["Bulaşık", "Kuru toprak", "Market poşeti", "Küçük kardeşler", "Gece vardiyası"],
      ],
      not: "Bedenin dinlenmek istiyor; mola vermek tembellik değil, ihtiyaç.", zorluk: 2,
    },
    "Çaresizlik": {
      kartlar: [
        ["Çekmeyen telefon", "Taşınma", "Bekleme salonu", "Veteriner kliniği", "Yağmurlu yol"],
        ["Duvar arkası", "Tartışan sesler", "Büyükler", "Kesik internet", "Ranza"],
        ["Akıntı", "Sahil", "Şişme bot", "Sinyal yok", "Cankurtaran kulübesi"],
      ],
      not: "Elinde olmayan şeyler olabilir; yardım istemek en güçlü hamledir.", zorluk: 3,
    },
    "Melankoli": {
      kartlar: [
        ["Sonbahar", "Çay ocağı", "Plak", "Sahil", "Martı"],
        ["Sokak lambası", "Eski sinema", "Vapur", "Kahve fincanı", "Akşamüstü"],
        ["Eski dergi", "Çocukluk odası", "Bahçe", "Piyano", "Saat tıkırtısı"],
      ],
      not: "Belli bir sebebi olmayan, biraz tatlı bir hüzün; şarkıların ilham kaynağı.", zorluk: 3,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Patika", "Çizelge", "Sabah koşusu", "Seçmeler", "Zirve"],
        ["Fizik tedavi", "Alçı", "Koltuk değneği", "İlk adım", "Çentik"],
        ["Kelime kartları", "Metronom", "Yüzüncü deneme", "Yokuş", "Masa lambası"],
      ],
      not: "Hedefine odaklanmanı sağlar; küçük adımlar büyük fark yaratır.", zorluk: 2,
    },
    "Hayranlık": {
      kartlar: [
        ["Ünlü sporcu", "Üst sınıf", "Gökdelen", "Ressam", "Yaşlı balıkçı"],
        ["Fen öğretmeni", "Ağabey", "İtfaiyeci", "Canlı yayın", "Usta eller"],
        ["Piramit", "Kartal", "Çizim defteri", "Dev ağaç", "Satranç kulübü"],
      ],
      not: "Kim olmak istediğini gösterir; ilham kaynağın olabilir.", zorluk: 2,
    },
    "Sadakat": {
      kartlar: [
        ["Dedikodu", "Bileklik", "Köpek", "Teklif", "Yağmurlu maç"],
        ["Kötü sezon", "Taraftar", "Yırtık bayrak", "Kombine", "Deplasman"],
        ["Sınıf değişikliği", "Ağaç ev", "Ortak sır", "Sorgu", "Yeni grup"],
      ],
      not: "Değer verdiklerinin yanında durmak; ama seni inciten bir ilişkide kalmak zorunda değilsin.", zorluk: 3,
    },
    "Sorumluluk": {
      kartlar: [
        ["Emanet", "Kaptan bandı", "İlaç saati", "Buzdolabı notu", "Küçük kuzen"],
        ["Balık yemi", "Tasma", "Sulama", "Tatildeki komşu", "Kum kabı"],
        ["Grup ödevi", "Nöbet", "Kamp lideri", "Teslim tarihi", "Yoklama"],
      ],
      not: "Güvenilir olmanın parçası; ama her yükü tek başına taşımak zorunda değilsin.", zorluk: 1,
    },
    "Kıskançlık": {
      kartlar: [
        ["Yeni arkadaş", "Profil", "Sınıf birincisi", "Ortak fotoğraf", "Üçüncü kişi"],
        ["Yeni kardeş", "Övgü", "Ön koltuk", "Hediye paketi", "Bayram harçlığı"],
        ["Dans partneri", "İkili", "Mezuniyet dansı", "Prova", "Koridor köşesi"],
      ],
      not: "Değer verdiğin şeyi kaybetme korkusu; konuşmak çoğu zaman iyi gelir.", zorluk: 1,
    },
    "Adalet": {
      kartlar: [
        ["Hakem", "Müdürün yeğeni", "Not itirazı", "Pizza", "Sıra"],
        ["Eşit pay", "Tanık", "Kanıt", "Kamera kaydı", "Oy sandığı"],
        ["Kart oyunu", "Puan tablosu", "Jüri", "Kura", "Video hakem"],
      ],
      not: "Doğruyu önemsediğini gösterir; sesini duyurman için güçlü bir pusula.", zorluk: 2,
    },
    "Suçluluk": {
      kartlar: [
        ["Çakıl taşı", "Azarlanan kardeş", "Annenin sorusu", "Leke", "Dolap"],
        ["Kırık vazo", "Ödünç kazak", "Yırtılan kitap", "Anahtar şıngırtısı", "Yatak altı"],
        ["Kaçan kedi", "Açık pencere", "Kayıp yüzük", "Kurs parası", "Ağır adımlar"],
      ],
      not: "Değerlerine ters düştüğünü söyler; telafi etmek yükü hafifletir.", zorluk: 2,
    },
    "Kibir": {
      kartlar: [
        ["Takipçi", "Pahalı ayakkabı", "Selam", "Yeni telefon", "Okul kapısı"],
        ["Kupa rafı", "Çalım", "Lüks araba", "Eski arkadaş", "Restoran"],
        ["Ansiklopedi", "Balkon konuşması", "Bilgi yarışması", "Yemek davetiyesi", "Altın varak"],
      ],
      not: "Kendini beğenmişlik de denir. Çoğu zaman içteki güvensizliği saklar.", zorluk: 2,
    },
    "Onur": {
      kartlar: [
        ["Kopya kâğıdı", "Beyaz gömlek", "Verilen söz", "Sınav salonu", "Cüzdan"],
        ["İtiraf", "Kayıp eşya", "Para üstü", "Hakem hatası", "Mahalle bakkalı"],
        ["Dedenin saati", "Madalyon", "Bayrak direği", "Kalabalık meydan", "Okul kaydı"],
      ],
      not: "Değerlerine uygun yaşamanın verdiği his; kendine saygı duymanı sağlar.", zorluk: 3,
    },
    "Rekabet": {
      kartlar: [
        ["Turnuva", "Kanka", "Satranç", "Yarış pisti", "İki aday"],
        ["Fen olimpiyatı", "Ortalama", "Kuzenler", "Liste başı", "Ders zili"],
        ["Skor tablosu", "Oyun konsolu", "Bowling", "Bilek güreşi", "Yumurta koşusu"],
      ],
      not: "Seni geliştirir; kazanmak kadar adil oynamak da önemli.", zorluk: 1,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Apartman merdiveni", "Tıkırtı", "Bodrum", "Fırtına", "Bilinmeyen numara"],
        ["Orman", "Kamp", "Kuyu", "Köpek havlaması", "Sis"],
        ["Dişçi", "İğne", "Cam köprü", "Tiyatro kostümü", "Eski bina"],
      ],
      not: "Seni tehlikeden koruyan alarm sistemi; en cesur insanda bile var.", zorluk: 1,
    },
    "Kaygı": {
      kartlar: [
        ["Sınav sabahı", "Yorgan", "Akrabalar", "Saat 3", "Bildirim"],
        ["Tercih listesi", "Meslek", "Gelecek yıl", "Sonuç ekranı", "Rehberlik odası"],
        ["Okunmamış mesaj", "Sahne sırası", "Sağlık kontrolü", "Randevu", "Pazartesi sabahı"],
      ],
      not: "Beynin seni hazırlamaya çalışıyor; yavaş nefes bu alarmı kısar.", zorluk: 1,
    },
    "Utanç": {
      kartlar: [
        ["Kırmızı kalem", "Okul gazetesi", "Video", "Kantin", "Aile yemeği"],
        ["Ödev sunumu", "Sızan sır", "Ekran paylaşımı", "Veli toplantısı", "Kapanan kamera"],
        ["Sınıf tekrarı", "Yırtık çanta", "Tahta başı", "Kapı eşiği", "Çorap deliği"],
      ],
      not: "Herkes yaşar ama az konuşulur; paylaştıkça gücünü kaybeder.", zorluk: 2,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Kampüs", "Kroki", "İki öğretmen", "Kavşak", "Matematik"],
        ["İki davet", "Yazı tura", "Akraba isimleri", "Yarım talimat", "Bulanık fotoğraf"],
        ["Yabancı şehir", "Metro haritası", "Kullanım kılavuzu", "Kod hatası", "Ters yön"],
      ],
      not: "Öğrenmenin ilk adımı; anlamadığını söylemek cesaret ister.", zorluk: 2,
    },
    "Güvensizlik": {
      kartlar: [
        ["Havuz kenarı", "Beğeni sayısı", "Prova kabini", "İlk gün", "Kalabalık"],
        ["Silinen paylaşım", "Grup sohbeti", "Kuaför", "Fotoğraf çekimi", "Sesli okuma"],
        ["Arkadaş listesi", "İlk buluşma", "Okul tiyatrosu", "Kıyafet dolabı", "Merdiven"],
      ],
      not: "Herkesin yaşadığı bir his; değerin beğeni sayısıyla ölçülmez.", zorluk: 2,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Vitrin", "Bilet", "Kaçan otobüs", "Mont", "Dönüş yolu"],
        ["Oyuncakçı", "Pazar tezgâhı", "Yan masa", "Takas", "Satılan ev"],
        ["Kapanan dükkân", "Kaçırılan konser", "İkinci el ilan", "Tren penceresi", "Komşu bahçe"],
      ],
      not: "Olmayan bir şeye içinin gitmesi normal; neyi gerçekten istediğini gösterir.", zorluk: 3,
    },
    "Yetersizlik": {
      kartlar: [
        ["Kuzen", "Piyano dersi", "Karne", "Paylaşım", "Bisiklet turu"],
        ["Yedek oyuncu", "Ağır top", "Elemeler", "Kondisyon testi", "Dev oyuncu"],
        ["Ağabeyin karnesi", "Duvardaki diplomalar", "Meslek sohbeti", "Akraba ziyareti", "Aile grubu"],
      ],
      not: "Kendini başkalarının vitriniyle kıyaslamak yanıltır; kendi yolunu ölçü al.", zorluk: 2,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Ters tişört", "Kantin kuyruğu", "Yanlış isim", "Koridor", "Bebeklik fotoğrafı"],
        ["Açık mikrofon", "Sessiz sınav", "Yanlış sınıf", "Koro provası", "Kayan sandalye"],
        ["El sallamak", "Yanlış mesaj", "Takılan ayak", "Annenin öpücüğü", "Servis durağı"],
      ],
      not: "Herkesin başına gelir; birkaç gün sonra gülerek anlatacağın bir anı olur.", zorluk: 1,
    },
    "Tedirginlik": {
      kartlar: [
        ["\"Konuşmamız lazım\"", "Mutfak lambası", "Arka bahçe", "Kesilen sohbet", "Cevapsız arama"],
        ["Kısık sesler", "Hastane otoparkı", "Yavaşlayan araba", "Müdür odası", "Bekleyen anne"],
        ["Bulutlanan gök", "Kamp çadırı", "Ayak sesi", "Eski asansör", "Tuhaf koku"],
      ],
      not: "Sezgilerin seni uyarıyor; ne olduğunu sormak çoğu zaman rahatlatır.", zorluk: 2,
    },
    "Panik": {
      kartlar: [
        ["Yangın alarmı", "Kimlik kartı", "Beş dakika", "Boş cep", "Metro"],
        ["AVM", "Kayıp kardeş", "Kilitlenen kapı", "Yanlış durak", "Kalabalık peron"],
        ["Çöken bilgisayar", "Unutulan ödev", "Sahneye çıkış", "Sınav kâğıdı", "Sıfır şarj"],
      ],
      not: "Bedenin geçici bir alarmı; yavaş nefes alıp vermek dalgayı geçirir.", zorluk: 1,
    },
  },

  /* ════════════════════ YETİŞKİN ════════════════════ */
  yetiskin: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Eski patron", "Parfüm", "Ses tonu", "Asansör", "Ofis partisi"],
        ["Üvey ağabey", "Tapu dairesi", "Avlu", "Kahvaltı sofrası", "Babanın saati"],
        ["Okul arkadaşı", "Lakap", "Teneffüs", "Market sırası", "Mezunlar buluşması"],
      ],
      not: "Çok derin bir incinmenin izi olabilir; hissetmek seni kötü biri yapmaz.", zorluk: 3,
    },
    "Kızgınlık": {
      kartlar: [
        ["Kurye", "Kapı önü", "Not", "Çaydanlık", "Bölünen cümle"],
        ["Ergen oğul", "Tabaklar", "Yeni halı", "Hoparlör", "Saat on bir"],
        ["Ekip arkadaşı", "Sunum dosyası", "Genel müdür", "Çay molası", "E-posta zinciri"],
      ],
      not: "Sınırın çiğnendiğinde yükselen sağlıklı bir alarm; asıl mesele onu nasıl dile getirdiğin.", zorluk: 1,
    },
    "Arzu": {
      kartlar: [
        ["Katalog", "Balkon", "Karşı yalı", "Akşam yemeği", "Kredi kartı"],
        ["Pasaport", "Ada", "Bekleme salonu", "Yelkenli", "Maaş bordrosu"],
        ["Pastane", "Komşunun bahçesi", "Klasik araba", "Ay sonu", "Cam kenarı"],
      ],
      not: "Neyi gerçekten istediğini fark etmek, hayatına yön vermenin ilk adımıdır.", zorluk: 2,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Eş", "Banka şubesi", "Kargo", "Havalimanı", "Ayakkabı bağı"],
        ["Doktor", "Laboratuvar", "Apartman", "Mikrodalga", "Telefon ekranı"],
        ["Traktör", "Köy yolu", "Arka koltuk", "Tamirci", "Bayram dönüşü"],
      ],
      not: "Beklemek en çok önemsediğimiz şeylerde zorlaşır; bir nefes, saati yavaşlatmaz ama seni yumuşatır.", zorluk: 1,
    },
    "İnat": {
      kartlar: [
        ["Baba", "Yol ayrımı", "Doktor raporu", "Navigasyon", "Eski araba"],
        ["Emekli albay", "Koltuk", "Bozuk musluk", "Usta çağırmak", "Kahve saati"],
        ["Muhtar", "Dilekçe", "Köy meydanı", "Elektrik direği", "Yol levhası"],
      ],
      not: "Çoğu zaman yolu değil, haklı çıkma ihtiyacını korur; geri adım da bir güçtür.", zorluk: 2,
    },
    "İsyan": {
      kartlar: [
        ["Ev sahibi", "Apartman toplantısı", "Kira sözleşmesi", "Kapıcı", "Bodrum kat"],
        ["Fabrika", "Fazla mesai", "Yaka kartı", "Yemekhane", "Vardiya zili"],
        ["Genç gelin", "Aile meclisi", "Çeyiz sandığı", "Makas", "Gece otobüsü"],
      ],
      not: "Haksız düzene boyun eğmeme isteği; birlikte dile gelince değişim başlatabilir.", zorluk: 2,
    },
    "Hınç": {
      kartlar: [
        ["Eski ortak", "Düğün", "Senet", "Gazete ilanı", "Yirmi yıl"],
        ["Halaoğlu", "Aile grubu", "Bayram harçlığı", "Sınıf birinciliği", "Kış"],
        ["Eski müdür", "Arşiv dosyası", "Terfi listesi", "Mühür", "Emeklilik yemeği"],
      ],
      not: "Kapanmamış bir yaranın faturası gibidir; en çok taşıyanı yorar, karşı tarafı değil.", zorluk: 3,
    },
    "Tutku": {
      kartlar: [
        ["Usta", "Keman", "Gece yarısı", "Unutulan yemek", "Tezgâh"],
        ["Dağcı", "Kuzey yüzü", "Kar fırtınası", "Halat", "Fotoğraf makinesi"],
        ["Tango hocası", "Bodrum salon", "Eski plak", "Mektuplar", "Gece treni"],
      ],
      not: "İnsanı zamanın dışına çıkaran bir ateş; hayatı anlamlı kılan şeylerden biri.", zorluk: 3,
    },
    "Hırs": {
      kartlar: [
        ["Köşe ofis", "Seçim", "Hafta sonu", "Ajanda", "Yönetim kurulu"],
        ["Borsa ekranı", "Gökdelen", "İkinci şube", "Banka kredisi", "Gece ikisi"],
        ["Antrenör", "Seçme yarışı", "Kronometre", "Sakatlık", "Şafak koşusu"],
      ],
      not: "Seni ileri taşıyan güçlü bir motor; yalnızca neyi geride bıraktığına arada bir bak.", zorluk: 2,
    },
    "Aşk": {
      kartlar: [
        ["Yabancı", "İskele", "Şemsiye", "Vapur", "Kitapçı"],
        ["Emekli terzi", "Plak", "Mutfak", "Çınar", "Kırk yıl"],
        ["Bisikletli çocuk", "Yaz tatili", "Kasetler", "Yazlık kasaba", "Dondurmacı"],
      ],
      not: "Yaşın kaç olursa olsun, kalbin hâlâ şaşırtabildiğini hatırlatan güzel bir sarsıntı.", zorluk: 1,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Torun", "Valiz", "Perde", "Telefon", "Zarf"],
        ["İnsan kaynakları", "İlk maaş", "Anahtar teslimi", "Boş daire", "Sabah dokuz"],
        ["Rehber", "Balon turu", "Gün doğumu", "Dürbün", "Kalkış anonsu"],
      ],
      not: "Bedende korkuya çok benzer; farkı, kapının ardında güzel bir şey beklemen.", zorluk: 1,
    },
    "Coşku": {
      kartlar: [
        ["Köy düğünü", "Radyo", "Yaz yağmuru", "Kamyonet kasası", "Sabaha karşı"],
        ["Kına gecesi", "Kuzenler", "Avlu", "Bahçe hortumu", "Yaz gecesi"],
        ["Stadyum", "Gitarist", "Otobüs camı", "Son dakika", "Meydan"],
      ],
      not: "Sevinç taşıp kalabalığa karışınca büyür; paylaşılan an, tek başınakinden daha uzun yaşar.", zorluk: 2,
    },
    "Merak": {
      kartlar: [
        ["Karşı pencere", "Kilitli sandık", "Gece lambası", "Harita", "Bekçi"],
        ["Jeolog", "Mikroskop", "Mağara", "Fosil", "Kamp feneri"],
        ["Günlük", "Tavan arası", "Yabancı pul", "Nüfus kaydı", "Tozlu kutu"],
      ],
      not: "Yetişkinliğin içinde yaşamaya devam eden çocuk; dünyayı canlı tutan şey.", zorluk: 1,
    },
    "Cesaret": {
      kartlar: [
        ["Dalış hocası", "Derin su", "Kask", "İskele ucu", "Sabah serinliği"],
        ["Kalabalık salon", "Soru sırası", "Su bardağı", "Yönetici", "Kapı tokmağı"],
        ["Kırk yaş", "İstifa dilekçesi", "Tek yön bilet", "Başka şehir", "Pazar kahvaltısı"],
      ],
      not: "Korkunun yokluğu değil, korkuyla birlikte adım atabilmek; her yaşta yeniden öğrenilir.", zorluk: 2,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Muhasebeci", "Kapı zili", "Elektro gitar", "Tapu", "İkizler"],
        ["Sessiz kiracı", "Kutu", "Bodrum katı", "Haziran", "Kayıp kedi"],
        ["Yaşlı teyze", "Deri ceket", "Karaoke barı", "Yanlış adres", "Test sonucu"],
      ],
      not: "Zihnin \"bunu beklemiyordum\" deyip yeniden ayarlanması; insanlar hep bildiğimizden fazlası.", zorluk: 2,
    },
    "Heves": {
      kartlar: [
        ["Hobi dükkânı", "Yeni defter", "Bisiklet", "Pazartesi", "Fidan"],
        ["Spor ayakkabı", "Diyet listesi", "Ocak ayı", "Üyelik kartı", "Ayna karşısı"],
        ["Dil kursu", "Ukulele", "Tarif kitabı", "Belediye kursu", "Video kanalı"],
      ],
      not: "Yeni başlangıçların tatlı kıvılcımı; sönse bile seni bir yere götürmüş olur.", zorluk: 2,
    },
    "İlham": {
      kartlar: [
        ["Sokak müzisyeni", "Köprü", "Peçete", "Yarım şarkı", "Martılar"],
        ["Ressam", "Rüya", "Duş", "Beyaz sayfa", "Bulaşık"],
        ["Çocuk çizimi", "Orman yürüyüşü", "Sahaf", "Eski radyo", "Gece kuşu"],
      ],
      not: "Çoğu zaman aramadığın anda gelir; dinlenmiş ve açık bir zihni sever.", zorluk: 2,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Yeğenler", "Karton kutu", "Kısıtlı bütçe", "Hurda", "Boş duvar"],
        ["Bayat ekmek", "Misafir", "Buzdolabı", "Yarım saat", "Tencere kapağı"],
        ["Bozuk makine", "Tel askı", "Kopan zincir", "Çakı", "Issız yol"],
      ],
      not: "Kısıtlar çoğu zaman en iyi fikirlerin annesidir; oyun oynayan zihin üretir.", zorluk: 3,
    },
    "Şevk": {
      kartlar: [
        ["Gönüllüler", "Proje", "Sabahın altısı", "Kürek", "Boş arsa"],
        ["Komşular", "Boya rulosu", "Bahar temizliği", "Merdiven boşluğu", "Termos çay"],
        ["Genç öğretmen", "Köy yolu", "Kara tahta", "Dönem başı", "Tebeşir"],
      ],
      not: "Anlamlı bir işe gönülden girişmek; yorgunluğu bile tatlı kılan enerji.", zorluk: 3,
    },
    "Büyülenme": {
      kartlar: [
        ["Balıkçı", "Müze", "Gece teknesi", "Dans gösterisi", "Yıldızlı gök"],
        ["Saatçi", "Kar tanesi", "Buzul", "Kuzey ışıkları", "Büyükbaba"],
        ["Sokak sihirbazı", "Opera", "Akvaryum", "Sis", "Sabun köpüğü"],
      ],
      not: "Dünyanın hâlâ sırları olduğunu hatırlatır; yetişkinlerin en çok ihtiyaç duyduğu anlardan.", zorluk: 2,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Gurbetçi dayı", "Tam kadro", "Akşam güneşi", "Telefon", "Sahil"],
        ["Komşu kadın", "Taze simit", "Semt pazarı", "Yaz akşamı", "Balkon"],
        ["Torunlar", "Bahar dalı", "Mektup", "Kır pikniği", "Kuş cıvıltısı"],
      ],
      not: "Çoğu zaman büyük olaylarda değil, sıradan bir sofrada saklıdır.", zorluk: 1,
    },
    "Neşe": {
      kartlar: [
        ["Enişte", "Plaj", "Peruk", "Ters giden tarif", "Bir çığlık"],
        ["Yeğen", "Kostüm", "Su balonu", "Yaz kampı", "Şişme havuz"],
        ["Dayı", "Düğün salonu", "Kayan sandalye", "Yanlış şarkı", "Fotoğraf pozu"],
      ],
      not: "Hafifliğin ilacıdır; yetişkinler de oyun oynamaya ihtiyaç duyar.", zorluk: 2,
    },
    "Umut": {
      kartlar: [
        ["Otobüs durağı", "Ütülü gömlek", "Dosya", "İş ilanı", "Sabah yedi"],
        ["Fizyoterapist", "Yürüteç", "Hastane penceresi", "Kuş sesi", "Pazartesi sabahı"],
        ["Küçük dükkân", "İlk müşteri", "Kepenk", "Kasa defteri", "Kahvaltı"],
      ],
      not: "Karanlıkta bile bir kapı aralığı görebilmek; insanı ayakta tutan sessiz güç.", zorluk: 2,
    },
    "Gurur": {
      kartlar: [
        ["Diploma", "El yapımı masa", "Gazete", "Kızım", "Mahalle kahvesi"],
        ["Oğlum", "Sahne", "Son sıra", "Çırak", "Kitap kapağı"],
        ["Babam", "Tören", "Kendi evi", "Nasırlı eller", "Fotoğraf çerçevesi"],
      ],
      not: "Emeğin karşılık bulduğunu görmek; kendin ya da sevdiğin için hissetmeyi hak ediyorsun.", zorluk: 1,
    },
    "Özgürlük": {
      kartlar: [
        ["Emekli", "Sahil yolu", "Son iş günü", "Karavan", "Eski kravat"],
        ["Motosiklet", "Çıplak ayak", "Kapanan kredi", "Yayla", "Uzun yol"],
        ["Taşınma kamyonu", "Ayrılık", "Kendi anahtarı", "Tek kişilik ev", "Boyanmamış duvar"],
      ],
      not: "Kendi zamanının sahibi olmak; bazen tek ihtiyacımız bir pencereyi açmak.", zorluk: 2,
    },
    "Tatmin": {
      kartlar: [
        ["Kayınpeder", "Su terazisi", "Bulmaca", "Akşamüstü", "Hasat"],
        ["Aşçı", "Dolu kavanozlar", "Temiz mutfak", "Kış hazırlığı", "Etiketler"],
        ["Terzi", "Dikiş makinesi", "Teslim günü", "Ödenen borç", "Derin uyku"],
      ],
      not: "Alkış gerekmez; işini iyi yapmış olmanın sessiz, içten doygunluğu.", zorluk: 3,
    },
    "Keyif": {
      kartlar: [
        ["Tavla", "Közde kahve", "Hamak", "Pazar sabahı", "Kitap"],
        ["Kaplıca", "Bornoz", "Çay bahçesi", "Uzun öğle arası", "Kedi"],
        ["Balık ekmek", "Kordon", "Akşam serinliği", "Pikap", "Mahalle arkadaşı"],
      ],
      not: "Anın tadını çıkarmak bir hak; acele etmeden yaşamak da bir beceri.", zorluk: 2,
    },
    "Rahatlama": {
      kartlar: [
        ["Taksici", "Poliklinik", "Kayıp cüzdan", "Bilinmeyen numara", "Zil sesi"],
        ["Vergi dairesi", "Tez", "Sıcak duş", "Fakülte kapısı", "Ayakkabılar"],
        ["Pilot", "İniş", "Emniyet kemeri", "Pist ışıkları", "Yağmurlu sabah"],
      ],
      not: "Gerilimin bedenden akıp gitmesi; vücudun \"tehlike geçti\" deme biçimi.", zorluk: 1,
    },
    "Özgüven": {
      kartlar: [
        ["Takım elbise", "Kürsü", "Direksiyon", "Zor soru", "İlk randevu"],
        ["Satıcı", "Pazarlık", "Kırmızı ruj", "Mülakat", "Topuklu ayakkabı"],
        ["İkinci dil", "Konsolosluk", "Sahne ışığı", "Hata", "Şaka"],
      ],
      not: "Her şeyi bilmek değil, bilmediğinle bile ayakta durabilmek.", zorluk: 2,
    },
    "Zafer": {
      kartlar: [
        ["Kahvehane", "Dava", "Son atış", "Adliye önü", "Gazeteci"],
        ["Mahalle maçı", "Uzatma", "Kaleci", "Omuzlar", "Islık"],
        ["Kooperatif", "Belediye", "İmza kampanyası", "Meclis oturumu", "Park alanı"],
      ],
      not: "Uzun bir mücadelenin sonunda gelen o an; tadını çıkarmak serbest.", zorluk: 1,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Babaanne", "Örgü atkı", "Harçlık", "Sıcak çorba", "El yazısı"],
        ["Anneanne", "Battaniye", "Abajur", "Not kâğıdı", "Kahve fincanı"],
        ["Dede", "Bahçe kapısı", "Elma ağacı", "Pazar ziyareti", "Cep saati"],
      ],
      not: "Çoğu zaman sözle değil, küçük ve kusurlu jestlerle konuşur.", zorluk: 1,
    },
    "Şefkat": {
      kartlar: [
        ["Kedi yavrusu", "Havlu", "Ateşli alın", "Ilık su", "Buruşuk el"],
        ["Yaşlı anne", "Saç tarağı", "Banyo", "Unutkanlık", "Yorgan"],
        ["Yeni öğrenci", "Okul bahçesi", "Yara bandı", "Düşen çocuk", "Kurabiye"],
      ],
      not: "Kırılgan olanı koruma isteği; aynı yumuşaklığı kendine göstermeyi de unutma.", zorluk: 2,
    },
    "Güven": {
      kartlar: [
        ["Yedek anahtar", "Emanet", "Paraşüt", "Ameliyat", "Sır"],
        ["Can dostu", "Kefillik", "Borç", "Verilen söz", "Uzun yolculuk"],
        ["Dağ rehberi", "İp", "Gözler kapalı", "Bebek bakıcısı", "Dümen"],
      ],
      not: "Yıllarla örülür, bir anda sınanır; ilişkilerin görünmeyen temeli.", zorluk: 2,
    },
    "Merhamet": {
      kartlar: [
        ["Evsiz adam", "Eldiven", "Sokak köpeği", "Düşen poşet", "Hasta yatağı"],
        ["Simitçi", "Kış gecesi", "Bozuk para", "Islak karton", "Metro merdiveni"],
        ["Hata yapan çırak", "Yaralı kuş", "Mahkeme salonu", "Hâkim", "Dosya"],
      ],
      not: "Başkasının yükünü görüp elini uzatabilmek; insan olmanın en sıcak hâli.", zorluk: 2,
    },
    "Şükran": {
      kartlar: [
        ["Öğretmen", "Ödünç para", "Tesadüf", "Sofra", "Yol kenarı"],
        ["Yabancı sürücü", "Patlak teker", "Sağanak", "Termos", "Adres"],
        ["Komşu teyze", "Hastane kantini", "Ev yemeği", "Zor kış", "Çiçek"],
      ],
      not: "Hayatına dokunanları görmek; söylendiğinde iki tarafı da iyileştirir.", zorluk: 2,
    },
    "Huzur": {
      kartlar: [
        ["Yaşlı çift", "Sıcak süt", "Dalgalar", "Bahçe", "Uyuyan bebek"],
        ["Köy evi", "Soba", "Kar sesi", "Ihlamur", "Mırıltı"],
        ["Dağ evi", "Pus", "Çam kokusu", "Örgü", "Dere sesi"],
      ],
      not: "Dışarısı sustuğunda değil, içerisi yerine oturduğunda gelir.", zorluk: 2,
    },
    "Bağışlama": {
      kartlar: [
        ["Küs kardeş", "Eski ev", "Telefon", "Yağmur sonrası", "Yamalı ceket"],
        ["Ayrılmış eş", "Bayram ziyareti", "Kırık vazo", "Mektup", "Çocuğun düğünü"],
        ["Huysuz baba", "Hastane koridoru", "Kantin", "Çay ikramı", "Bahçe sandalyesi"],
      ],
      not: "Olanı unutmak değil, o yükü daha fazla taşımamayı seçmek.", zorluk: 2,
    },
    "Aidiyet": {
      kartlar: [
        ["Koro", "Tribün", "Adlı fincan", "Davet", "Uzun sofra"],
        ["Mahalle", "İmece", "Bakkal", "Sabah selamı", "Ortak avlu"],
        ["Takım arkadaşları", "Soyunma odası", "Forma numarası", "Antrenman", "Marş"],
      ],
      not: "Bir yerin parçası olmak, insanın en temel ihtiyaçlarından; her yaşta yeniden kurulabilir.", zorluk: 3,
    },
    "Empati": {
      kartlar: [
        ["Acemi garson", "Yorgun kasiyer", "Yaz işi", "Ağlayan bebek", "Uçak koltuğu"],
        ["Yeni gelin", "Gurbet", "Sessiz sofra", "Anılar", "Uzak diyar"],
        ["Sınav öğrencisi", "Kapalı kapı", "Karne", "Masa lambası", "Kendi gençliği"],
      ],
      not: "Başkasının ayakkabısıyla birkaç adım yürümek; anlamak, yargılamaktan önce gelir.", zorluk: 3,
    },
    "Sakinlik": {
      kartlar: [
        ["Kalabalık", "Türbülans", "Kabin memuru", "Yaşlı yolcu", "Çay demliği"],
        ["Acil servis", "Nöbetçi doktor", "Bekleme", "Duvar saati", "Yavaş adımlar"],
        ["Bayram telaşı", "Dolu mutfak", "Aşçıbaşı", "Kaynayan tencere", "Kepçe"],
      ],
      not: "Fırtınanın ortasında durabilen iç ses; çevrene de bulaşan bir dinginlik.", zorluk: 3,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Çocukluk evi", "Yaşlı köpek", "Veteriner", "Tasma", "Haber"],
        ["Komşu dede", "Bakkal", "Son müşteri", "Tabela", "Veresiye defteri"],
        ["Okul arkadaşı", "Akşam yemeği", "Bavul", "İstasyon", "Fotoğraf"],
      ],
      not: "Değer verdiğin bir şeyi kaybetmenin doğal yasıdır; acele ettirmeye gerek yok.", zorluk: 1,
    },
    "Özlem": {
      kartlar: [
        ["Abla", "Memleket", "Hırka", "Görüntülü arama", "Bir koku"],
        ["Annenin yemeği", "Çocukluk sokağı", "Kartpostal", "Kış akşamı", "Radyo"],
        ["Askerdeki oğul", "Mektup kutusu", "Duvar takvimi", "Telefon sesi", "Oğlunun odası"],
      ],
      not: "Sevdiğin birinin içinde bıraktığı yer; mesafe ne kadar uzunsa bağ o kadar görünür.", zorluk: 1,
    },
    "Yalnızlık": {
      kartlar: [
        ["Yeni taşınan", "Metropol", "Hazır yemek", "Doğum günü", "Gece on bir"],
        ["Yaşlı komşu", "Pazar günü", "Televizyon", "Radyo tiyatrosu", "Kedi maması"],
        ["Kamyon şoförü", "Otel odası", "İş seyahati", "Yol kenarı lokanta", "Bayram tatili"],
      ],
      not: "Kalabalığın içinde de hissedilebilir; bağ kurma ihtiyacının sessiz çağrısıdır.", zorluk: 1,
    },
    "Pişmanlık": {
      kartlar: [
        ["Anne", "Otoyol", "Sesli mesaj", "Son cümle", "İstifa"],
        ["İlk göz ağrısı", "Eski adres", "Gönderilen e-posta", "Arkadaşın düğünü", "Yanlış dönemeç"],
        ["Küçük kardeş", "Kırık oyuncak", "Azarlama", "Uyuyan yüz", "Ertesi gün"],
      ],
      not: "Değerlerine dönmek istediğini gösterir; telafi için çoğu zaman geç değildir.", zorluk: 2,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["İdol", "Broşür", "Kısa tatil", "Paket", "Söz"],
        ["Ünlü restoran", "Uzun kuyruk", "Garson", "Yıldızlı yorum", "Hesap"],
        ["Dayı", "Okul gösterisi", "Ön sıra", "Telefon mesajı", "Kostüm"],
      ],
      not: "Beklenti ile gerçek arasındaki boşluk; ne kadar önemsediğini de gösterir.", zorluk: 1,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["Eski dostlar", "Çay ocağı", "Grup fotoğrafı", "Mesaj grubu", "Cuma akşamı"],
        ["Akrabalar", "Bayram masası", "Yerel şive", "Mutfak kapısı", "Eski albüm"],
        ["Mahalle takımı", "Takım seçimi", "Yedek kulübesi", "Sınıf gezisi", "Otobüs koltuğu"],
      ],
      not: "Ait olma ihtiyacına dokunur; acıtması, insanlara ne kadar değer verdiğini gösterir.", zorluk: 2,
    },
    "Boşluk": {
      kartlar: [
        ["Salon", "İmza", "Pazar öğleden sonra", "Kumanda", "Yankı"],
        ["Emekli öğretmen", "Evrak çantası", "Eylül", "Kapanan defter", "Pencere"],
        ["Mezuniyet ertesi", "Toplanan sahne", "Bitiş çizgisi", "Pazartesi", "Boş ajanda"],
      ],
      not: "Bir dönemin bitip yenisinin henüz başlamadığı ara; yeni anlamlar için yer açar.", zorluk: 3,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Ekip lideri", "Gece nöbeti", "Yapılacaklar listesi", "Soğuk kahve", "Pazar akşamı"],
        ["Üç çocuk", "Okul servisi", "Ödev", "Akşam yemeği", "Çamaşır"],
        ["Müşteri hizmetleri", "Kulaklık", "Bekleyen çağrı", "Alarm", "Servis otobüsü"],
      ],
      not: "Tembellik değil, uzun süre fazla vermenin sonucu; dinlenmek bir ihtiyaç, ödül değil.", zorluk: 2,
    },
    "Çaresizlik": {
      kartlar: [
        ["Gişe memuru", "Su baskını", "Yüzde üç şarj", "Kilitli kapı", "Bekleme salonu"],
        ["Yabancı ülke", "Kayıp bagaj", "Kapalı gişe", "Tercüman", "Bozuk otomat"],
        ["Dağ yolu", "Tipi", "Kayan tekerlek", "Kesik hat", "Son köy"],
      ],
      not: "Kontrolün elden kaydığı an; yardım istemek zayıflık değil, en akıllıca hamle.", zorluk: 2,
    },
    "Melankoli": {
      kartlar: [
        ["Akordeoncu", "Pencere kenarı", "Eski fotoğraf", "Sezon sonu", "Çay bardağı"],
        ["Açık hava sineması", "Gramofon", "Tren camı", "Siyah beyaz film", "Ekim"],
        ["Kışın sahil", "Lunapark", "Martı", "İskele", "Eski şarkı"],
      ],
      not: "Tatlı ile acının karıştığı yumuşak bir gri; bazen ruh yavaşlamak ister.", zorluk: 3,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Yaşlı öğrenci", "Fizik tedavi", "Ret mektubu", "Sabah beşi", "Kütüphane"],
        ["Yüzücü", "Soğuk deniz", "Şubat sabahı", "Kulaç", "Mendirek"],
        ["Küçük esnaf", "Yangın", "Sigorta", "Banka müdürü", "Tuğla"],
      ],
      not: "Yenilgilerden sonra yine masaya oturabilmek; yaşla değil, niyetle ilgilidir.", zorluk: 2,
    },
    "Hayranlık": {
      kartlar: [
        ["Maratoncu", "Köy okulu", "Seksen yaş", "Cerrah", "Sokak ressamı"],
        ["Hemşire", "Bekâr anne", "Çift vardiya", "Ders kitapları", "Servis durağı"],
        ["Çömlekçi", "Çark", "Kil", "Atölye kapısı", "Elli yıl"],
      ],
      not: "Başkasında gördüğümüz ışık, çoğu zaman kendimizde büyütmek istediğimiz şeydir.", zorluk: 2,
    },
    "Sadakat": {
      kartlar: [
        ["Berber", "Takım forması", "Küme düşme", "Eski müşteri", "Yüzük"],
        ["Depo sorumlusu", "Batan şirket", "Son maaş", "Anahtar", "Otuz yıl"],
        ["Kır at", "Çoban", "Yağmurlu yol", "Kulübe", "Yayla göçü"],
      ],
      not: "Kolay olanı değil, bağlı olduğunu seçmek; zor günlerde anlamı ortaya çıkar.", zorluk: 3,
    },
    "Sorumluluk": {
      kartlar: [
        ["İlaç kutusu", "İptal edilen plan", "Anahtar destesi", "Kaptan", "Fatura"],
        ["Aile reisi", "Okul çantası", "Kardeşler", "Kahvaltı sofrası", "Erken kalkış"],
        ["Vardiya şefi", "Atölye", "Kontrol listesi", "Kilit kontrolü", "Baret"],
      ],
      not: "Değer verdiklerini taşıma isteği; ama yükü paylaşmak da sorumluluğun parçası.", zorluk: 2,
    },
    "Kıskançlık": {
      kartlar: [
        ["Yeni iş arkadaşı", "Mesaj", "Özel şaka", "Öğle yemeği", "Tatil fotoğrafı"],
        ["Kardeşin bebeği", "Annem", "Aile yemeği", "Fotoğraf albümü", "İkinci tabak"],
        ["Eşin eski arkadaşı", "Düğün davetiyesi", "Geç gelen cevap", "Kıyafet seçimi", "Ayna önü"],
      ],
      not: "Kaybetme korkusunun bir yüzü; sakin bir konuşma çoğu zaman en iyi ilaçtır.", zorluk: 1,
    },
    "Adalet": {
      kartlar: [
        ["Pasta dilimi", "Müdürün yeğeni", "Hakem", "Miras", "Vezne"],
        ["Stajyer", "Maaş bordrosu", "Yeni müdür", "Toplantı tutanağı", "Söz hakkı"],
        ["İki kardeş", "Oyuncak", "Tahterevalli", "Sıra", "Bisküvi paketi"],
      ],
      not: "Sadece kendin için değil, başkası için de ses çıkarabilmek; toplumun görünmez harcı.", zorluk: 2,
    },
    "Suçluluk": {
      kartlar: [
        ["Meslektaş", "Çizik tampon", "Hatalı rapor", "Azar", "Mola"],
        ["Arkadaşın sırrı", "Ağız arası", "Kahve sohbeti", "Yayılan haber", "Doğum günü"],
        ["Anne", "Ertelenen ziyaret", "Telefon rehberi", "Pazar planı", "Bahane"],
      ],
      not: "Vicdanın \"bunu düzelt\" demesi; itiraf ve telafi çoğu zaman yükü hafifletir.", zorluk: 2,
    },
    "Kibir": {
      kartlar: [
        ["Yat limanı", "Spor araba", "Garson", "Kartvizit", "Eski sınıf arkadaşı"],
        ["Köye dönen", "Pahalı saat", "Köy sofrası", "Dede", "Yüksek ses"],
        ["Profesör", "Konferans", "Yabancı kelimeler", "Asistan", "Öğrenci sorusu"],
      ],
      not: "Çoğu zaman içerideki kırılganlığı saklayan bir zırh; altında kabul görme isteği yatar.", zorluk: 3,
    },
    "Onur": {
      kartlar: [
        ["Kalın zarf", "Cüzdan", "Belediye ihalesi", "El sıkışma", "Akşam eve dönüş"],
        ["Esnaf", "Fazla para üstü", "Kapanış saati", "Kâr", "Kantar"],
        ["Emekli asker", "Eski borç", "Madalyon", "Yağmurlu gece", "Köy kahvesi"],
      ],
      not: "Kimse bakmazken de kendine sadık kalmak; başı dik uyumanın sebebi.", zorluk: 3,
    },
    "Rekabet": {
      kartlar: [
        ["Yan komşu", "Sardunya", "Satranç", "Halı saha", "Terfi"],
        ["İki pastane", "Aynı sokak", "İndirim tabelası", "Müşteri", "Sabah açılışı"],
        ["Kuzen", "Sınav puanı", "Piyano resitali", "Aile sohbeti", "Yılbaşı yemeği"],
      ],
      not: "Dozunda olunca insanı geliştirir; hele sardunyalar söz konusuysa.", zorluk: 2,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Çocuklar", "Bodrum", "Ayak sesi", "Şebeke yok", "Elektrik kesintisi"],
        ["Orman", "Fener", "Çatırtı", "Kamp çadırı", "Yağmur"],
        ["Yüksek kat", "Cam köprü", "Teleferik", "Kayak hocası", "Rüzgâr uğultusu"],
      ],
      not: "Seni ve sevdiklerini korumak için var; beden önce davranır, akıl sonra yetişir.", zorluk: 1,
    },
    "Kaygı": {
      kartlar: [
        ["Müdür odası", "Koridor", "Tahlil sonucu", "Söylenti", "Yatağa girince"],
        ["Kira artışı", "Banka ekstresi", "Takvim", "Gece üç", "Hesap makinesi"],
        ["Genç sürücü", "Islak asfalt", "Geç saat", "Cevapsız çağrı", "Pencere başı"],
      ],
      not: "Zihnin henüz olmamış şeylere hazırlanma çabası; şimdiye dönmek sesini kısar.", zorluk: 2,
    },
    "Utanç": {
      kartlar: [
        ["Veli toplantısı", "Mikrofon", "Öğretmen", "Dedikodu", "Banka kartı"],
        ["Eski komşu", "Pazar yeri", "Ödenmemiş borç", "Küçük yalan", "Kapı önü"],
        ["Eşin ailesi", "Tanışma", "Kırılan biblo", "Saklanan parça", "Tatlı servisi"],
      ],
      not: "Kendimize yönelttiğimiz sert bir bakış; hata yapmak seni değersiz yapmaz.", zorluk: 2,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Kayınbirader", "Kılavuz", "Vergi formu", "Kavşak", "Yabancı dil"],
        ["Akıllı telefon", "Şifre", "Teknik destek", "Güncelleme", "Menü"],
        ["İki doktor", "Farklı teşhis", "Reçete", "Prospektüs", "Eczane"],
      ],
      not: "Zihnin yeni bilgiyi yerleştirmeye çalışması; bilmemek, öğrenmenin ilk adımıdır.", zorluk: 2,
    },
    "Güvensizlik": {
      kartlar: [
        ["Şık arkadaşlar", "Silinen taslak", "Ayna", "Restoran rezervasyonu", "Kapı eşiği"],
        ["Ekip toplantısı", "Sunum öncesi", "Kıyafet", "Koridor sohbeti", "Beğeni sayısı"],
        ["Ünlü misafir", "Fırın yemeği", "Tuz", "Tadına bakış", "Kısa sessizlik"],
      ],
      not: "İç eleştirmenin sesi çok yükseldiğinde gelir; çoğu zaman kimse senin kadar bakmıyor.", zorluk: 3,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Bit pazarı", "Piyano", "Yıllar sonra", "Tren camı", "Satılık ev"],
        ["Antikacı", "Eski fiyat", "Para kesesi", "Geçen yaz", "Dönüş yolu"],
        ["Konservatuvar", "Çocukluk düşü", "Başka meslek", "Sınav yılı", "Orkestra çukuru"],
      ],
      not: "Alamadığın şey, aslında neyi sevdiğini fısıldar; içinde kalan küçük bir istek.", zorluk: 3,
    },
    "Yetersizlik": {
      kartlar: [
        ["Bebek", "Kayınvalide", "Kırmızı kalem", "İlk iş günü", "Yüksek raf"],
        ["Yeni şef", "Bilgisayar programı", "Genç meslektaş", "Sistem hatası", "Eğitim videosu"],
        ["Ortaokullu", "Matematik", "Çocuğun sorusu", "Mutfak masası", "Silgi"],
      ],
      not: "Herkes bir şeyi ilk kez yaparken acemidir; öğrenmek zaman ister.", zorluk: 2,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Patronun eşi", "Kuaför", "Yırtık çorap", "Yanlış isim", "Fazla övgü"],
        ["Ev sahibesi", "Tuzlu kahve", "Asansör aynası", "Açık fermuar", "Doğum günü şarkısı"],
        ["Öğretmenim", "Market kasası", "Eksik para", "Arkadaki kuyruk", "Kart reddi"],
      ],
      not: "Küçük bir pot, büyük bir insanlık hâli; gülüp geçebilmek en güzel çıkış.", zorluk: 1,
    },
    "Tedirginlik": {
      kartlar: [
        ["Konuşkan yolcu", "Sahipsiz çanta", "Son durak", "Sessiz telefon", "Kapalı perde"],
        ["Üst kat kiracısı", "Tıkırtı", "Apartman girişi", "Bekleyen araba", "Sönen lamba"],
        ["Fazla nazik satıcı", "Sözleşme", "Küçük yazılar", "Acele", "İmza yeri"],
      ],
      not: "Adı konmamış bir \"bir şeyler ters\" hissi; içgüdüne kulak vermek her zaman meşru.", zorluk: 3,
    },
    "Panik": {
      kartlar: [
        ["Misafirler", "Duman", "Kalkışa az kala", "Asansör", "\"Geldim sayılır\""],
        ["Patron", "Kayıp dosya", "Beş dakika", "Biten pil", "Toplantı salonu"],
        ["Küçük yeğen", "Kalabalık çarşı", "Bir an", "Anons", "Kırmızı mont"],
      ],
      not: "Alarm sisteminin en yüksek sesi; dalga gibi yükselir ve mutlaka geri çekilir.", zorluk: 1,
    },
  },

  /* ════════════════════ ÇOCUK (7-12) ════════════════════ */
  cocuk: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Mahalle çocuğu", "Bisiklet", "Sokak", "Kapı", "Kum havuzu"],
        ["Üst sınıf", "Kırık oyuncak", "Otobüs durağı", "Defter", "Her gün"],
        ["Komşunun kedisi", "Çiçek tarhı", "Çit", "Top", "Pencere"],
      ],
      not: "Çok kırılınca böyle sert bir his olabilir. Bir büyüğe anlat.", zorluk: 3, cocukModu: false,
    },
    "Kızgınlık": {
      kartlar: [
        ["Ağabey", "Bir kule", "Çamur", "Yeni tişört", "Banyo kapısı"],
        ["Kız kardeş", "Bozuk tablet", "Kaydırak", "Oyun sırası", "Cumartesi"],
        ["Sınıf arkadaşı", "Kırık kalem", "Resim ödevi", "Kantin kuyruğu", "Öğle arası"],
      ],
      not: "Kızmak çok normal. Önce derin nefes, sonra kelimelerle anlat!", zorluk: 1, cocukModu: true,
    },
    "Arzu": {
      kartlar: [
        ["Çikolata", "Yaz sıcağı", "Market rafı", "Teyze", "Bisiklet zili"],
        ["Pastane", "Cam kavanoz", "Harçlık", "Bakkal", "Yılbaşı"],
        ["Oyuncak dükkânı", "Kanarya", "Pazar günü", "Ablam", "Kırmızı kutu"],
      ],
      not: "Bir şeyi çok istemek normal; beklemeyi de öğrenebiliriz.", zorluk: 2, cocukModu: false,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Fırın", "Havuç keki", "Babaanne", "Mutfak masası", "Kedi"],
        ["Kargo", "Kapı zili", "Doğum günü", "Apartman", "Kardeş"],
        ["Salıncak", "Park", "Tost makinesi", "Kuzen", "Yeni oyun"],
      ],
      not: "Beklemek zor! Şarkı söylemek ya da saymak zamanı kısaltır.", zorluk: 1, cocukModu: true,
    },
    "İnat": {
      kartlar: [
        ["Brokoli", "Yatma saati", "Dede", "Panda", "Kırmızı çizme"],
        ["Yağmurluk", "Küçük fil", "Banyo saati", "Ayakkabılık", "Sabun"],
        ["Saç tarağı", "Ödev defteri", "Kaplan yavrusu", "Park çıkışı", "Sabah"],
      ],
      not: "Bazen \"hayır\" demek isteriz, normal! Ortada buluşmak işe yarar.", zorluk: 2, cocukModu: true,
    },
    "İsyan": {
      kartlar: [
        ["Kral", "Karıncalar", "Saray mutfağı", "Şeker", "Meydan"],
        ["Okul müdürü", "Forma", "Teneffüs", "Bahçe kapısı", "Sınıf"],
        ["Tavuklar", "Çiftçi", "Çit kapısı", "Toplantı", "Horoz sesi"],
      ],
      not: "Kural haksız gelince itiraz etmek normal; sakin konuşmak işe yarar.", zorluk: 3, cocukModu: true,
    },
    "Hınç": {
      kartlar: [
        ["Not defteri", "Eski arkadaş", "Kış", "Yarım oyun", "Merdiven"],
        ["Yan sıradaki çocuk", "Parti", "Toz", "Geçen yaz", "Taş"],
        ["Gizli defter", "Yarış", "Kaybedilen maç", "Bodrum", "Yıl sonu"],
      ],
      not: "Eski kırgınlıkları bir büyüğe anlatmak yükü hafifletir.", zorluk: 3, cocukModu: false,
    },
    "Tutku": {
      kartlar: [
        ["Dinozor", "Keman", "Futbol", "Her sabah", "Geç saat"],
        ["Gitar teli", "Teleskop", "Yüzme", "Pijama", "Kitaplık"],
        ["Satranç tahtası", "Bale", "Böcek koleksiyonu", "El feneri", "Atölye"],
      ],
      not: "Bir şeyi tüm kalbinle sevmek, seni sen yapan şeylerden biri.", zorluk: 3, cocukModu: false,
    },
    "Hırs": {
      kartlar: [
        ["Kumbara", "Havuz", "Erken kalkış", "Yüzme gözlüğü", "Babam"],
        ["Çıkartma albümü", "Sincap", "Defter", "Yağmurlu sabah", "Abi"],
        ["Video oyunu", "Kartal", "Bilgi yarışması", "Kütüphane", "Masa lambası"],
      ],
      not: "En iyisi olmak istemek güç verir; dinlenmek de kazanmaktır.", zorluk: 3, cocukModu: true,
    },
    "Aşk": {
      kartlar: [
        ["Prenses", "Saray bahçesi", "Mektup", "Kayık", "Pazar yeri"],
        ["Kuğular", "Köprü", "Mendil", "Akordeon", "Bahar"],
        ["Prens", "Değirmenci kızı", "Ekmek fırını", "At arabası", "Pencere"],
      ],
      not: "Birini çok özel bulmak güzel bir his; büyüdükçe daha iyi anlarsın.", zorluk: 2, cocukModu: false,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Bavul", "Roket", "Yarın", "Kuzenler", "Lunapark"],
        ["Kurdele", "Ayakkabı kutusu", "Arife gecesi", "Sihirli kapı", "Hayvanat bahçesi"],
        ["Perde", "Uçak", "Gizli plan", "Hazine haritası", "Saat sekiz"],
      ],
      not: "Güzel bir şeyi beklerken içindeki kıpır kıpır his, işte bu!", zorluk: 1, cocukModu: true,
    },
    "Coşku": {
      kartlar: [
        ["Stadyum", "Atkı", "Bayram sabahı", "Balkon", "İlk kar"],
        ["Konser", "Tef", "Mahalle sokağı", "Amca", "Pamuk şeker"],
        ["Su parkı", "Yunuslar", "Kaydırak", "Bando", "Okulun son günü"],
      ],
      not: "Sevinç içine sığmayınca zıplarsın, bağırırsın. Ne güzel!", zorluk: 2, cocukModu: true,
    },
    "Merak": {
      kartlar: [
        ["Kilitli kutu", "Ayak izi", "Dedenin dolabı", "Kuyu", "Bahçe duvarı"],
        ["Mikroskop", "Uzaylı", "Karınca yuvası", "Deniz dibi", "Eski radyo"],
        ["Yeni komşu", "Çatı katı", "Şişedeki mektup", "Mağara ağzı", "Tilki"],
      ],
      not: "Merak, yeni şeyler öğrenmenin anahtarı. Soru sormaya devam!", zorluk: 1, cocukModu: true,
    },
    "Cesaret": {
      kartlar: [
        ["Yüksek ağaç", "Mağara", "Küçük fare", "İlk gün", "Kaykay"],
        ["Sınıfın önü", "Kocaman köpek", "Kırık cam", "Kale kapısı", "Küçük kardeş"],
        ["Derin su", "Aşı günü", "Kertenkele", "Kalabalık salon", "Gece yürüyüşü"],
      ],
      not: "Cesaret korkmamak değil; korksan da denemek demek!", zorluk: 1, cocukModu: true,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Sihirbaz", "Papağan", "Hediye paketi", "Okul servisi", "Temmuz"],
        ["İnek", "Çiftlik evi", "Kuaför", "Yumurta", "Patlamış mısır"],
        ["Elma ağacı", "Muz", "Tavşan", "Dolap", "Öğretmen"],
      ],
      not: "Beklemediğin bir şey olunca böyle olmak çok doğal!", zorluk: 1, cocukModu: true,
    },
    "Heves": {
      kartlar: [
        ["Boya kutusu", "Gitar", "Pazartesi", "Fidan", "Kurs"],
        ["Krampon", "Aşçı şapkası", "Dedenin mutfağı", "Tarif defteri", "Bahar sabahı"],
        ["Kamp çadırı", "Sihir kitabı", "Tamir çantası", "Eylül", "Model uçak"],
      ],
      not: "Yeni bir şeye başlamak için can atmak çok güzel!", zorluk: 2, cocukModu: true,
    },
    "İlham": {
      kartlar: [
        ["Bulut", "Boş sayfa", "Otobüs camı", "Kediler", "Gece yarısı"],
        ["Örümcek ağı", "Ressam", "Sonbahar yaprağı", "Duş", "Masal"],
        ["Piyano", "Rüya", "Kâğıt uçak", "Ninem", "Kuş ötüşü"],
      ],
      not: "Fikirler bazen birden gelir! Yanında hep bir defter olsun.", zorluk: 3, cocukModu: true,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Karton kutu", "Robot", "Çorap", "Cumartesi", "Kumsal"],
        ["Pijama partisi", "Eski perde", "Hamur", "Uzay gemisi", "Yağmurlu öğle"],
        ["Tencere kapağı", "Mutfak", "Masa oyunu", "Makas", "Düğme kutusu"],
      ],
      not: "Hayal edip yeni bir şey yapmak harika! Kutu bile roket olur.", zorluk: 2, cocukModu: true,
    },
    "Şevk": {
      kartlar: [
        ["Bahçıvan", "Kova", "Şenlik", "Bisiklet tamiri", "Öğle güneşi"],
        ["Çiftlik", "Tırmık", "Hasat", "Traktör", "Tatil sonu"],
        ["Temizlik günü", "Süpürge", "Takım çalışması", "Komşular", "Radyo"],
      ],
      not: "Sevdiğin işi yaparken enerjin hiç bitmiyorsa, buna şevk denir.", zorluk: 3, cocukModu: false,
    },
    "Büyülenme": {
      kartlar: [
        ["Yıldızlar", "Akvaryum", "Dedenin teknesi", "Kelebek", "Yaz gecesi"],
        ["Ateş böceği", "Kar küresi", "Kamp", "Mum ışığı", "Ninemin köyü"],
        ["Balina", "Gemi güvertesi", "Dev ağaç", "Sirk çadırı", "Ay tutulması"],
      ],
      not: "Bir güzellik seni içine çekince zaman durur gibi olur.", zorluk: 2, cocukModu: true,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Doğum günü", "Babaanne", "Salıncak", "Bahçe", "Şarkı"],
        ["Kumdan kale", "Teyze", "Kırmızı bisiklet", "Karpuz", "Yaz akşamı"],
        ["Yeni arkadaş", "Kedi yavrusu", "Kamyonet", "Mahalle", "Pazar kahvaltısı"],
      ],
      not: "Mutluluk paylaştıkça büyür. Bugün seni ne gülümsetti?", zorluk: 1, cocukModu: true,
    },
    "Neşe": {
      kartlar: [
        ["Dayı", "Sabun köpüğü", "Su tabancası", "Köpek yavrusu", "Yaz öğlesi"],
        ["Maymun", "Yastık", "Babamın şapkası", "Çamur birikintisi", "Saklambaç"],
        ["Kartopu", "Top", "Kızak", "Komşu çocukları", "Eldiven"],
      ],
      not: "Kahkaha atmak bedene de iyi gelir. Gül, güldür!", zorluk: 1, cocukModu: true,
    },
    "Umut": {
      kartlar: [
        ["Tohum", "Kayıp kedi", "Pencere", "Sabah", "Bahar"],
        ["Kayık", "Ada", "Martılar", "Yarın sabah", "Tırtıl"],
        ["Hastane", "Futbol seçmesi", "Kuş yuvası", "Telefon", "Kayıp mektup"],
      ],
      not: "Zor olsa da güzel günler geleceğine inanmak çok güçlü bir his.", zorluk: 2, cocukModu: true,
    },
    "Gurur": {
      kartlar: [
        ["Resim", "Karne", "Sahne", "Antrenör", "Dede"],
        ["Rozet", "Mahalle bakkalı", "Ev yapımı kek", "Bilim fuarı", "Fotoğraf"],
        ["Ayakkabı bağı", "Deniz", "Annem", "Tahta oyuncak", "Sınıf panosu"],
      ],
      not: "Emeğini görmek güzeldir. Kendinle gurur duymayı hak ediyorsun!", zorluk: 1, cocukModu: true,
    },
    "Özgürlük": {
      kartlar: [
        ["Bayır", "Çayır", "Yaz tatili", "Bisiklet", "Rüzgâr"],
        ["Muhabbet kuşu", "Köy evi", "Yelkenli", "Balon yolculuğu", "Kıyı"],
        ["Yalınayak", "Tay", "Okul çıkışı", "Orman yolu", "Kendi odam"],
      ],
      not: "İstediğin gibi koşup oynayabilmek harika! Kanat açmak gibi.", zorluk: 1, cocukModu: true,
    },
    "Tatmin": {
      kartlar: [
        ["Yapboz", "Karınca", "Temiz oda", "Kardan adam", "Akşam üstü"],
        ["Lego gemi", "Dolu sepet", "Son sayfa", "Boyanmış çit", "Kurumuş boya"],
        ["Örgü", "Yaprak yığını", "Kumdan heykel", "Sincap", "Bahçe hortumu"],
      ],
      not: "Bir işi sonuna kadar bitirmek içini doyurur. Tadını çıkar!", zorluk: 3, cocukModu: true,
    },
    "Keyif": {
      kartlar: [
        ["Kakao", "Hamak", "Pazar sabahı", "Tekir", "Battaniye"],
        ["Limonata", "Serin gölge", "Yaz evi", "Çizgi roman", "Öğle uykusu"],
        ["Köpük banyosu", "Kestane", "Terlik", "Kış akşamı", "Ayı"],
      ],
      not: "Küçük güzel anların tadını çıkarmak da bir beceri!", zorluk: 2, cocukModu: true,
    },
    "Rahatlama": {
      kartlar: [
        ["Diş hekimi", "Sınav", "Pijama", "Eve dönüş", "Zil"],
        ["Kalabalık market", "Annemin sesi", "Cüzdan", "Güvercin", "Kar yağışı"],
        ["Uçak inişi", "Ağır sırt çantası", "Perde kapanışı", "Yumuşak yatak", "Deve"],
      ],
      not: "Endişe bitince beden gevşer. \"Oh be!\" demek gibi.", zorluk: 1, cocukModu: true,
    },
    "Özgüven": {
      kartlar: [
        ["Mikrofon", "Okul gösterisi", "Ayna", "Kaptan", "Atlama tahtası"],
        ["Sınıf başkanı", "Yeni okul", "Tahta önü", "Yarışma sahnesi", "Seçim günü"],
        ["Kalabalık şehir", "Metro", "Sunum", "Renkli saç", "Pastane siparişi"],
      ],
      not: "Kendine inanmak, yeni şeyleri denemeyi kolaylaştırır. Sen yapabilirsin!", zorluk: 2, cocukModu: true,
    },
    "Zafer": {
      kartlar: [
        ["Spor salonu", "Koşu ayakkabısı", "Minik ejderha", "Satranç", "Düdük"],
        ["Halat çekme", "Takım bayrağı", "Dev robot", "Son saniye", "Tepe"],
        ["Bulmaca kitabı", "Dedem", "Mahalle turnuvası", "Küçük balık", "Gökyüzü"],
      ],
      not: "Emek verip başarınca kutlamak güzel. Rakibine de nazik ol!", zorluk: 1, cocukModu: true,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Dede", "Hasta gün", "Örgü atkı", "Sıcak çorba", "Köpeğim"],
        ["Kedim", "Deniz taşı", "Akşam masalı", "Kardeşim", "Bahçe kapısı"],
        ["Fil ailesi", "Kurabiye kokusu", "Annemin eli", "Yolculuk", "Pazar ziyareti"],
      ],
      not: "Sevgi, birine \"iyi ki varsın\" demek gibi. Bugün kime sarıldın?", zorluk: 1, cocukModu: true,
    },
    "Şefkat": {
      kartlar: [
        ["Bebek", "Yavru kuş", "Yara bandı", "Gece lambası", "Yuva"],
        ["Oyuncak hastanesi", "Sıcak süt", "Kardeşin dizi", "Islak tavşan", "Nezle"],
        ["Solmuş fide", "Nine", "Kaplumbağa yavrusu", "Sulama", "Kış sabahı"],
      ],
      not: "Küçüklere nazikçe bakmak, kalbinin ne kadar yumuşak olduğunu gösterir.", zorluk: 2, cocukModu: true,
    },
    "Güven": {
      kartlar: [
        ["Baba", "Deniz", "Köprü", "İp merdiven", "Fener"],
        ["Abla", "Bisiklet dersi", "Ağaç dalı", "Kalın halat", "Sıcak ev"],
        ["Veteriner", "Okul gezisi", "Anahtar", "Orman", "Çadır"],
      ],
      not: "Yanında olan insanlar dünyayı kolaylaştırır. Senin için onlar kim?", zorluk: 2, cocukModu: true,
    },
    "Merhamet": {
      kartlar: [
        ["Sokak köpeği", "Soğuk gece", "Şemsiye", "Yaşlı adam", "Kaldırım"],
        ["Düşen çocuk", "Yarım sandviç", "Okul yolu", "Islak güvercin", "Kış rüzgârı"],
        ["Barınak", "Sahil", "Kırık sepet", "Kedi", "Sağanak"],
      ],
      not: "Başkasının zor anını görüp yardım etmek istemek çok değerli.", zorluk: 2, cocukModu: true,
    },
    "Şükran": {
      kartlar: [
        ["Komşu teyze", "Börek", "Postacı", "Kayıp eldiven", "Hasta yatağı"],
        ["Öğretmen", "Ağaçtaki uçurtma", "Sofra", "Bozuk bisiklet", "Bayram"],
        ["Ekmek", "Fırıncı", "Yağmur damlası", "Köpek", "Resimli kart"],
      ],
      not: "Sana iyilik yapanı fark edip teşekkür etmek kalbi büyütür.", zorluk: 3, cocukModu: true,
    },
    "Huzur": {
      kartlar: [
        ["Anneanne", "Yorgan", "Yağmur sesi", "Ağaç ev", "Dere"],
        ["Deniz kenarı", "Yaz sabahı", "Bahçe", "Ihlamur", "Gece masalı"],
        ["Çam ormanı", "Şömine", "Kitap köşesi", "Kuzu yünü", "Kar"],
      ],
      not: "Her şeyin yerli yerinde olduğu tatlı bir his. Çok güzel!", zorluk: 2, cocukModu: true,
    },
    "Bağışlama": {
      kartlar: [
        ["Sakar ayı", "Yırtık resim", "Ertesi gün", "Çiçek", "Küçük kardeş"],
        ["Kırık bardak", "Kum kovası", "Kurabiye", "Ormanın tilkisi", "Gün batımı"],
        ["Sökük ayıcık", "Yapıştırıcı", "Yağmur sonrası", "Kirpi ailesi", "Tahta köprü"],
      ],
      not: "Affetmek, içindeki ağır taşı bırakmak gibi. Hafiflersin!", zorluk: 2, cocukModu: true,
    },
    "Aidiyet": {
      kartlar: [
        ["İzci", "Takım tişörtü", "Sınıf fotoğrafı", "Koro", "Otobüs"],
        ["Eski albüm", "Mahalle maçı", "Babaannemin evi", "Kamp otobüsü", "Bayram sofrası"],
        ["Kulüp", "Kamp ateşi", "Kuzu", "Okul marşı", "Sıra arkadaşı"],
      ],
      not: "Bir gruba katılmak, \"ben de buradayım\" demek. Herkesin bir yeri var.", zorluk: 3, cocukModu: true,
    },
    "Empati": {
      kartlar: [
        ["Arkadaşım", "Dondurma", "Okul koridoru", "Geçen yıl", "Yabancı dil"],
        ["Yeni öğrenci", "Kayıp ördek", "Yırtık çanta", "İlk hafta", "Hatıra"],
        ["Kuş", "Yaşlı at", "Susamış çiçek", "Dede bastonu", "Ters dönen böcek"],
      ],
      not: "Başkasının ne hissettiğini anlamak bir süper güç!", zorluk: 3, cocukModu: true,
    },
    "Sakinlik": {
      kartlar: [
        ["Göl", "Ders arası", "Akşam", "Fırtına", "Tüy"],
        ["Bulut izlemek", "Koala", "Kaybolan top", "Pencere kenarı", "Sabah sisi"],
        ["Denizanası", "Yüzen yaprak", "Kayık", "Rüzgâr gülü", "Gece"],
      ],
      not: "Yavaş nefes, içindeki dalgaları durultur. Bu bir süper güç!", zorluk: 3, cocukModu: true,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Kırmızı balon", "Oyuncak ayı", "Son gün", "Saksı", "Oda"],
        ["Taşınma kamyonu", "Otobüs", "Yarım resim", "Cuma", "Arkadaşın evi"],
        ["Kaybolan kolye", "Su birikintisi", "Göçmen kuşlar", "Tatil", "Islak kum"],
      ],
      not: "Ağlamak ve içinin buruk olması normal. Bir sarılma çok iyi gelir.", zorluk: 1, cocukModu: true,
    },
    "Özlem": {
      kartlar: [
        ["Tren", "Kazak", "Kuzen", "Kartpostal", "Köy"],
        ["Eski ev", "Hırka", "Yaz kampı", "Ay", "Telefon sesi"],
        ["Gemici", "Liman", "Plak", "Kış tatili", "Uzay istasyonu"],
      ],
      not: "Birini ne kadar sevdiğini gösterir. Ona bir resim çizebilirsin!", zorluk: 1, cocukModu: true,
    },
    "Yalnızlık": {
      kartlar: [
        ["Astronot", "Park", "Tablet", "Kutup ayısı", "Pazar akşamı"],
        ["Tekne", "Teneffüs köşesi", "Tepe", "Kar tanesi", "Akşam yemeği"],
        ["Yeni mahalle", "Deniz kabuğu", "Apartman bahçesi", "Fener bekçisi", "Yaz ortası"],
      ],
      not: "Herkes bazen böyle hisseder. \"Gel oynayalım\" demek işe yarar.", zorluk: 1, cocukModu: true,
    },
    "Pişmanlık": {
      kartlar: [
        ["Kaçan otobüs", "Son kurabiye", "Unutulan ödev", "Dün akşam", "Arkadaşın oyuncağı"],
        ["Acele", "Dökülen boya", "Kardeşin kulesi", "Çatlak saksı", "Ertesi hafta"],
        ["Giden dondurmacı", "Taşınan arkadaş", "Yarım şarkı", "Kaçırılan gol", "Yaz sonu"],
      ],
      not: "\"Keşke\" demek, bir dahakine farklı yapmayı öğretir. Hata yapmak normal.", zorluk: 2, cocukModu: true,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["Piknik", "Yağmur", "Dükkân", "Kutu", "Söz"],
        ["Büyük paket", "Pasta", "Plaj", "Bilet", "Pazar"],
        ["Yeni oyuncak", "Maç günü", "Balon", "Oyun parkı", "Sinema"],
      ],
      not: "Beklediğin olmayınca için söner, normal. Yeni bir plan yapabilirsin!", zorluk: 1, cocukModu: true,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["İp atlama", "Kantin", "Bank", "Davetiye", "Bahçe"],
        ["Takım seçimi", "Sınıf gezisi", "Yakan top", "Pijama gecesi", "Öğle masası"],
        ["Gizli kulüp", "Yeni şehir", "Grup fotoğrafı", "Yağmurlu teneffüs", "Merdiven altı"],
      ],
      not: "Oyuna alınmamak çok acıtır. Bu senin suçun değil; bir büyüğe anlat.", zorluk: 2, cocukModu: true,
    },
    "Boşluk": {
      kartlar: [
        ["Radyo", "Tavan", "Öğleden sonra", "Pencere camı", "Musluk"],
        ["Uzaktan kumanda", "Durgun su", "Kapalı perde", "Salı", "Çakıl"],
        ["Ev", "Kum", "Kanepe", "Bahçe sandalyesi", "Duvar"],
      ],
      not: "Bazen hiçbir şey hissetmeyiz. Bir büyüğe anlatmak iyi gelir.", zorluk: 3, cocukModu: false,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Arı", "Sırt çantası", "Uzun hafta", "Ödev", "Yüzme kursu"],
        ["At", "Merdiven", "Kova", "Perşembe", "Piyano dersi"],
        ["Market poşeti", "Yokuş", "Mutfak tezgâhı", "Matematik", "Çalar saat"],
      ],
      not: "Çok yorulunca dinlenmek tembellik değil, ihtiyaç.", zorluk: 3, cocukModu: false,
    },
    "Çaresizlik": {
      kartlar: [
        ["Sıkı kavanoz", "Ağaçtaki kedi", "Minik böcek", "Yüksek raf", "Bozuk asansör"],
        ["Akıntı", "Uçurtma", "Çamurlu yol", "Minik kayık", "Nehir kıyısı"],
        ["Şifreli kapı", "Düğümlü bağcık", "Serçe", "Dikenli çalı", "Kaçan tren"],
      ],
      not: "Hiçbir şey işe yaramıyor gibiyse yardım istemek en akıllıca adım.", zorluk: 2, cocukModu: true,
    },
    "Melankoli": {
      kartlar: [
        ["Deniz feneri", "Ekim", "Müzik kutusu", "Martı", "Eski sokak"],
        ["Eski iskele", "Tozlu piyano", "Tren camı", "Kasım", "Bisiklet"],
        ["Fotoğraf albümü", "Dedenin şapkası", "Saat kulesi", "Sis", "Leylekler"],
      ],
      not: "Hafif kederli günler de geçer; sevdiğin bir şarkı iyi gelir.", zorluk: 3, cocukModu: false,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Paten", "Dağ yolu", "Kunduz", "Çizik", "Dizlik"],
        ["Bahçe çiti", "Tırmanma duvarı", "Düğüm", "Yağmurlu antrenman", "Kar fırtınası"],
        ["Balıkçı", "Bisiklet zinciri", "Harf defteri", "Taşlı yol", "Sabah koşusu"],
      ],
      not: "Düşüp yeniden kalkmak seni güçlü yapar. Vazgeçmediğin için tebrikler!", zorluk: 2, cocukModu: true,
    },
    "Hayranlık": {
      kartlar: [
        ["İtfaiyeci", "Poster", "Abla", "Akrobat", "Çizgi film"],
        ["Bilim insanı", "Pilot", "Uçak gösterisi", "Dedenin hikâyesi", "Havaalanı"],
        ["Balerin", "Usta aşçı", "Dev gemi", "Bahar gösterisi", "Okul salonu"],
      ],
      not: "Birini örnek almak, senin de neler yapabileceğini gösterir.", zorluk: 2, cocukModu: true,
    },
    "Sadakat": {
      kartlar: [
        ["En iyi arkadaş", "Bileklik", "Yeni kulüp", "Okul bahçesi", "Bekçi köpek"],
        ["İstasyon", "Köpek tasması", "Her akşam", "Tren rayı", "Midilli"],
        ["Kaybeden takım", "Fırtınalı yol", "İkiz sincaplar", "Yardım çağrısı", "Kale"],
      ],
      not: "Zor anda arkadaşının yanında durmak, gerçek dostluğun işaretidir.", zorluk: 3, cocukModu: true,
    },
    "Sorumluluk": {
      kartlar: [
        ["Hamster", "Sınıf kitaplığı", "Ev anahtarı", "Saksı çiçeği", "Çoban"],
        ["Bebek arabası", "Kardeşin eli", "Alışveriş listesi", "Akşam altı", "Fırın ekmeği"],
        ["Kuş yemliği", "Çöp poşeti", "Yavru köpek", "Kaktüs", "Her öğlen"],
      ],
      not: "Bir işi üstlenip yapmak büyüdüğünü gösterir. Aferin sana!", zorluk: 2, cocukModu: true,
    },
    "Kıskançlık": {
      kartlar: [
        ["Kardeş", "Parlak ayakkabı", "Kucak", "Misafirler", "Hediye"],
        ["İki arkadaş", "Yeni çocuk", "Gizli şaka", "Ortak oyun", "Öğretmen"],
        ["Kuzenin bisikleti", "Altın etiket", "Ön sıra", "Sahne ışığı", "Komşu kızı"],
      ],
      not: "Bunu hissetmek normal; sevgi azalmaz, kalpte herkese yer var.", zorluk: 1, cocukModu: true,
    },
    "Adalet": {
      kartlar: [
        ["Üç sincap", "Pasta dilimi", "Maç", "Sıra", "Çekiliş"],
        ["Teneffüs zili", "Kutu oyunu", "Yazı tura", "Ayı ve tilki", "Kurabiye tabağı"],
        ["Yaşlı fil", "Orman toplantısı", "Kaybolan fındık", "Tavşan", "Ağaç kovuğu"],
      ],
      not: "Herkese eşit davranılmasını istemek çok değerli bir his.", zorluk: 3, cocukModu: true,
    },
    "Suçluluk": {
      kartlar: [
        ["Vazo", "Kavanoz", "Ayak sesleri", "Leke", "Yastık"],
        ["Bisküvi", "Ev kedisi", "Dolap içi", "Yemek masası", "Merdiven gıcırtısı"],
        ["Ödünç kitap", "Oyuncak uçak", "Islak sayfa", "Teneffüs sonrası", "Kapı aralığı"],
      ],
      not: "Hata herkesin başına gelir. Söylemek içini hafifletir.", zorluk: 2, cocukModu: true,
    },
    "Kibir": {
      kartlar: [
        ["Bayram ziyareti", "Yılbaşı partisi", "Spor araba", "Boş tribün", "Kurbağa"],
        ["Matematik dersi", "Altın düğme", "Heykel", "Saray", "Sahne arkası"],
        ["Gümüş bisiklet", "Bahçe partisi", "Kedi", "Uzun saç", "Yeni mont"],
      ],
      not: "Herkes bazen hava atar. Başkalarını dinlemek seni daha sevilen yapar.", zorluk: 3, cocukModu: true,
    },
    "Onur": {
      kartlar: [
        ["Şövalye", "Cüzdan", "El sıkışma", "Sınav", "Kopya"],
        ["Bakkal amca", "Bulunan para", "Kalkan", "Market", "Takım kaptanı"],
        ["Pazartesi töreni", "Madalyon", "Hakem", "Penaltı", "Sabah güneşi"],
      ],
      not: "Doğru olanı yapınca kendine saygın artar.", zorluk: 3, cocukModu: false,
    },
    "Rekabet": {
      kartlar: [
        ["Çita", "Su balonu", "Komşu çocuğu", "Bilye", "Merdiven"],
        ["İki kardeş", "Masa tenisi", "Yarış arabası", "Son tur", "Yan bahçe"],
        ["İki karga", "En yüksek dal", "Hazine avı", "Spor günü", "Cuma"],
      ],
      not: "Yarışmak eğlenceli ve seni geliştirir. Sonunda el sıkışmayı unutma!", zorluk: 2, cocukModu: true,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Gök gürültüsü", "Kiler", "Kuzu", "Banyo", "Koridor"],
        ["Kalabalık çarşı", "Kamp alanı", "Tavşan yavrusu", "Akşam", "Uzun tünel"],
        ["Havlayan köpek", "Dönme dolap", "Yüksek balkon", "Elektrik kesintisi", "Fare deliği"],
      ],
      not: "Korkmak seni korumak için var. Bir büyüğün elini tutmak iyi gelir.", zorluk: 1, cocukModu: true,
    },
    "Kaygı": {
      kartlar: [
        ["Okul çantası", "Duvar saati", "Kirpi", "Gösteri", "Kalabalık"],
        ["Okuma sırası", "Ders zili", "Yarınki maç", "Fındık faresi", "Pazar gecesi"],
        ["Servis şoförü", "Hayvan hastanesi", "Telefon zili", "Pencere başı", "Bulutlu hava"],
      ],
      not: "\"Ya olursa?\" düşünceleri normal. Konuşmak ve nefes almak iyi gelir.", zorluk: 2, cocukModu: true,
    },
    "Utanç": {
      kartlar: [
        ["Kostüm", "Tiyatro", "Sınıf", "Annemin arkadaşı", "Kırmızı kalem"],
        ["Kitap okuma", "Düşen tepsi", "Yemekhane", "Su şişesi", "Okul koridoru"],
        ["Yırtık pantolon", "Bale gösterisi", "Fotoğrafçı", "Ördek ayakları", "Kaygan buz"],
      ],
      not: "Herkes bazen saklanmak ister. Hata seni değersiz yapmaz, sen kıymetlisin.", zorluk: 2, cocukModu: true,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Alışveriş merkezi", "İkizler", "Saat", "İki öğretmen", "Bilmece"],
        ["Harita", "Üç kapı", "Yabancı şehir", "Kayıp turist", "Kesirler"],
        ["Büyük mağaza", "Çift başlı ejder", "Tarif", "Yanlış durak", "Bukalemun"],
      ],
      not: "Anlamadığında soru sormak çok akıllıca. Kimse her şeyi bilmez!", zorluk: 2, cocukModu: true,
    },
    "Güvensizlik": {
      kartlar: [
        ["Gözlük", "Zürafa", "Kısa saç", "Yeni sınıf", "Mahalle parkı"],
        ["Diş teli", "Sınıf kapısı", "Çilli yüz", "Kocaman fil", "Fotoğraf günü"],
        ["Bilinmeyen oyun", "Satranç kulübü", "Kum tepesi", "Minik kanguru", "İlk telefon"],
      ],
      not: "Kendinden emin olmamak herkesin başına gelir. Sen olduğun gibi değerlisin.", zorluk: 3, cocukModu: true,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Oyuncakçı", "Kumandalı araba", "Renkli kalem", "Saksağan", "Arka koltuk"],
        ["Doğum günü masası", "Komşunun elması", "Dondurma arabası", "Ayıcık", "Çilekli pasta"],
        ["Arkadaşın köpeği", "Parlak taş", "Pazar tezgâhı", "Uçan balon", "Karga"],
      ],
      not: "Bir şeyi çok istemek normal. Doğum günü listene yazabilirsin!", zorluk: 2, cocukModu: true,
    },
    "Yetersizlik": {
      kartlar: [
        ["Spor öğretmeni", "Origami", "Yüzme dersi", "Sınıf korosu", "Lego seti"],
        ["İngilizce", "Ablanın karnesi", "Kalın kitap", "Ördek", "Basket potası"],
        ["Takla", "Çırak sihirbaz", "Halat tırmanma", "Futbol topu", "Kardeşin çizimi"],
      ],
      not: "Herkesin ayrı bir yeteneği var. Bir şeyi yapamamak seni küçültmez.", zorluk: 2, cocukModu: true,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Ters kazak", "Yanlış isim", "Hapşırık", "Pazar alışverişi", "Kamera"],
        ["Muz kabuğu", "Islak zemin", "Sakız", "Rüzgârlı gün", "Kalabalık asansör"],
        ["Teyzenin övgüsü", "Bebek fotoğrafı", "Adının okunması", "Ters şapka", "Misafir odası"],
      ],
      not: "Yanakların kızarırsa dert etme; herkesin başına gelir, sonra güleriz!", zorluk: 1, cocukModu: true,
    },
    "Tedirginlik": {
      kartlar: [
        ["Kamp gecesi", "Baykuş", "Yabancı sokak", "Asansör", "Bulutlu gök"],
        ["Yeni bakıcı", "Pencere aralığı", "Koku", "Komşunun bahçesi", "Yabancı araba"],
        ["Çalılık", "Durgun hava", "Sallanan tekne", "Orman patikası", "Balık tutma"],
      ],
      not: "Bir şey tuhaf gelince dikkat kesilmek normal. Bir büyüğe sorabilirsin.", zorluk: 2, cocukModu: true,
    },
    "Panik": {
      kartlar: [
        ["Servis", "Tek ayakkabı", "Kapı", "Taşan küvet", "Sabah"],
        ["Kaçan hamster", "Düşen anahtarlık", "Yanan kek", "Çalan telefon", "Misafir"],
        ["Dağılan bilyeler", "Uçan kâğıtlar", "Kopan düğme", "Perde arkası", "Kaçan tavuk"],
      ],
      not: "Her şey birden olunca dur, nefes al, sonra tek tek yap.", zorluk: 1, cocukModu: true,
    },
  },
};

/** age: 'genc' | 'yetiskin' | 'cocuk' → o duygunun kayıtları { kartlar, not, zorluk } (yoksa null) */
export function getEmotionCard(emotion, age) {
  var set = CARDS[age] || CARDS.yetiskin;
  return set[emotion] || null;
}

/** Bu duygu verilen yaş kategorisinde çekilebilir mi? */
export function isPlayable(emotion, age) {
  var c = getEmotionCard(emotion, age);
  return !!c && c.cocukModu !== false;
}
