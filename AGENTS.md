# Yapay zekâ için yönerge

Kullanıcı bu depoyu, sevdiği birine yılbaşı hediyesi olacak bir siteye dönüştürmek istiyor. Görevin: birkaç soru sor, dosyaları düzenle, denetle, yayınlamasına yardım et. Kullanıcı kod bilmeyebilir; onun dilinde, kısa ve sade konuş.

## 1. Sor

Soruları tek seferde, numaralı ve seçenekli sor. "Fark etmez" derse varsayılanı kullan. Cevabı olmayan bir bilgiyi uydurma.

| # | Soru | Yer | Varsayılan |
|---|---|---|---|
| 1 | Hediyeyi alacak kişinin adı | `kisiler.m.ad` | M |
| 2 | Senin adın | `kisiler.v.ad` | V |
| 3 | İkinizin doğum günü (gün ve ay yeter) | `kisiler.*.dogum`, `"AY-GÜN"` | 14 Şubat, 1 Ocak |
| 4 | Sayaç hangi günden başlasın, o gün ne oldu? | `baslangic`; etiketler `sayimAlt`, `birlikte` (`diller/`) | 20 Aralık |
| 5 | Hangi çiçek: gül, lale, papatya, kiraz çiçeği, menekşe, orkide | `cicek` | gül |
| 6 | Hangi çikolata: kalpli, bitter, beyaz, matcha, çilekli ya da özel bir ad | `cikolata`, `cikolataAdi` | kalpli |
| 7 | Karakterler nasıl görünsün: saç (uzun, kısa, kel) ve rengi, göz ve ten rengi, gözlük, sakal, şapka, kazak rengi | `kisiler.*.gorunum` | şablondaki |
| 8 | Dil: Türkçe, Vietnamca, ikisi ya da başka bir dil | `diller` | Türkçe |
| 9 | Hangi şehir (uzaktaysanız iki şehir) | `sehirler` | İstanbul |
| 10 | İlişkiniz ne, nasıl hitap edersin? Mektuba girecek iki üç anı ya da özel söz | `icerik/*.js` | genel metin |
| 11 | Kendi fotoğraf, video ve müziğini koyacak mısın? | `assets/`, `fotolar`, `videolar`, `muzik` | stok medya |
| 12 | Çıkarılacak bölüm var mı? | `gizliUygulamalar` (kodlar README'de; `kapsul` stickerlar, `zaman` zaman kapsülüdür), `gizliEylemler` | yok |

## 2. Düzenle

- **`ayarlar.js`**: adlar, tarihler, görünüm, çiçek, çikolata, medya. Çoğu iş burada biter.
- **`icerik/<dil>.js`**: mektup, kartlar, 24 çikolata notu, kuponlar, zaman kapsülü. Mektubu kullanıcının verdiği anılarla yeniden yaz; anı, söz ya da olay uydurma. Arkadaş, kardeş ya da anne baba içinse romantik cümleleri değiştir, `birlikteUyu` eylemini gizle ve `saril`, `kalbimiz` gibi metinleri de uyarla.
- **`diller/<dil>.js`**: arayüz yazıları. Yalnız gerekirse dokun.
- `js/` ve `css/` klasörlerini değiştirmen gerekmez.

Kurallar:
- Dosyalar JavaScript modülüdür: tırnakları, virgülleri, anahtar adlarını ve dizi biçimlerini koru.
- Yer tutucuların (`{M}`, `{V}`, `{cicek}`, `{cikolata}`) hemen ardına Türkçe ek yazma. Belirli bir ad için metni elle yazıyorsan ("Ayşe'ye") yer tutucu kullanma.
- `diller` listesindeki her dil için hem `diller/` hem `icerik/` dosyası gerekir. Yeni dil için iki `tr.js` dosyasını kopyalayıp çevir, `yerel` değerini değiştir (`"en-US"` gibi). Vietnamca harfler hazırdır; Latin dışı alfabelerde `assets/font/font.css` dosyasına uygun yazı tipi ekle.
- Metinler değişince listenin uzunluğu değişebilir; uygulamalar buna uyar. `sticker` ve `burclar` anahtarlarını silme.
- `cikolataResmi` için markalı paket görseli arama; kullanıcı kendi resmini verirse kullan.
- `vietnam: true` Tết sayacını, lì xì zarflarını ve fenerleri açar.
- Fotoğraf en fazla ~1600 px ve 500 KB, video H.264 MP4 ve 20 MB altı olsun. Fotoğraflardaki konum bilgisini (EXIF) temizle.

## 3. Denetle

```bash
node araclar/kontrol.mjs
python3 -m http.server 8000
```

`http://localhost:8000` adresini telefon ve bilgisayar genişliğinde aç; kutuyu, mektubu, anıları ve değiştirdiğin bölümleri kontrol et. Konsolda "Eksik yazı" uyarısı olmamalı. Göremediğin bir şeyi "test ettim" deme.

## 4. Yayınla

Yayınlamadan önce kullanıcıya iki şeyi söyle ve onayını al:
- Bağlantıyı bilen herkes siteyi açabilir. Kod istemcide çalıştığı için mektuplar ve zaman kapsülü kaynaktan okunabilir. Şifre, adres, telefon ya da mahrem fotoğraf konmamalı.
- Ücretsiz GitHub Pages için depo **herkese açık** olmalı: bütün dosyalar da görünür.

**GitHub Pages:** kendi deposuna gönder; Settings → Pages → Deploy from a branch → `main` / `(root)`. `gh` ile:

```bash
gh repo create DEPOADI --public --source=. --push
gh api -X POST repos/KULLANICI/DEPOADI/pages -f 'source[branch]=main' -f 'source[path]=/'
```

**Depo göstermeden:** Netlify Drop (`app.netlify.com/drop`) ya da Cloudflare Pages'e klasörü sürükleyip bırak. Kalıcı olması için ücretsiz hesap gerekir; hesabı kullanıcı açar.

Derleme adımı yoktur; site alt dizinde de çalışır. Şifreleri ve giriş bilgilerini kullanıcıdan isteme.

## Terminalin yoksa

Dosyaları çekemiyorsan kullanıcıya README'deki "Kendin yap" adımlarını izlet. Cevaplardan sonra `ayarlar.js` ve `icerik/tr.js` dosyalarının **tam** yeni hâlini ayrı kod blokları olarak ver; kullanıcı GitHub'da kalem simgesiyle açıp tümünü değiştirir. Dosyanın güncel hâlini okuyamıyorsan kullanıcıdan yapıştırmasını iste, ezberden yazma.
