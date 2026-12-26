// Stickerlar resim dosyası değildir; karakterler, çiçek ve çikolata ayarlarına göre burada çizilir (48×48).
import { agacCiz, buyukCicek, cicek, cikolataCiz, kalp, karakter, kontur, kopya, R, sakla, tuval } from "./piksel.js";
import { Y } from "./dil.js";

const cift = (g, y = 5, m = {}, v = {}, ara = 9) => {
  g.drawImage(karakter("v", { poz: "saril", yuz: "mutlu", ...v }), 24 - 15 - ara, y); g.drawImage(karakter("m", { poz: "saril", yuz: "mutlu", yon: -1, ...m }), 24 - 15 + ara, y);
};
const tek = (g, kim, d, x = 9, y = 5) => g.drawImage(karakter(kim, d), x, y);
const buyukKalp = (g, r, x, y, b) => { const c = kalp(r); g.drawImage(c, x, y, c.width * b, c.height * b); };
const zz = (k, x, y) => { k(R.peri, x, y, 5, 1); k(R.peri, x + 3, y + 1, 1, 1); k(R.peri, x + 2, y + 2, 1, 1); k(R.peri, x + 1, y + 3, 1, 1); k(R.peri, x, y + 4, 5, 1); };
const cizimle = (fn) => (g) => { const { c, g: q } = tuval(46, 46); fn(q.k, q); g.drawImage(kontur(c, R.mor), 0, 0); };
const yuvarlak = (k, r, cx, cy, y) => { for (let j = -y; j <= y; j++) { const w = Math.round(Math.sqrt(y * y - j * j + y * .6)); k(r, cx - w, cy + j, w * 2 + 1, 1); } };

const S = {
  kalbimiz: ["#ffc2c0", (g) => { buyukKalp(g, R.kirmizi, -1, 0, 7); cift(g, 15); }],
  sarilma: ["#ffe2ae", (g) => { cift(g, 5, {}, {}, 7); g.drawImage(kalp(), 21, 0); }],
  hediye: ["#bfe3d0", cizimle((k) => { k("#d8343c", 6, 18, 34, 24); k("#a81e35", 6, 38, 34, 4); k("#e5505a", 4, 13, 38, 8); k(R.altin, 20, 13, 6, 29); k("#c98a1f", 25, 13, 1, 29); k(R.altin, 12, 5, 10, 7); k(R.altin, 24, 5, 10, 7); k("#d8343c", 15, 7, 4, 3); k("#d8343c", 27, 7, 4, 3); k("#ffeeb0", 20, 8, 6, 6); })],
  cikolata: ["#ffe9c9", (g) => { const c = cikolataCiz(); g.drawImage(c, 24 - 21, 7, 42, 37); }],
  cicek: ["#d8efe0", (g) => { g.k(R.koyuYaprak, 23, 24, 2, 22); g.k(R.yaprak, 13, 33, 10, 5); g.k(R.yaprak, 25, 29, 10, 5); g.drawImage(buyukCicek(0), 6, 2, 36, 31); }],
  agac: ["#cfe1f7", (g) => { const { c, g: q } = tuval(64, 86); agacCiz(q, 0, 0, 0, { sus: [{ ad: "kirmizi", x: 27, y: 30 }, { ad: "altin", x: 38, y: 42 }, { ad: "kalp", x: 22, y: 53 }, { ad: "mavi", x: 42, y: 62 }, { ad: "can", x: 30, y: 68 }] }); g.drawImage(c, 6, 0, 36, 48); }],
  "kardan-adam": ["#a9d3f3", cizimle((k) => { yuvarlak(k, "#ffffff", 23, 33, 11); yuvarlak(k, "#ffffff", 23, 17, 8); k("#dbe8f5", 16, 42, 15, 2); k("#1d2438", 16, 3, 14, 7); k("#1d2438", 12, 9, 22, 2); k("#d8343c", 16, 7, 14, 2); k("#1d2438", 19, 14, 2, 3); k("#1d2438", 26, 14, 2, 3); k("#f08a3c", 22, 17, 7, 2); k("#d8343c", 15, 23, 17, 4); k("#a81e35", 27, 25, 4, 10); k("#1d2438", 22, 30, 2, 2); k("#1d2438", 22, 35, 2, 2); k("#7a4f36", 4, 22, 9, 2); k("#7a4f36", 33, 22, 9, 2); k("#7a4f36", 4, 18, 2, 5); k("#7a4f36", 40, 18, 2, 5); })],
  zencefil: ["#ffd3a8", cizimle((k) => { const a = "#b9733c", b = "#8f5327"; yuvarlak(k, a, 23, 12, 9); k(a, 16, 20, 15, 14); k(a, 6, 20, 34, 7); k(a, 14, 32, 8, 12); k(a, 25, 32, 8, 12); k(b, 14, 42, 8, 2); k(b, 25, 42, 8, 2); k("#fff", 8, 21, 2, 5); k("#fff", 36, 21, 2, 5); k("#fff", 14, 39, 8, 1); k("#fff", 25, 39, 8, 1); k("#2a1a20", 19, 10, 2, 3); k("#2a1a20", 26, 10, 2, 3); k("#fff", 20, 16, 7, 1); k("#fff", 19, 15); k("#fff", 27, 15); k("#d8343c", 22, 23, 3, 3); k("#1f7a55", 22, 29, 3, 3); })],
  kakao: ["#f3d5bf", cizimle((k) => { k("#d8343c", 8, 16, 24, 25); k("#a81e35", 8, 37, 24, 4); k("#d8343c", 32, 20, 8, 3); k("#d8343c", 37, 20, 3, 14); k("#d8343c", 32, 31, 8, 3); k("#5a321f", 10, 16, 20, 4); k("#fffaf0", 12, 13, 7, 5); k("#fffaf0", 21, 12, 7, 6); k("#fff", 12, 25, 16, 2); k("#fff", 12, 32, 16, 2); k("#ffffff", 15, 4, 2, 5); k("#ffffff", 23, 2, 2, 6); k("#fff", 17, 28, 2, 2); k("#fff", 22, 28, 2, 2); })],
  yildiz: ["#24497d", cizimle((k, q) => { for (let j = 0; j < 40; j++) { const w = j < 14 ? 1 + j * .4 : j < 22 ? 21 - (j - 14) * 1.1 : 12 - Math.abs(j - 26) * .05 + (j - 22) * .28; k(R.altin, Math.round(23 - w), 3 + j, Math.round(w * 2), 1); } for (let j = 0; j < 9; j++) q.clearRect(23 - j, 34 + j, j * 2, 1); k("#fff4c4", 19, 12, 3, 9); k("#2a1a20", 17, 21, 2, 4); k("#2a1a20", 27, 21, 2, 4); k("#e5404d", 20, 27, 6, 2); })],
  can: ["#d5e9d9", cizimle((k) => { k("#d8343c", 13, 4, 9, 7); k("#d8343c", 24, 4, 9, 7); k("#a81e35", 20, 5, 6, 6); k(R.altin, 16, 10, 14, 6); k(R.altin, 13, 15, 20, 14); k(R.altin, 9, 29, 28, 7); k("#c98a1f", 9, 35, 28, 2); k("#fff4c4", 16, 14, 3, 14); k("#8a5a1c", 20, 37, 6, 5); })],
  corap: ["#ffe2ae", cizimle((k) => { k("#d8343c", 16, 12, 16, 22); k("#d8343c", 6, 28, 26, 13); k("#a81e35", 6, 38, 26, 3); k("#fffaf3", 13, 5, 22, 9); k("#1f7a55", 6, 30, 7, 11); k("#1f7a55", 25, 24, 7, 9); k("#fff", 17, 18, 3, 3); k("#fff", 23, 21, 3, 3); })],
  penguen: ["#cfe8fb", cizimle((k) => { yuvarlak(k, "#22304f", 23, 28, 14); yuvarlak(k, "#22304f", 23, 14, 10); yuvarlak(k, "#ffffff", 23, 31, 9); k("#ffffff", 16, 11, 6, 7); k("#ffffff", 24, 11, 6, 7); k("#111827", 18, 13, 2, 3); k("#111827", 26, 13, 2, 3); k("#f2a03a", 20, 17, 7, 3); k("#f2a03a", 13, 42, 8, 3); k("#f2a03a", 25, 42, 8, 3); k("#d8343c", 13, 21, 21, 4); k("#a81e35", 29, 23, 4, 10); })],
  geyik: ["#f7dcc4", cizimle((k) => { const a = "#a8703f"; k(a, 14, 16, 19, 22); k("#c99463", 16, 29, 15, 12); k(a, 6, 17, 9, 5); k(a, 32, 17, 9, 5); for (const s of [0, 1]) { const x = (v, w) => (s ? 47 - v - w : v); k("#6d4526", x(12, 3), 4, 3, 13); k("#6d4526", x(6, 7), 7, 7, 3); k("#6d4526", x(6, 3), 2, 3, 7); } k("#2a1a20", 18, 23, 3, 4); k("#2a1a20", 26, 23, 3, 4); k("#e5202e", 20, 30, 7, 6); k("#ff9a9a", 21, 31, 2, 2); })],
  "kar-tanesi": ["#3f78b8", cizimle((k) => { for (let i = 4; i < 43; i++) { k("#fff", 22, i, 3, 1); k("#fff", i, 22, 1, 3); } for (let i = 10; i < 36; i++) { k("#fff", i, i, 2, 2); k("#fff", 45 - i, i, 2, 2); } for (const [x, y] of [[17, 9], [27, 9], [17, 36], [27, 36], [9, 17], [9, 27], [36, 17], [36, 27]]) k("#fff", x, y, 3, 3); k("#bfe3ff", 20, 20, 7, 7); })],
  mum: ["#33466f", cizimle((k) => { for (const [x, y, w, r, r2] of [[6, 24, 10, "#fff1d6", "#dcc7a0"], [18, 14, 11, "#d8343c", "#a81e35"], [31, 27, 10, "#fff1d6", "#dcc7a0"]]) { k(r, x, y, w, 43 - y); k(r2, x + w - 3, y, 3, 43 - y); k("#ff9d3c", x + (w >> 1) - 2, y - 9, 4, 7); k("#ffe58a", x + (w >> 1) - 1, y - 7, 2, 5); k("#2a1a20", x + (w >> 1), y - 2, 1, 2); } k("#1f7a55", 3, 41, 40, 4); })],
  uyku: ["#9fb6dd", (g) => { tek(g, "m", { yuz: "uyku", poz: "otur" }); zz(g.k, 37, 6); zz(g.k, 41, 0); }],
  "yeni-uyanmis": ["#ffe9b8", (g) => tek(g, "m", { yuz: "saskin", daginik: true })],
  sampiyon: ["#ffdc66", (g) => { tek(g, "m", { poz: "kol", yuz: "mutlu" }, 9, 7); g.drawImage(cicek(3), 0, 0); for (const [x, y] of [[4, 20], [42, 16], [40, 34], [6, 38]]) g.k(R.gul, x, y, 3, 3); }],
  kartopu: ["#bcdcf5", (g) => { tek(g, "v", { poz: "at", yuz: "mutlu" }, 2, 5); g.k(R.mor, 33, 7, 10, 10); g.k("#ffffff", 34, 8, 8, 8); g.k("#dbe8f5", 34, 14, 8, 2); g.k("#fff", 30, 4, 2, 2); g.k("#fff", 28, 15, 2, 2); }],
  dans: ["#e2d6f5", (g) => { tek(g, "v", { poz: "kol", yuz: "mutlu" }, -2, 5); tek(g, "m", { poz: "kol", yuz: "mutlu", yon: -1 }, 19, 5); g.k(R.mor, 23, 2, 1, 6); g.k(R.mor, 23, 2, 4, 2); g.k(R.mor, 21, 7, 3, 2); }],
  "cicek-veren": ["#ffd9dd", (g) => { tek(g, "v", { yuz: "mutlu", poz: "saril" }, 2, 5); g.drawImage(buyukCicek(0), 31, 14, 17, 15); g.k(R.koyuYaprak, 38, 28, 2, 7); }],
  "beraber-uyku": ["#7f97c9", (g) => { cift(g, 7, { yuz: "uyku", poz: "otur" }, { yuz: "uyku", poz: "otur" }, 10); zz(g.k, 22, 0); }],
};
/** Yalnızca oyunda ve evde kullanılan, koleksiyona girmeyen çizimler. */
const GIZLI = {
  komur: ["#c9ced8", cizimle((k) => { k("#2b303c", 8, 20, 30, 20); k("#2b303c", 13, 13, 18, 9); k("#454c5c", 14, 14, 9, 5); k("#454c5c", 10, 23, 8, 6); k("#454c5c", 24, 22, 10, 5); k("#171a22", 8, 36, 30, 5); k("#e5202e", 16, 27, 4, 3); k("#e5202e", 26, 27, 4, 3); k("#e5202e", 19, 33, 8, 2); })],
};
const yap = ([id, [bg, ciz]]) => ({ id, bg, ad: Y.sticker[id]?.[0] ?? id, soz: Y.sticker[id]?.[1] ?? "", c: () => sakla(`stk-${id}`, () => { const { c, g } = tuval(48, 48); ciz(g); return c; }) });
const liste = Object.entries(S).map(yap), hepsi = [...liste, ...Object.entries(GIZLI).map(yap)];
export default liste;
export const stickerBul = (id) => hepsi.find((s) => s.id === id);
/** Boyutunu CSS'in verdiği sticker öğesi. */
export const stickerEl = (s, sinif = "") => kopya(s.c(), `stk ${sinif}`.trim(), 0);
