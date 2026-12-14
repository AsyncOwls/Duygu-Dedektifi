/**
 * duetScenes.js — İkili Sahne modu için ortak durumlar
 *
 * Mekanik: Sahneye iki kişi çıkar. Her biri gizlice bir duygu kartı görür
 * (aynı ya da farklı olabilir). Sonra bu ortak sahne herkese okunur; iki kişi
 * sırayla "bu olay karşısında ne yaptım" diye anlatır. Diğerleri aynı mı farklı
 * mı olduğunu ve iki duyguyu tahmin eder.
 *
 * Yazım kuralı: Sahne "sen" diye hitap eder (her anlatıcı kendi kartını okur; ikisi de aynı olayı yaşar) ve
 * duygu açısından BELİRSİZ olmalıdır: aynı olay en az 3-4 farklı duyguyla
 * (sevinç, kaygı, öfke, merak, özlem...) inandırıcı biçimde anlatılabilmeli.
 * Tek duyguya iten sahne ("piyangoyu kazandın") dualiteyi öldürür.
 *
 * Psikolog revizyonu: hastalık/ölüm, aile içi çatışma, ayrılık haberi ve
 * siber zorbalık çağrıştıran sahneler değiştirildi; renkler yeni aile
 * düzenine (Lacivert = Güç) göre gözden geçirildi.
 *
 * groups: sahnede çıkabilecek renk aileleri (iki duygu da bunlardan çekilir;
 * kartta ve geri sayımda renk noktası olarak herkese gösterilir).
 */

export var DUET_SCENES = {

  /* ════════════════════ YETİŞKİN ════════════════════ */
  yetiskin: [
    { body: "Sabah sana bir mesaj geldi: \"Akşam konuşmamız lazım.\" Başka bir şey yazmıyor.", groups: ['purple', 'orange', 'red', 'blue'] },
    { body: "Patronun seni odasına çağırdı ve kapıyı arkandan kapattı.", groups: ['purple', 'yellow', 'red', 'navy'] },
    { body: "Yıllar sonra çocukluğunun geçtiği mahalleye döndün. Evinin yerinde artık bir kafe var.", groups: ['blue', 'green', 'orange', 'red'] },
    { body: "Uçağın rötar yaptı; yeni kalkış saati belli değil. Havalimanında beklemeye başladın.", groups: ['red', 'green', 'purple', 'orange'] },
    { body: "Eski bir arkadaşın seni düğününe davet etti. Masada eski sevgilin de oturuyor.", groups: ['blue', 'red', 'green', 'navy'] },
    { body: "Ev sahibin kapıyı çaldı: \"Evi satıyorum, üç ayın var.\"", groups: ['red', 'purple', 'blue', 'orange'] },
    { body: "Bir yarışmada finale kaldın. Karşındaki rakip en yakın arkadaşın.", groups: ['navy', 'green', 'purple', 'orange'] },
    { body: "Sokakta yürürken biri yanına gelip \"Seni bir yerden tanıyorum\" dedi ve sarıldı.", groups: ['orange', 'purple', 'yellow', 'green'] },
    { body: "Elektrikler kesildi; telefonunun şarjı da bitmek üzere. Akşam daha yeni başladı.", groups: ['green', 'purple', 'orange', 'red'] },
    { body: "Eski bir evin tavan arasında bir kutu buldun. İçinden kime ait olduğunu bilmediğin mektuplar çıktı.", groups: ['orange', 'blue', 'green', 'purple'] },
    { body: "Toplantının ortasında yöneticin projeni herkesin önünde başkasına verdi.", groups: ['red', 'blue', 'yellow', 'navy'] },
    { body: "Hiç tanımadığın bir şehirde trenden indin. Seni karşılayacak kişi gelmedi.", groups: ['purple', 'orange', 'blue', 'yellow'] },
    { body: "Eski bir arkadaşın yazdı: \"Yıllar önce verdiğimiz sözü hatırlıyor musun? Bu yaz o yolculuğa çıkıyoruz.\"", groups: ['orange', 'purple', 'yellow', 'blue'] },
    { body: "Kırk yaşına girdin. Kapıyı açtığında içeride herkes bekliyordu.", groups: ['yellow', 'green', 'purple', 'blue'] },
    { body: "Komşunun köpeği aylardır her gece havlıyor. Bu gece de başladı.", groups: ['red', 'green', 'purple', 'navy'] },
    { body: "Sana yurt dışında bir iş teklifi geldi. Cevap için yarına kadar süren var.", groups: ['orange', 'purple', 'blue', 'yellow'] },
    { body: "Aile yemeğinde biri bardağına çatalla vurdu: \"Bir dakika susar mısınız? Bir haberim var.\"", groups: ['orange', 'purple', 'yellow', 'red'] },
    { body: "Yolda bir cüzdan buldun. İçinde çok para ve bir aile fotoğrafı var.", groups: ['navy', 'orange', 'green', 'purple'] },
    { body: "Ayrıldığın kişi aylar sonra sana \"Nasılsın?\" diye yazdı.", groups: ['blue', 'red', 'green', 'yellow'] },
    { body: "Çocukluk arkadaşın ünlü oldu ve bir röportajda adını andı.", groups: ['yellow', 'red', 'blue', 'green'] },
    { body: "Emekli oldun. Bugün işe gitmediğin ilk pazartesi.", groups: ['yellow', 'blue', 'orange', 'green'] },
    { body: "Asansörde mahsur kaldın. Yanında hiç tanımadığın biri var.", groups: ['purple', 'green', 'orange', 'red'] },
  ],

  /* ════════════════════ GENÇ (13-17) ════════════════════ */
  genc: [
    { body: "Sınıf grubunda biri senin ilkokuldan bir fotoğrafını paylaştı; altına kalpler ve gülen yüzler geliyor.", groups: ['yellow', 'purple', 'green', 'orange'] },
    { body: "Müdür anonsla adını okudu: \"Hemen müdür odasına.\"", groups: ['purple', 'orange', 'navy', 'red'] },
    { body: "Ailenin taşınma kararı aldığını öğrendin. Yeni okul başka bir şehirde.", groups: ['blue', 'orange', 'red', 'purple'] },
    { body: "En yakın arkadaşın yeni bir gruba katıldı ve teneffüste onlarla oturdu.", groups: ['blue', 'purple', 'green', 'red'] },
    { body: "Sınav kâğıtları dağıtıldı. Öğretmen seninkini en sona bıraktı.", groups: ['purple', 'orange', 'yellow', 'red'] },
    { body: "Okul gezisinde otobüs seni beklemeden hareket etti.", groups: ['purple', 'red', 'yellow', 'orange'] },
    { body: "Hoşlandığın kişi hikâyeni görüntüledi ama hiçbir şey yazmadı.", groups: ['purple', 'blue', 'orange', 'green'] },
    { body: "Okul takımının seçme listesi panoya asıldı. Kalabalığın arasından listeye bakıyorsun.", groups: ['purple', 'yellow', 'orange', 'navy'] },
    { body: "Ailenin tatil sürprizi: yarın sabah ilk kez dalış yapacaksın.", groups: ['orange', 'purple', 'yellow', 'navy'] },
    { body: "İlk defa yalnız başına başka bir şehre otobüsle gidiyorsun.", groups: ['orange', 'purple', 'yellow', 'green'] },
    { body: "Telefonun bir haftalığına elinden alındı.", groups: ['red', 'yellow', 'blue', 'green'] },
    { body: "Okul gösterisinde perde açıldı ama metnini unuttun.", groups: ['purple', 'orange', 'red', 'navy'] },
    { body: "Kardeşin günlüğünü okumuş ve masanın üstüne açık bırakmış.", groups: ['red', 'purple', 'green', 'blue'] },
    { body: "Yeni okulda ilk gün. Kantinde nereye oturacağına karar vermen gerekiyor.", groups: ['purple', 'orange', 'blue', 'yellow'] },
    { body: "Yarışmada ikinci oldun. Birinci olan, kopya çektiğini bildiğin biri.", groups: ['red', 'navy', 'yellow', 'blue'] },
    { body: "Doğum günün geldi ama sabahtan beri kimse bir şey söylemedi.", groups: ['blue', 'red', 'orange', 'purple'] },
    { body: "Öğretmen ödevini sınıfa yüksek sesle okumaya başladı.", groups: ['purple', 'yellow', 'orange', 'navy'] },
    { body: "Eski arkadaşından yıllar sonra mesaj geldi: \"Bir şey itiraf etmem lazım.\"", groups: ['orange', 'purple', 'green', 'red'] },
    { body: "Karne günü. Karnen çantanda, eve gidiyorsun.", groups: ['yellow', 'purple', 'blue', 'green'] },
    { body: "Gece yarısı evde tuhaf bir ses duydun. Herkes uyuyor.", groups: ['purple', 'orange', 'navy', 'green'] },
    { body: "Ailene sürpriz yapmak için evi süsledin. Kapı açıldı ama içeri giren komşun oldu.", groups: ['yellow', 'purple', 'orange', 'blue'] },
    { body: "Grup ödevinde tüm işi sen yaptın. Öğretmen başkasını övdü.", groups: ['red', 'blue', 'navy', 'green'] },
  ],
};

/** Yaşa uygun, oyunda çıkmamış (mümkünse) rastgele bir sahne; exclude: aynısı gelmesin diye sahne metni. */
export function pickDuetScene(age, usedKeys, exclude) {
  var pool = DUET_SCENES[age] || DUET_SCENES.yetiskin;
  var options = pool.filter(function (s) { return s.body !== exclude && (usedKeys || []).indexOf(s.body) === -1; });
  if (!options.length) options = pool.filter(function (s) { return s.body !== exclude; });
  var s = options[Math.floor(Math.random() * options.length)];
  return { title: s.body, body: s.body, groups: s.groups };
}
