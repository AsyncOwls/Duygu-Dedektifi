/**
 * emotionCards.js — duygu hikâye kartları (üç yaş kategorisi)
 *
 * Mekanik: Oyuncu bir duygu çeker, kartta 3 ipucu kelime çıkar. Başla'ya basar
 * ve sayaç boyunca bu kelimelerden birini, ikisini ya da üçünü kullanarak bir
 * hikâye anlatır. Diğerleri duyguyu tahmin eder. Sahne kartı yoktur.
 *
 * Her kartın 3 öğesi duyguyu doğrudan söylemez (ad, eş anlam, "ağlamak" gibi
 * doğrudan ifade yok). Ama birlikte duygunun gerçek tetikleyicisine yaslanan bir
 * durum önerir. Yakın duygular (ör. Kızgınlık / Hınç / Nefret, Kaygı /
 * Tedirginlik / Panik, Utanç / Mahcubiyet / Suçluluk) ayırt edici ipuçlarıyla
 * ayrılır. Her öğe tek başına da bir hikâye tohumu olabilir.
 *
 * Her duygu (kartlar yalnız eski kelime modunda kullanılıyordu; İkili Sahne
 * ve Klasik sahne kartı yalnız `not` alanını kullanır):
 *   kartlar   → 3 kart × 3 öğe; her çekilişte biri rastgele gösterilir.
 *               Aynı duygunun kartları farklı dünyalara yaslanır.
 *   not       → psikolog notu; yalnızca cevap açıklandıktan sonra gösterilir
 *   zorluk    → 1 kolay · 2 orta · 3 zor
 *   cocukModu → (yalnız cocuk) false ise bu duygu çocuk modunda çekilmez
 *
 * Anahtarlar emotions.js'deki duygu adlarıyla birebir aynıdır.
 */

export var CARDS = {

  /* ════════════════════ GENÇ (13-17) ════════════════════ */
  genc: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Silinen fotoğraflar", "Engellenen numara", "Adını duymak"],
        ["Zorba çocuk", "Hep aynı yüz", "Yırtılan defter"],
        ["İfşa edilen sır", "Eski can dostu", "Bir daha asla"],
      ],
      not: "Derin bir incinmenin sinyali; hissetmek normal, nasıl davranacağını sen seçersin.", zorluk: 2,
    },
    "Kızgınlık": {
      kartlar: [
        ["İzinsiz şarj aleti", "Kapıyı çarpmak", "Yanan yanaklar"],
        ["Sırayı kesen", "Maçta faul", "Hakem düdüğü"],
        ["Odama girmek", "Karıştırılan çekmece", "Yükselen ses"],
      ],
      not: "Sınırının aşıldığını haber verir; seni ve değerlerini korumak için var.", zorluk: 1,
    },
    "Arzu": {
      kartlar: [
        ["Vitrindeki kulaklık", "Biriktirilen harçlık", "Her gün önünden"],
        ["Konser sahnesi", "Ödünç mikrofon", "Bir gün ben"],
        ["Yaz kampı broşürü", "Kayıt formu", "İmzasız izin kâğıdı"],
      ],
      not: "Neyi istediğini gösterir; hedeflerini bulmana yardım eden bir pusula.", zorluk: 3,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Yükleniyor çubuğu", "Kargo takip", "Yenile tuşu"],
        ["Son ders", "Duvar saati", "Zil"],
        ["Görüldü, cevap yok", "Yazıyor...", "Ayak tıkırtısı"],
      ],
      not: "Bir şeyi çok önemsediğini gösterir; beklerken nefesine odaklanmak süreyi kolaylaştırır.", zorluk: 2,
    },
    "İnat": {
      kartlar: [
        ["Kavuşturulmuş kollar", "Yanlış olduğu belli", "Son söz benim"],
        ["Mont giymem", "Dışarısı buz", "Annemin bakışı"],
        ["Özür dilemeyeceğim", "Üç gün sessizlik", "Aynı masada"],
      ],
      not: "Sözünü korumaya çalışırsın; ama bazen esneyebilmek de bir güçtür.", zorluk: 2,
    },
    "İsyan": {
      kartlar: [
        ["Okul kıyafeti kuralı", "İmza kampanyası", "Müdür odası"],
        ["Eve dönüş saati", "Ben çocuk değilim", "Kendi odam kuralım"],
        ["Yasaklanan şarkı", "Pankart", "Herkes susarken"],
      ],
      not: "Haksızlığa ses çıkarma isteği; doğru yolla kullanınca gerçek değişim yaratır.", zorluk: 2,
    },
    "Hınç": {
      kartlar: [
        ["Unutmadığım o gün", "Eski hesap", "Sırası gelince"],
        ["Takılan lakap", "Kırmızı kalemle liste", "Mezuniyet günü"],
        ["İki yıllık şaka", "Bekleyen rövanş", "Sıra onda"],
      ],
      not: "Kin de denir. İncinen yanın adalet istiyor; konuşmak, biriktirmekten iyi gelir.", zorluk: 3,
    },
    "Tutku": {
      kartlar: [
        ["Gece yarısı çizim", "Mürekkepli parmaklar", "Saat nasıl geçti"],
        ["Basketbol sahası", "Yağmur altında", "Tek başına antrenman"],
        ["Eski plaklar", "Koleksiyon", "Odanın duvarları"],
      ],
      not: "Seni sen yapan şeyleri gösterir; hayatına anlam ve enerji katar.", zorluk: 2,
    },
    "Hırs": {
      kartlar: [
        ["Birincilik listesi", "Gece 2'de test", "Bir puan daha"],
        ["Kaptanlık bandı", "Sıralama tablosu", "Daha fazlası"],
        ["Takipçi sayısı", "Her gün paylaşım", "Bir milyon"],
      ],
      not: "Seni hedefe iten bir motor; arada dinlenirsen çok daha iyi çalışır.", zorluk: 3,
    },
    "Aşk": {
      kartlar: [
        ["Koridorda göz göze", "Defterdeki baş harfler", "Ellerin terlemesi"],
        ["Ortak şarkı", "Gece yarısı mesaj", "Telefonu göğsüne bastırmak"],
        ["Okul gezisi", "Yan koltuk", "Kokusunu hatırlamak"],
      ],
      not: "Birine yakınlık duymak çok doğal; kalbinin bağ kurma isteğini gösterir.", zorluk: 1,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Konser bileti", "Sabaha kadar uyuyamamak", "Kapı kuyruğu"],
        ["Eylül sabahı", "Yeni ayakkabı", "Okul kapısı"],
        ["Final maçı", "Soyunma odası", "Son dakika"],
      ],
      not: "Bedende korkuya çok benzer; fark, beklediğin şeyin güzel olması.", zorluk: 1,
    },
    "Coşku": {
      kartlar: [
        ["Tribün", "Gol anı", "Yabancıya sarılmak"],
        ["Konser", "Herkes aynı şarkı", "Zıplamak"],
        ["Mezuniyet töreni", "Okul bahçesi", "Havaya atılan şapkalar"],
      ],
      not: "Sevincin taşmasıdır; başkalarıyla paylaşınca daha da büyür.", zorluk: 2,
    },
    "Merak": {
      kartlar: [
        ["Kilitli çekmece", "Annemin eski günlüğü", "Anahtar deliği"],
        ["Gizemli paket", "Sallayınca ses", "Kimden?"],
        ["Teleskop", "Gece gökyüzü", "Orada kim var"],
      ],
      not: "Öğrenmenin motorudur; dünyayı keşfetmeni sağlar.", zorluk: 2,
    },
    "Cesaret": {
      kartlar: [
        ["Sınıfın önü", "Titreyen kâğıt", "İlk cümle"],
        ["Zorbalığa karşı", "Herkes izlerken", "'Dur' demek"],
        ["Atlama kulesi", "Havuz", "Aşağı bakmamak"],
      ],
      not: "Korkmamak değil, korkuya rağmen adım atmaktır; herkesin içinde var.", zorluk: 2,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Beklenmedik not", "100 mü?", "Gözlerini ovuşturmak"],
        ["Hiç konuşmayan çocuk", "Sahnede rap", "Donup kalan salon"],
        ["Işıklar yanınca", "Herkes orada", "Doğum günüm değil"],
      ],
      not: "Beynin yeni bilgiyi işliyor; birkaç saniyelik doğal bir duraklama.", zorluk: 2,
    },
    "Heves": {
      kartlar: [
        ["Spor salonu üyeliği", "Yepyeni eşofman", "İlk gün"],
        ["Boş ajanda", "Renkli kalemler", "Pazartesi başlıyorum"],
        ["Yeni gitar", "İlk akor", "Video dersler"],
      ],
      not: "Başlama enerjisi; bazen çabuk söner, küçük adımlar onu canlı tutar.", zorluk: 3,
    },
    "İlham": {
      kartlar: [
        ["Otobüs penceresi", "Aniden bir melodi", "Not uygulaması"],
        ["Müze", "Bir tablo", "Eve koşup çizmek"],
        ["Gece duşta", "Fikir şimşeği", "Kâğıt kalem nerede"],
      ],
      not: "Bir andan gelen kıvılcım; içindeki potansiyeli uyandırır. Hemen not al!", zorluk: 2,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Eski kot", "Makas", "Yeni çanta"],
        ["Karton kutular", "Koli bandı", "Robot kostümü"],
        ["Sıkıcı ödev", "Video klip", "Kendi yorumum"],
      ],
      not: "Herkeste vardır; hata yapmaya izin verince daha çok ortaya çıkar.", zorluk: 2,
    },
    "Şevk": {
      kartlar: [
        ["Gösteri provası", "Herkes gitti", "Ben devam"],
        ["Takım projesi", "Sıvanmış kollar", "Ben hallederim"],
        ["Fidan dikme günü", "Çamurlu eller", "Bir tane daha"],
      ],
      not: "İşe gönülden sarılmak; bulaşıcıdır, zor işleri bile keyifli kılar.", zorluk: 3,
    },
    "Büyülenme": {
      kartlar: [
        ["Kutup ışıkları", "Gözünü alamamak", "Zaman durdu"],
        ["Planetaryum", "Kubbe tavan", "Binlerce yıldız"],
        ["Okyanus belgeseli", "Parlayan denizanası", "Derinlik"],
      ],
      not: "Dünyanın güzelliğine açılmak; zihnini hem dinlendirir hem genişletir.", zorluk: 2,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Bayram sabahı", "Tüm aile sofrada", "Annemin böreği"],
        ["Yaz tatili", "Deniz", "Bütün arkadaşlar"],
        ["Yavru kedi", "Kucakta mırlama", "İsim koymak"],
      ],
      not: "Neyin sana iyi geldiğini gösterir; o şeyleri hayatında çoğalt.", zorluk: 1,
    },
    "Neşe": {
      kartlar: [
        ["Pijama partisi", "Yastık savaşı", "Gece 3"],
        ["Sınıf şakası", "Öğretmen de katıldı", "Karın ağrısı"],
        ["Komik filtre", "Dedeyle video", "Tekrar tekrar izlemek"],
      ],
      not: "Gülmek stresi azaltır ve insanları birbirine yaklaştırır.", zorluk: 1,
    },
    "Umut": {
      kartlar: [
        ["Yedek kulübesi", "Koç bakıyor", "Belki bu hafta"],
        ["Yağmurdan sonra", "Bulutların arası", "Işık"],
        ["Kayıp köpek ilanı", "Bir telefon geldi", "Galiba gördüm"],
      ],
      not: "Zor zamanlarda devam etmeni sağlayan ışık; çok güçlü bir duygu.", zorluk: 2,
    },
    "Gurur": {
      kartlar: [
        ["Bilim fuarı", "Birincilik kurdelesi", "Ön sıradaki annem"],
        ["Aylarca çalışma", "Bitti", "Duvara asılan resim"],
        ["Kendi golüm", "Hocanın omzuma vuruşu", "Tribündeki babam"],
      ],
      not: "Emeğin karşılığını görmek; kendini takdir etmek çok sağlıklıdır.", zorluk: 1,
    },
    "Özgürlük": {
      kartlar: [
        ["İlk otobüs kartı", "Tek başıma şehir", "Kimse sormuyor"],
        ["Bisiklet", "Rüzgâr", "Yokuş aşağı"],
        ["Son sınav bitti", "Çanta bir köşeye", "Yaz başlıyor"],
      ],
      not: "Kendi seçimlerini yapma isteği ergenlikte çok doğal ve önemli.", zorluk: 1,
    },
    "Tatmin": {
      kartlar: [
        ["Toplanmış oda", "Her şey yerinde", "Son kutu"],
        ["Bin parça yapboz", "Son parça", "Masaya yaslanmak"],
        ["Yapılacaklar listesi", "Son tik", "Çay bardağı"],
      ],
      not: "Emeğinin yerini bulduğunu hissetmek; \"yeterince iyi\" demeyi öğretir.", zorluk: 3,
    },
    "Keyif": {
      kartlar: [
        ["Pazar sabahı", "Battaniye", "Sıcak çikolata"],
        ["Yağmur sesi", "Sevdiğim dizi", "Cips"],
        ["Kulaklık", "Otobüs camı", "Çalma listesi"],
      ],
      not: "Küçük zevkleri fark etmek ruh sağlığını güçlendirir.", zorluk: 2,
    },
    "Rahatlama": {
      kartlar: [
        ["Kayıp telefon", "Çantanın dibinde", "Derin nefes"],
        ["Sınav sonucu", "Geçtim", "Düşen omuzlar"],
        ["Veli toplantısı", "Öğretmen övdü", "Eve dönüş yolu"],
      ],
      not: "Stres bitince beden kendini sıfırlar; bu anın tadını çıkar.", zorluk: 2,
    },
    "Özgüven": {
      kartlar: [
        ["Sınıf temsilciliği", "Adaylık konuşması", "Dik duruş"],
        ["Yeni saç", "Herkes bakıyor", "Umrumda değil"],
        ["Seçmeler", "Hata yaptım", "Devam ettim"],
      ],
      not: "Hata yapsan da değerli olduğunu bilmektir; zamanla inşa edilir.", zorluk: 3,
    },
    "Zafer": {
      kartlar: [
        ["Penaltılar", "Son atış", "Kupayı kaldırmak"],
        ["Satranç turnuvası", "Şah mat", "Yıllardır yenemediğim"],
        ["Münazara finali", "Jüri kararı", "Takımca zıplamak"],
      ],
      not: "Zorluğun üstesinden gelmenin coşkusu; emeğinin meyvesini kutla.", zorluk: 1,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Kardeşimin çizimi", "Buzdolabı kapağı", "Sıkı sarılmak"],
        ["Dedemin elleri", "Bahçe", "Ortak sır"],
        ["Köpeğim", "Kapıda bekliyor", "Kuyruk sallama"],
      ],
      not: "İnsanları birbirine bağlayan güçlü bir yapıştırıcı; hepimizin ihtiyacı.", zorluk: 1,
    },
    "Şefkat": {
      kartlar: [
        ["Ateşli kardeş", "Islak bez", "Başında beklemek"],
        ["Kanadı kırık kuş", "Ayakkabı kutusu", "Damlalık"],
        ["Titreyen küçük çocuk", "Fırtınalı gece", "Masal okumak"],
      ],
      not: "Birini korumak ve kollamak istemek; aynısını kendine de gösterebilirsin.", zorluk: 2,
    },
    "Güven": {
      kartlar: [
        ["Sırrımı anlattım", "Kimseye söylemedi", "Yıllar sonra bile"],
        ["Gözü kapalı düşmek", "Arkadaki eller", "Geriye bırakmak"],
        ["Şifremi bilen kişi", "Kardeş gibi", "Sorusuz yardım"],
      ],
      not: "İlişkilerin temeli; zamanla, tutulan küçük sözlerle büyür.", zorluk: 2,
    },
    "Merhamet": {
      kartlar: [
        ["Sokak köpeği", "Soğuk gece", "Mama kabı"],
        ["Sınıfta alay", "Yere saçılan kitaplar", "Eğilip toplamak"],
        ["Deprem haberleri", "Harçlık", "Yardım kolisi"],
      ],
      not: "Başkasının acısına kalbinin açılması; dünyayı daha iyi bir yer yapar.", zorluk: 2,
    },
    "Şükran": {
      kartlar: [
        ["Kurtaran öğretmen", "Mezuniyette çiçek", "El yazısı mektup"],
        ["Yağmurda bekleyen babam", "Sıcak araba", "Hiç sormadan"],
        ["Hastaneden çıkış", "Sofrada herkes", "Sağlık"],
      ],
      not: "Minnettarlık da denir. İyiyi fark ettirir; mutluluğu gerçekten artırır.", zorluk: 3,
    },
    "Huzur": {
      kartlar: [
        ["Dedemin köyü", "Dere sesi", "Çam kokusu"],
        ["Akşam ezanı", "Balkon", "Demli çay"],
        ["Kitap", "Cam kenarı", "Kar yağıyor"],
      ],
      not: "Bedenin ve zihnin güvende olduğunu söyler; şarjını dolduran bir mola.", zorluk: 3,
    },
    "Bağışlama": {
      kartlar: [
        ["Tutulmayan söz", "Uzatılan el", "Yeniden başlamak"],
        ["Kavgadan bir ay", "Kapıdaki arkadaş", "İçeri gel"],
        ["Kırılan tablet", "Kardeşin notu", "Beraber tamir"],
      ],
      not: "Karşındakinden çok seni özgürleştirir; ama hazır olmadan kendini zorlama.", zorluk: 3,
    },
    "Aidiyet": {
      kartlar: [
        ["Takım forması", "Adım yazılı dolap", "Soyunma odası şarkısı"],
        ["Grup sohbeti", "İç şakalar", "Bana ayrılan yer"],
        ["Koro", "Aynı nota", "Kalabalığın bir parçası"],
      ],
      not: "Bir gruba kendin olarak kabul edilmek; temel bir insan ihtiyacı.", zorluk: 2,
    },
    "Empati": {
      kartlar: [
        ["Arkadaşın ayrılık hikâyesi", "Onun yerinde olsam", "Sessizce dinlemek"],
        ["Yeni gelen öğrenci", "Kendi ilk günüm", "Yanına oturmak"],
        ["Annemin yorgun yüzü", "Bulaşıklar", "Fark etmek"],
      ],
      not: "Başkasının gözünden bakabilmek; dostlukları derinleştiren bir süper güç.", zorluk: 3,
    },
    "Sakinlik": {
      kartlar: [
        ["Herkes bağırıyor", "Yavaş nefes", "Tek tek"],
        ["Sarsılan uçak", "Koltuk kemeri", "Gözler kapalı"],
        ["Sınav öncesi koridor", "Herkes koşuşturuyor", "Ben not okuyorum"],
      ],
      not: "Zor anlarda net düşünmeni sağlar; nefesle güçlenen bir kas gibi.", zorluk: 2,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Boş mama kabı", "Eski tasma", "Bahçedeki taş"],
        ["Taşınma kamyonu", "En yakın arkadaş", "Son el sallama"],
        ["Kırılan hediye", "Anneanneden kalan", "Parçaları toplamak"],
      ],
      not: "Kayıpları işlemeni sağlar; ağlamak zayıflık değil, iyileşmenin parçası.", zorluk: 1,
    },
    "Özlem": {
      kartlar: [
        ["Yurt dışındaki abla", "Görüntülü arama", "Boş yatak"],
        ["Eski mahalle", "Sokak lambası", "Çocukluk arkadaşları"],
        ["Dedemin kazağı", "Hâlâ onun kokusu", "Sesli mesaj"],
      ],
      not: "Birini ya da bir şeyi ne kadar değerli bulduğunu gösterir.", zorluk: 1,
    },
    "Yalnızlık": {
      kartlar: [
        ["Kantinde tek tabure", "Telefona bakıyormuş gibi", "Kalabalık"],
        ["Kimse yazmadı", "Sessiz grup", "Cumartesi akşamı"],
        ["Yeni şehir", "Tanıdık yok", "Pencere"],
      ],
      not: "Bağ kurma ihtiyacının sinyali; gençlerin çoğu bunu yaşar, küçük bir adım çok şeyi değiştirebilir.", zorluk: 2,
    },
    "Pişmanlık": {
      kartlar: [
        ["Gece yazılan mesaj", "Gönder tuşu", "Sabah okumak"],
        ["Gitmediğim seçmeler", "Şimdi tribündeyim", "O forma"],
        ["Yanlış bölüm seçimi", "Arkadaşlar diğer sınıfta", "İmzalanan dilekçe"],
      ],
      not: "Hatalarından ders almanı sağlar; kendini affetmek de bir sonraki adım.", zorluk: 2,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["İptal edilen gezi", "Hazır çanta", "Yağmur"],
        ["Doğum günü", "Beklenen hediye", "Çorap"],
        ["Aylardır beklenen film", "Saçma son", "Yanan salon ışıkları"],
      ],
      not: "Beklentilerini gösterir; neyi önemsediğini anlamana yardım eder.", zorluk: 2,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["Benim olmadığım grup", "Yeni kurulmuş", "Paylaşılan fotoğraf"],
        ["Takım seçimi", "Son kalan", "Ayakkabı bağcığı"],
        ["Fısıltılar", "Yaklaşınca susmak", "Dönen sırtlar"],
      ],
      not: "Dışlanmak gerçekten acıtır; bu, ait olmanın ne kadar önemli olduğunu gösterir. Hissetmen çok doğal.", zorluk: 2,
    },
    "Boşluk": {
      kartlar: [
        ["Tavana bakmak", "Açık kalan dizi", "Saatler"],
        ["Sonsuz kaydırma", "Hiçbir şey", "Ne yapsam aynı"],
        ["Sınavlardan sonra", "Boş sayfa", "Yönsüz günler"],
      ],
      not: "Zihin yorulunca bazen böyle durur; uzun sürerse güvendiğin biriyle konuş.", zorluk: 3,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Üçüncü kurs", "Gece yarısı ödev", "Alarm sesi"],
        ["47. deneme sınavı", "Göz altı halkaları", "Bitmeyen liste"],
        ["Kulüp, ödev, kurs", "Hafta sonu yok", "Pil yüzde 1"],
      ],
      not: "Bedenin dinlenmek istiyor; mola vermek tembellik değil, ihtiyaç.", zorluk: 2,
    },
    "Çaresizlik": {
      kartlar: [
        ["Boşanma konuşması", "Kapalı kapı arkası", "Elimden gelmiyor"],
        ["Hasta dede", "Hastane koridoru", "Bekleme salonu"],
        ["Silinen proje dosyası", "Yarın teslim", "Yedek yok"],
      ],
      not: "Elinde olmayan şeyler olabilir; yardım istemek en güçlü hamledir.", zorluk: 3,
    },
    "Melankoli": {
      kartlar: [
        ["Sonbahar yaprakları", "Eski şarkı", "Cam buğusu"],
        ["Yağmurlu pazar", "Siyah beyaz fotoğraflar", "Gri gökyüzü"],
        ["Yaz bitiyor", "Boş plaj", "Akşamüstü"],
      ],
      not: "Yumuşak, tatlı-acı bir hüzün; uzun sürer ve ağırlaşırsa güvendiğin biriyle konuş.", zorluk: 3,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Duvardaki hedef", "Her sabah 6", "İşaretlenen takvim"],
        ["Kaykay rampası", "Yüzüncü deneme", "Yara bandı"],
        ["Kaybedilen maç", "Ertesi gün antrenman", "Bir dahaki sefere"],
      ],
      not: "Hedefine odaklanmanı sağlar; küçük adımlar büyük fark yaratır.", zorluk: 2,
    },
    "Hayranlık": {
      kartlar: [
        ["Sahnedeki gitarist", "Duvardaki poster", "Onun gibi olmak"],
        ["Paralimpik sporcu", "Engelleri aşmak", "Belgesel"],
        ["Ablamın üniversitesi", "Anlattıkları", "Notlarını saklamak"],
      ],
      not: "Kim olmak istediğini gösterir; ilham kaynağın olabilir.", zorluk: 2,
    },
    "Sadakat": {
      kartlar: [
        ["Herkes karşı", "Yanında durmak", "Eski dost"],
        ["Küme düşen takım", "Yine tribünde", "Aynı atkı"],
        ["Sır tutmak", "Sorguya çeken grup", "Söylemedim"],
      ],
      not: "Değer verdiklerinin yanında durmak; ama seni inciten bir ilişkide kalmak zorunda değilsin.", zorluk: 3,
    },
    "Sorumluluk": {
      kartlar: [
        ["Kardeşimi okuldan almak", "Saat 4", "Şarjlı telefon"],
        ["Grup ödevi", "Herkes kaçtı", "Son gece"],
        ["Evcil kaplumbağa", "Yem saati", "Tatilde bile"],
      ],
      not: "Güvenilir olmanın parçası; ama her yükü tek başına taşımak zorunda değilsin.", zorluk: 1,
    },
    "Kıskançlık": {
      kartlar: [
        ["En yakın arkadaş", "Yeni gelen kız", "Sürekli onunla"],
        ["Yeni doğan kardeş", "Herkes beşiğin başında", "Ben de buradayım"],
        ["Etiketlenen fotoğraf", "Onsuz gidilen konser", "Benim yerim"],
      ],
      not: "Değer verdiğin şeyi kaybetme korkusu; konuşmak çoğu zaman iyi gelir.", zorluk: 1,
    },
    "Adalet": {
      kartlar: [
        ["Yedekler de oynasın", "Eşit süre", "Koça konuşmak"],
        ["Haksız not", "Kanıt", "İtiraz dilekçesi"],
        ["Pastayı bölmek", "Eşit dilimler", "Kardeşler"],
      ],
      not: "Doğruyu önemsediğini gösterir; sesini duyurman için güçlü bir pusula.", zorluk: 2,
    },
    "Suçluluk": {
      kartlar: [
        ["Arkadaşın sırrı", "Herkese yayıldı", "Onun yüzü"],
        ["Kırılan vazo", "Kardeşe ceza", "Susmak"],
        ["Kopya kâğıdı", "Yakalanan sıra arkadaşı", "Ben sustum"],
      ],
      not: "Değerlerine ters düştüğünü söyler; telafi etmek yükü hafifletir.", zorluk: 2,
    },
    "Kibir": {
      kartlar: [
        ["Ayna", "Pahalı ayakkabı", "Siz anlamazsınız"],
        ["Kazanan takım", "Rakibe parmak", "Tek yıldız benim"],
        ["Yeni telefon", "Herkesinki eski", "Masaya bırakmak"],
      ],
      not: "Kendini üstün gösterme isteği; çoğu zaman altında görülme ihtiyacı ya da kırılganlık yatar.", zorluk: 2,
    },
    "Onur": {
      kartlar: [
        ["Kopya teklifi", "Kesin hayır", "Kendi notum"],
        ["Bulunan cüzdan", "Sahibine götürmek", "Kimse görmese de"],
        ["Ödülü paylaşmak", "Takım arkadaşının emeği", "Sahnede söylemek"],
      ],
      not: "Değerlerine uygun yaşamanın verdiği his; kendine saygı duymanı sağlar.", zorluk: 3,
    },
    "Rekabet": {
      kartlar: [
        ["Sıra arkadaşı", "Not karşılaştırma", "Bir puan fark"],
        ["Voleybol maçı", "Komşu okul", "Yıllık derbi"],
        ["Oyun skor tablosu", "Arkadaşımın rekoru", "Bir kez daha"],
      ],
      not: "Seni geliştirir; kazanmak kadar adil oynamak da önemli.", zorluk: 1,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Karanlık sokak", "Arkadan ayak sesi", "Hızlanan adımlar"],
        ["Deprem", "Sallanan avize", "Masanın altı"],
        ["Havlayan köpek", "Bahçe kapısı", "Kaçış yolu yok"],
      ],
      not: "Seni tehlikeden koruyan alarm sistemi; en cesur insanda bile var.", zorluk: 1,
    },
    "Kaygı": {
      kartlar: [
        ["Sınav haftası", "Mide düğümü", "Ya olmazsa"],
        ["Sunum yarın", "Uyku tutmuyor", "Kafada senaryolar"],
        ["Yeni okul", "Kimseyi tanımamak", "İlk gün öncesi"],
      ],
      not: "Beynin seni hazırlamaya çalışıyor; yavaş nefes bu alarmı kısar.", zorluk: 1,
    },
    "Utanç": {
      kartlar: [
        ["Ekran görüntüsü", "Herkes gördü", "Okula gitmemek"],
        ["Sınıfta okunan not", "En düşük", "Herkesin önünde"],
        ["Sızdırılan günlük", "Sınıf grubu", "Yüzünü saklamak"],
      ],
      not: "Herkes yaşar ama az konuşulur; paylaştıkça gücünü kaybeder.", zorluk: 2,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Matematik tahtası", "Harfler ve sayılar", "Hangi formül"],
        ["İki arkadaş", "İki ayrı hikâye", "Kime inanmalı"],
        ["Yeni okul binası", "Aynı koridorlar", "Ders başladı"],
      ],
      not: "Öğrenmenin ilk adımı; anlamadığını söylemek cesaret ister.", zorluk: 2,
    },
    "Güvensizlik": {
      kartlar: [
        ["Beğeni sayısı", "Silinip tekrar yüklenen", "Filtre"],
        ["Ayna önünde", "Üçüncü kıyafet", "Hiçbiri olmuyor"],
        ["Gruba yazmak", "Yazıp silmek", "Saçma bulurlarsa"],
      ],
      not: "Herkesin yaşadığı bir his; değerin beğeni sayısıyla ölçülmez.", zorluk: 2,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Vitrindeki ayakkabı", "Fiyat etiketi", "Dönüp bakmak"],
        ["Arkadaşın yeni bisikleti", "Tek bir tur", "Geri vermek"],
        ["Kaçırılan indirim", "Tükendi yazısı", "Sepetteki ürün"],
      ],
      not: "Olmayan bir şeye içinin gitmesi normal; neyi gerçekten istediğini gösterir.", zorluk: 3,
    },
    "Yetersizlik": {
      kartlar: [
        ["Herkes 90 üstü", "Benim kâğıdım", "Cebe katlanmış"],
        ["Ablanın madalyaları", "Aynı okul", "Öğretmenin 'ablan gibi'"],
        ["Sosyal medya vitrini", "Kusursuz hayatlar", "Kendi odam"],
      ],
      not: "Kendini başkalarının vitriniyle kıyaslamak yanıltır; kendi yolunu ölçü al.", zorluk: 2,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Yanlış kişiye selam", "Arkasındaki kişi", "Eli saça götürmek"],
        ["Öğretmene 'anne' demek", "Sınıf sessiz", "Kızaran yanaklar"],
        ["Ters giyilmiş tişört", "Öğlene kadar", "Sallanan etiket"],
      ],
      not: "Herkesin başına gelir; birkaç gün sonra gülerek anlatacağın bir anı olur.", zorluk: 1,
    },
    "Tedirginlik": {
      kartlar: [
        ["Evde garip sessizlik", "Fısıldaşan ailem", "Kapı aralığı"],
        ["Boş otopark", "Arkadaki araba", "Aynı yöne dönüyor"],
        ["'Ders sonu kal'", "Sebep yok", "Bakışlar"],
      ],
      not: "Sezgilerin seni uyarıyor; ne olduğunu sormak çoğu zaman rahatlatır.", zorluk: 2,
    },
    "Panik": {
      kartlar: [
        ["Sınav başladı", "Kalem yok", "Kimlik evde"],
        ["Asansör durdu", "Işıklar söndü", "Nefes nefese"],
        ["Kalabalık konser", "Annemi kaybettim", "Telefon kapalı"],
      ],
      not: "Bedenin geçici bir alarmı; yavaş nefes alıp vermek dalgayı geçirir.", zorluk: 1,
    },

    /* ── Psikolog revizyonu ile eklenen duygular (yalnız not; ipucu kartı yok) ── */
    "Haset": {
      kartlar: [],
      not: "Başkasında olanı istemek insani; neyi özlediğini gösterir, onu kendi yolunla arayabilirsin.", zorluk: 3,
    },
    "Tiksinti": {
      kartlar: [],
      not: "Bedeninin 'bu bana iyi gelmez' deme biçimi; seni zararlı şeylerden uzak tutar.", zorluk: 1,
    },
    "Bıkkınlık": {
      kartlar: [],
      not: "Aynı şey çok tekrarlanınca gelir; bir mola ya da küçük bir değişiklik iyi gelir.", zorluk: 2,
    },
    "Küskünlük": {
      kartlar: [],
      not: "Kırılınca uzaklaşmak normal; hazır olunca ne hissettiğini söylemek bağı onarır.", zorluk: 2,
    },
    "Beklenti": {
      kartlar: [],
      not: "Bir şeyin olmasını iple çekmek; heyecanla kaygı aynı anda olabilir.", zorluk: 2,
    },
    "Sevinç": {
      kartlar: [],
      not: "Güzel bir şeye anında verilen cevap; kısa sürse de günü aydınlatır.", zorluk: 1,
    },
    "Yetkinlik": {
      kartlar: [],
      not: "'Bunu yapabiliyorum' hissi; pratikle büyür, hatalar da yolun parçası.", zorluk: 3,
    },
    "Haklılık": {
      kartlar: [],
      not: "Doğru bildiğinin yanında durmak; karşındakini dinlemek onu daha da güçlendirir.", zorluk: 3,
    },
    "Değerlilik": {
      kartlar: [],
      not: "Görüldüğünü ve önemsendiğini hissetmek; değerin başkalarının onayına bağlı değil.", zorluk: 3,
    },
  },

  /* ════════════════════ YETİŞKİN ════════════════════ */
  yetiskin: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Eski patron", "Aynı asansör", "Adı geçince"],
        ["Üvey ağabey", "Miras davası", "Babanın saati"],
        ["Okul zorbası", "Lakap", "Mezunlar buluşması"],
      ],
      not: "Çok derin bir incinmenin izi olabilir; hissetmek seni kötü biri yapmaz.", zorluk: 3,
    },
    "Kızgınlık": {
      kartlar: [
        ["Kurye", "Kapıya not", "Evdeydim"],
        ["Ergen oğul", "Lavabodaki tabaklar", "Saat on bir"],
        ["Ekip arkadaşı", "Benim fikrim", "Genel müdür"],
      ],
      not: "Sınırın çiğnendiğinde yükselen sağlıklı bir alarm; asıl mesele onu nasıl dile getirdiğin.", zorluk: 1,
    },
    "Arzu": {
      kartlar: [
        ["Karşı yalı", "Vitrin camı", "Kredi kartı"],
        ["Pasaport", "Ada fotoğrafı", "Maaş bordrosu"],
        ["Klasik araba", "Satılık ilanı", "Banka hesabı"],
      ],
      not: "Neyi gerçekten istediğini fark etmek, hayatına yön vermenin ilk adımıdır.", zorluk: 2,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Banka şubesi", "Sıra numarası", "Tek gişe"],
        ["Kargo takibi", "\"Dağıtımda\"", "Pencere başı"],
        ["Traktör", "Tek şeritli yol", "Bayram dönüşü"],
      ],
      not: "Beklemek en çok önemsediğimiz şeylerde zorlaşır; bir nefes, saati yavaşlatmaz ama seni yumuşatır.", zorluk: 1,
    },
    "İnat": {
      kartlar: [
        ["Baba", "Navigasyon", "\"Ben bilirim\""],
        ["Emekli dede", "Bozuk musluk", "Usta çağırmak"],
        ["Kayınvalide", "Dolma tarifi", "Kırk yıllık usul"],
      ],
      not: "Çoğu zaman yolu değil, haklı çıkma ihtiyacını korur; geri adım da bir güçtür.", zorluk: 2,
    },
    "İsyan": {
      kartlar: [
        ["Ev sahibi", "Yüzde yüz zam", "Apartman toplantısı"],
        ["Fabrika", "Ödenmeyen mesai", "Vardiya zili"],
        ["Aile meclisi", "Görücü usulü", "Gece otobüsü"],
      ],
      not: "Haksız düzene boyun eğmeme isteği; birlikte dile gelince değişim başlatabilir.", zorluk: 2,
    },
    "Hınç": {
      kartlar: [
        ["Eski ortak", "Ödenmemiş senet", "Yirmi yıl"],
        ["Halaoğlu", "Bayram sofrası", "Eski hesap"],
        ["Eski müdür", "Kaptırılan terfi", "Emeklilik yemeği"],
      ],
      not: "Kapanmamış bir yaranın faturası gibidir; en çok taşıyanı yorar, karşı tarafı değil.", zorluk: 3,
    },
    "Tutku": {
      kartlar: [
        ["Keman", "Gece yarısı", "Unutulan yemek"],
        ["Dağcı", "Kuzey yüzü", "Donmuş parmaklar"],
        ["Tango kursu", "Bodrum salon", "Her perşembe"],
      ],
      not: "İnsanı zamanın dışına çıkaran bir ateş; hayatı anlamlı kılan şeylerden biri.", zorluk: 3,
    },
    "Hırs": {
      kartlar: [
        ["Köşe ofis", "Hafta sonu mesaisi", "Yönetim kurulu"],
        ["Borsa ekranı", "Gece ikisi", "İkinci şube"],
        ["Kronometre", "Geçen yılın derecesi", "Şafak koşusu"],
      ],
      not: "Seni ileri taşıyan güçlü bir motor; yalnızca neyi geride bıraktığına arada bir bak.", zorluk: 2,
    },
    "Aşk": {
      kartlar: [
        ["Vapur", "Aynı yolcu", "Her sabah"],
        ["Emekli terzi", "Kırk yıllık eş", "Eski plak"],
        ["İş seyahati", "Gecikmeli uçak", "Yan koltuk"],
      ],
      not: "Kalbin bir başkasına doğru açılması; insanı hem hafifletir hem savunmasız kılar.", zorluk: 1,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Torun", "Doğumhane koridoru", "Telefon"],
        ["İlk maaş", "Anahtar teslimi", "Boş daire"],
        ["Balon turu", "Gün doğumu", "Kalkış anonsu"],
      ],
      not: "Bedende korkuya çok benzer; farkı, kapının ardında güzel bir şey beklemen.", zorluk: 1,
    },
    "Coşku": {
      kartlar: [
        ["Köy düğünü", "Davul zurna", "Halay"],
        ["Stadyum", "Son dakika golü", "Tanımadığın adam"],
        ["Konser", "Bildiğin şarkı", "Bin kişi"],
      ],
      not: "Sevinç taşıp kalabalığa karışınca büyür; paylaşılan an, tek başınakinden daha uzun yaşar.", zorluk: 2,
    },
    "Merak": {
      kartlar: [
        ["Kilitli sandık", "Tavan arası", "Kayıp anahtar"],
        ["Karşı pencere", "Yeni kiracı", "Gece gelen kutular"],
        ["Nüfus kaydı", "Bilinmeyen akraba", "DNA testi"],
      ],
      not: "Yetişkinliğin içinde yaşamaya devam eden çocuk; dünyayı canlı tutan şey.", zorluk: 1,
    },
    "Cesaret": {
      kartlar: [
        ["Kırk yaş", "İstifa dilekçesi", "Başka şehir"],
        ["Kalabalık salon", "Söz hakkı", "Titreyen eller"],
        ["Derin su", "Dalış hocası", "İskele ucu"],
      ],
      not: "Korkunun yokluğu değil, korkuyla birlikte adım atabilmek; her yaşta yeniden öğrenilir.", zorluk: 2,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Muhasebeci", "Elektro gitar", "Karaoke gecesi"],
        ["Annem", "Dövme", "Yetmiş yaş"],
        ["Rutin kontrol", "Ultrason", "İkizler"],
      ],
      not: "Zihnin \"bunu beklemiyordum\" deyip yeniden ayarlanması; insanlar hep bildiğimizden fazlası.", zorluk: 2,
    },
    "Heves": {
      kartlar: [
        ["Yeni defter", "Ocak ayı", "Spor salonu üyeliği"],
        ["Ukulele", "Video kurs", "Daha ilk gün"],
        ["Fidan", "Balkon bahçesi", "Tohum paketi"],
      ],
      not: "Yeni başlangıçların tatlı kıvılcımı; sönse bile seni bir yere götürmüş olur.", zorluk: 2,
    },
    "İlham": {
      kartlar: [
        ["Sokak müzisyeni", "Peçete", "Yarım şarkı"],
        ["Duş", "Islak eller", "Not defteri"],
        ["Sahaf", "Sararmış mektup", "Roman taslağı"],
      ],
      not: "Çoğu zaman aramadığın anda gelir; dinlenmiş ve açık bir zihni sever.", zorluk: 2,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Karton kutu", "Yeğenler", "Yağmurlu pazar"],
        ["Bayat ekmek", "Habersiz misafir", "Yarım buzdolabı"],
        ["Tel askı", "Bozuk araba", "Issız yol"],
      ],
      not: "Kısıtlar çoğu zaman en iyi fikirlerin annesidir; oyun oynayan zihin üretir.", zorluk: 3,
    },
    "Şevk": {
      kartlar: [
        ["Gönüllüler", "Boş arsa", "Sabahın altısı"],
        ["Genç öğretmen", "Köy okulu", "Dönem başı"],
        ["Komşular", "Boya rulosu", "Apartman merdiveni"],
      ],
      not: "Anlamlı bir işe gönülden girişmek; yorgunluğu bile tatlı kılan enerji.", zorluk: 3,
    },
    "Büyülenme": {
      kartlar: [
        ["Kuzey ışıkları", "Donmuş göl", "Kutup gecesi"],
        ["Sokak sihirbazı", "Kaybolan yüzük", "Kalabalık"],
        ["Gece teknesi", "Parlayan deniz", "Plankton"],
      ],
      not: "Dünyanın hâlâ sırları olduğunu hatırlatır; yetişkinlerin en çok ihtiyaç duyduğu anlardan.", zorluk: 2,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Gurbetçi dayı", "Tam kadro", "Bahçe sofrası"],
        ["Taze simit", "Semt pazarı", "Pazar sabahı"],
        ["Torunlar", "Kır pikniği", "Bahar"],
      ],
      not: "Çoğu zaman büyük olaylarda değil, sıradan bir sofrada saklıdır.", zorluk: 1,
    },
    "Neşe": {
      kartlar: [
        ["Enişte", "Peruk", "Ters giden tarif"],
        ["Su balonu", "Yeğenler", "Bahçe hortumu"],
        ["Dayı", "Düğün salonu", "Kayan sandalye"],
      ],
      not: "Hafifliğin ilacıdır; yetişkinler de oyun oynamaya ihtiyaç duyar.", zorluk: 2,
    },
    "Umut": {
      kartlar: [
        ["Ütülü gömlek", "İş ilanı", "Sabah yedi"],
        ["Fizyoterapist", "Yürüteç", "İlk adım"],
        ["Küçük dükkân", "Kepenk", "İlk müşteri"],
      ],
      not: "Karanlıkta bile bir kapı aralığı görebilmek; insanı ayakta tutan sessiz güç.", zorluk: 2,
    },
    "Gurur": {
      kartlar: [
        ["Diploma töreni", "Kızım", "Son sıra"],
        ["El yapımı masa", "Nasırlı eller", "Misafirler"],
        ["Kitap kapağı", "Kendi adım", "Vitrin"],
      ],
      not: "Emeğin karşılık bulduğunu görmek; kendin ya da sevdiğin için hissetmeyi hak ediyorsun.", zorluk: 1,
    },
    "Özgürlük": {
      kartlar: [
        ["Son iş günü", "Eski kravat", "Sahil yolu"],
        ["Kapanan kredi", "Motosiklet", "Uzun yol"],
        ["Tek kişilik ev", "Kendi anahtarı", "Boyanmamış duvar"],
      ],
      not: "Kendi zamanının sahibi olmak; bazen tek ihtiyacımız bir pencereyi açmak.", zorluk: 2,
    },
    "Tatmin": {
      kartlar: [
        ["Su terazisi", "Yeni raf", "Akşamüstü"],
        ["Dolu kavanozlar", "Kış hazırlığı", "Temiz mutfak"],
        ["Son taksit", "Teslim günü", "Derin uyku"],
      ],
      not: "Alkış gerekmez; işini iyi yapmış olmanın sessiz, içten doygunluğu.", zorluk: 3,
    },
    "Keyif": {
      kartlar: [
        ["Tavla", "Közde kahve", "Cumartesi öğleni"],
        ["Hamak", "Kitap", "Kapalı telefon"],
        ["Balık ekmek", "Kordon", "Akşam serinliği"],
      ],
      not: "Anın tadını çıkarmak bir hak; acele etmeden yaşamak da bir beceri.", zorluk: 2,
    },
    "Rahatlama": {
      kartlar: [
        ["Kayıp cüzdan", "Taksici", "Bilinmeyen numara"],
        ["Tahlil sonucu", "\"Bir şey yok\"", "Hastane otoparkı"],
        ["Fırtına", "Balıkçı teknesi", "Liman ışıkları"],
      ],
      not: "Gerilimin bedenden akıp gitmesi; vücudun \"tehlike geçti\" deme biçimi.", zorluk: 1,
    },
    "Özgüven": {
      kartlar: [
        ["Mülakat", "Zor soru", "Takım elbise"],
        ["Pazarlık", "Kırmızı ruj", "Araba galerisi"],
        ["Yabancı dil", "Konsolosluk", "Hata yapmak"],
      ],
      not: "Her şeyi bilmek değil, bilmediğinle bile ayakta durabilmek.", zorluk: 2,
    },
    "Zafer": {
      kartlar: [
        ["Dava", "Adliye önü", "Yedi yıl"],
        ["Mahalle maçı", "Uzatma", "Omuzlar"],
        ["İmza kampanyası", "Belediye meclisi", "Park alanı"],
      ],
      not: "Uzun bir mücadelenin sonunda gelen o an; tadını çıkarmak serbest.", zorluk: 1,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Babaanne", "Örgü atkı", "Cebe harçlık"],
        ["Sıcak çorba", "Hasta eş", "Battaniye"],
        ["Dede", "Elma ağacı", "Pazar ziyareti"],
      ],
      not: "Çoğu zaman sözle değil, küçük ve kusurlu jestlerle konuşur.", zorluk: 1,
    },
    "Şefkat": {
      kartlar: [
        ["Ateşli alın", "Ilık havlu", "Gece nöbeti"],
        ["Yaşlı anne", "Saç tarağı", "Unutkanlık"],
        ["Düşen çocuk", "Yara bandı", "Okul bahçesi"],
      ],
      not: "Kırılgan olanı koruma isteği; aynı yumuşaklığı kendine göstermeyi de unutma.", zorluk: 2,
    },
    "Güven": {
      kartlar: [
        ["Yedek anahtar", "Komşu", "Uzun tatil"],
        ["Can dostu", "Kefillik", "Verilen söz"],
        ["Dağ rehberi", "İp", "Uçurum kenarı"],
      ],
      not: "Yıllarla örülür, bir anda sınanır; ilişkilerin görünmeyen temeli.", zorluk: 2,
    },
    "Merhamet": {
      kartlar: [
        ["Evsiz adam", "Eldiven", "Kış gecesi"],
        ["Sokak köpeği", "Topal bacak", "Veteriner"],
        ["Hâkim", "Ekmek çalan adam", "Dosya"],
      ],
      not: "Başkasının yükünü görüp elini uzatabilmek; insan olmanın en sıcak hâli.", zorluk: 2,
    },
    "Şükran": {
      kartlar: [
        ["Yabancı sürücü", "Patlak teker", "Sağanak"],
        ["İlkokul öğretmeni", "Ödünç kitaplar", "Yıllar sonra ziyaret"],
        ["Komşu teyze", "Zor kış", "Kapıdaki tencere"],
      ],
      not: "Hayatına dokunanları görmek; söylendiğinde iki tarafı da iyileştirir.", zorluk: 2,
    },
    "Huzur": {
      kartlar: [
        ["Köy evi", "Soba", "Kar sesi"],
        ["Yaşlı çift", "Bahçe", "Akşam çayı"],
        ["Dağ evi", "Dere sesi", "Çam kokusu"],
      ],
      not: "Dışarısı sustuğunda değil, içerisi yerine oturduğunda gelir.", zorluk: 2,
    },
    "Bağışlama": {
      kartlar: [
        ["Küs kardeş", "Bayram telefonu", "On yıl"],
        ["Ayrılmış eş", "Çocuğun düğünü", "Aynı masa"],
        ["Huysuz baba", "Hastane koridoru", "Uzatılan el"],
      ],
      not: "Olanı unutmak değil, o yükü daha fazla taşımamayı seçmek.", zorluk: 2,
    },
    "Aidiyet": {
      kartlar: [
        ["Koro", "Adlı fincan", "Prova akşamı"],
        ["Mahalle", "Bakkal", "Veresiye defteri"],
        ["Takım arkadaşları", "Soyunma odası", "Forma numarası"],
      ],
      not: "Bir yerin parçası olmak, insanın en temel ihtiyaçlarından; her yaşta yeniden kurulabilir.", zorluk: 3,
    },
    "Empati": {
      kartlar: [
        ["Acemi garson", "Devrilen tepsi", "Kendi gençliği"],
        ["Yorgun kasiyer", "Bağıran müşteri", "Uzun vardiya"],
        ["Yeni gelin", "Sessiz sofra", "Gurbet"],
      ],
      not: "Başkasının ayakkabısıyla birkaç adım yürümek; anlamak, yargılamaktan önce gelir.", zorluk: 3,
    },
    "Sakinlik": {
      kartlar: [
        ["Türbülans", "Kabin memuru", "Çay servisi"],
        ["Acil servis", "Nöbetçi doktor", "Yavaş adımlar"],
        ["Bayram telaşı", "Dolu mutfak", "Aşçıbaşı"],
      ],
      not: "Fırtınanın ortasında durabilen iç ses; çevrene de bulaşan bir dinginlik.", zorluk: 3,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Yaşlı köpek", "Veteriner", "Asılı tasma"],
        ["Mahalle bakkalı", "Son gün", "İndirilen tabela"],
        ["Okul arkadaşı", "Bavul", "İstasyon"],
      ],
      not: "Değer verdiğin bir şeyi kaybetmenin doğal yasıdır; acele ettirmeye gerek yok.", zorluk: 1,
    },
    "Özlem": {
      kartlar: [
        ["Memleket", "Annenin yemeği", "Görüntülü arama"],
        ["Askerdeki oğul", "Duvar takvimi", "Mektup kutusu"],
        ["Abla", "Bir koku", "Eski hırka"],
      ],
      not: "Sevdiğin birinin içinde bıraktığı yer; mesafe ne kadar uzunsa bağ o kadar görünür.", zorluk: 1,
    },
    "Yalnızlık": {
      kartlar: [
        ["Yeni şehir", "Hazır yemek", "Doğum günü"],
        ["Yaşlı komşu", "Pazar günü", "Açık televizyon"],
        ["Uzun yol şoförü", "Yol kenarı lokanta", "Tek kişilik masa"],
      ],
      not: "Kalabalığın içinde de hissedilebilir; bağ kurma ihtiyacının sessiz çağrısıdır.", zorluk: 1,
    },
    "Pişmanlık": {
      kartlar: [
        ["Sesli mesaj", "Annem", "Geri aramadım"],
        ["Gönderilen e-posta", "İstifa", "Ertesi sabah"],
        ["İlk göz ağrısı", "Tren istasyonu", "Söylenmeyen söz"],
      ],
      not: "Değerlerine dönmek istediğini gösterir; telafi için çoğu zaman geç değildir.", zorluk: 2,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["Ünlü restoran", "Uzun kuyruk", "Soğuk yemek"],
        ["Tatil broşürü", "Otel odası", "İnşaat sesi"],
        ["Dayı", "Okul gösterisi", "Arka sıradaki sandalye"],
      ],
      not: "Beklenti ile gerçek arasındaki boşluk; ne kadar önemsediğini de gösterir.", zorluk: 1,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["Eski dostlar", "Grup fotoğrafı", "Cuma akşamı"],
        ["Akrabalar", "Yerel şive", "Mutfak kapısı"],
        ["Yeni ofis", "Öğle yemeği", "Kapanan sohbet"],
      ],
      not: "Ait olma ihtiyacına dokunur; acıtması, insanlara ne kadar değer verdiğini gösterir.", zorluk: 2,
    },
    "Boşluk": {
      kartlar: [
        ["Emeklilik", "Evrak çantası", "Pazartesi sabahı"],
        ["Son çocuk", "Üniversite yurdu", "Sessiz ev"],
        ["Bitiş çizgisi", "Madalya", "Ertesi gün"],
      ],
      not: "Bir dönemin bitip yenisinin henüz başlamadığı ara; yeni anlamlar için yer açar.", zorluk: 3,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Ekip lideri", "Soğuk kahve", "Pazar akşamı"],
        ["Üç çocuk", "Çamaşır", "Okul servisi"],
        ["Çağrı merkezi", "Kulaklık", "Bekleyen çağrı"],
      ],
      not: "Tembellik değil, uzun süre fazla vermenin sonucu; dinlenmek bir ihtiyaç, ödül değil.", zorluk: 2,
    },
    "Çaresizlik": {
      kartlar: [
        ["Yabancı ülke", "Kayıp bagaj", "Kapalı gişe"],
        ["Su baskını", "Bodrum kat", "Kesik telefon"],
        ["Tipi", "Dağ yolu", "Kayan teker"],
      ],
      not: "Kontrolün elden kaydığı an; yardım istemek zayıflık değil, en akıllıca hamle.", zorluk: 2,
    },
    "Melankoli": {
      kartlar: [
        ["Kışın sahil", "Kapalı lunapark", "Martı"],
        ["Pikap iğnesi", "Yağmurlu pencere", "Ekim"],
        ["Tren camı", "Akşam ışığı", "Eski şarkı"],
      ],
      not: "Tatlı ile acının karıştığı yumuşak bir gri; bazen ruh yavaşlamak ister.", zorluk: 3,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Ret mektubu", "Yirminci başvuru", "Sabah beşi"],
        ["Yaşlı öğrenci", "Kütüphane", "Gece dersi"],
        ["Yanan dükkân", "Tuğla", "Yeniden açılış"],
      ],
      not: "Yenilgilerden sonra yine masaya oturabilmek; yaşla değil, niyetle ilgilidir.", zorluk: 2,
    },
    "Hayranlık": {
      kartlar: [
        ["Seksen yaş", "Maraton", "Son kilometre"],
        ["Bekâr anne", "Çift vardiya", "Ders kitapları"],
        ["Çömlekçi", "Çark", "Elli yıl"],
      ],
      not: "Başkasında gördüğümüz ışık, çoğu zaman kendimizde büyütmek istediğimiz şeydir.", zorluk: 2,
    },
    "Sadakat": {
      kartlar: [
        ["Berber", "Otuz yıl", "Taşınan dükkân"],
        ["Takım forması", "Küme düşme", "Sezon kartı"],
        ["Batan şirket", "Son maaş", "Kalan tek kişi"],
      ],
      not: "Kolay olanı değil, bağlı olduğunu seçmek; zor günlerde anlamı ortaya çıkar.", zorluk: 3,
    },
    "Sorumluluk": {
      kartlar: [
        ["İlaç kutusu", "Yaşlı baba", "Saat sekiz"],
        ["Anahtar destesi", "Son çıkan", "Kilit kontrolü"],
        ["Fatura", "Kardeşler", "Ailenin büyüğü"],
      ],
      not: "Değer verdiklerini taşıma isteği; ama yükü paylaşmak da sorumluluğun parçası.", zorluk: 2,
    },
    "Kıskançlık": {
      kartlar: [
        ["Yeni iş arkadaşı", "Özel şaka", "Eşim"],
        ["Eşin eski flörtü", "Düğün davetiyesi", "Ayna önü"],
        ["En yakın arkadaş", "Yeni arkadaşı", "Hafta sonu planı"],
      ],
      not: "Kaybetme korkusunun bir yüzü; sakin bir konuşma çoğu zaman en iyi ilaçtır.", zorluk: 1,
    },
    "Adalet": {
      kartlar: [
        ["Müdürün yeğeni", "Terfi", "Hak eden"],
        ["Miras", "Kardeşler", "Eşit pay"],
        ["Market kuyruğu", "Araya giren", "Yaşlı teyze"],
      ],
      not: "Sadece kendin için değil, başkası için de ses çıkarabilmek; toplumun görünmez harcı.", zorluk: 2,
    },
    "Suçluluk": {
      kartlar: [
        ["Çizik tampon", "Otopark", "Not bırakmadım"],
        ["Arkadaşın sırrı", "Kahve sohbeti", "Yayılan haber"],
        ["Hatalı rapor", "Stajyer", "Azar yiyen"],
      ],
      not: "Vicdanın \"bunu düzelt\" demesi; itiraf ve telafi çoğu zaman yükü hafifletir.", zorluk: 2,
    },
    "Kibir": {
      kartlar: [
        ["Spor araba", "Garson", "Kartvizit"],
        ["Köye dönen", "Pahalı saat", "Köy sofrası"],
        ["Profesör", "Öğrenci sorusu", "Yabancı kelimeler"],
      ],
      not: "Çoğu zaman içerideki kırılganlığı saklayan bir zırh; altında kabul görme isteği yatar.", zorluk: 3,
    },
    "Onur": {
      kartlar: [
        ["Kalın zarf", "İhale", "Geri itilen el"],
        ["Fazla para üstü", "Esnaf", "Kapanış saati"],
        ["Eski borç", "Emekli asker", "Kuruşu kuruşuna"],
      ],
      not: "Kimse bakmazken de kendine sadık kalmak; başı dik uyumanın sebebi.", zorluk: 3,
    },
    "Rekabet": {
      kartlar: [
        ["Yan komşu", "Sardunya", "Balkon"],
        ["İki pastane", "Aynı sokak", "İndirim tabelası"],
        ["Kuzenler", "Yılbaşı yemeği", "Çocukların karnesi"],
      ],
      not: "Dozunda olunca insanı geliştirir; hele sardunyalar söz konusuysa.", zorluk: 2,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Bodrum", "Ayak sesi", "Elektrik kesintisi"],
        ["Cam köprü", "Yüksek kat", "Rüzgâr"],
        ["Kamp çadırı", "Çatırtı", "Orman"],
      ],
      not: "Seni ve sevdiklerini korumak için var; beden önce davranır, akıl sonra yetişir.", zorluk: 1,
    },
    "Kaygı": {
      kartlar: [
        ["Kira artışı", "Banka ekstresi", "Gece üç"],
        ["Söylenti", "Küçülme", "Müdür odası"],
        ["Genç sürücü", "Cevapsız çağrı", "Geç saat"],
      ],
      not: "Zihnin henüz olmamış şeylere hazırlanma çabası; şimdiye dönmek sesini kısar.", zorluk: 2,
    },
    "Utanç": {
      kartlar: [
        ["Ortaya çıkan yalan", "Aile sofrası", "Herkesin bakışı"],
        ["Eski komşu", "Ödenmemiş borç", "Pazar yeri"],
        ["Ofis partisi", "Fazla şarap", "Pazartesi mesaisi"],
      ],
      not: "Kendimize yönelttiğimiz sert bir bakış; hata yapmak seni değersiz yapmaz.", zorluk: 2,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Vergi formu", "Kılavuz", "Üç farklı cevap"],
        ["İki doktor", "Farklı teşhis", "Reçete"],
        ["Kavşak", "Yol tarifi", "Altı çıkış"],
      ],
      not: "Zihnin yeni bilgiyi yerleştirmeye çalışması; bilmemek, öğrenmenin ilk adımıdır.", zorluk: 2,
    },
    "Güvensizlik": {
      kartlar: [
        ["Şık arkadaşlar", "Ayna", "Üçüncü kıyafet"],
        ["Sunum öncesi", "Silinen taslak", "Genç meslektaşlar"],
        ["Ünlü misafir", "Fırın yemeği", "Kısa sessizlik"],
      ],
      not: "İç eleştirmenin sesi çok yükseldiğinde gelir; çoğu zaman kimse senin kadar bakmıyor.", zorluk: 3,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Bit pazarı", "Eski piyano", "Pahalı geldi"],
        ["Satılık ev", "Deniz manzarası", "Yıllar sonra"],
        ["Konservatuvar", "Başka meslek", "Orkestra çukuru"],
      ],
      not: "Alamadığın şey, aslında neyi sevdiğini fısıldar; içinde kalan küçük bir istek.", zorluk: 3,
    },
    "Yetersizlik": {
      kartlar: [
        ["Yeni doğan", "Gece koliği", "Kayınvalide"],
        ["Yeni yazılım", "Genç stajyer", "Sistem hatası"],
        ["Ortaokul matematiği", "Çocuğun sorusu", "Mutfak masası"],
      ],
      not: "Herkes bir şeyi ilk kez yaparken acemidir; öğrenmek zaman ister.", zorluk: 2,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Yanlış isim", "Patronun eşi", "Tokalaşma"],
        ["Açık fermuar", "Sunum", "Asansör aynası"],
        ["\"Tebrikler\"", "Komşu kadın", "Hamile değil"],
      ],
      not: "Küçük bir pot, büyük bir insanlık hâli; gülüp geçebilmek en güzel çıkış.", zorluk: 1,
    },
    "Tedirginlik": {
      kartlar: [
        ["Fazla nazik satıcı", "Küçük yazılar", "İmza yeri"],
        ["Üst kat", "Tıkırtı", "Sönen lamba"],
        ["Sahipsiz çanta", "Son durak", "Hep bakan yolcu"],
      ],
      not: "Adı konmamış bir \"bir şeyler ters\" hissi; içgüdüne kulak vermek her zaman meşru.", zorluk: 3,
    },
    "Panik": {
      kartlar: [
        ["Kapı zili", "Duman", "Fırın"],
        ["Kayıp dosya", "Beş dakika", "Biten pil"],
        ["Küçük yeğen", "Kalabalık çarşı", "Kırmızı mont"],
      ],
      not: "Alarm sisteminin en yüksek sesi; dalga gibi yükselir ve mutlaka geri çekilir.", zorluk: 1,
    },

    /* ── Psikolog revizyonu ile eklenen duygular (yalnız not; ipucu kartı yok) ── */
    "Haset": {
      kartlar: [],
      not: "Başkasının şansı bize kendi eksikliğimizi hatırlatır; utanılacak değil, merak edilecek bir his.", zorluk: 3,
    },
    "Tiksinti": {
      kartlar: [],
      not: "En eski koruma refleksimiz; bazen yiyeceğe, bazen bir davranışa karşı yükselir.", zorluk: 1,
    },
    "Bıkkınlık": {
      kartlar: [],
      not: "Sabrın dolduğunu haber verir; neyin değişmesi gerektiğine işaret eder.", zorluk: 2,
    },
    "Küskünlük": {
      kartlar: [],
      not: "Öfke ile kırgınlığın sessiz karışımı; çoğu zaman 'beni fark et' demenin bir yolu.", zorluk: 2,
    },
    "Beklenti": {
      kartlar: [],
      not: "Gelecek bir şeye uzanan dikkat; umutla da gerginlikle de dolabilir.", zorluk: 2,
    },
    "Sevinç": {
      kartlar: [],
      not: "Anlık ve kıpır bir mutluluk; fark edip paylaşınca uzar.", zorluk: 1,
    },
    "Yetkinlik": {
      kartlar: [],
      not: "Emekle kazanılan sağlam bir zemin; bilmediğini kabul etmekle çelişmez.", zorluk: 3,
    },
    "Haklılık": {
      kartlar: [],
      not: "Haklı olmak güç verir; haklı kalırken kırmamak ise ustalık ister.", zorluk: 3,
    },
    "Değerlilik": {
      kartlar: [],
      not: "Kim olduğunla kabul gördüğün an; insanın en temel ihtiyaçlarından.", zorluk: 3,
    },
  },

  /* ════════════════════ ÇOCUK (7-12) ════════════════════ */
  cocuk: {

    /* ❤️ Kırmızı — Öfke Ailesi */
    "Nefret": {
      kartlar: [
        ["Hep aynı çocuk", "Her teneffüs", "Yırtık defter"],
        ["Ezilen çiçekler", "Komşunun çiti", "Yine o top"],
        ["Brokoli tabağı", "Zorla bir kaşık", "Burun kırıştırmak"],
      ],
      not: "Çok kırılınca böyle sert bir his olabilir. Bir büyüğe anlat.", zorluk: 3, cocukModu: false,
    },
    "Kızgınlık": {
      kartlar: [
        ["Yıkılan lego kulesi", "Küçük kardeş", "Bütün gün emek"],
        ["Sıra kaçıran çocuk", "Kaydırak merdiveni", "Ayak vurmak"],
        ["Karalanmış resim", "Sınıf arkadaşı", "Sıkılı yumruk"],
      ],
      not: "Kızmak çok normal. Önce derin nefes, sonra kelimelerle anlat!", zorluk: 1, cocukModu: true,
    },
    "Arzu": {
      kartlar: [
        ["Dondurma arabası", "Sıcak yaz günü", "Sulanan ağız"],
        ["Kendi köpeğim", "Her gece dilek", "Parktaki köpekler"],
        ["Pilot olmak", "Uçak sesi", "Havaalanı camı"],
      ],
      not: "Bir şeyi çok istemek normal; beklemeyi de öğrenebiliriz.", zorluk: 2, cocukModu: false,
    },
    "Sabırsızlık": {
      kartlar: [
        ["Daha gelmedik mi?", "Uzun araba yolu", "Arka koltuk"],
        ["Fırındaki kek", "Lambanın ışığı", "Kapağı açmak"],
        ["Son ders", "Zil çalmıyor", "Duvardaki saat"],
      ],
      not: "Beklemek zor! Şarkı söylemek ya da saymak zamanı kısaltır.", zorluk: 1, cocukModu: true,
    },
    "İnat": {
      kartlar: [
        ["Yağmurluk giymem", "Kapı önü", "Kollar kavuşmuş"],
        ["Sebze tabağı", "Ağız sımsıkı", "Bir lokma bile"],
        ["Kırmızı tişört", "Her gün aynısı", "Çamaşır sepeti"],
      ],
      not: "Bazen \"hayır\" demek isteriz, normal! Ortada buluşmak işe yarar.", zorluk: 2, cocukModu: true,
    },
    "İsyan": {
      kartlar: [
        ["Yeni kural", "Ama neden?", "Bütün sınıf"],
        ["Erken yatma saati", "Yorgan altında fener", "Gizli kitap"],
        ["Teneffüs iptal", "Hepimiz birden", "Pankart"],
      ],
      not: "Kural haksız gelince itiraz etmek normal; sakin konuşmak işe yarar.", zorluk: 3, cocukModu: true,
    },
    "Hınç": {
      kartlar: [
        ["Geçen yılki maç", "İtip düşürmüştü", "Rövanş günü"],
        ["Yırtılan resmim", "Aylar önce", "Hâlâ unutmadım"],
        ["Ödünç oyuncak", "Bozuk geri geldi", "Bir dahakine görür"],
      ],
      not: "Eski kırgınlıkları bir büyüğe anlatmak yükü hafifletir.", zorluk: 3, cocukModu: false,
    },
    "Tutku": {
      kartlar: [
        ["Dinozor kitapları", "Bütün isimler", "Odamın duvarları"],
        ["Futbol topu", "Yağmurda bile", "Her akşam bahçe"],
        ["Piyano tuşları", "Yemeği unutmak", "Saatlerce"],
      ],
      not: "Bir şeyi tüm kalbinle sevmek, seni sen yapan şeylerden biri.", zorluk: 3, cocukModu: false,
    },
    "Hırs": {
      kartlar: [
        ["Birincilik kupası", "Gece çalışmak", "Bir puan eksik"],
        ["Yüzme yarışı", "Her sabah antrenman", "En hızlı ben olacağım"],
        ["Satranç turnuvası", "Tekrar oynayalım", "Kaybetmek yok"],
      ],
      not: "En iyisi olmak istemek güç verir; dinlenmek de kazanmaktır.", zorluk: 3, cocukModu: true,
    },
    "Aşk": {
      kartlar: [
        ["Sıra arkadaşı", "Kalpli not", "Kızaran yanaklar"],
        ["Teneffüste bakışmak", "Saç tokası", "Adı defterimde"],
        ["Okul servisi", "Hep yanına oturmak", "Paylaşılan silgi"],
      ],
      not: "Birini çok özel bulmak güzel bir his; büyüdükçe daha iyi anlarsın.", zorluk: 2, cocukModu: false,
    },

    /* 🧡 Turuncu — Heyecan Ailesi */
    "Heyecan": {
      kartlar: [
        ["Yarın lunapark", "Uyuyamamak", "Çantam hazır"],
        ["Doğum günü sabahı", "Kapalı kutu", "Kurdele"],
        ["Okul gezisi", "Otobüs kapısı", "Midede kelebekler"],
      ],
      not: "Güzel bir şeyi beklerken içindeki kıpır kıpır his, işte bu!", zorluk: 1, cocukModu: true,
    },
    "Coşku": {
      kartlar: [
        ["Gol!", "Tribün", "Herkes ayağa"],
        ["İlk kar", "Bahçeye koşmak", "Avazım çıktığı kadar"],
        ["Konser", "Zıplayan kalabalık", "Sevdiğim şarkı"],
      ],
      not: "Sevinç içine sığmayınca zıplarsın, bağırırsın. Ne güzel!", zorluk: 2, cocukModu: true,
    },
    "Merak": {
      kartlar: [
        ["Tavan arası", "Eski sandık", "Kilit"],
        ["Karınca yolu", "Büyüteç", "Nereye gidiyorlar?"],
        ["Uzay", "Teleskop", "Neden?"],
      ],
      not: "Merak, yeni şeyler öğrenmenin anahtarı. Soru sormaya devam!", zorluk: 1, cocukModu: true,
    },
    "Cesaret": {
      kartlar: [
        ["Yüksek atlama tahtası", "Havuz", "Burnu tutmak"],
        ["Karanlık koridor", "Tek başıma", "Işığı açmak"],
        ["Yeni çocuk", "Gidip merhaba", "Titreyen ses"],
      ],
      not: "Cesaret korkmamak değil; korksan da denemek demek!", zorluk: 1, cocukModu: true,
    },
    "Şaşkınlık": {
      kartlar: [
        ["Sürpriz parti", "Işıklar yandı", "Ağzım açık"],
        ["Sihirbaz", "Kaybolan para", "Kulağımın arkası"],
        ["Palyaço kılığında öğretmen", "Sınıf kapısı", "Pazartesi sabahı"],
      ],
      not: "Beklemediğin bir şey olunca böyle olmak çok doğal!", zorluk: 1, cocukModu: true,
    },
    "Heves": {
      kartlar: [
        ["Yeni boya kalemleri", "Kutu daha açılmadı", "Boş defter"],
        ["Gitar kursu", "İlk gün", "Herkese söylemek"],
        ["Yeni bisiklet", "Hemen sokağa", "Kask nerede?"],
      ],
      not: "Yeni bir şeye başlamak için can atmak çok güzel!", zorluk: 2, cocukModu: true,
    },
    "İlham": {
      kartlar: [
        ["Yağmur damlası", "Ampul", "Hemen kağıt kalem"],
        ["Müzedeki tablo", "Eve koşmak", "Fırçalar"],
        ["Rüyadaki ejderha", "Sabah ilk iş", "Hikaye defteri"],
      ],
      not: "Fikirler bazen birden gelir! Yanında hep bir defter olsun.", zorluk: 3, cocukModu: true,
    },
    "Yaratıcılık": {
      kartlar: [
        ["Karton kutu", "Makas yapıştırıcı", "Roket"],
        ["Çorap kukla", "Düğme gözler", "Perde arkası"],
        ["Battaniye", "Sandalyeler", "Kale"],
      ],
      not: "Hayal edip yeni bir şey yapmak harika! Kutu bile roket olur.", zorluk: 2, cocukModu: true,
    },
    "Şevk": {
      kartlar: [
        ["Bahçe işi", "Dedemle", "Hiç yorulmamak"],
        ["Okul gazetesi", "Röportaj", "Bir sayfa daha"],
        ["Kurabiye yapmak", "Annemle mutfak", "Un her yerde"],
      ],
      not: "Sevdiğin işi yaparken enerjin hiç bitmiyorsa, buna şevk denir.", zorluk: 3, cocukModu: false,
    },
    "Büyülenme": {
      kartlar: [
        ["Akvaryum", "Mavi balina", "Cama yapışmak"],
        ["Havai fişek", "Renk yağmuru", "Gözünü kırpmadan"],
        ["Kelebek", "Avucuma kondu", "Nefesimi tutmak"],
      ],
      not: "Bir güzellik seni içine çekince zaman durur gibi olur.", zorluk: 2, cocukModu: true,
    },

    /* 💛 Sarı — Mutluluk Ailesi */
    "Mutluluk": {
      kartlar: [
        ["Pazar kahvaltısı", "Bütün aile", "Sıcak pişi"],
        ["Babamla uçurtma", "Rüzgarlı tepe", "Bütün gün"],
        ["Yavru kedi", "Kucağımda", "Mırlama"],
      ],
      not: "Mutluluk paylaştıkça büyür. Bugün seni ne gülümsetti?", zorluk: 1, cocukModu: true,
    },
    "Neşe": {
      kartlar: [
        ["Gıdıklama savaşı", "Yastıklar", "Kardeşler"],
        ["Komik şapka", "Dedemin şakası", "Herkes yerlere"],
        ["Su balonları", "Bahçe hortumu", "Islak kıyafetler"],
      ],
      not: "Kahkaha atmak bedene de iyi gelir. Gül, güldür!", zorluk: 1, cocukModu: true,
    },
    "Umut": {
      kartlar: [
        ["Toprağa tohum", "Her sabah sulamak", "İlk filiz"],
        ["Kaybolan kedi", "Duvardaki ilanlar", "Kapıda bir miyav"],
        ["Yağmurlu piknik günü", "Bulutlar aralanıyor", "Gökkuşağı"],
      ],
      not: "Zor olsa da güzel günler geleceğine inanmak çok güçlü bir his.", zorluk: 2, cocukModu: true,
    },
    "Gurur": {
      kartlar: [
        ["Buzdolabında resmim", "Annem herkese gösteriyor", "Benim yaptığım"],
        ["Kendi bağladığım ayakkabı", "İlk kez", "Fiyonk"],
        ["Okul tiyatrosu", "Ailem en önde", "Alkış"],
      ],
      not: "Emeğini görmek güzeldir. Kendinle gurur duymayı hak ediyorsun!", zorluk: 1, cocukModu: true,
    },
    "Özgürlük": {
      kartlar: [
        ["Okulun son günü", "Yaz tatili", "Çantayı fırlatmak"],
        ["Yalınayak", "Kumsal", "Rüzgar"],
        ["Yardımcı tekerlekler", "Söküldü", "Yokuş aşağı"],
      ],
      not: "İstediğin gibi koşup oynayabilmek harika! Kanat açmak gibi.", zorluk: 1, cocukModu: true,
    },
    "Tatmin": {
      kartlar: [
        ["Bin parçalı yapboz", "Son parça", "Yerine oturdu"],
        ["Dağınık oda", "Tek başıma topladım", "Pırıl pırıl zemin"],
        ["Lego gemi", "Kitapçığın son sayfası", "Rafın en üstü"],
      ],
      not: "Bir işi sonuna kadar bitirmek içini doyurur. Tadını çıkar!", zorluk: 3, cocukModu: true,
    },
    "Keyif": {
      kartlar: [
        ["Battaniye", "Sıcak kakao", "Yağmur sesi"],
        ["Hamak", "Dondurma", "Öğleden sonra"],
        ["Köpük banyosu", "Lastik ördek", "Uzun uzun"],
      ],
      not: "Küçük güzel anların tadını çıkarmak da bir beceri!", zorluk: 2, cocukModu: true,
    },
    "Rahatlama": {
      kartlar: [
        ["Kayıp ödev", "Çantanın dibinde", "Son dakika"],
        ["Aşı bitti", "Yara bandı", "Doktordan çıkış"],
        ["Karne zarfı", "Titreyen eller", "Hepsi geçti"],
      ],
      not: "Endişe bitince beden gevşer. \"Oh be!\" demek gibi.", zorluk: 1, cocukModu: true,
    },
    "Özgüven": {
      kartlar: [
        ["Tahtaya kalkmak", "Elim havada", "Cevabı biliyorum"],
        ["Takım kaptanı", "Herkese seslenmek", "Plan bende"],
        ["Dans gösterisi", "Ayna karşısı", "Hazırım"],
      ],
      not: "Kendine inanmak, yeni şeyleri denemeyi kolaylaştırır. Sen yapabilirsin!", zorluk: 2, cocukModu: true,
    },
    "Zafer": {
      kartlar: [
        ["Final maçı", "Son düdük", "Kupa havada"],
        ["Kol güreşi", "Babamla", "Bu sefer ben"],
        ["Bitiş çizgisi", "Göğüs önde", "Madalya"],
      ],
      not: "Emek verip başarınca kutlamak güzel. Rakibine de nazik ol!", zorluk: 1, cocukModu: true,
    },

    /* 💚 Yeşil — Sevgi Ailesi */
    "Sevgi": {
      kartlar: [
        ["Annemin kokusu", "Gece masalı", "Sarılmak"],
        ["Babaannemin örgüsü", "Kırmızı atkı", "Sıcacık"],
        ["Köpeğim", "Kapıda beklemek", "Kuyruk sallamak"],
      ],
      not: "Sevgi, birine \"iyi ki varsın\" demek gibi. Bugün kime sarıldın?", zorluk: 1, cocukModu: true,
    },
    "Şefkat": {
      kartlar: [
        ["Yavru kuş", "Ayakkabı kutusu", "Pamuk"],
        ["Hasta kardeş", "Islak bez", "Masal okumak"],
        ["Bebek kuzen", "Minik parmaklar", "Yavaşça sallamak"],
      ],
      not: "Küçüklere nazikçe bakmak, kalbinin ne kadar yumuşak olduğunu gösterir.", zorluk: 2, cocukModu: true,
    },
    "Güven": {
      kartlar: [
        ["Babamın omzu", "Kalabalık", "Yukarıdan bakmak"],
        ["Sırrımı bilen arkadaş", "Sözünü tutar", "Kimseye söylemez"],
        ["Havuzda sırt üstü", "Öğretmenin eli", "Batmıyorum"],
      ],
      not: "Yanında olan insanlar dünyayı kolaylaştırır. Senin için onlar kim?", zorluk: 2, cocukModu: true,
    },
    "Merhamet": {
      kartlar: [
        ["Yağmurda sokak kedisi", "Titreyen tüyler", "Bir kap mama"],
        ["Yere düşen tepsi", "Yeni çocuk", "Eğilip toplamak"],
        ["Beslenmesini unutan arkadaş", "Sandviçimin yarısı", "Teneffüs"],
      ],
      not: "Başkasının zor anını görüp yardım etmek istemek çok değerli.", zorluk: 2, cocukModu: true,
    },
    "Şükran": {
      kartlar: [
        ["Komşu teyze", "Sıcak çorba", "Kendi çizdiğim kart"],
        ["Kaybolan atkı", "Getiren arkadaş", "Ertesi gün çikolata"],
        ["Okul servis şoförü", "Her sabah", "Yılsonu hediyesi"],
      ],
      not: "Sana iyilik yapanı fark edip teşekkür etmek kalbi büyütür.", zorluk: 3, cocukModu: true,
    },
    "Huzur": {
      kartlar: [
        ["Göl kenarı", "Ördekler", "Babaannemin dizi"],
        ["Akşam yemeği", "Herkes evde", "Lamba ışığı"],
        ["Çadırda gece", "Cırcır böcekleri", "Uyku tulumu"],
      ],
      not: "Her şeyin yerli yerinde olduğu tatlı bir his. Çok güzel!", zorluk: 2, cocukModu: true,
    },
    "Bağışlama": {
      kartlar: [
        ["Kırılan kalem", "Özür dileyen arkadaş", "Tekrar oynayalım"],
        ["Kardeşin karaladığı defter", "Küçük o daha", "Serçe parmak"],
        ["Bağıran abla", "Akşam gelip konuşmak", "Yine birlikte"],
      ],
      not: "Affetmek, içindeki ağır taşı bırakmak gibi. Hafiflersin!", zorluk: 2, cocukModu: true,
    },
    "Aidiyet": {
      kartlar: [
        ["Takım forması", "Herkes aynı renk", "Sırtımda adım"],
        ["İzci kampı", "Ortak şarkı", "Ateş başı"],
        ["Sınıf fotoğrafı", "Ortada ben", "Kollar omuzlarda"],
      ],
      not: "Bir gruba katılmak, \"ben de buradayım\" demek. Herkesin bir yeri var.", zorluk: 3, cocukModu: true,
    },
    "Empati": {
      kartlar: [
        ["Sınıfın yeni çocuğu", "Benim de ilk günüm", "Hatırlamak"],
        ["Kardeşin kırılan oyuncağı", "Onun yerinde olsam", "Yüzüne bakmak"],
        ["Sahnede unutan arkadaş", "Kalbim onunla", "Başımla onaylamak"],
      ],
      not: "Başkasının ne hissettiğini anlamak bir süper güç!", zorluk: 3, cocukModu: true,
    },
    "Sakinlik": {
      kartlar: [
        ["Derin nefes", "Balon gibi karın", "Beşe kadar saymak"],
        ["Kum saati", "Sessiz köşe", "Yavaş yavaş"],
        ["Didişen kardeşler", "Ben karışmıyorum", "Yumuşak ses"],
      ],
      not: "Yavaş nefes, içindeki dalgaları durultur. Bu bir süper güç!", zorluk: 3, cocukModu: true,
    },

    /* 💙 Mavi — Üzüntü Ailesi */
    "Üzüntü": {
      kartlar: [
        ["Kırılan sevdiğim kupa", "Parçalar", "Yapıştırılamaz"],
        ["Kaybolan oyuncak ayı", "Her yer arandı", "Boş yatak"],
        ["Taşınan en iyi arkadaş", "Son gün", "Kamyonet"],
      ],
      not: "Ağlamak ve içinin buruk olması normal. Bir sarılma çok iyi gelir.", zorluk: 1, cocukModu: true,
    },
    "Özlem": {
      kartlar: [
        ["Uzaktaki babaanne", "Telefonda ses", "Bayram sabahı"],
        ["Yaz kampı", "Annemin yemekleri", "Takvimde günler"],
        ["Eski mahalle", "Eski salıncak", "Fotoğraf albümü"],
      ],
      not: "Birini ne kadar sevdiğini gösterir. Ona bir resim çizebilirsin!", zorluk: 1, cocukModu: true,
    },
    "Yalnızlık": {
      kartlar: [
        ["Yeni mahalle", "Pencereden bakmak", "Kimseyi tanımıyorum"],
        ["Boş ev", "Herkes işte", "Tek tabak"],
        ["Teneffüste bank", "Konuşacak kimse", "Uzayan dakikalar"],
      ],
      not: "Herkes bazen böyle hisseder. \"Gel oynayalım\" demek işe yarar.", zorluk: 1, cocukModu: true,
    },
    "Pişmanlık": {
      kartlar: [
        ["Arkadaşıma söylediğim söz", "Geri alamamak", "Onun yüzü"],
        ["Ödevi son geceye", "Bitmeyen sayfalar", "Çizgi film yerine"],
        ["Parayı şekere harcadım", "Kumbaram boş", "Ertesi gün oyuncakçı"],
      ],
      not: "\"Keşke\" demek, bir dahakine farklı yapmayı öğretir. Hata yapmak normal.", zorluk: 2, cocukModu: true,
    },
    "Hayal Kırıklığı": {
      kartlar: [
        ["Yağmur yağdı", "Piknik sepeti", "Pencere"],
        ["Kocaman kutu", "İçinden çorap", "Doğum günü"],
        ["Okul gösterisi", "Boş sandalye", "Babam gelemedi"],
      ],
      not: "Beklediğin olmayınca için söner, normal. Yeni bir plan yapabilirsin!", zorluk: 1, cocukModu: true,
    },
    "Dışlanmışlık": {
      kartlar: [
        ["Sen oynayamazsın", "Kapalı çember", "İp atlama"],
        ["Doğum günü davetiyeleri", "Herkese dağıtıldı", "Bana yok"],
        ["Fısıldaşan grup", "Kantin masası", "Bu yer dolu"],
      ],
      not: "Oyuna alınmamak çok acıtır. Bu senin suçun değil; bir büyüğe anlat.", zorluk: 2, cocukModu: true,
    },
    "Boşluk": {
      kartlar: [
        ["Tavana bakmak", "Sevdiğim çizgi film bile", "Hiçbir şey"],
        ["Oyuncaklarım", "Hiçbiri çekmiyor", "Sessiz oda"],
        ["Kalabalık sınıf", "Sesler uzakta", "Cam fanus"],
      ],
      not: "Bazen hiçbir şey hissetmeyiz. Bir büyüğe anlatmak iyi gelir.", zorluk: 3, cocukModu: false,
    },
    "Tükenmişlik": {
      kartlar: [
        ["Kurs üstüne kurs", "Akşam ödev", "Uykulu sabahlar"],
        ["Sınav haftası", "Bitmeyen test", "Kurşun gibi gözler"],
        ["Hafta sonu bile", "Yüzme, piyano, İngilizce", "Pil bitti"],
      ],
      not: "Çok yorulunca dinlenmek tembellik değil, ihtiyaç.", zorluk: 3, cocukModu: false,
    },
    "Çaresizlik": {
      kartlar: [
        ["Ağaçta kalan uçurtma", "Çok yüksek", "Ulaşamamak"],
        ["Açılmayan fermuar", "Her yolu denedim", "Servis kapıda"],
        ["Uçan balon", "Gökyüzüne", "Uzanan eller"],
      ],
      not: "Hiçbir şey işe yaramıyor gibiyse yardım istemek en akıllıca adım.", zorluk: 2, cocukModu: true,
    },
    "Melankoli": {
      kartlar: [
        ["Sonbahar yaprakları", "Yağmurlu cam", "Eski şarkı"],
        ["Dar gelen ayakkabı", "Küçükken giydiğim", "Bebeklik fotoğrafı"],
        ["Yaz bitti", "Boş plaj", "Kapanan dondurmacı"],
      ],
      not: "Hafif kederli günler de geçer; sevdiğin bir şarkı iyi gelir.", zorluk: 3, cocukModu: false,
    },

    /* 🔹 Lacivert — Kararlılık Ailesi */
    "Kararlılık": {
      kartlar: [
        ["Bisiklet", "Dizimde yara bandı", "Yeniden binmek"],
        ["Ayakkabı bağcığı", "Yirminci deneme", "Bırakmıyorum"],
        ["Kumdan kale", "Dalga yıktı", "Yeniden kovaya"],
      ],
      not: "Düşüp yeniden kalkmak seni güçlü yapar. Vazgeçmediğin için tebrikler!", zorluk: 2, cocukModu: true,
    },
    "Hayranlık": {
      kartlar: [
        ["Ablamın resimleri", "Nasıl çiziyor?", "Onun gibi"],
        ["Futbolcu posteri", "Duvarımda", "Forma numarası"],
        ["İtfaiyeci", "Kırmızı araba", "Büyüyünce ben de"],
      ],
      not: "Birini örnek almak, senin de neler yapabileceğini gösterir.", zorluk: 2, cocukModu: true,
    },
    "Sadakat": {
      kartlar: [
        ["Herkes alay ederken", "Arkadaşımın yanı", "Yanından ayrılmamak"],
        ["Yeni çocuklar çağırdı", "Eski arkadaşım", "Onu bırakmam"],
        ["Hasta arkadaş", "Ödevleri götürmek", "Her gün kapısı"],
      ],
      not: "Zor anda arkadaşının yanında durmak, gerçek dostluğun işaretidir.", zorluk: 3, cocukModu: true,
    },
    "Sorumluluk": {
      kartlar: [
        ["Sınıfın balığı", "Yem saati", "Hafta sonu bende"],
        ["Küçük kardeş", "El ele", "Karşıdan karşıya"],
        ["Saksı", "Her akşam sulamak", "Unutmamak"],
      ],
      not: "Bir işi üstlenip yapmak büyüdüğünü gösterir. Aferin sana!", zorluk: 2, cocukModu: true,
    },
    "Kıskançlık": {
      kartlar: [
        ["Yeni bebek", "Herkesin kucağında", "Benim eski beşiğim"],
        ["Öğretmenin gözdesi", "Yıldız çıkartması", "Hep o"],
        ["En iyi arkadaşım", "Yeni bir arkadaş", "İkisi fısıldaşıyor"],
      ],
      not: "Bunu hissetmek normal; sevgi azalmaz, kalpte herkese yer var.", zorluk: 1, cocukModu: true,
    },
    "Adalet": {
      kartlar: [
        ["Pastanın dilimleri", "Herkese eşit", "Cetvelle ölçmek"],
        ["Hakem düdüğü", "Faul", "İki takım"],
        ["Yanlış suçlanan arkadaş", "Ben gördüm", "Öğretmene anlatmak"],
      ],
      not: "Herkese eşit davranılmasını istemek çok değerli bir his.", zorluk: 3, cocukModu: true,
    },
    "Suçluluk": {
      kartlar: [
        ["Kırılan vazo", "Halının altı", "Annemin ayak sesi"],
        ["Kardeşin çikolatası", "Boş ambalaj", "Kim yedi?"],
        ["Arkadaşın kalemi", "Çantamda kaldı", "Sabahtan beri arıyor"],
      ],
      not: "Hata herkesin başına gelir. Söylemek içini hafifletir.", zorluk: 2, cocukModu: true,
    },
    "Kibir": {
      kartlar: [
        ["En pahalı oyuncak", "Ellemeyin", "Burun havada"],
        ["Birinci oldum", "Herkese anlatmak", "Siz yapamazsınız"],
        ["Yeni ayakkabılar", "Podyum yürüyüşü", "Bakın bana"],
      ],
      not: "Herkes bazen hava atar. Başkalarını dinlemek seni daha sevilen yapar.", zorluk: 3, cocukModu: true,
    },
    "Onur": {
      kartlar: [
        ["Bulduğum cüzdan", "Sahibine", "Kimse görmedi"],
        ["Kopya kağıdı", "Hayır", "Kendi cevabım"],
        ["Kırılan cam", "Ben yaptım demek", "Dik bakmak"],
      ],
      not: "Doğru olanı yapınca kendine saygın artar.", zorluk: 3, cocukModu: false,
    },
    "Rekabet": {
      kartlar: [
        ["İki takım", "Bayrak yarışı", "Kim önce?"],
        ["Kardeşimle", "Kim hızlı yiyecek", "Boş tabak"],
        ["Bilgi yarışması", "Sıra arkadaşı", "Zile ilk basan"],
      ],
      not: "Yarışmak eğlenceli ve seni geliştirir. Sonunda el sıkışmayı unutma!", zorluk: 2, cocukModu: true,
    },

    /* 💜 Mor — Korku Ailesi */
    "Korku": {
      kartlar: [
        ["Gök gürültüsü", "Yorgan altı", "Elektrikler kesildi"],
        ["Büyük köpek", "Havlama", "Annemin arkası"],
        ["Karanlık bodrum", "Gıcırdayan merdiven", "Gölge"],
      ],
      not: "Korkmak seni korumak için var. Bir büyüğün elini tutmak iyi gelir.", zorluk: 1, cocukModu: true,
    },
    "Kaygı": {
      kartlar: [
        ["Yarın sınav", "Ya unutursam?", "Karında düğüm"],
        ["Okulun ilk günü", "Yeni öğretmen", "Kimse yanıma oturmazsa"],
        ["Annem geç kaldı", "Saate bakmak", "Kapı zili"],
      ],
      not: "\"Ya olursa?\" düşünceleri normal. Konuşmak ve nefes almak iyi gelir.", zorluk: 2, cocukModu: true,
    },
    "Utanç": {
      kartlar: [
        ["Kopya kâğıdı", "Öğretmenin eli", "Ani sessizlik"],
        ["Yalan ortaya çıktı", "Bütün sınıf", "Yere bakmak"],
        ["Herkesin önünde azar", "Sıraya gömülmek", "Kulaklar yanıyor"],
      ],
      not: "Herkes bazen saklanmak ister. Hata seni değersiz yapmaz, sen kıymetlisin.", zorluk: 2, cocukModu: true,
    },
    "Kafa Karışıklığı": {
      kartlar: [
        ["Ters kurallı oyun", "Hangisi?", "Herkes farklı söylüyor"],
        ["Kesirler", "Tahtadaki oklar", "Yarım mı çeyrek mi"],
        ["İkiz kardeşler", "Hangisi Ali?", "Aynı tişört"],
      ],
      not: "Anlamadığında soru sormak çok akıllıca. Kimse her şeyi bilmez!", zorluk: 2, cocukModu: true,
    },
    "Güvensizlik": {
      kartlar: [
        ["Resmim güzel mi?", "Herkesinki daha iyi", "Saklamak"],
        ["Takım seçimi", "Beni seçerler mi?", "Ayakkabı ucu"],
        ["Ayna", "Yeni gözlük", "Okula takmamak"],
      ],
      not: "Kendinden emin olmamak herkesin başına gelir. Sen olduğun gibi değerlisin.", zorluk: 3, cocukModu: true,
    },
    "Gözü Kalmak": {
      kartlar: [
        ["Arkadaşın yeni çantası", "Tekrar tekrar bakmak", "Kendi eski çantam"],
        ["Oyuncakçı vitrini", "Annem elimden çekti", "Dönüp bakmak"],
        ["Kardeşin dondurması", "Benimki bitti", "Son yalama"],
      ],
      not: "Bir şeyi çok istemek normal. Doğum günü listene yazabilirsin!", zorluk: 2, cocukModu: true,
    },
    "Yetersizlik": {
      kartlar: [
        ["İp atlama", "Herkes yapıyor", "Ayağıma dolanıyor"],
        ["Jimnastik dersi", "Takla", "Bir tek ben"],
        ["Abimin karnesi", "Benim notlarım", "Karşılaştırma"],
      ],
      not: "Herkesin ayrı bir yeteneği var. Bir şeyi yapamamak seni küçültmez.", zorluk: 2, cocukModu: true,
    },
    "Mahcubiyet": {
      kartlar: [
        ["Öğretmene anne demek", "Sınıf kıkırdıyor", "Pancar yanaklar"],
        ["Ters giyilmiş kazak", "Bütün gün", "Akşam fark ettim"],
        ["Doğum günü şarkısı", "Herkes bana bakıyor", "Mum üflemek"],
      ],
      not: "Yanakların kızarırsa dert etme; herkesin başına gelir, sonra güleriz!", zorluk: 1, cocukModu: true,
    },
    "Tedirginlik": {
      kartlar: [
        ["Tuhaf bir ses", "Dolabın içi", "Kulak kabartmak"],
        ["Sessiz sınıf", "Çatık kaşlar", "Kimse konuşmuyor"],
        ["Gece kampı", "Hışırdayan çalılar", "Fener"],
      ],
      not: "Bir şey tuhaf gelince dikkat kesilmek normal. Bir büyüğe sorabilirsin.", zorluk: 2, cocukModu: true,
    },
    "Panik": {
      kartlar: [
        ["Servis kaçıyor", "Tek ayakkabı", "Çanta açık"],
        ["Kalabalık çarşı", "El bırakıldı", "Her yöne bakmak"],
        ["Sınav bitiyor", "Beş dakika", "Yarım sayfa boş"],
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
