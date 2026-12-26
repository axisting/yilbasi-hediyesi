// Piksel çizim motoru: palet, karlı sahne, karakterler, çiçekler, çam ağacı, kutu ve ikonlar.
import ayar from "../ayarlar.js";

export const R = {
  pembe: "#fdf0dc", peri: "#3f6fa3", erik: "#1c6a4b", mor: "#14284b", gece: "#0a1730",
  mavi: "#cfe8fb", gok: "#8ec5f5", seker: "#ffb9ae", gul: "#e5484d", beyaz: "#fffaf3",
  altin: "#ffd76e", yaprak: "#3f9a63", koyuYaprak: "#1d5c42", kirmizi: "#d8242f",
};
export const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const kelepce = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ara = (a, b, t) => a + (b - a) * t;
export const rast = (a, b) => a + Math.random() * (b - a);
export const sec = (d) => d[(Math.random() * d.length) | 0];
export function tohum(n) {
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function tuval(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = false;
  g.k = (renk, x, y, w = 1, h = 1) => { g.fillStyle = renk; g.fillRect(x, y, w, h); };
  return { c, g };
}

/** Çizimin dışına 1 piksellik kontur ekler. */
export function kontur(c, renk = R.gece) {
  const { c: o, g } = tuval(c.width + 2, c.height + 2);
  for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(c, x, y);
  g.globalCompositeOperation = "source-in";
  g.k(renk, 0, 0, o.width, o.height);
  g.globalCompositeOperation = "source-over";
  g.drawImage(c, 1, 1);
  return o;
}

const onbellek = new Map();
export function sakla(anahtar, uret) {
  if (!onbellek.has(anahtar)) onbellek.set(anahtar, uret());
  return onbellek.get(anahtar);
}

/** Karakter haritasından sprite üretir. */
export function harita(satirlar, renkler) {
  const { c, g } = tuval(Math.max(...satirlar.map((s) => s.length)), satirlar.length);
  satirlar.forEach((s, y) => [...s].forEach((h, x) => renkler[h] && g.k(renkler[h], x, y)));
  return c;
}

export const kalp = (renk = R.gul, isik = R.beyaz) => sakla(`kalp${renk}`, () => harita([
  ".aa.aa.", "abaaaaa", "aaaaaaa", ".aaaaa.", "..aaa..", "...a...",
], { a: renk, b: isik }));

const CICEK = {
  gul: { r: [["#e5404d", "#a81e35", "#ff8088"], ["#fff3e6", "#e6c7b4", "#ffffff"], ["#f590ab", "#cf5679", "#ffc4d2"], ["#c21f3a", "#7f1029", "#ec5a69"]],
    k: ["...cccc..", ".ccaabbc.", "caabbbaac", "cabaaabab", ".abbaabbb", ".aabbbbb.", "..aabbb..", "...bbb..."],
    b: ["...cccc....", "..caaabbcc.", ".caabbbaaac", ".cabaaabbab", "caabacabbab", "cabbaabbabb", ".aabbbbabb.", "..aaabbbb..", "....bbb...."] },
  lale: { r: [["#e5404d", "#a81e35", "#ff8088"], ["#ffd25e", "#d99a26", "#ffe9a3"], ["#f590ab", "#cf5679", "#ffc4d2"], ["#b06fd0", "#7a3f9c", "#d5a5ea"]],
    k: [".c..a..c.", ".ca.a.ab.", ".caaaaab.", ".caaabab.", ".caaabab.", "..aaabb..", "...abb...", "....b...."] },
  papatya: { r: [["#ffffff", "#d7deee", "#ffffff"], ["#fff1c9", "#e6cf94", "#fffaf0"], ["#ffd3dc", "#e5a2b2", "#ffeef2"], ["#ffffff", "#c9d8f0", "#ffffff"]],
    k: ["...a.aa..", ".aa.ac.a.", ".aaaaaaab", "..aayyaa.", "aaaayyaab", ".caaaaab.", ".ab.aa.b.", "...a.b..."] },
  kiraz: { r: [["#ffc0d0", "#ee809f", "#ffe6ec"], ["#fff0f3", "#f3bccb", "#ffffff"], ["#ff9fb8", "#dd6186", "#ffd0dc"], ["#ffe07a", "#e7b132", "#fff2bf"]],
    k: ["..aa.aa..", ".acaacab.", ".aaabaab.", "aaabybaaa", "caaaybaab", ".aabaaab.", ".caa.aab.", "..b...b.."] },
  menekse: { r: [["#8d6bd1", "#6a45b0", "#b79bef"], ["#a35bb5", "#7b337e", "#d59ae0"], ["#7f8be0", "#6667ab", "#b7c4ff"], ["#f29ac4", "#d66aa0", "#ffd0e4"]],
    k: ["..cc.cc..", ".caaaaac.", ".aabaaba.", "..abyba..", ".caayaac.", "caabbbaac", ".aa.b.aa.", "...aaa..."] },
  orkide: { r: [["#fff4fa", "#c93b86", "#f3c4de"], ["#e58fc6", "#7b1f6b", "#c65fa8"], ["#d9c9ff", "#7b337e", "#b79bef"], ["#ffe28a", "#c93b86", "#f2b93f"]],
    k: ["...aaa...", ".aaacaaa.", "aaabcbaaa", "acabybaca", ".aabbbaa.", "...aba...", "..aabaa..", ".aa...aa."],
    b: ["....aaa....", "....aca....", ".aaaacaaaa.", "aaccabaccaa", "aaccbybccaa", ".aaabbbaaa.", "..aaabaaa..", ".aaa.b.aaa.", ".aa.....aa."] },
};
const TUR = CICEK[ayar.cicek] ? ayar.cicek : "gul";
const cicekRenk = (n) => { const [a, b, c] = CICEK[TUR].r[n % 4]; return { a, b, c, y: R.altin }; };
/** Ayarlarda seçilen çiçek (küçük). */
export const cicek = (n = 0) => sakla(`cicek${n % 4}`, () => kontur(harita(CICEK[TUR].k, cicekRenk(n)), R.mor));
/** Aynı çiçeğin büyük hâli. */
export const buyukCicek = (n = 0) => sakla(`buyuk${n % 4}`, () => {
  if (CICEK[TUR].b) return kontur(harita(CICEK[TUR].b, cicekRenk(n)), R.mor);
  const { c, g } = tuval(13, 11); g.drawImage(cicek(n), 1, 0); return c;
});

/** Karların arasından çıkan dört çiçekli dal. */
export function cicekDali(tur, ters = false) {
  return sakla(`dal${tur}${ters}`, () => {
    const { c, g } = tuval(50, 72), k = g.k;
    const cizgi = (x1, y1, bas, n) => {
      for (let i = 0; i <= 80; i++) { const u = i / 80; k(R.koyuYaprak, Math.round(24 + (x1 - 24) * u * u), Math.round(66 + (y1 - 66) * u), 2, 1); }
      for (const [u, s] of [[.35, 1], [.6, -1]]) {
        const x = Math.round(24 + (x1 - 24) * u * u), y = Math.round(66 + (y1 - 66) * u);
        k(R.koyuYaprak, s > 0 ? x + 1 : x - 5, y - 1, 6, 4); k(R.yaprak, s > 0 ? x + 2 : x - 4, y - 1, 4, 2);
      }
      if (bas) g.drawImage(buyukCicek(n), x1 - 5, y1 - 7); else g.drawImage(cicek(n), x1 - 4, y1 - 6);
    };
    cizgi(8, 38, 0, tur + 2); cizgi(41, 32, 0, tur); cizgi(17, 20, 1, tur); cizgi(32, 11, 1, tur);
    k("#dcebf8", 12, 66, 27, 5); k("#ffffff", 14, 65, 23, 4); k("#ffffff", 18, 63, 14, 3);
    if (!ters) return c;
    const { c: t2, g: tg } = tuval(50, 72);
    tg.translate(50, 0); tg.scale(-1, 1); tg.drawImage(c, 0, 0);
    return t2;
  });
}

export function sap(tur, boy) {
  return sakla(`sap${tur}-${boy}`, () => {
    const { c, g } = tuval(15, boy + 11);
    g.k(R.koyuYaprak, 7, 8, 1, boy + 3);
    g.k(R.yaprak, 3, boy + 2, 4, 2); g.k(R.koyuYaprak, 4, boy + 4, 3, 1);
    g.k(R.yaprak, 8, boy - 1, 4, 2); g.k(R.koyuYaprak, 8, boy + 1, 3, 1);
    g.drawImage(cicek(tur), 2, 0);
    return c;
  });
}

/** Bahçedeki n. çiçek: her 5. gün büyük, her 10. gün altın yapraklı açar. */
export function bitki(n) {
  if (n % 5) return sap(n, 10 + (n * 7) % 5);
  return sakla(`bitki${n % 10}-${n % 15}`, () => {
    const altin = n % 10 === 0, boy = altin ? 21 : 15, { c, g } = tuval(17, boy + 12);
    const bas = altin ? kontur(harita(CICEK[TUR].b ?? CICEK[TUR].k, { a: "#ffd44f", b: "#d8952b", c: "#fff0b0", y: "#e5404d" }), R.mor) : buyukCicek((n / 5) % 3);
    g.k(R.koyuYaprak, 8, 8, 1, boy + 4);
    g.k(R.yaprak, 2, boy + 6, 6, 3); g.k(R.koyuYaprak, 3, boy + 9, 5, 1); g.k(R.yaprak, 9, boy + 4, 6, 3); g.k(R.koyuYaprak, 9, boy + 7, 5, 1);
    g.drawImage(bas, 2, 0);
    return c;
  });
}

const CIKOLATA = { kalp: ["#7b4526", "#4e2816", "#b5764b", "#fff0d8"], bitter: ["#4a2618", "#2b130c", "#7d4a33", "#e9b04a"], beyaz: ["#fbeccb", "#dcbf8f", "#ffffff", "#e5484d"],
  matcha: ["#8fb560", "#5f8439", "#c3dc98", "#fffbe8"], cilek: ["#f28ba0", "#c9566f", "#ffc6d1", "#ffffff"] };
/** Markasız kalpli çikolata: altın kâğıdın üstünde, seçilen tada göre renklenir (26×23). */
export const cikolataCiz = () => sakla("cikolata", () => {
  const [a, b, c2, s] = CIKOLATA[ayar.cikolata] ?? CIKOLATA.kalp, { c, g } = tuval(24, 21), k = g.k;
  const kalpI = [[4, 5, 14, 5], [2, 9, 12, 9], [1, 22], [1, 22], [1, 22], [1, 22], [2, 20], [3, 18], [4, 16], [5, 14], [6, 12], [7, 10], [8, 8], [9, 6], [10, 4], [11, 2]];
  kalpI.forEach((p, y) => { for (let i = 0; i < p.length; i += 2) { k("#c98a1f", p[i], y + 5, p[i + 1], 1); k("#f3c14b", p[i], y + 4, p[i + 1], 1); } });
  for (let x = 2; x < 22; x += 3) k("#ffe39a", x, 11 + Math.abs(x - 11) % 3, 1, 3);
  kalpI.forEach((p, y) => { for (let i = 0; i < p.length; i += 2) k(y > 10 ? b : a, p[i], y + 1, p[i + 1], 1); });
  k(b, 20, 4, 2, 5); k(b, 17, 8, 3, 2); k(b, 14, 10, 4, 1); k(c2, 4, 2, 4, 1); k(c2, 3, 3, 2, 3); k(c2, 14, 2, 3, 1);
  for (const [x, y, w] of [[6, 8, 4], [9, 7, 3], [11, 6, 3], [8, 11, 4], [11, 10, 3], [13, 9, 3], [11, 13, 2]]) k(s, x, y, w, 1); // süsleme
  return kontur(c, "#3a1c12");
});

/** Seri alevi: gün tamamlanınca yanar, tamamlanana kadar soluktur. */
export const alev = (yanik) => sakla(`alev${yanik}`, () => kontur(harita([
  ".....a......", ".....aa.....", "....aaa.....", "...aaaa..a..", "..aaaaa.aa..", "..aabaaaaa..", ".aaabbaaaaa.",
  ".aabbbbabaa.", ".aabbccbbaa.", ".aabccccbaa.", "..aabcccbaa.", "...aabbbaa..", "....aaaaa...",
], yanik ? { a: "#ac3e45", b: "#ee7079", c: "#ffe08a" } : { a: "#a1b2ac", b: "#c0cfc9", c: "#e1e6ea" }), R.mor));

// ---------- Gece → şafak → gündüz sahnesi ----------
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const karis = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const GOK = [
  [0.0, [R.gece, "#0f2244", "#17355f", "#25507f"]],
  [0.45, ["#1c3a66", "#3a659b", "#7c8fc0", "#e0a3a0"]],
  [0.75, ["#5d92c9", "#9fc4e6", "#f3d3c4", "#fde7cf"]],
  [1.0, ["#8cc4ee", "#b9dcf5", "#dceefa", "#fdf3e6"]],
].map(([t, r]) => [t, r.map(rgb)]);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function gokRenkleri(p) {
  let i = 0;
  while (i < GOK.length - 2 && p > GOK[i + 1][0]) i++;
  const t = kelepce((p - GOK[i][0]) / (GOK[i + 1][0] - GOK[i][0]));
  return GOK[i][1].map((r, k) => karis(r, GOK[i + 1][1][k], t));
}

const bulut = (n) => sakla(`bulut${n}`, () => {
  const r = tohum(n * 91 + 7), w = 34 + ((r() * 26) | 0), { c, g } = tuval(w, 16);
  for (let k = 0; k < 5; k++) {
    const bw = 10 + r() * 12, bh = 5 + r() * 7, x = 2 + r() * (w - bw - 4);
    g.k("#faeade", x | 0, (15 - bh) | 0, bw | 0, bh | 0);
    g.k(R.beyaz, (x + 1) | 0, (14 - bh) | 0, (bw - 2) | 0, (bh - 1) | 0);
  }
  g.k(R.beyaz, 1, 11, w - 2, 3); g.k("#faeade", 2, 14, w - 4, 1);
  return c;
});

const ayCiz = () => sakla("ay", () => {
  const n = 35, { c, g } = tuval(n, n), m = n / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const d = Math.hypot(x + .5 - m, y + .5 - m);
    if (d > 17) continue;
    g.k(Math.hypot(x - m + 5, y - m + 5) > 18 ? "#d4acaf" : d > 15.6 ? "#ecccc8" : R.pembe, x, y);
  }
  for (const [x, y, b] of [[9, 10, 4], [20, 7, 3], [22, 20, 5], [12, 23, 3], [16, 15, 2]]) {
    g.k("#daaeb1", x, y, b, b - 1); g.k("#ca9a9d", x, y, b - 1, 1);
  }
  return c;
});

/** Düşük çözünürlüklü, canlı arka plan sahnesi. */
export class Sahne {
  /** sabit: { W, H } verilirse ekrandan bağımsız çizer (hikâye görseli). */
  constructor(canvas, p = 0, sabit = null) {
    this.cv = canvas; this.g = canvas.getContext("2d"); this.p = p; this.cizen = null; this.ayAlfa = 1;
    if (sabit) { this.kur(sabit.W, sabit.H); return; }
    this.boyutla();
    new ResizeObserver(() => this.boyutla()).observe(canvas);
  }
  boyutla() {
    // clientWidth, pencere açılış animasyonundaki ölçeklemeden etkilenmez.
    const r = { width: this.cv.clientWidth, height: this.cv.clientHeight };
    if (!r.width || !r.height) return;
    const olcek = this.olcek = r.width < 720 ? 2.5 : r.width > 1800 ? 4 : 3;
    const W = Math.ceil(r.width / olcek), H = Math.ceil(r.height / olcek);
    if (W !== this.W || H !== this.H) this.kur(W, H);
  }
  kur(W, H) {
    this.W = this.cv.width = W; this.H = this.cv.height = H;
    this.g.imageSmoothingEnabled = false;
    const kt = tohum(1225);
    this.kar = Array.from({ length: Math.round(W * H / 620) }, () => [kt() * W, kt() * H, 7 + kt() * 17, kt() * 6.28, kt() > .68 ? 2 : 1]);
    this.arka = tuval(W, H); this.sonP = -1;
    const t = tohum(2409);
    this.yildiz = Array.from({ length: Math.round(W * H / 620) }, () => [t() * W | 0, t() * H * .8 | 0, t() * 6.28, t()]);
    this.bulut = Array.from({ length: Math.max(4, W / 70 | 0) }, (_, i) => [t() * W, H * (.08 + t() * .42), 1.2 + t() * 2.6, i]);
    this.cicek = [];
    for (let x = -6; x < W + 4; x += 6 + t() * 7) this.cicek.push([x | 0, t() * 4 | 0, 5 + (t() * 14 | 0), t() * 6.28, t() * 9 | 0]);
    this.cicek.sort((a, b) => a[4] - b[4]);
  }
  ciz(zaman) {
    if (!this.W) return;
    const { g, W, H } = this, p = kelepce(this.p), t = zaman / 1000;
    const q = Math.round(p * 80) / 80;
    if (q !== this.sonP) {
      this.sonP = q;
      const im = this.arka.g.createImageData(W, H), d = im.data, kat = 14;
      const kose = gokRenkleri(q), renk = [];
      for (let i = 0; i <= kat; i++) {
        const v = i / kat * 3, k = Math.min(2, v | 0);
        renk.push(karis(kose[k], kose[k + 1], v - k));
      }
      for (let y = 0, o = 0; y < H; y++) {
        const v = y / H * kat, n = v | 0, f = v - n;
        for (let x = 0; x < W; x++, o += 4) {
          const r = renk[f > (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16 ? n + 1 : n];
          d[o] = r[0]; d[o + 1] = r[1]; d[o + 2] = r[2]; d[o + 3] = 255;
        }
      }
      this.arka.g.putImageData(im, 0, 0);
    }
    g.globalAlpha = 1;
    g.drawImage(this.arka.c, 0, 0);

    const gece = kelepce(1 - p * 1.5);
    if (gece > 0) for (const [x, y, f, b] of this.yildiz) {
      g.globalAlpha = gece * (azHareket ? .75 : .45 + .55 * Math.abs(Math.sin(t * (.5 + b) + f)));
      g.fillStyle = b > .7 ? "#c9d4ff" : R.pembe;
      g.fillRect(x, y, 1, 1);
      if (b > .93) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }
    }
    g.globalAlpha = kelepce(1 - p) * this.ayAlfa;
    g.drawImage(ayCiz(), Math.round(W * (W < 240 ? .9 : .76) - 17), Math.round(H * (.12 + p * .4)));

    const gun = kelepce((p - .3) * 1.6);
    if (gun > 0) {
      g.globalAlpha = gun * .92;
      for (const [x, y, v, n] of this.bulut) {
        const s = bulut(n % 7), gx = ((x + (azHareket ? 0 : t * v)) % (W + s.width)) - s.width;
        g.drawImage(s, Math.round(gx), Math.round(y));
      }
    }
    g.globalAlpha = 1;
    this.tepe(H - 25, 8, 47, karis(rgb("#29456f"), rgb("#cfe1f0"), p));
    this.camlar(p);
    this.tepe(H - 14, 5, 29, karis(rgb("#49678f"), rgb("#f6fbff"), p));
    for (const [x, tur, boy, f, dy] of this.cicek) {
      const s = sap(tur, boy), sal = azHareket ? 0 : Math.round(Math.sin(t * 1.1 + f + x * .03));
      const y = H - s.height + 4 + dy - 4;
      g.drawImage(s, 0, 0, 15, 10, x + sal, y, 15, 10);
      g.drawImage(s, 0, 10, 15, s.height - 10, x, y + 10, 15, s.height - 10);
    }
    if (this.dalli) {
      // Menekşelerin arasında seyrek dursunlar, sahneyi kalabalıklaştırmasınlar.
      const n = Math.max(2, Math.round(W / 88));
      for (let i = 0; i < n; i++) {
        const x = Math.round((i + .5) * W / n - 25 + Math.sin(i * 2.7) * 9);
        g.drawImage(cicekDali(i % 3, i % 2 === 1), x, H - 72 + (i * 5) % 9);
      }
    }
    if (this.agacSus) agacCiz(g, W < 200 ? W - 58 : Math.round(W * .8) - 32, H - 84, t, this.agacSus());
    if (this.fener) for (let i = 0; i < Math.max(2, W / 70 | 0); i++) { const x = Math.round((i + .5) * 70 + (W % 70) / 2); if (W < 240 || x > 200) fenerCiz(g, x, 0, t, i); } // geniş ekranda ikonların üstüne asma
    if (p < .6) { g.globalAlpha = .34 * (1 - p / .6); g.fillStyle = R.gece; g.fillRect(0, H - 40, W, 40); g.globalAlpha = 1; }
    this.cizen?.(g, W, H, t);
    this.karYagdir(t);
  }
  camlar(p) { // uzaktaki karlı çamlar
    const { g, W, H } = this, r = `rgb(${karis(rgb("#12334a"), rgb("#6fa595"), p).map(Math.round)})`, kar = `rgb(${karis(rgb("#6d8bb5"), rgb("#ffffff"), p).map(Math.round)})`;
    for (let x = 4, i = 0; x < W; x += 17 + (i * 11) % 13, i++) {
      const boy = 14 + (i * 7) % 11, y = H - 22 - boy + Math.round(Math.sin(x / 47) * 7);
      for (let j = 0; j < boy; j++) { const w = 1 + Math.floor((j % 6 + j * .5) * .75); g.fillStyle = r; g.fillRect(x - w, y + j, w * 2 + 1, 1); if (j % 6 === 5) { g.fillStyle = kar; g.fillRect(x - w, y + j, w + 1, 1); } }
    }
  }
  karYagdir(t) {
    const { g, W, H } = this;
    g.fillStyle = "#ffffff";
    for (const [x, y, v, f, b] of this.kar) {
      const yy = azHareket ? y : (y + t * v) % H, xx = azHareket ? x : (x + Math.sin(t * .7 + f) * 7 + W) % W;
      g.globalAlpha = b === 2 ? .92 : .66; g.fillRect(Math.round(xx), Math.round(yy), b, b);
    }
    g.globalAlpha = 1;
  }
  tepe(taban, yuk, dalga, r) {
    const { g, W, H } = this;
    g.fillStyle = `rgb(${r.map(Math.round)})`;
    for (let x = 0; x < W; x += 2) {
      const y = Math.round(taban + Math.sin(x / dalga) * yuk + Math.sin(x / dalga * 2.3 + 1) * yuk * .4);
      g.fillRect(x, y, 2, H - y);
    }
  }
}

// ---------- Çam ağacı ve fener ----------
export const SUSLER = {
  kirmizi: (k) => { k(R.mor, 1, 0, 3, 1); k("#e5404d", 0, 1, 5, 4); k("#ff9a9a", 1, 1, 1, 2); k("#a81e35", 1, 5, 3, 1); },
  altin: (k) => { k(R.mor, 1, 0, 3, 1); k("#ffd44f", 0, 1, 5, 4); k("#fff3c0", 1, 1, 1, 2); k("#c98a1f", 1, 5, 3, 1); },
  mavi: (k) => { k(R.mor, 1, 0, 3, 1); k("#64a9e8", 0, 1, 5, 4); k("#d8efff", 1, 1, 1, 2); k("#3f6fa3", 1, 5, 3, 1); },
  kalp: (k) => { k("#ff6b78", 0, 0, 2, 3); k("#ff6b78", 3, 0, 2, 3); k("#ff6b78", 1, 1, 3, 3); k("#ff6b78", 2, 4, 1, 1); },
  baston: (k) => { k("#fff", 1, 0, 3, 1); k("#fff", 3, 1, 1, 5); k("#e5404d", 1, 0); k("#e5404d", 3, 1); k("#e5404d", 3, 3); k("#e5404d", 3, 5); },
  can: (k) => { k("#ffd44f", 1, 0, 3, 3); k("#ffd44f", 0, 3, 5, 2); k("#c98a1f", 2, 5); },
};
export const susCiz = (ad) => sakla(`sus-${ad}`, () => { const { c, g } = tuval(5, 6); SUSLER[ad]?.(g.k); return kontur(c, R.mor); });
/** Süssüz karlı ağaç (64×86). */
const agacGovde = () => sakla("agac-govde", () => {
  const { c, g } = tuval(64, 86), k = g.k;
  k("#5b3a28", 28, 74, 8, 10); k("#7a4f36", 29, 74, 3, 10);
  for (const [ust, boy, gen] of [[46, 30, 30], [27, 28, 23], [10, 24, 15]]) for (let j = 0; j < boy; j++) {
    const w = Math.round(gen * (j + 2) / boy), y = ust + j;
    k("#0f3f31", 32 - w - 1, y, w * 2 + 2, 1); k("#1f6f4c", 32 - w, y, w * 2, 1); k("#2f8f5f", 32 - w + 1, y, Math.max(1, w - 2), 1);
    if (j % 5 === 3) for (let x = 32 - w + 2; x < 32 + w - 2; x += 6) k("#17573e", x, y, 3, 1);
    if (j > boy - 4) for (let x = 32 - w; x < 32 + w; x++) if ((x * 7 + j * 3) % 5 < 3) k(j === boy - 1 ? "#cfe1f0" : "#ffffff", x, y);
  }
  k("#cfe1f0", 8, 83, 48, 3); k("#ffffff", 12, 81, 40, 3);
  for (const [x, w, h, a, b] of [[10, 13, 10, "#d8343c", "#ffd76e"], [40, 15, 12, "#3f6fa3", "#fff6ea"], [24, 9, 7, "#fff0d6", "#d8343c"]]) { k(R.mor, x - 1, 83 - h, w + 2, h + 1); k(a, x, 84 - h, w, h - 1); k(b, x + (w >> 1) - 1, 84 - h, 2, h - 1); k(b, x, 84 - (h >> 1), w, 1); k(b, x + (w >> 1) - 3, 82 - h, 6, 2); }
  return c;
});
/** sus: [{ ad, x, y }] ağaç içi piksel konumları; isik: ampuller yansın mı. */
export function agacCiz(g, x, y, t, { sus = [], isik = true } = {}) {
  g.drawImage(agacGovde(), x, y);
  [[24, 20], [34, 23], [42, 31], [20, 35], [30, 40], [40, 44], [48, 50], [14, 57], [24, 61], [35, 64], [46, 66], [54, 72], [12, 71], [28, 29], [30, 52]].forEach(([a, b], i) => {
    const yan = isik && (azHareket || Math.sin(t * 2.4 + i * 1.9) > -.25);
    g.fillStyle = yan ? ["#ffe58a", "#ff8f8f", "#9fd8ff", "#b8f0b0"][i % 4] : "#12463a"; g.fillRect(x + a, y + b, 2, 2);
  });
  for (const s of sus) g.drawImage(susCiz(s.ad), Math.round(x + s.x - 3), Math.round(y + s.y - 4));
  const p = isik && !azHareket && Math.sin(t * 3) > .3 ? 1 : 0;
  g.fillStyle = "#c98a1f"; g.fillRect(x + 30, y + 1, 5, 11); g.fillRect(x + 26, y + 5, 13, 3);
  g.fillStyle = "#ffe07a"; g.fillRect(x + 31, y + 2 - p, 3, 9 + p * 2); g.fillRect(x + 27 - p, y + 5, 11 + p * 2, 2); g.fillRect(x + 29, y + 4, 7, 5);
}
export function fenerCiz(g, x, y, t, i = 0) {
  const s = azHareket ? 0 : Math.round(Math.sin(t * 1.1 + i) * 2), [a, b, c] = [["#e5404d", "#ff8f7a", "#a81e35"], ["#f2b93f", "#ffe58a", "#c07a1c"], ["#e5404d", "#ff8f7a", "#a81e35"]][i % 3], ip = 7 + (i * 5) % 11;
  const k = (r, xx, yy, w, h) => { g.fillStyle = r; g.fillRect(x + s + xx, y + ip + yy, w, h); };
  g.fillStyle = R.mor; g.fillRect(x, y, 1, ip);
  k("#c98a1f", -3, 0, 7, 2); k(c, -7, 2, 15, 12); k(c, -8, 4, 17, 8); k(a, -6, 2, 13, 12); k(a, -7, 4, 15, 8); k(b, -3, 3, 2, 10); k(b, 2, 3, 1, 10); k("#c98a1f", -3, 14, 7, 2); k("#ffd76e", 0, 16, 1, 6); k("#ffd76e", -2, 16, 1, 4); k("#ffd76e", 2, 16, 1, 4);
}

// ---------- Karakterler ----------
export const KW = 30, KH = 42;
const ton = (h, f) => `#${[1, 3, 5].map((i) => Math.round(kelepce(parseInt(h.slice(i, i + 2), 16) * f, 0, 255)).toString(16).padStart(2, "0")).join("")}`;

/**
 * kim: "m" | "v". Görünümü ayarlar.js belirler.
 * d: { poz: dur|yuru0|yuru1|otur|kol|saril|at, yuz: normal|mutlu|kizgin|uyku|saskin, daginik, sapkasiz, yasli, yon }
 */
export function karakter(kim, d = {}) {
  const { poz = "dur", yuz = "normal", daginik = false, sapkasiz = false, kulaklik = false, yasli = false, yon = 1 } = d;
  return sakla(`k${kim}${poz}${yuz}${+daginik}${+sapkasiz}${+kulaklik}${+yasli}${yon}`, () => {
    const G = ayar.kisiler[kim].gorunum, { c, g } = tuval(KW - 2, KH - 2), k = g.k;
    const uzun = G.sac === "uzun", kel = G.sac === "kel", sapka = sapkasiz || daginik || kulaklik ? "yok" : G.sapka;
    const SAC = yasli ? "#cfd3dc" : G.sacRengi, SAC_I = yasli ? "#f4f6fb" : ton(G.sacRengi, 1.7), SAC_G = ton(SAC, .72);
    const TEN = G.tenRengi, TEN_G = ton(TEN, .87), ust = G.kazak, ustG = ton(ust, .8), alt = G.pantolon, altG = ton(alt, .75), bot = "#7a4a30";
    const otur = poz === "otur", by = otur ? 4 : 0, y = by;

    if (uzun) { // arkadaki saç
      k(SAC, 5, 5 + y, 18, 19); k(SAC, 4, 9 + y, 2, 13); k(SAC, 22, 9 + y, 2, 13); k(SAC, 3, 14 + y, 2, 6); k(SAC, 23, 13 + y, 2, 7);
      k(SAC, 6, 24 + y, 3, 2); k(SAC, 18, 24 + y, 4, 2); k(SAC_I, 4, 15 + y, 1, 4); k(SAC_I, 23, 15 + y, 1, 3);
    }
    if (otur) {
      k(alt, 9, 34, 11, 3); k(alt, 17, 34, 5, 3); k(altG, 10, 36, 10, 1); k(alt, 19, 36, 3, 2); k(bot, 19, 38, 4, 2);
    } else {
      const a = poz === "yuru0" ? [8, 16, 0, 1] : poz === "yuru1" ? [11, 14, 1, 0] : [10, 15, 0, 0];
      k(altG, a[0], 33, 4, 5 - a[2]); k(alt, a[1], 33, 4, 5 - a[3]);
      k(bot, a[0], 37 - a[2], 5, 3); k(bot, a[1], 37 - a[3], 5, 3); k("#fff6ea", a[0], 37 - a[2], 4, 1); k("#fff6ea", a[1], 37 - a[3], 4, 1);
    }
    // desenli kazak
    k(ust, 9, 22 + y, 11, 12); k(ustG, 9, 22 + y, 2, 12); k(ustG, 10, 33 + y, 10, 1);
    k(G.desen, 11, 25 + y, 9, 1); for (let x = 11; x < 20; x += 2) { k(G.desen, x, 27 + y); k(G.desen, x + 1, 28 + y); } k(G.desen, 11, 30 + y, 9, 1); k(G.desen, 11, 22 + y, 8, 1);
    // kollar
    if (poz === "kol") {
      k(ustG, 6, 15 + y, 3, 9); k(TEN, 6, 13 + y, 3, 3); k(ust, 20, 15 + y, 3, 9); k(TEN, 20, 13 + y, 3, 3); k(G.desen, 20, 17 + y, 3, 1); k(G.desen, 6, 17 + y, 3, 1);
    } else if (poz === "saril") {
      k(ust, 17, 24 + y, 9, 3); k(ustG, 18, 26 + y, 8, 1); k(G.desen, 23, 24 + y, 1, 3); k(TEN, 25, 24 + y, 3, 3); k(ustG, 8, 23 + y, 3, 8);
    } else if (poz === "at") {
      k(ust, 19, 20 + y, 5, 4); k(ust, 22, 17 + y, 4, 4); k(TEN, 24, 15 + y, 3, 3); k(ustG, 7, 23 + y, 3, 7); k(TEN, 7, 30 + y, 3, 2);
    } else if (otur) {
      k(ustG, 7, 27, 3, 6); k(ust, 17, 28, 5, 3); k(TEN, 21, 28, 3, 3);
    } else {
      const s = poz === "yuru0" ? 1 : poz === "yuru1" ? -1 : 0;
      k(ustG, 7 - s, 23, 3, 7); k(TEN, 7 - s, 30, 3, 2); k(ust, 19 + s, 23, 3, 7); k(G.desen, 19 + s, 28, 3, 1); k(TEN, 19 + s, 30, 3, 2);
    }
    // kafa
    k(TEN, 7, 8 + y, 15, 12); k(TEN, 8, 7 + y, 13, 14); k(TEN_G, 8, 20 + y, 12, 1); k(TEN, 12, 21 + y, 5, 1);
    if (!uzun) { k(TEN, 6, 13 + y, 1, 3); k(TEN_G, 6, 14 + y, 1, 1); }
    if (uzun) {
      k(SAC, 7, 4 + y, 15, 4); k(SAC, 9, 3 + y, 11, 1); k(SAC, 6, 6 + y, 3, 14); k(SAC, 21, 6 + y, 2, 14); k(SAC, 9, 8 + y, 4, 2); k(SAC, 9, 10 + y, 2, 1);
      k(SAC, 17, 8 + y, 4, 2); k(SAC, 20, 10 + y, 1, 2); k(SAC_I, 10, 5 + y, 4, 1); k(SAC_I, 16, 5 + y, 3, 1); k(SAC_I, 7, 10 + y, 1, 6);
      if (daginik) {
        for (const [x, yy, w, h] of [[4, 2, 2, 5], [8, 0, 2, 4], [13, 1, 1, 3], [16, 0, 2, 4], [21, 1, 2, 5], [24, 5, 3, 2],
          [1, 7, 4, 2], [2, 12, 3, 2], [23, 10, 4, 2], [1, 18, 3, 2], [24, 19, 3, 2]]) k(SAC, x, yy + y, w, h);
        k(SAC, 12, 8 + y, 2, 4);
      }
    } else if (kel) {
      k(TEN, 8, 4 + y, 13, 4); k(TEN, 10, 3 + y, 9, 1); k(ton(TEN, 1.12), 11, 5 + y, 3, 2); k("#ffffff", 12, 5 + y);
    } else {
      k(SAC, 7, 4 + y, 15, 4); k(SAC, 9, 3 + y, 11, 1); k(SAC, 6, 6 + y, 2, 7); k(SAC, 21, 6 + y, 2, 6); k(SAC_G, 6, 11 + y, 2, 2);
      k(SAC, 8, 8 + y, 6, 1); k(SAC, 8, 9 + y, 3, 1); k(SAC, 16, 8 + y, 5, 1); k(SAC_I, 10, 5 + y, 5, 1); k(SAC_I, 17, 4 + y, 3, 1);
      if (daginik) for (const [x, yy, w, h] of [[5, 2, 3, 3], [9, 0, 2, 4], [13, 1, 2, 3], [17, 0, 2, 4], [21, 2, 3, 3], [4, 6, 3, 2], [22, 7, 3, 2]]) k(SAC, x, yy + y, w, h);
    }
    if (G.sakal) {
      const S = yasli ? "#c9c9d4" : ton(G.sacRengi === "#000000" ? "#2b2020" : G.sakalRengi ?? G.sacRengi, 1.15), S2 = ton(S, 1.35);
      k(S, 7, 15 + y, 2, 4); k(S, 20, 15 + y, 2, 4); k(S, 8, 18 + y, 13, 3); k(S2, 10, 19 + y, 9, 1); k(S, 12, 16 + y, 6, 1); k(S, 10, 21 + y, 9, 1);
    }
    // yüz
    const gz = G.gozRengi, ey = 12 + y, L = 11, Rr = 17, koyu = "#2a1a20", ag = 17 + y;
    if (yuz === "mutlu") for (const x of [L, Rr]) { k(koyu, x - 1, ey + 1); k(koyu, x, ey, 2, 1); k(koyu, x + 2, ey + 1); }
    else if (yuz === "uyku") for (const x of [L, Rr]) { k(koyu, x - 1, ey + 1); k(koyu, x, ey + 2, 2, 1); k(koyu, x + 2, ey + 1); }
    else {
      for (const x of [L, Rr]) {
        const h = uzun ? 4 : 3;
        k("#ffffff", x - 1, ey, 3, h); k(gz, x, ey, 2, h); k(koyu, x, ey + 1, 2, 1); k("#ffffff", x, ey);
        if (uzun) { k(ton(gz, 1.4), x, ey + 3, 2, 1); k(koyu, x - 1, ey - 1, 3, 1); }
      }
      if (yuz === "kizgin") { k(koyu, L - 1, ey - 2); k(koyu, L, ey - 1, 2, 1); k(koyu, Rr + 1, ey - 2); k(koyu, Rr - 1, ey - 1, 2, 1); }
      else if (!uzun) { const ks = kel ? "#4e3429" : SAC_G; k(ks, L - 1, ey - 2, 3, 1); k(ks, Rr - 1, ey - 2, 3, 1); }
    }
    if (G.gozluk) for (const x of [L - 2, Rr - 2]) { const c2 = "#6f6a75"; k(c2, x, ey - 1, 5, 1); k(c2, x, ey + 3, 5, 1); k(c2, x, ey, 1, 3); k(c2, x + 4, ey, 1, 3); k(c2, 14, ey, 1, 1); }
    k("#f59aa9", 9, ag - 1, 2, 1); k("#f59aa9", 19, ag - 1, 2, 1);
    if (yuz === "mutlu") { k("#8e2f46", 13, ag, 4, 1); k("#e86a7e", 14, ag + 1, 2, 1); }
    else if (yuz === "saskin") k("#8e2f46", 14, ag, 2, 3);
    else if (yuz === "kizgin") { k("#8e2f46", 13, ag + 1); k("#8e2f46", 14, ag, 2, 1); k("#8e2f46", 16, ag + 1); }
    else k("#a4455a", 14, ag + 1, 2, 1);

    // şapkalar
    const sr = G.sapkaRengi, srG = ton(sr, .75);
    if (sapka === "noel") {
      k(sr, 8, 2 + y, 14, 4); k(sr, 10, 0 + y, 11, 2); k(srG, 19, 1 + y, 4, 3); k(srG, 22, 3 + y, 3, 4); k(ton(sr, 1.2), 11, 1 + y, 5, 1);
      k("#ffffff", 6, 6 + y, 17, 3); k("#dbe6f2", 6, 8 + y, 17, 1); k("#ffffff", 22, 7 + y, 4, 4); k("#dbe6f2", 23, 10 + y, 3, 1);
    } else if (sapka === "bere") {
      k(sr, 7, 3 + y, 15, 4); k(sr, 9, 2 + y, 11, 1); for (let x = 9; x < 21; x += 3) k(srG, x, 3 + y, 1, 3);
      k("#fff6ea", 6, 7 + y, 17, 2); k("#ead9c4", 6, 8 + y, 17, 1); k("#ffffff", 12, 0 + y, 5, 3); k("#dbe6f2", 13, 2 + y, 4, 1);
    } else if (sapka === "kep") {
      k(sr, 7, 4 + y, 14, 5); k(sr, 9, 2 + y, 10, 2); k(ton(sr, 1.5), 10, 3 + y, 5, 1); k(srG, 7, 8 + y, 17, 2); k(srG, 21, 9 + y, 5, 1);
    } else if (sapka === "nonla") {
      for (let i = 0; i < 9; i++) k(i % 3 === 2 ? "#d9b978" : "#f3dda6", 14 - Math.round(i * 1.5) - 1, i + y, 3 + Math.round(i * 1.5) * 2, 1);
      k("#c49c58", 1, 9 + y, 27, 1);
    }
    if (kulaklik) {
      k("#f4f1fa", 8, 1 + y, 12, 2); k("#f4f1fa", 5, 4 + y, 2, 6); k("#f4f1fa", 21, 4 + y, 2, 6); k("#dcdfea", 4, 9 + y, 4, 7); k("#f4f1fa", 21, 9 + y, 4, 7); k(R.gul, 22, 11 + y, 2, 3);
    }
    const o = kontur(c);
    if (yon === 1) return o;
    const { c: ters, g: tg } = tuval(o.width, o.height);
    tg.translate(o.width, 0); tg.scale(-1, 1); tg.drawImage(o, 0, 0);
    return ters;
  });
}

/** Ayak noktasına göre karakter çizer. */
export function kCiz(g, kim, x, y, d = {}, zaman = 0) {
  const nefes = !azHareket && (d.poz === undefined || d.poz === "dur" || d.poz === "otur") && Math.sin(zaman * 2.4 + (kim === "m" ? 0 : 1.6)) > .55 ? 1 : 0;
  const s = karakter(kim, d);
  if (nefes) {
    g.drawImage(s, 0, 0, KW, 31, Math.round(x - KW / 2), Math.round(y - KH) + 1, KW, 31);
    g.drawImage(s, 0, 32, KW, KH - 32, Math.round(x - KW / 2), Math.round(y - KH) + 32, KW, KH - 32);
  } else g.drawImage(s, Math.round(x - KW / 2), Math.round(y - KH));
}

// ---------- Kalpli hediye kutusu ----------
const icinde = (x, y, n, o) => {
  const u = (x - n / 2) / (n * o), v = -(y - n * .53) / (n * o), a = u * u + v * v - 1;
  return a * a * a - u * u * v * v * v < 0;
};
export function kutuParca(ad) {
  return sakla(`kutu-${ad}`, () => {
    const n = 112, { c, g } = tuval(n, n + 22), O = .4, dip = 17;
    const doldur = (dy, o, f) => {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (icinde(x, y, n, o)) g.k(f(x, y), x, y + dy);
    };
    if (ad === "alt") {
      for (let i = dip; i > 0; i--) doldur(i, O, (x) => (i > dip - 3 ? "#283f68" : (x >> 2) % 5 === 0 ? "#548674" : R.erik));
      doldur(0, O, () => "#e6989e");
      doldur(1, O * .91, (x, y) => ((x + y) & 3 ? "#1d3662" : R.mor));
      doldur(5, O * .84, (x, y) => ((x * 3 + y * 5) % 11 ? R.mor : "#213962"));
    } else {
      for (let i = 11; i > 0; i--) doldur(i, O * 1.05, () => (i > 9 ? "#b85960" : "#d67980"));
      doldur(0, O * 1.05, (x, y) => {
        const kose = !icinde(x - 2, y - 3, n, O * 1.02) ? 1 : 0;
        if (kose) return "#fcf0e7";
        if (x > 49 && x < 62) return x === 50 || x === 61 ? R.peri : x < 54 ? "#bfe3ff" : "#93bff0";
        if (y > 47 && y < 60) return y === 48 || y === 59 ? R.peri : y < 52 ? "#bfe3ff" : "#93bff0";
        const b = (x % 16 === 4 || x % 16 === 6) && y % 16 === 5 || (x % 16 === 5 && (y % 16 === 5 || y % 16 === 6));
        return b ? R.gul : (x + y * 2) / n > 2.05 && (x + y) & 1 ? "#ec9ba0" : "#f2d9c6";
      });
      // fiyonk
      const F = (x, y, w, h, r = "#a9d4fa") => g.k(r, x, y + 6, w, h);
      for (const s of [-1, 1]) for (let i = 0; i < 17; i++) {
        const h = 6 + Math.round(Math.sin((i + 3) / 20 * Math.PI) * 13);
        const x = 55 + s * (5 + i);
        F(x, 46 - h / 2 - i * .25 | 0, 1, h, i > 14 ? R.peri : "#a9d4fa");
        F(x, 46 - h / 2 - i * .25 | 0, 1, 2, "#e1f2ff");
        F(x, 46 + h / 2 - i * .25 - 2 | 0, 1, 2, "#7aa6df");
        if (i > 3 && i < 12) F(x, 45 - i * .25 | 0, 1, 4, "#6f97d6");
      }
      for (let i = 0; i < 20; i++) { F(46 - (i >> 1), 52 + i, 6, 1, i % 6 ? "#93bff0" : "#bfe3ff"); F(60 + (i >> 1), 52 + i, 6, 1, i % 6 ? "#93bff0" : "#bfe3ff"); }
      g.drawImage(cicek(0), 0, 0, 11, 10, 45, 43, 22, 20);
    }
    return kontur(c);
  });
}

// ---------- Masaüstü ikonları (24×24) ----------
const IK = {
  anilar(k) {
    k("#ffffff", 3, 6, 14, 15); k("#8ec5f5", 5, 8, 10, 9); k("#ffffff", 8, 3, 14, 15);
    k("#f3b3ac", 10, 5, 10, 9); k(R.altin, 17, 6, 2, 2); k("#7ebea6", 10, 10, 10, 4); k("#599c83", 13, 9, 4, 2); k("#d4dde4", 8, 17, 14, 1);
  },
  film(k) {
    k(R.peri, 2, 10, 20, 12); k("#95b2c6", 2, 10, 20, 1); k(R.beyaz, 2, 5, 20, 4);
    for (let x = 3; x < 20; x += 6) { k(R.gece, x, 5, 3, 2); k(R.gece, x + 1, 7, 3, 2); }
    k(R.pembe, 10, 13, 2, 6); k(R.pembe, 12, 14, 2, 4); k(R.pembe, 14, 15, 1, 2);
  },
  kure(k) {
    k("#8a5a3a", 5, 18, 14, 4); k("#b07a50", 5, 18, 14, 1); k(R.altin, 10, 19, 4, 2);
    k("#cfe8fb", 6, 3, 12, 15); k("#cfe8fb", 4, 5, 16, 11); k("#cfe8fb", 3, 7, 18, 7); k(R.beyaz, 5, 14, 14, 3);
    k("#1f6f4c", 11, 6, 2, 2); k("#1f6f4c", 10, 8, 4, 2); k("#1f6f4c", 9, 10, 6, 2); k("#1f6f4c", 8, 12, 8, 2); k(R.altin, 11, 5, 2, 1); k(R.gul, 10, 11); k(R.gul, 13, 13);
    for (const [x, y] of [[6, 7], [16, 6], [18, 10], [6, 11], [15, 9], [8, 5]]) k("#fff", x, y);
  },
  agac(k) {
    for (let y = 0; y < 16; y++) { const w = 1 + (y % 6) + (y >> 2); k("#1f6f4c", 12 - w, 4 + y, w * 2, 1); }
    k("#5b3a28", 10, 19, 4, 4); k(R.altin, 11, 1, 2, 5); k(R.altin, 9, 3, 6, 1); k(R.gul, 9, 9, 2, 2); k("#64a9e8", 13, 12, 2, 2); k(R.altin, 8, 15, 2, 2); k(R.gul, 14, 17, 2, 2); k("#fff", 6, 14, 3, 1); k("#fff", 15, 14, 3, 1);
  },
  lixi(k) {
    k("#c21f2d", 5, 2, 14, 20); k("#e5404d", 6, 2, 12, 20); k("#a81e2c", 6, 7, 12, 1); k(R.altin, 9, 9, 6, 6); k("#c98a1f", 11, 11, 2, 2); k(R.altin, 8, 18, 8, 1);
  },
  ev(k) {
    for (let i = 0; i < 9; i++) k(i < 2 ? "#faaba2" : R.gul, 11 - i, 3 + i, 2 + i * 2, 1);
    k(R.erik, 16, 3, 3, 5); k("#fdf7f2", 5, 12, 14, 10); k("#8ec5f5", 7, 14, 4, 4); k(R.beyaz, 7, 14, 1, 2);
    k("#7ebea6", 13, 15, 4, 7); k(R.altin, 16, 18); k(R.yaprak, 5, 21, 8, 1);
  },
  nisan(k) {
    for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) {
      const d = Math.hypot(x - 9.5, y - 9.5);
      if (d < 10) k(d < 2.6 ? R.gul : d < 5 ? R.beyaz : d < 7.6 ? "#fc868e" : R.beyaz, x + 2, y + 2);
    }
    k(R.peri, 11, 0, 2, 5); k(R.peri, 11, 19, 2, 5); k(R.peri, 0, 11, 5, 2); k(R.peri, 19, 11, 5, 2);
  },
  kapsul(k) {
    k("#d4efff", 5, 2, 14, 11); k("#d4efff", 4, 4, 16, 8); k(R.beyaz, 6, 4, 2, 5);
    k(R.gul, 7, 8, 4, 4); k("#7ebea6", 12, 9, 4, 4); k(R.altin, 10, 5, 4, 4); k("#8ec5f5", 15, 6, 4, 4);
    k(R.gul, 4, 13, 16, 9); k("#faaba2", 4, 13, 16, 2); k(R.beyaz, 9, 15, 5, 5); k(R.peri, 11, 15, 1, 5); k(R.gece, 15, 18, 4, 3);
  },
  gece(k) {
    k(R.peri, 2, 2, 20, 20); k("#4b6b82", 2, 11, 20, 11); k(R.mor, 2, 18, 20, 4);
    k(R.pembe, 12, 4, 7, 7); k(R.pembe, 13, 3, 5, 9); k(R.peri, 11, 4, 4, 5); k(R.altin, 5, 7, 1, 3); k(R.altin, 4, 8, 3, 1);
    k(R.beyaz, 8, 13); k(R.beyaz, 18, 15); k(R.beyaz, 4, 15); k("#b6d9f2", 5, 15, 3, 1); k(R.beyaz, 13, 17);
  },
  mektup(k) {
    k(R.beyaz, 2, 6, 20, 14); for (let i = 0; i < 8; i++) { k("#d4acaf", 3 + i, 7 + i, 2, 1); k("#d4acaf", 19 - i, 7 + i, 2, 1); }
    k("#ece1d8", 2, 19, 20, 1); k(R.gul, 8, 11, 3, 3); k(R.gul, 13, 11, 3, 3); k(R.gul, 8, 12, 8, 3); k(R.gul, 9, 15, 6, 1); k(R.gul, 10, 16, 4, 1); k(R.gul, 11, 17, 2, 1);
  },
  not(k) {
    k("#fefaf7", 4, 4, 16, 18); k("#8ec5f5", 4, 4, 16, 4); for (let x = 6; x < 19; x += 4) k(R.peri, x, 2, 1, 4);
    for (let y = 11; y < 20; y += 3) k("#bcd5cc", 7, y, y === 17 ? 6 : 10, 1);
    k(R.altin, 17, 13, 3, 6); k(R.gul, 17, 11, 3, 2); k(R.gece, 18, 19, 1, 2);
  },
  cikolata(k, g) { g.drawImage(cikolataCiz(), -1, 1); },
  saril(k, g) {
    g.drawImage(karakter("v", { yuz: "mutlu" }), 2, 0, 26, 26, -2, 1, 16, 16); g.drawImage(karakter("m", { yuz: "mutlu", yon: -1 }), 2, 0, 26, 26, 10, 1, 16, 16);
    k(R.beyaz, 1, 18, 22, 4); g.drawImage(kalp(), 8, 15);
  },
  zaman(k) {
    k(R.altin, 5, 2, 14, 3); k(R.altin, 5, 19, 14, 3); k("#e0a93c", 5, 4, 14, 1); k("#e0a93c", 5, 21, 14, 1);
    k("#d4efff", 7, 5, 10, 14); for (const [x, y] of [[7, 10], [7, 12], [15, 10], [15, 12]]) k("#e1edf6", x, y, 2, 2);
    k(R.gul, 8, 7, 8, 2); k(R.gul, 9, 9, 6, 2); k(R.gul, 11, 11, 2, 4); k(R.gul, 10, 15, 4, 1); k(R.gul, 8, 16, 8, 3); k(R.beyaz, 8, 5, 1, 4);
  },
  bahce(k, g) {
    k("#bfe3ff", 2, 2, 20, 20); k("#dcebf8", 2, 16, 20, 6); k(R.beyaz, 2, 17, 20, 5);
    k(R.koyuYaprak, 11, 11, 2, 9); k(R.yaprak, 6, 15, 5, 2); k(R.yaprak, 13, 13, 5, 2); g.drawImage(buyukCicek(0), 6, 2);
  },
  hayal(k) {
    k(R.beyaz, 3, 2, 18, 20); k("#d4e1ea", 3, 20, 18, 2); k("#4b6b82", 5, 4, 14, 9); k(R.altin, 11, 5, 2, 6); k(R.altin, 9, 7, 6, 2); k(R.beyaz, 7, 10); k(R.beyaz, 17, 6);
    k(R.gul, 5, 15, 2, 2); k("#bcd5cc", 9, 15, 10, 1); k(R.gul, 5, 18, 2, 2); k("#bcd5cc", 9, 18, 7, 1);
  },
  burc(k) {
    k("#4b6b82", 2, 2, 20, 20); k(R.mor, 2, 16, 20, 6); k("#99bbd4", 6, 7, 6, 1); k("#99bbd4", 11, 7, 1, 6); k("#99bbd4", 11, 12, 7, 1); k("#99bbd4", 11, 12, 1, 6);
    for (const [x, y] of [[5, 6], [10, 6], [10, 11], [17, 11], [10, 17]]) { k(R.altin, x, y, 3, 3); k(R.beyaz, x + 1, y + 1); }
    k(R.seker, 16, 5, 2, 2); k(R.beyaz, 5, 13); k(R.beyaz, 18, 17);
  },
  kupon(k) {
    k(R.seker, 2, 6, 20, 13); k("#fae8db", 2, 6, 20, 2); k(R.gul, 15, 7, 1, 2); k(R.gul, 15, 11, 1, 2); k(R.gul, 15, 15, 1, 2);
    k(R.beyaz, 5, 10, 2, 2); k(R.beyaz, 9, 10, 2, 2); k(R.beyaz, 5, 11, 6, 2); k(R.beyaz, 6, 13, 4, 1); k(R.beyaz, 7, 14, 2, 1);
    k(R.peri, 18, 10, 2, 5);
  },
};
export function ikon(ad) {
  return sakla(`ikon-${ad}`, () => {
    const { c, g } = tuval(24, 24);
    IK[ad]?.(g.k, g);
    return kontur(c, R.mor);
  });
}
/** Önbellekteki çizimin DOM'a konabilecek bir kopyası. */
export function kopya(c, sinif = "", olcek = 1) {
  const y = document.createElement("canvas");
  y.width = c.width; y.height = c.height; y.className = `pks ${sinif}`;
  y.getContext("2d").drawImage(c, 0, 0);
  y.setAttribute("aria-hidden", "true");
  if (olcek) { y.style.width = `${c.width * olcek}px`; y.style.height = `${c.height * olcek}px`; }
  return y;
}
