// Sosyal medya hikâyesi: 1080×1920 piksel sanatı. Özel fotoğraf ya da not içermez.
import { AD, t } from "./dil.js";
import { Sahne, karakter, kalp, cicek, buyukCicek, R, sap, tohum, tuval } from "./piksel.js";

export async function hikayeGorseli(gun) {
  await document.fonts.load('100px "Jersey 15"', "0123456789");
  await document.fonts.load('100px "VT323"', t("gunlukSeri") + t("herGun") + AD.m + AD.v);
  const YT = document.documentElement.lang === "vi" ? '"VT323"' : '"Jersey 15", "VT323"';
  const W = 270, H = 480, UFUK = 408;
  const ust = tuval(W, UFUK), sahne = new Sahne(ust.c, .6, { W, H: UFUK });
  sahne.ayAlfa = 0; sahne.dalli = true;
  sahne.ciz(4200);

  const { c, g } = tuval(W, H), r = tohum(gun * 7 + 24);
  g.drawImage(ust.c, 0, 0);
  g.k("#e6f1fb", 0, UFUK - 4, W, H - UFUK + 4);
  for (let i = 0; i < 260; i++) g.k(i % 2 ? "#ffffff" : "#cfe1f0", r() * W | 0, UFUK - 4 + r() * (H - UFUK) | 0, 2, 1);
  for (let y = UFUK - 6; y < H; y += 13) for (let x = -8 + r() * 8; x < W; x += 13 + r() * 9) g.drawImage(sap(r() * 4 | 0, 6), Math.round(x), Math.round(y));

  // Karakterler: Instagram ve TikTok düğmelerinin üstünde kalan güvenli alanda
  const b = 3, ty = UFUK - 42 * b + 4;
  g.drawImage(karakter("v", { poz: "saril", yuz: "mutlu" }), W / 2 - 23 - 15 * b, ty, 30 * b, 42 * b);
  g.drawImage(karakter("m", { poz: "saril", yuz: "mutlu", yon: -1 }), W / 2 + 23 - 15 * b, ty, 30 * b, 42 * b);
  for (const [x, y, s, k] of [[126, -14, 3, R.kirmizi], [98, -2, 2, R.gul], [162, -6, 2, R.gul], [80, 22, 1, R.kirmizi], [188, 18, 1, R.kirmizi]]) g.drawImage(kalp(k), x, ty + y, 7 * s, 6 * s);

  const { c: son, g: s } = tuval(1080, 1920);
  s.drawImage(c, 0, 0, 1080, 1920);
  s.textAlign = "center"; s.textBaseline = "alphabetic";
  const yaz = (m, y, boy, renk, golge = 8) => {
    do { s.font = `${boy}px ${YT}, sans-serif`; } while (s.measureText(m).width > 920 && (boy -= 4) > 30);
    s.fillStyle = R.mor; s.fillText(m, 540, y + golge);
    s.fillStyle = renk; s.fillText(m, 540, y);
  };
  // Adlar ve aralarında piksel kalp
  const adBoy = Math.min(96, Math.floor(1500 / (AD.m.length + AD.v.length)));
  s.font = `${adBoy}px ${YT}, sans-serif`;
  const a = s.measureText(AD.m).width, v = s.measureText(AD.v).width, kw = 84, ara = 28, bas = 540 - (a + v + kw + ara * 2) / 2;
  s.textAlign = "left";
  for (const [dy, renk] of [[6, R.mor], [0, R.beyaz]]) { s.fillStyle = renk; s.fillText(AD.m, bas, 340 + dy); s.fillText(AD.v, bas + a + kw + ara * 2, 340 + dy); }
  s.drawImage(kalp(R.gul), bas + a + ara, 276, kw, 72);
  s.textAlign = "center";
  yaz(String(gun), 730, 470, R.altin, 14);
  yaz(t("gunlukSeri"), 870, 138, R.beyaz);
  yaz(t("herGun"), 960, 64, R.pembe, 5);
  s.drawImage(cicek(0), 100, 520, 121, 110); s.drawImage(buyukCicek(0), 850, 520, 130, 110);
  return new Promise((ok, red) => son.toBlob((blob) => (blob ? ok(blob) : red(new Error("gorsel"))), "image/png"));
}
