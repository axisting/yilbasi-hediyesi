// ❄ HEDİYENİN BÜTÜN AYARLARI BURADA. Yazılar ise diller/ klasöründe.
// Bir satırı değiştirirken tırnakları ve virgülleri yerinde bırak.
export default {
  // m: hediyeyi alan kişi, v: hediyeyi hazırlayan kişi.
  // dogum: "AY-GÜN" (yıl yazma). Burç ve doğum günü kutlaması buradan hesaplanır.
  // sac: "uzun" | "kisa" | "kel"      sapka: "noel" | "bere" | "kep" | "nonla" | "yok"
  kisiler: {
    m: { ad: "M", dogum: "02-01", gorunum: { sac: "uzun", sacRengi: "#4a2c1d", gozRengi: "#3f7d5a", tenRengi: "#f3c9a5", kazak: "#f4ead8", desen: "#c9303a", pantolon: "#5d7391", sapka: "bere", sapkaRengi: "#c9303a", gozluk: false, sakal: false } },
    v: { ad: "V", dogum: "01-01", gorunum: { sac: "kisa", sacRengi: "#2b1d17", gozRengi: "#4b2f24", tenRengi: "#f3c9a5", kazak: "#1f7a55", desen: "#fff3dc", pantolon: "#2b3550", sapka: "noel", sapkaRengi: "#d8343c", gozluk: false, sakal: false } },
  },

  // Sayacın başladığı an. Sondaki +03:00 Türkiye saatidir (Vietnam için +07:00).
  baslangic: "2026-12-20T00:00:00+03:00",
  yeniYil: 2027,

  // "gul" | "lale" | "papatya" | "kiraz" | "menekse" | "orkide"
  cicek: "gul",
  // "kalp" (sütlü) | "bitter" | "beyaz" | "matcha" | "cilek"
  cikolata: "kalp",
  // Çikolataya özel bir ad vermek istersen yaz: "Fındıklı çikolata". Boşsa dil dosyasındaki ad kullanılır.
  cikolataAdi: "",
  // Kendi çikolata resmin: "assets/cikolata.png". Boşsa piksel çikolata çizilir.
  cikolataResmi: "",

  // İlk dil varsayılandır. İki dil yazarsan sitede dil düğmesi çıkar: ["tr", "vi"]
  diller: ["tr"],

  // Gökyüzü haritası ve görev çubuğundaki saat. İkinci şehir eklenebilir (uzak mesafe için).
  sehirler: [{ ad: "İstanbul", enlem: 41.01, boylam: 28.98, saatDilimi: "Europe/Istanbul" }],

  muzik: { dosya: "assets/muzik.mp3", ad: { tr: "Yılbaşı ezgisi", vi: "Giai điệu năm mới" } },

  // Zaman Kapsülü'ndeki mektup bu anda açılır (saat dilimi yazılmazsa cihazın saati geçerlidir).
  kapsul: "2027-01-01T00:00:00",

  // Vietnam'a özel bölüm: Tết geri sayımı, lì xì zarfları ve masaüstünde fenerler.
  vietnam: false,

  // Görünmesini istemediğin uygulamalar: ["kupon", "burc"]. Adlar README'de.
  gizliUygulamalar: [],
  // Evimiz bölümünde görünmesini istemediğin eylemler: ["birlikteUyu"]
  gizliEylemler: [],

  // Dosyaları assets/foto ve assets/video içine koy, adını buraya yaz.
  // baslik tek dilse "yazı", iki dilse { tr: "…", vi: "…" } olabilir.
  fotolar: [
    { dosya: "assets/foto/guller.jpg", baslik: { tr: "Kışın ortasında bahar", vi: "Mùa xuân giữa mùa đông" } },
    { dosya: "assets/foto/agac.jpg", baslik: { tr: "Işıklar senin için", vi: "Ánh đèn dành cho bạn" } },
    { dosya: "assets/foto/sicak-cikolata.jpg", baslik: { tr: "İki kaşık, tek kupa", vi: "Hai chiếc thìa, một chiếc cốc" } },
    { dosya: "assets/foto/kalpli-sus.jpg", baslik: { tr: "Ağacın en güzel yeri", vi: "Góc đẹp nhất trên cây thông" } },
    { dosya: "assets/foto/karli-orman.jpg", baslik: { tr: "Birlikte yürünecek yollar", vi: "Những con đường sẽ đi cùng nhau" } },
    { dosya: "assets/foto/kardan-adam.jpg", baslik: { tr: "Atkısı senden", vi: "Khăn quàng là của bạn" } },
    { dosya: "assets/foto/hediyeler.jpg", baslik: { tr: "Kurdelesi biraz yamuk", vi: "Chiếc nơ hơi lệch một chút" } },
    { dosya: "assets/foto/kurabiye.jpg", baslik: { tr: "Son kurabiye senin", vi: "Chiếc bánh cuối cùng là của bạn" } },
    { dosya: "assets/foto/mumlar.jpg", baslik: { tr: "Küçük bir ışık yeter", vi: "Chỉ cần một ánh sáng nhỏ" } },
    { dosya: "assets/foto/cam-kure.jpg", baslik: { tr: "Bir kürenin içinde kış", vi: "Mùa đông trong quả cầu" } },
    { dosya: "assets/foto/kirmizi-paket.jpg", baslik: { tr: "Açmak için sabırsızlanma", vi: "Đừng vội mở nhé" } },
    { dosya: "assets/foto/havai-fisek.jpg", baslik: { tr: "Yeni yıla beş kala", vi: "Năm phút trước năm mới" } },
  ],
  videolar: [
    { dosya: "assets/video/karli-orman.mp4", baslik: { tr: "Kar sessizce yağarken", vi: "Khi tuyết rơi lặng lẽ" } },
    { dosya: "assets/video/kirmizi-kus.mp4", baslik: { tr: "Karda kırmızı bir misafir", vi: "Vị khách đỏ trong tuyết" } },
    { dosya: "assets/video/mum.mp4", baslik: { tr: "Bir dilek tut", vi: "Hãy ước một điều" } },
    { dosya: "assets/video/kardan-adam.mp4", baslik: { tr: "Kardan adam nöbette", vi: "Người tuyết đang canh gác" } },
    { dosya: "assets/video/havai-fisek.mp4", baslik: { tr: "Gökyüzü kutluyor", vi: "Bầu trời ăn mừng" } },
  ],
};
