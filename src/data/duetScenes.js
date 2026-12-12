/**
 * duetScenes.js — İkili Sahne modu için ortak durumlar
 *
 * Mekanik: Sahneye iki kişi çıkar. Her biri gizlice bir duygu kartı görür
 * (aynı ya da farklı olabilir). Sonra bu ortak sahne herkese okunur; iki kişi
 * sırayla "bu olay karşısında ne yaptım" diye anlatır. Diğerleri aynı mı farklı
 * mı olduğunu ve iki duyguyu tahmin eder.
 *
 * Yazım kuralı: Sahne "siz" diye hitap eder (ikisi de aynı olayı yaşar) ve
 * duygu açısından BELİRSİZ olmalıdır: aynı olay en az 3-4 farklı duyguyla
 * (sevinç, kaygı, öfke, merak, özlem...) inandırıcı biçimde anlatılabilmeli.
 * Tek duyguya iten sahne ("piyangoyu kazandınız") dualiteyi öldürür.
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
    { body: "Sabah ikinize de aynı mesaj geldi: \"Akşam konuşmamız lazım.\" Başka bir şey yazmıyor.", groups: ['purple', 'orange', 'red', 'blue'] },
    { body: "Patronunuz ikinizi odasına çağırdı ve kapıyı arkanızdan kapattı.", groups: ['purple', 'yellow', 'red', 'navy'] },
    { body: "Yıllar sonra çocukluğunuzun geçtiği mahalleye döndünüz. Evinizin yerinde artık bir kafe var.", groups: ['blue', 'green', 'orange', 'red'] },
    { body: "Uçağınız rötar yaptı; yeni kalkış saati belli değil. Havalimanında beklemeye başladınız.", groups: ['red', 'green', 'purple', 'orange'] },
    { body: "Eski bir arkadaşınız düğününe davet etti. Masada eski sevgiliniz de oturuyor.", groups: ['blue', 'red', 'green', 'navy'] },
    { body: "Ev sahibiniz kapıyı çaldı: \"Evi satıyorum, üç ayınız var.\"", groups: ['red', 'purple', 'blue', 'orange'] },
    { body: "Bir yarışmada finale kaldınız. Karşınızdaki rakip en yakın arkadaşınız.", groups: ['navy', 'green', 'purple', 'orange'] },
    { body: "Sokakta yürürken biri yanınıza gelip \"Sizi bir yerden tanıyorum\" dedi ve sarıldı.", groups: ['orange', 'purple', 'yellow', 'green'] },
    { body: "Elektrikler kesildi; telefonlarınızın şarjı da bitmek üzere. Akşam daha yeni başladı.", groups: ['green', 'purple', 'orange', 'red'] },
    { body: "Eski bir evin tavan arasında bir kutu buldunuz. İçinden kime ait olduğunu bilmediğiniz mektuplar çıktı.", groups: ['orange', 'blue', 'green', 'purple'] },
    { body: "Toplantının ortasında yöneticiniz projenizi herkesin önünde başkasına verdi.", groups: ['red', 'blue', 'yellow', 'navy'] },
    { body: "Hiç tanımadığınız bir şehirde trenden indiniz. Sizi karşılayacak kişi gelmedi.", groups: ['purple', 'orange', 'blue', 'yellow'] },
    { body: "Eski bir arkadaşınız yazdı: \"Yıllar önce verdiğimiz sözü hatırlıyor musun? Bu yaz o yolculuğa çıkıyoruz.\"", groups: ['orange', 'purple', 'yellow', 'blue'] },
    { body: "Kırk yaşınıza girdiniz. Kapıyı açtığınızda içeride herkes bekliyordu.", groups: ['yellow', 'green', 'purple', 'blue'] },
    { body: "Komşunuzun köpeği aylardır her gece havlıyor. Bu gece de başladı.", groups: ['red', 'green', 'purple', 'navy'] },
    { body: "Size yurt dışında bir iş teklifi geldi. Cevap için yarına kadar süreniz var.", groups: ['orange', 'purple', 'blue', 'yellow'] },
    { body: "Aile yemeğinde biri bardağına çatalla vurdu: \"Bir dakika susar mısınız? Bir haberim var.\"", groups: ['orange', 'purple', 'yellow', 'red'] },
    { body: "Yolda bir cüzdan buldunuz. İçinde çok para ve bir aile fotoğrafı var.", groups: ['navy', 'orange', 'green', 'purple'] },
    { body: "Ayrıldığınız kişi aylar sonra size \"Nasılsın?\" diye yazdı.", groups: ['blue', 'red', 'green', 'yellow'] },
    { body: "Çocukluk arkadaşınız ünlü oldu ve bir röportajda adınızı andı.", groups: ['yellow', 'red', 'blue', 'green'] },
    { body: "Emekli oldunuz. Bugün işe gitmediğiniz ilk pazartesi.", groups: ['yellow', 'blue', 'orange', 'green'] },
    { body: "Asansörde mahsur kaldınız. Yanınızda hiç tanımadığınız biri var.", groups: ['purple', 'green', 'orange', 'red'] },
  ],

  /* ════════════════════ GENÇ (13-17) ════════════════════ */
  genc: [
    { body: "Sınıf grubunda biri ikinizin ilkokuldan bir fotoğrafını paylaştı; altına kalpler ve gülen yüzler geliyor.", groups: ['yellow', 'purple', 'green', 'orange'] },
    { body: "Müdür anonsla adınızı okudu: \"Hemen müdür odasına.\"", groups: ['purple', 'orange', 'navy', 'red'] },
    { body: "Ailenizin taşınma kararı aldığını öğrendiniz. Yeni okul başka bir şehirde.", groups: ['blue', 'orange', 'red', 'purple'] },
    { body: "En yakın arkadaşınız yeni bir gruba katıldı ve teneffüste onlarla oturdu.", groups: ['blue', 'purple', 'green', 'red'] },
    { body: "Sınav kâğıtlarınız dağıtıldı. Öğretmen sizinkileri en sona bıraktı.", groups: ['purple', 'orange', 'yellow', 'red'] },
    { body: "Okul gezisinde otobüs sizi beklemeden hareket etti.", groups: ['purple', 'red', 'yellow', 'orange'] },
    { body: "Hoşlandığınız kişi hikâyenizi görüntüledi ama hiçbir şey yazmadı.", groups: ['purple', 'blue', 'orange', 'green'] },
    { body: "Okul takımının seçme listesi panoya asıldı. Kalabalığın arasından listeye bakıyorsunuz.", groups: ['purple', 'yellow', 'orange', 'navy'] },
    { body: "Ailenizin tatil sürprizi: yarın sabah ilk kez dalış yapacaksınız.", groups: ['orange', 'purple', 'yellow', 'navy'] },
    { body: "İlk defa yalnız başınıza başka bir şehre otobüsle gidiyorsunuz.", groups: ['orange', 'purple', 'yellow', 'green'] },
    { body: "Telefonunuz bir haftalığına elinizden alındı.", groups: ['red', 'yellow', 'blue', 'green'] },
    { body: "Okul gösterisinde perde açıldı ama metninizi unuttunuz.", groups: ['purple', 'orange', 'red', 'navy'] },
    { body: "Kardeşiniz günlüğünüzü okumuş ve masanın üstüne açık bırakmış.", groups: ['red', 'purple', 'green', 'blue'] },
    { body: "Yeni okulda ilk gün. Kantinde nereye oturacağınıza karar vermeniz gerekiyor.", groups: ['purple', 'orange', 'blue', 'yellow'] },
    { body: "Yarışmada ikinci oldunuz. Birinci olan, kopya çektiğini bildiğiniz biri.", groups: ['red', 'navy', 'yellow', 'blue'] },
    { body: "Doğum gününüz geldi ama sabahtan beri kimse bir şey söylemedi.", groups: ['blue', 'red', 'orange', 'purple'] },
    { body: "Öğretmen ödevinizi sınıfa yüksek sesle okumaya başladı.", groups: ['purple', 'yellow', 'orange', 'navy'] },
    { body: "Eski arkadaşınızdan yıllar sonra mesaj geldi: \"Bir şey itiraf etmem lazım.\"", groups: ['orange', 'purple', 'green', 'red'] },
    { body: "Karne günü. Karneler çantanızda, eve gidiyorsunuz.", groups: ['yellow', 'purple', 'blue', 'green'] },
    { body: "Gece yarısı evde tuhaf bir ses duydunuz. Herkes uyuyor.", groups: ['purple', 'orange', 'navy', 'green'] },
    { body: "Ailenize sürpriz yapmak için evi süslediniz. Kapı açıldı ama içeri giren komşunuz oldu.", groups: ['yellow', 'purple', 'orange', 'blue'] },
    { body: "Grup ödevinde tüm işi siz yaptınız. Öğretmen başkasını övdü.", groups: ['red', 'blue', 'navy', 'green'] },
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
