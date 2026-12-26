// Dileklerin piksel resimleri (160×100).
import { R, agacCiz, fenerCiz, kalp, karakter, cicek, cicekDali, sakla, sap, tuval } from "./piksel.js";

const ciftCiz = (g, x, y, ek = {}) => {
  g.drawImage(karakter("v", { poz: "saril", yuz: "mutlu", ...ek }), x - 23, y - 42);
  g.drawImage(karakter("m", { poz: "saril", yuz: "mutlu", yon: -1, ...ek }), x - 7, y - 42);
};
const kalpler = (g, x, y) => { g.drawImage(kalp(R.kirmizi), x - 4, y - 52); g.drawImage(kalp(), x - 18, y - 48); g.drawImage(kalp(), x + 11, y - 49); };
const bant = (k, renkler, y0, y1) => renkler.forEach((r, i) => {
  const y = Math.round(y0 + (y1 - y0) / renkler.length * i);
  k(r, 0, y, 160, y1 - y);
  if (i) for (let x = 0; x < 160; x += 2) k(r, x, y - 1);
});

const CIZ = {
  deniz(g, k) {
    bant(k, ["#7fbdf0", "#a8d3f6", "#f0ddcf", "#ffb9a8"], 0, 54);
    k("#fff1b8", 108, 30, 22, 22); k("#fff1b8", 106, 33, 26, 16); k("#ffe07f", 111, 33, 16, 16);
    for (let x = 0; x < 100; x++) { // dağlar
      const h = Math.round((13 + Math.abs(Math.sin(x / 13)) * 15 + Math.sin(x / 4) * 2) * Math.min(1, (100 - x) / 34));
      k("#90aabc", x, 54 - h, 1, h); if (h > 24) k("#ecf3f8", x, 54 - h, 1, 3);
    }
    bant(k, ["#3f9ed8", "#58b5e3", "#85d3ea"], 54, 78);
    for (let i = 0; i < 26; i++) k(i % 3 ? "#bfeaf5" : "#fff1b8", (i * 43) % 158, 56 + (i * 7) % 20, 5, 1);
    k("#f7dcae", 0, 78, 160, 22); k("#fff", 0, 77, 160, 2); for (let i = 0; i < 40; i++) k("#e2bd86", (i * 37) % 160, 82 + (i * 5) % 17, 2, 1);
    for (let i = 0; i < 46; i++) k(i % 5 ? "#9a6a4d" : "#6f4838", 24 + Math.round(Math.sin(i / 17) * 5), 90 - i, 5, 1); // palmiye
    for (const [dx, dy] of [[-1, -.45], [1, -.45], [-1, .1], [1, .1], [-.45, -.85], [.5, -.85]]) for (let i = 0; i < 20; i++) {
      const x = Math.round(29 + dx * i), y = Math.round(44 + dy * i + i * i * .032);
      k("#35706d", x, y + 1, 3, 2); k("#5fae86", x, y, 3, 1);
    }
    k("#7c4d38", 26, 46, 4, 4); k("#7c4d38", 31, 47, 4, 4);
    k(R.gul, 126, 88, 22, 8); k("#fff", 130, 88, 4, 8); k("#fff", 139, 88, 4, 8);
    ciftCiz(g, 84, 96); kalpler(g, 84, 96);
  },
  kar(g, k) {
    bant(k, [R.gece, "#17355f", "#25507f", "#6d8bb5"], 0, 74);
    k("#dcebf8", 0, 70, 160, 30); k("#ffffff", 0, 74, 160, 26);
    agacCiz(g, 6, 10, 0, { sus: [{ ad: "kirmizi", x: 28, y: 30 }, { ad: "altin", x: 38, y: 44 }, { ad: "kalp", x: 22, y: 60 }] });
    k("#5b3a28", 108, 44, 46, 34); k("#7a4f36", 110, 46, 42, 32); for (let y = 52; y < 78; y += 7) k("#5b3a28", 110, y, 42, 1); // kulübe
    for (let i = 0; i < 16; i++) k("#ffffff", 131 - i * 2, 28 + i, i * 4 + 2, 2);
    k("#ffd76e", 116, 54, 12, 11); k("#5b3a28", 121, 54, 1, 11); k("#a81e35", 136, 56, 11, 22);
    for (let i = 0; i < 60; i++) k("#ffffff", (i * 47) % 160, (i * 29) % 90, 1 + (i % 4 === 0), 1 + (i % 4 === 0));
    ciftCiz(g, 88, 96); kalpler(g, 88, 96);
  },
  sehir(g, k) {
    bant(k, ["#1b2a52", "#4a4a7c", "#c97f7a", "#ffc59a"], 0, 72);
    for (let x = 0, i = 0; x < 160; i++) { const w = 11 + (i * 7) % 9, h = 18 + (i * 23) % 34; k("#16264a", x, 72 - h, w, h); for (let y = 76 - h; y < 70; y += 5) for (let q = x + 2; q < x + w - 2; q += 4) if ((q * 3 + y * 7) % 5 < 3) k("#ffd76e", q, y, 2, 2); x += w + 1; }
    k("#2b3b61", 0, 72, 160, 28); k("#3b4e79", 0, 72, 160, 2); for (let x = 4; x < 160; x += 22) k("#ffe9a8", x, 90, 12, 2);
    for (let i = 0; i < 4; i++) fenerCiz(g, 20 + i * 40, 0, 0, i);
    ciftCiz(g, 80, 96); kalpler(g, 80, 96);
  },
  yaslan(g, k) {
    bant(k, ["#819cb0", "#91b3a6", "#e7989e", "#ffc7b0"], 0, 70);
    k("#fff0c4", 30, 34, 26, 26); k("#fff0c4", 27, 38, 32, 18); k("#ffe19a", 34, 38, 18, 18);
    for (let x = 0; x < 160; x += 2) { const y = Math.round(66 + Math.sin(x / 26) * 5); k("#89ab9e", x, y, 2, 40); }
    k("#79aa9b", 0, 78, 160, 22); k("#9bc9b4", 0, 78, 160, 2);
    k("#764a4d", 132, 34, 8, 48); k("#a36b6f", 132, 34, 2, 48); // çiçek açmış ağaç
    for (const [x, y, w, h] of [[108, 16, 48, 22], [116, 8, 36, 12], [102, 24, 58, 13]]) k("#e1888e", x, y, w, h);
    for (let i = 0; i < 46; i++) k(i % 2 ? "#f8dfcb" : "#f1afa8", 103 + (i * 29) % 54, 10 + (i * 17) % 26, 3, 2);
    for (let i = 0; i < 12; i++) k("#f8dfcb", 60 + (i * 31) % 90, 40 + (i * 13) % 50, 2, 1);
    k("#87595c", 54, 72, 58, 4); k("#87595c", 54, 79, 58, 3); k("#b47e82", 54, 72, 58, 1);
    for (const x of [56, 106]) k("#44536e", x, 70, 4, 26);
    g.drawImage(karakter("v", { poz: "otur", yuz: "mutlu", yasli: true }), 59, 48);
    g.drawImage(karakter("m", { poz: "otur", yuz: "mutlu", yon: -1, yasli: true }), 78, 48);
    kalpler(g, 84, 92);
    g.drawImage(cicekDali(0), -2, 30); for (const [x, t] of [[40, 1], [116, 0], [130, 2], [144, 3]]) g.drawImage(sap(t, 5), x, 85);
  },
  yildiz(g, k) {
    bant(k, [R.gece, "#182d52", "#304c7b", R.peri], 0, 84);
    for (let i = 0; i < 60; i++) k(i % 4 ? R.pembe : "#fff", (i * 47) % 160, (i * 29) % 74, 1 + (i % 11 === 0), 1 + (i % 11 === 0));
    k(R.pembe, 118, 14, 18, 18); k(R.pembe, 116, 17, 22, 12); k("#d7adb0", 121, 19, 4, 3); k("#d7adb0", 129, 24, 3, 3);
    for (let i = 0; i < 40; i++) { g.globalAlpha = 1 - i / 40; k("#ffe9a8", 62 - i, 36 - Math.round(i * .5), 2, 1); }
    g.globalAlpha = 1; k(R.altin, 60, 33, 7, 7); k(R.altin, 63, 29, 1, 15); k(R.altin, 56, 36, 15, 1); k("#fff", 62, 35, 3, 3);
    k("#253653", 0, 84, 160, 16);
    for (let x = -4, i = 0; x < 160; x += 12, i++) g.drawImage(sap(i % 4, 5 + (i * 5) % 8), x, 82 - (i * 5) % 8);
  },
};
export const hayalCizimi = (ad) => sakla(`hayal-${ad}`, () => {
  const { c, g } = tuval(160, 100);
  (Object.hasOwn(CIZ, ad) ? CIZ[ad] : CIZ.yildiz)(g, g.k);
  return c;
});
