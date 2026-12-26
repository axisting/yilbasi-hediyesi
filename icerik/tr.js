// KİŞİSEL YAZILAR (Türkçe). İstediğin her cümleyi değiştirebilirsin.
// Yer tutucular: {M} hediyeyi alan, {V} hediyeyi hazırlayan, {cicek}/{Cicek}, {cikolata}/{Cikolata}, {yil}.
// Yer tutucunun hemen ardına ek getirme ("{M}'ye" yerine "{M} için" yaz); böylece her adla doğru okunur.
export default {
  giris: {
    ust: "{M},", alt: "Bu yılbaşı sana küçük bir dünya hazırladım.", sabit: "Sen benim",
    kelimeler: ["kışın ortasında açan çiçeğimsin", "en sıcak battaniyemsin", "ağacın tepesindeki yıldızımsın", "son çikolatamı paylaştığım kişisin", "cadı gibi saçlarınla bile en güzelimsin"],
    son: "yeni yıl dileğimsin",
  },
  kartlar: [
    { baslik: "Gülüşün", yazi: "Kar yağarken bile içimi ısıtan tek şey." },
    { baslik: "Mesajların", yazi: "Telefonum titreyince yüzümde beliren o sırıtışın sebebi." },
    { baslik: "Sabah hâlin", yazi: "Cadı gibi saçlar, yarı kapalı gözler. Yine de bakmaya doyamıyorum." },
    { baslik: "Küçük şeyler", yazi: "Bir fincan sıcak çikolata, iki kişilik bir battaniye ve sen." },
    { baslik: "Yarınlar", yazi: "Takvim değişiyor. Yanında olmak istediğim kişi değişmiyor." },
  ],
  mektup: {
    zarf: "{M} için", hitap: "Canım {M},",
    paragraflar: [
      "Yeni yıla girerken herkes uzun listeler yapıyor. Benim listem bu yıl çok kısa: seninle daha çok gülmek.",
      "Bu yıldan aklımda kalan en güzel şey, seninle konuşurken zamanın nasıl geçtiğini anlamamak oldu. Sıradan bir akşam bile sen anlatınca hikâyeye dönüşüyor.",
      "Yeni yılda sana sağlık, bol kahkaha, içini ferahlatan sabahlar ve hiç bitmeyen {cikolata} diliyorum. Yorulduğunda dinlenebileceğin, sevindiğinde ilk arayacağın kişi olmayı da kendim için diliyorum.",
      "Hediyeni bir kutuya sığdıramadım, o yüzden sana küçük bir dünya yaptım. İçinde kar var, ışıklar var, bir de her köşesinde sen varsın.",
      "Mutlu yıllar. İyi ki varsın.",
    ],
    imza: "{V}",
  },
  not: { baslik: "{V} yazdı", metin: "Bu defter senin.\n\nAklına gelen dilekleri, yılbaşı gecesi izlenecek filmleri, yeni yılda gitmek istediğin yerleri buraya yazabilirsin.\n\nİlk maddeyi ben ekliyorum:\n1. Bol bol gülmek.\n\nGerisi sende." },
  cikolataNotlari: [
    "Bu çikolata, bugün kendine biraz iyi davranman için.", "Gülüşün bu kutudaki her şeyden daha tatlı.", "Yeni yılın ilk kahvesi benden.",
    "Kar yağsa da yağmasa da seninle her yer kış masalı.", "Bugün ne yaptıysan yeterince iyiydi.", "Ağacın en parlak ışığını senin için ayırdım.",
    "Üşürsen ellerin cebimde ısınabilir.", "Bir gün gerçek bir kardan adam yapalım. Burnu havuçtan olsun.", "Seninle konuşunca günün yorgunluğu gidiyor.",
    "Bu kutudaki en güzel notu henüz açmadın. Devam et.", "Sen gülünce ben de gülüyorum, elimde değil.", "Dilek hakkımı yine senden yana kullandım.",
    "Kötü geçen bir günün sonunda ilk bana yaz.", "Cadı gibi uyandığın sabahları da seviyorum.", "Yılın en iyi kararı: seninle konuşmaya başlamak.",
    "Son kurabiyeyi sana bırakıyorum. Bu ciddi bir şey.", "Ne zaman istersen dinlerim.", "Bir {cicek} seçtim, sana benzediği için.",
    "Yeni yılda en az bir kez gün doğumunu birlikte izleyelim.", "Bugün su içtin mi? Hadi bir bardak.", "Sen anlatınca en sıradan şey bile güzelleşiyor.",
    "Şarkı seçme hakkı bu yıl tamamen senin.", "Kendine benim gözümden bakabilsen keşke.", "Son not: İyi ki varsın {M}. Yeni yıl sana çok yakışacak.",
  ],
  cikolataSon: "Bütün çikolataları açtın! Gerçek bir kutu {cikolata} borcum olsun.",
  kuponlar: [
    { ad: "Sıcak çikolata", not: "İki kupa, bol köpük. Yapması da bulaşığı da benden." }, { ad: "Film gecesi", not: "Filmi sen seçersin, itiraz hakkım yok." },
    { ad: "Uzun bir sarılma", not: "Süresini sen belirlersin." }, { ad: "Haklısın kuponu", not: "Bir tartışmayı anında kazandırır." },
    { ad: "Kahvaltı", not: "Cadı gibi saçlarla gelinebilir. Kıyafet zorunluluğu yok." }, { ad: "Kar yürüyüşü", not: "Kar yoksa dondurmayla değiştirilebilir." },
    { ad: "Bir demet {cicek}", not: "Sebepsiz yere, istediğin gün." }, { ad: "Joker", not: "Ne istersen. Gerçekten." },
  ],
  koleksiyonSon: "Bütün stickerları topladın! Ödülün: bitmeyen bir sarılma.",
  kapsul: {
    zarf: "{yil}", hitap: "Yeni yılın ilk mektubu",
    paragraflar: ["Bunu okuyorsan takvim değişti. Hoş geldin {yil}!", "Geçen yıldan yanına yalnızca güzel şeyleri al: gülüşünü, inadını ve hayallerini. Ağır gelenleri burada bırakabilirsin.", "Bu yıl sana ne getirirse getirsin, kutlamak ya da dertleşmek için buradayım.", "İlk dileğimi çoktan tuttum. Ne olduğunu tahmin edebilirsin."],
    imza: "Mutlu yıllar, {V}",
    sozler: ["Kurdeleyi çekiştirme, daha zamanı var.", "Zarfı ışığa tutunca da okunmuyor, denedim.", "Azıcık sabır. Yeni yıl yolda.", "Bu mektup yeni yılda açılacak."],
  },
  dilekler: ["Yeni yılda kahkahan hiç eksilmesin.", "Aradığın cevaplar kolayca seni bulsun.", "Her sabahın içinde küçük bir sevinç olsun.", "Uzun zamandır ertelediğin o yolculuğa çıkasın.", "Yorulduğunda yaslanacak bir omuz hep yakınında olsun.", "En sevdiğin şarkı hep doğru anda çalsın.", "Hayallerinden en az biri bu yıl gerçek olsun.", "Dileğini tuttun mu? Küre onu duydu."],
  hayaller: [{ metin: "Karlı bir dağ evinde sıcak çikolata içmek", cizim: "kar" }, { metin: "Yeni bir şehrin ışıklarında kaybolmak", cizim: "sehir" }, { metin: "Denize karşı yürümek", cizim: "deniz" }, { metin: "Kayan bir yıldız yakalamak", cizim: "yildiz" }, { metin: "Yıllar sonra aynı bankta gülerek oturmak", cizim: "yaslan" }],
  sarilSonu: "Kış bitti sayılır.",
  lixi: ["Bol kahkahalı bir yıl!", "Sağlık ve huzur hep seninle olsun.", "Cebin de kalbin de dolu olsun.", "Bu yıl beklediğin güzel haber gelsin.", "Yeni bir yer, yeni bir macera seni bekliyor.", "Şansın bugün iki kat!", "Sevdiklerin hep yakınında olsun.", "Büyük ödül: bir kutu {cikolata}!"],
  masaSoz: {
    m: ["Kar yağıyor, bak!", "{Cikolata} nerede?", "Cadı gibi miyim şu an?", "Ağaç çok güzel olmuş!", "Bir kartopu yaparım, görürsün.", "Yeni yıla ne kaldı?"],
    v: ["Sana bir {cicek} getirdim.", "Üşüdün mü?", "Atkımı alabilirsin.", "Ağacı sen süsle, ben bakarım.", "Hediyeni açtın mı?", "Bugün de çok güzelsin."],
  },
  sticker: {
    kalbimiz: ["Kalbimiz", "İki kişi, tek kalp."], sarilma: ["Sarılma", "Kışa karşı en iyi önlem."], hediye: ["Hediye", "Kurdelesi biraz yamuk, sevgisi tam."],
    cikolata: ["{Cikolata}", "Paylaşılırsa kalorisi yarıya iner."], cicek: ["{Cicek}", "Karın ortasında açtı."], agac: ["Çam ağacı", "Işıkları sayma, uyuyakalırsın."],
    "kardan-adam": ["Kardan adam", "Erimeden bir fotoğraf çekelim."], zencefil: ["Zencefilli kurabiye", "Önce ayağı mı, başı mı?"], kakao: ["Sıcak çikolata", "Köpüğü burnunda kaldı."],
    yildiz: ["Yıldız", "Ağacın tepesi ona ayrıldı."], can: ["Çan", "Çalınca yeni yıl yaklaşıyor."], corap: ["Noel çorabı", "Teki hep kayıp."],
    penguen: ["Penguen", "Paytak ama kararlı."], geyik: ["Geyik", "Burnu yolu aydınlatıyor."], "kar-tanesi": ["Kar tanesi", "Aynısından bir tane daha yok. Senin gibi."],
    mum: ["Mumlar", "Üfle ve dilek tut."], uyku: ["Uyku modu", "Beş dakika daha."], "yeni-uyanmis": ["Cadı gibi", "Saçlar uçuşta, güzellik yerinde."],
    sampiyon: ["Şampiyon", "Kupa eve geldi."], kartopu: ["Kartopu", "Kaç!"], dans: ["Dans", "Salon küçük, neşe büyük."],
    "cicek-veren": ["Sana getirdim", "Sebepsiz yere bir {cicek}."], "beraber-uyku": ["Tatlı rüyalar", "Yılın en sessiz ânı."],
  },
};
