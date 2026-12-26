// Karakterleri yaklaştır, sarılınca yıldızlar adlarınızı yazsın.
import { AD, t as ceviri, Y } from "./dil.js";
import { KH, R, Sahne, azHareket, ara, kCiz, kalp, kelepce, rast, tuval } from "./piksel.js";
import { efekt, titre } from "./ses.js";
import { el } from "./yardim.js";

/** Adı yazı tipinden nokta nokta çıkarır; böylece her harf ve her dil çalışır. */
function noktalar(m) {
  if (m === "♥") return { n: [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [2, 4]].map(([x, y]) => [x, y + 3, true]), w: 5 };
  const { c, g } = tuval(240, 22), n = [];
  // Jersey 15 Vietnamca harfleri içermez; o harfler geçiyorsa VT323 kullanılır.
  const yazi = /^[\u0020-\u017f]*$/.test(m) ? '15px "Jersey 15", monospace' : '16px "VT323", monospace';
  g.font = yazi; g.textBaseline = "alphabetic"; g.fillStyle = "#fff"; g.fillText(m, 1, 15);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  let a = c.width, b = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 115) { n.push([x, y, false]); a = Math.min(a, x); b = Math.max(b, x); }
  return { n: n.map(([x, y, k]) => [x - a, y - 3, k]), w: Math.max(1, b - a + 1) };
}

export function saril(govde) {
  const cv = el("canvas.saril-tuval", { role: "img", "aria-label": ceviri("sarilResim") });
  const d = el("button.dugme.buyuk", {}, ceviri("yaklastir")), yazi = el("p", { "aria-live": "polite" }, ceviri("yurusunler"));
  govde.append(el("div.saril", {}, cv, el("div.saril-alt", {}, yazi, d)));
  document.fonts.load('16px "VT323"', AD.m + AD.v); document.fonts.load('15px "Jersey 15"', AD.m + AD.v);
  const sahne = new Sahne(cv, .12);
  let mesafe = 1, basili = false, bitti = 0, adim = 0, raf, yildiz = [], durtme = 0;

  const bitir = (t) => {
    bitti = t; basili = false; efekt.kazan(); titre([50, 50, 120]);
    yazi.textContent = Y.sarilSonu; d.textContent = ceviri("yenidenSaril");
    // Sığarsa tek satır, sığmazsa alt alta: ad, kalp, ad.
    const [a, v, k] = [noktalar(AD.m), noktalar(AD.v), noktalar("♥")], tekW = a.w + v.w + k.w + 10;
    const tek = tekW * 2 < sahne.W - 12, W = tek ? tekW : Math.max(a.w, v.w), satir = tek ? 1 : 3;
    const b = Math.max(1, Math.min(5, Math.floor((sahne.W - 12) / W), Math.floor((sahne.H - KH - 22) / (satir * 13))));
    const parca = tek ? [[a, 0, 0], [k, a.w + 5, 0], [v, a.w + k.w + 10, 0]] : [[a, (W - a.w) / 2, 0], [k, (W - 5) / 2, 11], [v, (W - v.w) / 2, 22]];
    const sol = (sahne.W - W * b) / 2;
    yildiz = parca.flatMap(([p, dx, dy]) => p.n.map(([x, y, kal]) => ({ x0: rast(0, sahne.W), y0: rast(-20, sahne.H * .6), x: Math.round(sol + (x + dx) * b), y: 6 + (y + dy) * b, b: Math.max(1, b - 1), k: kal, g: rast(0, .8) })));
  };
  sahne.cizen = (g, W, H, t) => {
    const onceki = mesafe;
    // Yıldızlar adları yazarken Ay çekilir, harfler okunur kalır.
    sahne.ayAlfa = kelepce(sahne.ayAlfa + (bitti ? -0.04 : 0.04));
    if (!bitti) {
      if (durtme > 0) { durtme -= .033; mesafe -= .012; }
      if (basili) mesafe -= .011;
      mesafe = kelepce(mesafe);
      if (mesafe === 0) bitir(t);
    }
    const gitti = onceki !== mesafe, uz = ara(8, W / 2 - 18, mesafe), y = H - 9;
    if (gitti) adim += .2;
    const poz = bitti ? "saril" : gitti ? ((adim | 0) % 2 ? "yuru0" : "yuru1") : "dur", yuz = mesafe < .45 ? "mutlu" : "normal";
    kCiz(g, "v", W / 2 - uz, y, { poz, yuz }, t);
    kCiz(g, "m", W / 2 + uz, y, { poz, yuz, yon: -1 }, t);
    if (!bitti) return;
    const s = t - bitti;
    for (const q of yildiz) {
      const u = azHareket ? 1 : kelepce((s - q.g) / 1.7), k = u * u * (3 - 2 * u);
      g.globalAlpha = kelepce(u * 2) * (u < 1 || azHareket ? 1 : .8 + .2 * Math.sin(t * 3 + q.x));
      g.fillStyle = q.k ? R.gul : R.altin;
      g.fillRect(Math.round(ara(q.x0, q.x, k)), Math.round(ara(q.y0, q.y, k)), q.b, q.b);
    }
    for (let i = 0; i < 9; i++) {
      const f = (t * .35 + i / 9) % 1;
      g.globalAlpha = 1 - f;
      g.drawImage(kalp(i % 2 ? R.gul : R.kirmizi), Math.round(W / 2 - 4 + Math.sin(i * 2.4 + f * 4) * 34), Math.round(y - KH - f * 30));
    }
    g.globalAlpha = 1;
  };
  const basla = () => { if (bitti) { bitti = 0; mesafe = 1; d.textContent = ceviri("yaklastir"); yazi.textContent = ceviri("yurusunler"); return; } basili = true; efekt.tik(); };
  d.addEventListener("pointerdown", (e) => { if (!e.button) { d.setPointerCapture(e.pointerId); basla(); } });
  for (const o of ["pointerup", "pointercancel", "blur"]) d.addEventListener(o, () => { basili = false; });
  d.addEventListener("click", (e) => { if (e.detail === 0) { if (bitti) basla(); else durtme = .7; } });
  d.addEventListener("contextmenu", (e) => e.preventDefault());
  let son = 0;
  const don = (t) => { if (t - son > 30) { son = t; sahne.ciz(t); } raf = requestAnimationFrame(don); };
  raf = requestAnimationFrame(don);
  return () => cancelAnimationFrame(raf);
}
