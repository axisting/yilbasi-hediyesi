// Başlangıç anındaki gerçek gökyüzü. İkinci şehir varsa iki gökyüzü arasında geçilir.
import { ayar, t as ceviri, tarih, Y as METIN } from "./dil.js";
import { azHareket } from "./piksel.js";
import { ay, gezegenler, ufuk } from "./gok.js";
import { efekt } from "./ses.js";
import { el, sayaclar } from "./yardim.js";

const ADLAR = [["Sirius", 101.29, -16.72], ["Capella", 79.17, 46], ["Rigel", 78.63, -8.2], ["Procyon", 114.83, 5.22], ["Betelgeuse", 88.79, 7.41],
  ["Aldebaran", 68.98, 16.51], ["Pollux", 116.33, 28.03], ["Castor", 113.65, 31.89], ["Deneb", 310.36, 45.28], ["Vega", 279.23, 38.78],
  ["Regulus", 152.09, 11.97], [METIN.gok.kutup, 37.95, 89.26], ["Altair", 297.7, 8.87], ["Fomalhaut", 344.41, -29.62], ["Dubhe", 165.93, 61.75], ["Mirfak", 51.08, 49.86]];
const TAKIM = METIN.gok.takimlar;

export function gece(govde) {
  const ms = Date.parse(ayar.baslangic), S = ayar.sehirler;
  let yer = 0, { enlem, boylam } = S[0];
  const an = () => ceviri("geceAn", { tarih: tarih(ms, { dateStyle: "long", timeStyle: "short", timeZone: S[yer].saatDilimi }), sehir: S[yer].ad });
  const cv = el("canvas", { role: "img", "aria-label": an() }), alt = el("p", {}, an());
  const bilgi = el("p.gece-bilgi", { "aria-live": "polite" }, ceviri("gokYukleniyor"));
  const cizgiD = el("button.dugme.mavi", { "aria-pressed": "true" }, ceviri("cizgiler"));
  const sehirD = el("button.dugme", {}, S[1] ? ceviri("sehreGec", { ad: S[1].ad }) : "");
  const gok = el("div.gece-gok", {}, cv);
  govde.append(el("div.gece", {}, el("div.gece-ust", {}, el("h3", {}, ceviri("oGeceGok")), alt),
    gok, bilgi, el("div.satir", {}, cizgiD, ...(S.length > 1 ? [sehirD] : [])), el("div.sayac.kucuk", { "data-sayac": "" })));
  sayaclar();
  const g = cv.getContext("2d");
  let veri, kapandi = false, raf, n = 0, d = 1, cizgi = true, nesne = [], son = 0, secili = null;

  const nokta = (ra, dek, par = 0) => {
    const u = ufuk(ra, dek, ms, enlem, boylam);
    const yuk = u.yuk - par * Math.cos(u.yuk * Math.PI / 180), a = u.az * Math.PI / 180;
    const r = Math.tan((90 - yuk) * Math.PI / 360);
    return { x: -Math.sin(a) * r, y: -Math.cos(a) * r, yuk };
  };
  function hazirla(v) {
    const A = ay(ms), yildiz = v.yildiz.map(([ra, dek, m], i) => ({ ...nokta(ra, dek), m, f: i * 1.7 })).filter((s) => s.yuk > 0);
    const cizgiler = v.cizgi.map(([id, pl]) => ({ id, pl: pl.map((p) => p.map(([ra, dek]) => nokta(ra, dek))) }));
    nesne = ADLAR.map(([ad, ra, dek]) => ({ ad, tur: "yildiz", ...nokta(ra, dek) }));
    nesne.push(...gezegenler(ms).map((p) => ({ ad: METIN.gok.gezegen[p.ad], tur: "gezegen", ...nokta(p.ra, p.dek) })));
    const yuzde = Math.round(A.isik * 100);
    nesne.push({ ad: METIN.gok.ay, tur: "ay", isik: A.isik, buyuyor: A.buyuyor, ...nokta(A.ra, A.dek, .95) });
    for (const c of cizgiler) {
      if (!TAKIM[c.id]) continue;
      const gor = c.pl.flat().filter((q) => q.yuk > 8);
      if (gor.length < c.pl.flat().length * .5) continue;
      nesne.push({ ad: TAKIM[c.id], tur: "takim", x: gor.reduce((t, q) => t + q.x, 0) / gor.length, y: gor.reduce((t, q) => t + q.y, 0) / gor.length, yuk: 45 });
    }
    nesne = nesne.filter((q) => q.yuk > 0);
    const ayGorunur = nesne.some((q) => q.tur === "ay");
    const gez = nesne.filter((q) => q.tur === "gezegen").map((q) => q.ad);
    bilgi.textContent = [ceviri(ayGorunur ? "ayVar" : "ayYok", { n: yuzde }), gez.length ? ceviri("gezegenVar", { liste: gez.join(", ") }) : "", ceviri("isigaDokun")].filter(Boolean).join(" ");
    return { yildiz, cizgiler, A };
  }
  function boyutla() {
    n = Math.max(240, Math.min(gok.clientWidth, 560));
    d = Math.min(devicePixelRatio || 1, 2);
    cv.width = cv.height = n * d; cv.style.width = cv.style.height = `${n}px`;
  }
  function ciz(t) {
    if (kapandi) return;
    raf = requestAnimationFrame(ciz);
    if (!veri || !n || t - son < 70) return;
    son = t;
    const m = n / 2, Rr = m - 22, X = (q) => m + q.x * Rr, Y = (q) => m + q.y * Rr;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, n, n);
    g.save(); g.beginPath(); g.arc(m, m, Rr, 0, 7); g.clip();
    const gr = g.createRadialGradient(m, m, 0, m, m, Rr);
    gr.addColorStop(0, "#0b1628"); gr.addColorStop(.7, "#142646"); gr.addColorStop(1, "#314871");
    g.fillStyle = gr; g.fillRect(0, 0, n, n);
    if (cizgi) {
      g.strokeStyle = "rgb(140 180 230 / .55)"; g.lineWidth = 1.2; g.beginPath();
      for (const c of veri.cizgiler) for (const p of c.pl) p.forEach((q, i) => {
        if (i && (q.yuk > -8 || p[i - 1].yuk > -8) && q.yuk > -35 && p[i - 1].yuk > -35) { g.moveTo(X(p[i - 1]), Y(p[i - 1])); g.lineTo(X(q), Y(q)); }
      });
      g.stroke();
    }
    for (const s of veri.yildiz) {
      const b = Math.max(1, Math.round((5.4 - s.m) * .82 * Math.max(.75, n / 520)));
      g.globalAlpha = Math.min(1, .95 - s.m * .1) * (azHareket || s.m > 3.4 ? 1 : .78 + .22 * Math.sin(t / 420 + s.f));
      g.fillStyle = s.m < 1.4 ? "#fefbf9" : "#f1e3d9";
      const x = Math.round(X(s)), y = Math.round(Y(s));
      g.fillRect(x - (b >> 1), y - (b >> 1), b, b);
      if (s.m < 1.2) { g.fillRect(x - b, y, b * 2 + 1, 1); g.fillRect(x, y - b, 1, b * 2 + 1); }
    }
    g.globalAlpha = 1;
    for (const q of nesne) {
      const x = Math.round(X(q)), y = Math.round(Y(q));
      if (q.tur === "gezegen") { g.fillStyle = "#ffd76e"; g.fillRect(x - 3, y - 2, 6, 4); g.fillRect(x - 2, y - 3, 4, 6); }
      else if (q.tur === "ay") {
        const r = 9;
        g.fillStyle = "#69847a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
        g.fillStyle = "#fcf2ea";
        const s = q.buyuyor ? 1 : -1, k = 1 - 2 * q.isik;
        for (let j = -r; j <= r; j++) {
          const w = Math.sqrt(r * r - j * j), a1 = s * w, a0 = s * w * k;
          g.fillRect(x + Math.min(a0, a1), y + j, Math.abs(a1 - a0), 1);
        }
      }
    }
    g.restore();
    g.strokeStyle = "#f1e3d9"; g.lineWidth = 3; g.beginPath(); g.arc(m, m, Rr, 0, 7); g.stroke();
    g.font = '16px "Jersey 15", "VT323", sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd76e";
    for (const [h, x, y] of [[METIN.gok.yon[0], m, 9], [METIN.gok.yon[1], m, n - 9], [METIN.gok.yon[2], 9, m], [METIN.gok.yon[3], n - 9, m]]) g.fillText(h, x, y);
    if (secili) {
      const x = X(secili), y = Y(secili);
      g.strokeStyle = "#fbbeb7"; g.lineWidth = 2; g.strokeRect(Math.round(x) - 13, Math.round(y) - 13, 26, 26);
      const w = g.measureText(secili.ad).width / 2 + 8, tx = Math.min(n - w, Math.max(w, x)), ty = y < 60 ? y + 28 : y - 28;
      g.fillStyle = "#f1e3d9"; g.fillRect(tx - w, ty - 13, w * 2, 26);
      g.fillStyle = "#152849"; g.fillText(secili.ad, tx, ty);
    }
  }
  cv.addEventListener("click", (e) => {
    const r = cv.getBoundingClientRect(), m = n / 2, Rr = m - 22;
    const x = (e.clientX - r.left - m) / Rr, y = (e.clientY - r.top - m) / Rr;
    const y2 = nesne.map((q) => [Math.hypot(q.x - x, q.y - y) + (q.tur === "takim" ? .05 : 0), q]).sort((a, b) => a[0] - b[0])[0];
    secili = y2 && y2[0] < .18 ? y2[1] : null;
    if (secili) { efekt.tik(); bilgi.textContent = secili.tur === "takim" ? ceviri("takimyildizi", { ad: secili.ad }) : secili.tur === "ay" ? ceviri("ayParlak", { n: Math.round(secili.isik * 100) }) : secili.ad; }
  });
  cizgiD.onclick = () => { cizgi = !cizgi; cizgiD.setAttribute("aria-pressed", cizgi); efekt.tik(); };
  const goz = new ResizeObserver(boyutla); goz.observe(gok); boyutla();
  fetch("assets/yildizlar.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((v) => {
      veri = hazirla(v);
      sehirD.onclick = () => {
        yer = 1 - yer; ({ enlem, boylam } = S[yer]); secili = null; veri = hazirla(v);
        alt.textContent = an(); cv.setAttribute("aria-label", an()); sehirD.textContent = ceviri("sehreGec", { ad: S[1 - yer].ad }); efekt.ask();
      };
    })
    .catch(() => { bilgi.textContent = ceviri("gokHata"); });
  raf = requestAnimationFrame(ciz);
  return () => { kapandi = true; cancelAnimationFrame(raf); goz.disconnect(); };
}
