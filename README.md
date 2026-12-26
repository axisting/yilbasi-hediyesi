# ❄ Yılbaşı Hediyesi

Sevdiğin birine hediye edebileceğin, kar yağan küçük bir piksel dünya. Kutuyu basılı tutunca çikolatalar saçılır, hikâye akar, sonunda çam ağaçlı bir masaüstü açılır.

**[Canlı örnek](https://axisting.github.io/yilbasi-hediyesi/)** · **[PDF rehber](rehber/Yilbasi-Hediyesi-Rehberi.pdf)** · [Yapay zekâ yönergesi](AGENTS.md)

![Masaüstü](rehber/masaustu.png)

İçinde: mektup, süslenebilen ağaç, kar küresi, fotoğraflar, videolar, piksel ev, mini oyun, 24 notlu çikolata kutusu, stickerlar, çiçek bahçesi, o gecenin gökyüzü, burçlar, kuponlar, notlar, dilek listesi ve yılbaşında açılan zaman kapsülü.

## En kolay yol: yapay zekâya yaptır

[PDF rehberi](rehber/Yilbasi-Hediyesi-Rehberi.pdf) indirip kullandığın yapay zekâya ver. Sana isimleri, çiçeği, çikolatayı ve diğerlerini sorar, dosyaları hazırlar.

## Kendin yap

1. Bu sayfada **Use this template → Create a new repository** seç.
2. `ayarlar.js` dosyasını aç, kalem simgesine bas; adları, tarihleri, çiçeği ve çikolatayı değiştir.
3. Mektup ve notlar için `icerik/tr.js` dosyasını düzenle.
4. Fotoğraflarını `assets/foto`, videolarını `assets/video` klasörüne yükle, adlarını `ayarlar.js` içindeki listelere yaz.
5. **Settings → Pages → Deploy from a branch → main / (root) → Save.** Birkaç dakika sonra adresin: `https://KULLANICIADIN.github.io/DEPOADI/`

> **Gizlilik:** Herkese açık depodaki her dosyayı herkes görebilir. Depoyu gizli yapmak GitHub'da Pages için ücretli plan ister. Özel fotoğraf koyacaksan klasörü [Netlify Drop](https://app.netlify.com/drop) veya Cloudflare Pages'e sürükleyip bırak: kaynak depo görünmez, ama bağlantıyı bilen herkes siteyi açabilir. Zaman kapsülündeki mektup da sayfanın kaynağından okunabilir.

## Bilgisayarında dene

`index.html` çift tıklayınca açılmaz. Klasörde bir terminal açıp:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresine git. Ayarlarını denetlemek için: `node araclar/kontrol.mjs`

## Ne nerede

| Dosya | İçinde ne var |
|---|---|
| `ayarlar.js` | Adlar, doğum günleri, karakterlerin görünümü, başlangıç tarihi, çiçek, çikolata, diller, şehirler, müzik, medya listesi |
| `icerik/tr.js`, `icerik/vi.js` | Mektup, kartlar, çikolata notları, kuponlar, zaman kapsülü, dilekler, sticker yazıları |
| `diller/tr.js`, `diller/vi.js` | Düğmeler, pencere adları, evdeki konuşmalar, burçlar |

`gizliUygulamalar` için kodlar: `mektup` Mektup, `agac` Ağacı Süsle, `kure` Kar Küresi, `anilar` Anılar, `film` Film Şeridi, `ev` Evimiz, `nisan` Hediye Yakala, `cikolata` Çikolatalar, `kapsul` Stickerlar, `bahce` Bahçemiz, `gece` O Gece, `burc` Burçlar, `kupon` Kuponlar, `not` Notlar, `hayal` Dilek Listesi, `zaman` Zaman Kapsülü, `saril` Sarıl, `lixi` Lì Xì.

Notlar, dilekler ve bahçe yalnızca kullanılan tarayıcıda saklanır; sunucu ve veritabanı yoktur.

Lisans: kod MIT, medya CC0/kamu malı. Ayrıntılar [KAYNAKLAR.md](KAYNAKLAR.md).

---
*English: a static, no-build pixel-art New Year gift site. Edit `ayarlar.js` (settings) and `icerik/` (texts), then publish with GitHub Pages. Turkish and Vietnamese are included; to add a language, copy both `tr.js` files and add its code to `diller`.*
