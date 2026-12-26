// Evin oda ve eşya çizimleri.
import { R, agacCiz, azHareket, kCiz, kalp, karakter, kontur, cicek, sakla, sap, tuval } from "./piksel.js";

export const DW = 554, DH = 250, ZEMIN = [126, 232], MERDIVEN = 352;
export const ODALAR = [
  { ad: "yatak", x: 8, w: 168, kat: 0 }, { ad: "banyo", x: 180, w: 150, kat: 0 }, { ad: "teras", x: 374, w: 172, kat: 0 },
  { ad: "salon", x: 8, w: 168, kat: 1 }, { ad: "mutfak", x: 180, w: 150, kat: 1 }, { ad: "oyun", x: 374, w: 172, kat: 1 },
];

const duvar = (k, x, y, w, h, a, b, tip) => {
  k(a, x, y, w, h);
  if (tip === "cizgi") for (let i = 0; i < w; i += 12) k(b, x + i, y, 5, h);
  if (tip === "nokta") for (let j = 6; j < h - 12; j += 12) for (let i = (j / 12 & 1) * 8 + 5; i < w - 2; i += 16) { k(b, x + i, y + j, 2, 1); k(b, x + i + 3, y + j, 2, 1); k(b, x + i, y + j + 1, 5, 1); k(b, x + i + 1, y + j + 2, 3, 1); k(b, x + i + 2, y + j + 3); }
  if (tip === "fayans") { for (let i = 0; i < w; i += 12) k(b, x + i, y, 1, h); for (let j = 0; j < h; j += 12) k(b, x, y + j, w, 1); }
  k("#fefbf9", x, y + h - 6, w, 4); k("#afccc1", x, y + h - 2, w, 2);
};
const tahta = (k, x, y, w) => { k("#b47d81", x, y, w, 6); k("#d29b9e", x, y, w, 2); for (let i = 18; i < w; i += 26) k("#8e6164", x + i, y + 2, 1, 4); };

function sabit(gece) {
  return sakla(`ev-sabit-${gece}`, () => {
    const { c, g } = tuval(DW, DH), k = g.k;
    // gök ve bahçe
    const gok = gece ? ["#0f1c33", "#172b4f", "#2d4776"] : ["#93cdf6", "#bfe3ff", "#efe2d9"];
    gok.forEach((r, i) => k(r, 0, i * 84, DW, 84));
    for (let i = 0; i < 2; i++) for (let x = i; x < DW; x += 2) k(gok[i], x, (i + 1) * 84, 1, 2);
    if (gece) for (let i = 0; i < 70; i++) k(i % 5 ? "#f1e3d9" : "#fff", (i * 97) % DW, (i * 53) % 120);
    k(gece ? "#6d8bb5" : "#f1f7fd", 0, 238, DW, 12); k(gece ? "#9db8d8" : "#ffffff", 0, 238, DW, 2);
    // çatı (teras açık)
    for (let i = 0; i < 24; i++) { k(i % 6 < 1 ? "#9e3e44" : i % 6 < 3 ? "#e3787f" : "#d26068", 18 - i * .75, 2 + i, 340 + i * .75, 1); }
    for (let i = 0; i < 6; i++) k(i > 4 ? "#cfe1f0" : "#ffffff", 14 - i, i, 344 + i, 1);
    for (let x = 14; x < 356; x += 9) k("#ffffff", x, 5, 6, 2 + (x * 7) % 5);
    k(R.mor, 0, 25, 372, 3); k("#f6d9c3", 0, 24, 372, 1);
    k(R.erik, 60, 0, 16, 12); k("#689886", 58, 0, 20, 3);
    // gövde
    k("#658b7d", 4, 28, 368, 206); k("#658b7d", 370, 134, 180, 100);
    const Y0 = 28, Y1 = 136;
    duvar(k, 8, Y0, 168, 98, "#dcebf5", "#cbdeeb", "nokta");
    duvar(k, 180, Y0, 150, 98, "#d6effd", "#bfe0f3", "fayans");
    duvar(k, 8, Y1, 168, 96, "#faeade", "#f8e2d1", "cizgi");
    duvar(k, 180, Y1, 150, 96, "#e5f3f5", "#d0e6ed", "cizgi");
    duvar(k, 334, Y0, 36, 204, "#e3edf4", "#d5e1ea", "cizgi");
    k("#213352", 374, Y1, 172, 96); for (let i = 0; i < 172; i += 14) k("#293f64", 374 + i, Y1, 6, 96);
    k("#39537f", 374, 226, 172, 6);
    tahta(k, 8, 126, 322); tahta(k, 8, 232, 538); tahta(k, 370, 126, 180);
    // ara kapılar
    for (const [x, y] of [[176, 78], [330, 78], [370, 78], [176, 184], [330, 184], [370, 184]]) {
      if (x === 370 && y === 78) { k("#658b7d", 370, 28, 4, 50); continue; }
      k("#658b7d", x, y - 50, 4, 50); k("#fefbf9", x, y, 4, 48);
    }
    // merdiven
    for (let y = 92; y < 232; y += 8) { k("#a36b6f", 342, y, 21, 3); k("#d29b9e", 342, y, 21, 1); }
    k("#764a4d", 340, 88, 3, 144); k("#764a4d", 362, 88, 3, 144);

    // --- yatak odası ---
    pencere(g, 112, 45, 34, 32, gece);
    k("#6b9083", 18, 76, 76, 40); k("#84aa9c", 20, 78, 72, 36); k("#6b9083", 54, 82, 3, 28);
    g.drawImage(kalp(R.seker), 52, 68, 8, 7);
    k("#6b9083", 18, 116, 5, 10); k("#6b9083", 89, 116, 5, 10);
    k("#96baad", 100, 103, 20, 23); k("#b9d5cb", 98, 101, 24, 4); k("#6b9083", 102, 112, 16, 1); k(R.altin, 109, 107, 2, 2);
    k(R.beyaz, 108, 94, 8, 7); g.drawImage(cicek(0), 106, 86);
    k("#84aa9c", 146, 60, 27, 66); k("#a8c8bc", 148, 63, 23, 60); k("#6b9083", 159, 63, 1, 60); k(R.altin, 156, 94, 2, 4); k(R.altin, 161, 94, 2, 4);
    cerceve(g, 24, 42, R.seker); cerceve(g, 44, 38, R.mavi); cerceve(g, 64, 43, "#bed7e9");

    // --- banyo ---
    k(R.beyaz, 187, 102, 52, 18); k("#d7e6f5", 189, 116, 48, 4); k("#b8cbe0", 185, 100, 56, 4); k(R.beyaz, 185, 100, 56, 2);
    k("#a3b2cf", 192, 120, 5, 6); k("#a3b2cf", 229, 120, 5, 6); k("#8ca0c4", 233, 84, 3, 17); k("#8ca0c4", 225, 84, 10, 3);
    for (const [x, b] of [[193, 7], [200, 9], [210, 6], [217, 8]]) { k("#fff", x, 100 - b / 2 | 0, b, 5); k("#e3f2ff", x + 2, 99 - b / 2 | 0, 3, 2); }
    k(R.altin, 205, 93, 6, 4); k(R.altin, 209, 90, 4, 4); k("#ef8d4c", 213, 92, 2, 1); k(R.mor, 211, 91);
    k("#85a2b6", 262, 46, 32, 40); k("#e7f7ff", 265, 49, 26, 34); k("#fff", 268, 52, 3, 18); k("#fff", 273, 52, 2, 9);
    k(R.beyaz, 258, 97, 40, 8); k("#c5d2e8", 258, 103, 40, 2); k("#a9b9d8", 262, 105, 32, 21); k("#8ea0c5", 277, 108, 1, 16); k("#8ca0c4", 276, 90, 4, 7);
    k(R.gul, 288, 90, 3, 7); k(R.peri, 292, 92, 3, 5); k(R.seker, 305, 70, 18, 26); k("#faa9a0", 305, 88, 18, 3); k("#8ca0c4", 303, 68, 22, 2);

    // --- teras ---
    for (let x = 376; x < 548; x += 12) k("#fefbf9", x, 104, 3, 22);
    k("#fefbf9", 374, 101, 174, 4); k("#bfd7ce", 374, 104, 174, 1);
    for (const [x, t] of [[388, 1]]) { g.drawImage(sap(t, 9), x - 8, 94); k("#e2737a", x - 6, 113, 13, 13); k("#fbb4ac", x - 8, 111, 17, 4); }
    k("#84aa9c", 410, 115, 50, 5); k("#6b9083", 414, 120, 4, 6); k("#6b9083", 452, 120, 4, 6);

    // --- salon ---
    pencere(g, 62, 147, 38, 28, gece);
    cerceve(g, 24, 152, "#bed7e9"); cerceve(g, 40, 160, R.mavi);
    k("#b46167", 14, 188, 82, 34); k("#d07d83", 17, 190, 76, 18); k("#b46167", 55, 192, 1, 14); k("#e4999e", 17, 208, 76, 8);
    k("#9a4e53", 12, 200, 9, 26); k("#9a4e53", 89, 200, 9, 26); k("#d07d83", 12, 198, 9, 4); k("#d07d83", 89, 198, 9, 4); k("#364c71", 16, 226, 5, 6); k("#364c71", 89, 226, 5, 6);
    k("#6b9083", 106, 214, 66, 14); k("#84aa9c", 104, 212, 70, 3); k("#364c71", 108, 228, 4, 4); k("#364c71", 166, 228, 4, 4);
    k(R.mor, 109, 176, 60, 35); k(R.mor, 134, 211, 10, 2);
    k("#bdd4e5", 20, 229, 130, 5); k("#a5d1c1", 26, 231, 118, 2);

    // --- mutfak ---
    k("#fefbf9", 184, 166, 28, 66); k("#d6e0e7", 184, 190, 28, 2); k("#b7c6d1", 208, 173, 2, 12); k("#b7c6d1", 208, 196, 2, 16); g.drawImage(kalp(), 189, 174);
    k("#9ac4e8", 214, 204, 46, 28); k("#fefbf9", 212, 201, 50, 4); k("#75a3d0", 236, 208, 1, 20); k(R.mor, 218, 197, 16, 4); k(R.peri, 220, 190, 12, 8);
    k("#9ac4e8", 214, 146, 46, 22); k("#75a3d0", 237, 148, 1, 18); k(R.altin, 233, 158, 2, 3); k(R.altin, 240, 158, 2, 3);
    pencere(g, 274, 148, 34, 26, gece);
    k("#d29b9e", 270, 207, 52, 4); k("#8e6164", 276, 211, 4, 21); k("#8e6164", 312, 211, 4, 21);
    k(R.mavi, 294, 200, 5, 7); g.drawImage(cicek(1), 291, 193);

    // --- oyun odası ---
    k("#7ebea6", 374, 139, 172, 2); k("#ee7079", 374, 141, 172, 1);
    k("#578473", 390, 160, 42, 3); k("#578473", 390, 178, 42, 3);
    k(R.altin, 395, 151, 6, 6); k(R.altin, 397, 157, 2, 3); k(R.gul, 406, 153, 5, 7); k(R.mavi, 413, 150, 4, 10); g.drawImage(cicek(2), 419, 152);
    k("#161a22", 396, 173, 10, 4); k("#161a22", 404, 175, 5, 2); k("#e34b5f", 416, 172, 11, 6);
    k("#749a8c", 468, 204, 66, 4); k("#3c547c", 472, 208, 4, 24); k("#3c547c", 526, 208, 4, 24);
    k("#e7edf2", 514, 190, 14, 14); k(R.gul, 518, 193, 6, 6);
    k("#121b2a", 474, 179, 36, 23); k("#121b2a", 489, 202, 6, 2);
    k("#f0dac9", 454, 168, 2, 60); k("#f0dac9", 449, 228, 12, 3);
    k("#e2737a", 428, 190, 5, 30); k("#faaaa1", 428, 216, 22, 5); k("#608578", 437, 221, 3, 7); k("#608578", 430, 228, 17, 3);
    return c;
  });
}
function pencere(g, x, y, w, h, gece) {
  const k = g.k;
  k("#fefbf9", x - 3, y - 3, w + 6, h + 6); k(gece ? "#152848" : "#aadcff", x, y, w, h);
  if (gece) { k("#f1e3d9", x + w - 14, y + 5, 7, 7); k("#f1e3d9", x + w - 15, y + 6, 9, 5); k("#fff", x + 6, y + 6); k("#fff", x + 12, y + 16); k("#fff", x + w - 8, y + 20); }
  else { k("#fff", x + 5, y + 9, 13, 4); k("#fff", x + 8, y + 6, 7, 4); k("#e1f4ff", x + w - 12, y + 18, 9, 3); }
  k("#fefbf9", x + w / 2 - 1, y, 2, h); k("#c4d3dd", x - 5, y + h + 3, w + 10, 3);
  k("#fbbeb7", x - 6, y - 5, 7, h + 4); k("#fbbeb7", x + w - 1, y - 5, 7, h + 4); k("#ee7079", x - 6, y - 6, w + 12, 3);
}
function cerceve(g, x, y, r) { g.k("#6b9083", x, y, 13, 15); g.k(r, x + 2, y + 2, 9, 11); g.drawImage(kalp(), x + 3, y + 5); }

/** Yalnızca baş (yastıktaki karakter için). */
function bas(g, kim, x, y, d) {
  g.drawImage(karakter(kim, { ...d, yuz: "uyku" }), 0, 0, 30, 24, x - 15, y - 24, 30, 24);
}
const cicekler = () => sakla("ev-buket", () => {
  const { c, g } = tuval(17, 18);
  for (let i = 0; i < 6; i++) { g.k("#fcf1e9", 4 + (i >> 1), 10 + i, 9 - i, 1); }
  g.drawImage(cicek(0), 0, 2); g.drawImage(cicek(3), 6, 0); g.drawImage(cicek(2), 4, 4);
  return c;
});

/** Bütün evi dünya tuvaline çizer. */
export function evCiz(g, D, t) {
  const k = g.k;
  g.globalAlpha = 1;
  g.drawImage(sabit(D.gece), 0, 0);

  // teras ışıkları
  for (let i = 0; i < 9; i++) {
    const x = 382 + i * 19, y = 45 + Math.round(Math.sin(i / 8 * Math.PI) * 11);
    k("#679383", x - 9, y - 1, 19, 1);
    const yan = azHareket || (Math.floor(t * 1.5) + i) % 3;
    k(yan ? [R.altin, R.seker, R.mavi][i % 3] : "#8caba0", x, y, 3, 4);
  }
  // terastaki çam ağacı ve dışarıda yağan kar
  agacCiz(g, 488, 40, t, { sus: [{ ad: "kirmizi", x: 27, y: 28 }, { ad: "altin", x: 37, y: 41 }, { ad: "mavi", x: 22, y: 50 }, { ad: "kalp", x: 41, y: 60 }, { ad: "baston", x: 20, y: 68 }] });
  for (let i = 0; i < 46; i++) { const y = azHareket ? (i * 31) % 126 : (i * 31 + t * (9 + i % 11)) % 126; k("#ffffff", 372 + Math.round((i * 47 + Math.sin(t + i) * 5) % 180), Math.round(y), 1 + (i % 4 === 0), 1 + (i % 4 === 0)); }
  // ayna yansıması ve su
  const e = D.k.m, v = D.k.v;
  for (const q of [e, v]) if (q.kat === 0 && !q.tirman && q.gorunur && Math.abs(q.x - 278) < 20) {
    g.save(); g.beginPath(); g.rect(265, 49, 26, 34); g.clip(); g.globalAlpha = .75;
    g.drawImage(karakter(q.kim, { ...q.d, poz: "dur", yon: -1 }), 263, 50); g.restore();
  }

  // oyun odasının ekranı ve ışıkları
  if (D.pc === "oyun") {
    k("#59b3cf", 476, 181, 32, 19); k("#e8c99b", 476, 192, 32, 8); k("#8bbaa9", 482 + Math.round(Math.sin(t * 2) * 4), 186, 8, 7); k("#8bbaa9", 499, 188, 5, 5);
    k(R.beyaz, 491, 187, 1, 6); k(R.beyaz, 489, 190, 5, 1);
  } else { k("#294068", 476, 181, 32, 19); g.drawImage(kalp(), 489, 187); }
  k(D.pc ? "#e2364a" : "#506e63", 480, 150, 34, 14);
  yazi(g, "PLAY", 487, 154, D.pc && (azHareket || t % 1.4 < 1) ? "#fff" : "#8faba1");
  g.strokeStyle = D.pc ? "#ffe9c9" : "#7fa194"; g.lineWidth = 2; g.beginPath(); g.arc(455, 170, 8, 0, 7); g.stroke();

  // yatak (başlar yorganın altında)
  k(R.beyaz, 24, 96, 29, 13); k(R.beyaz, 59, 96, 29, 13); k("#d5e1ea", 24, 107, 29, 2); k("#d5e1ea", 59, 107, 29, 2);
  if (D.yatak.includes("v")) bas(g, "v", 39, 111, { sapkasiz: true });
  if (D.yatak.includes("m")) bas(g, "m", 73, 111, { sapkasiz: true, yon: -1 });
  const kab = D.yatak.length && !azHareket ? Math.round(Math.sin(t * 1.8)) : 0;
  k(R.peri, 20, 108 - kab, 72, 14 + kab); k("#95b6cd", 20, 108 - kab, 72, 4); k(R.seker, 20, 112 - kab, 72, 2);
  for (let x = 27; x < 88; x += 15) g.drawImage(kalp(R.seker), x, 115);

  // televizyon
  if (D.tv === "film") {
    const s = Math.floor(t / 2) % 4;
    k(["#8ec5f5", "#f3b3ac", "#708da1", "#ffd76e"][s], 111, 178, 56, 31); k(R.mor, 111, 178, 56, 4); k(R.mor, 111, 205, 56, 4);
    g.drawImage(cicek(s), 134 + Math.round(Math.sin(t * 2) * 13), 189); g.drawImage(kalp(), 122, 191);
  } else if (D.tv === "muzik") {
    k("#21375d", 111, 178, 56, 31);
    for (let i = 0; i < 9; i++) { const h = 4 + Math.abs(Math.sin(t * 5 + i * 1.7)) * 20; k([R.gul, R.mavi, R.altin][i % 3], 114 + i * 6, 207 - h, 4, h); }
  } else { k("#152848", 111, 178, 56, 31); k("#2d456f", 115, 181, 2, 12); k("#2d456f", 119, 181, 1, 7); }

  // karakterler
  for (const q of [v, e]) {
    if (!q.gorunur) continue;
    const basKay = q.d.poz === "otur" ? 4 : 0;
    const y = q.y - (q.ziplama ? Math.abs(Math.sin(t * 8)) * 5 : 0) - (q.otur || 0);
    kCiz(g, q.kim, q.x, y, { ...q.d, yon: q.yon }, t);
    if (D.secili === q.kim && !D.mesgul) { const iy = Math.round(q.y - 52 + Math.sin(t * 4) * 1.5); k(R.mor, q.x - 4, iy - 1, 9, 5); k(R.altin, q.x - 3, iy, 7, 2); k(R.altin, q.x - 2, iy + 2, 5, 1); k(R.altin, q.x - 1, iy + 3, 3, 1); k(R.altin, q.x, iy + 4); }
    if (q.cicek) g.drawImage(cicekler(), Math.round(q.x + q.yon * 14 - 8), Math.round(q.y - 22));
  }
  // masadaki kurabiye tabağı (karakterlerin önünde)
  if (D.yemek) { k(R.beyaz, 284, 204, 22, 4); for (const [x, y] of [[286, 200], [292, 200], [298, 200], [289, 196], [295, 196], [292, 192]]) { k("#8f5327", x, y, 6, 5); k("#c98a4f", x, y, 6, 4); k("#fff", x + 1, y + 1, 2, 1); k("#d8343c", x + 4, y + 2); } }
  if (D.kartopu) { const x = Math.round(D.kartopu.x), y = Math.round(D.kartopu.y); k(R.mor, x - 4, y - 3, 8, 6); k(R.mor, x - 3, y - 4, 6, 8); k("#ffffff", x - 3, y - 3, 6, 6); k("#cfe1f0", x - 2, y + 1, 5, 2); }

  if (D.gece) { g.globalAlpha = .17; k("#101e36", 0, 0, DW, DH); g.globalAlpha = 1; }
  for (const p of D.parca) {
    g.globalAlpha = Math.max(0, Math.min(1, p.omur * 2));
    if (p.tur === "kalp") g.drawImage(kalp(p.renk), Math.round(p.x), Math.round(p.y));
    else if (p.tur === "z") yazi(g, "Z", Math.round(p.x), Math.round(p.y), "#fff");
    else if (p.tur === "nota") { k(p.renk, p.x, p.y, 1, 7); k(p.renk, p.x, p.y, 4, 2); k(p.renk, p.x - 2, p.y + 6, 3, 2); }
    else k(p.renk, Math.round(p.x), Math.round(p.y), p.b, p.b);
  }
  g.globalAlpha = 1;
}
const MINI = { Y: ["1.1", "1.1", ".1.", ".1."], A: [".1.", "1.1", "111", "1.1"], P: ["111", "1.1", "111", "1.."], L: ["1..", "1..", "1..", "111"], Z: ["111", "..1", ".1.", "111"] };
function yazi(g, m, x, y, r) {
  for (const h of m) { MINI[h].forEach((s, j) => [...s].forEach((c, i) => c === "1" && g.k(r, x + i, y + j))); x += MINI[h][0].length + 2; }
}

export const hedefCanavar = () => sakla("ev-canavar", () => {
  const { c, g } = tuval(20, 18), k = g.k;
  k("#7ebea6", 3, 4, 14, 13); k("#7ebea6", 1, 8, 18, 9); k("#abdfcc", 5, 5, 5, 2); k("#599c83", 1, 15, 18, 2);
  k("#7ebea6", 4, 1, 2, 4); k("#7ebea6", 14, 1, 2, 4); k(R.gul, 4, 0, 2, 2); k(R.gul, 14, 0, 2, 2);
  k(R.beyaz, 5, 8, 4, 4); k(R.beyaz, 11, 8, 4, 4); k(R.gece, 7, 9, 2, 3); k(R.gece, 13, 9, 2, 3); k(R.gece, 8, 14, 4, 1);
  return kontur(c, R.mor);
});
