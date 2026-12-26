// Burçlar: kişilik yorumları, uyum ve her gün değişen eğlencelik yorum.
// Takımyıldızlar gerçek yıldız verisinden çizilir.
import { AD, ayar, t, tarih as tarihYaz, Y } from "./dil.js";
import { burcBul } from "./burc.js";
import { azHareket, kalp, kopya, cicek, buyukCicek } from "./piksel.js";
import { efekt } from "./ses.js";
import { el } from "./yardim.js";

/** Yerel gün numarası: yorum her gün değişir. */
export const gunNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

export function burclar(govde) {
  const kisi = (k) => { const takim = burcBul(ayar.kisiler[k].dogum); return { kim: AD[k], takim, ...Y.burc.burclar[takim] }; };
  const B = { m: kisi("m"), v: kisi("v"), biz: Y.burc.biz };
  let raf, veri = null, kapandi = false, secili = "m", tuvaller = [];
  const sekme = el("div.sekmeler", { role: "group", "aria-label": t("burcSec") }), icKisim = el("div.burc-ic");
  govde.append(el("div.burc", {}, sekme, icKisim));

  const kart = (k) => {
    const cv = el("canvas", { role: "img", "aria-label": t("takimyildizi", { ad: B[k].ad }) });
    tuvaller.push([cv, B[k].takim]);
    return el("figure.burc-gok", {}, cv, el("figcaption", {}, el("b", {}, B[k].ad), el("span", {}, t("burcBilgi", { kim: B[k].kim, element: B[k].element, yonetici: B[k].yonetici }))));
  };
  function ciz() {
    tuvaller = [];
    const yazilar = el("div.burc-yazilar", {}, ...B[secili].yazilar.map(([b, m]) => el("section", {}, el("h4", {}, b), el("p", {}, m))));
    const g = Y.burc.gunluk;
    const tarih = tarihYaz(Date.now(), { day: "numeric", month: "long" });
    const bugun = el("section.burc-bugun", {}, kopya(secili === "v" ? cicek(2) : secili === "m" ? buyukCicek(0) : kalp(), "", 4),
      el("div", {}, el("h4", {}, t("bugunTarih", { tarih })), el("p", {}, g[(gunNo() + (secili === "m" ? 0 : secili === "v" ? 4 : 8)) % g.length])));
    const gokler = el("div.burc-gokler", {}, ...(secili === "biz" ? [kart("m"), kart("v")] : [kart(secili)]));
    const uyum = secili !== "biz" ? null : el("section.uyum", {}, el("h4", {}, t("uyum")),
      ...B.biz.uyum.map(([ad, y]) => el("div", {}, el("span", {}, ad), el("div.olcu", {}, el("i", { style: `width:${y}%` })), el("b", {}, `%${y}`))));
    icKisim.replaceChildren(...[gokler, bugun, yazilar, uyum, el("p.burc-not", {}, Y.burc.not)].filter(Boolean));
    govde.scrollTop = 0;
    for (const b of sekme.children) b.setAttribute("aria-pressed", b.dataset.k === secili);
    boya(0);
  }
  function boya(t) {
    for (const [cv, id] of tuvaller) {
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) continue;
      const d = Math.min(devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      const g = cv.getContext("2d");
      g.setTransform(d, 0, 0, d, 0, 0);
      g.fillStyle = "#0f1c33"; g.fillRect(0, 0, w, h);
      const cizgi = veri?.cizgi.find((c) => c[0] === id)?.[1];
      if (!cizgi) continue;
      const n = cizgi.flat(), ra = n.map((q) => q[0]), dek = n.map((q) => q[1]);
      const ra0 = (Math.min(...ra) + Math.max(...ra)) / 2, dek0 = (Math.min(...dek) + Math.max(...dek)) / 2, c = Math.cos(dek0 * Math.PI / 180);
      const gw = (Math.max(...ra) - Math.min(...ra)) * c, gh = Math.max(...dek) - Math.min(...dek);
      const s = Math.min((w - 70) / gw, (h - 56) / gh);
      const X = (q) => w / 2 - (q[0] - ra0) * c * s, Y = (q) => h / 2 - (q[1] - dek0) * s; // gökyüzünde doğu solda
      for (const [i, q] of veri.yildiz.entries()) {
        const x = Math.round(X(q)), y = Math.round(Y(q));
        if (x < 0 || x > w || y < 0 || y > h) continue;
        g.globalAlpha = .55; g.fillStyle = i % 2 ? "#c9d4ff" : "#f1e3d9"; g.fillRect(x - 1, y - 1, 2, 2);
      }
      g.globalAlpha = 1; g.strokeStyle = "#99bbd4"; g.lineWidth = 2; g.beginPath();
      for (const p of cizgi) p.forEach((q, i) => (i ? g.lineTo(X(q), Y(q)) : g.moveTo(X(q), Y(q))));
      g.stroke();
      n.forEach((q, i) => {
        const x = Math.round(X(q)), y = Math.round(Y(q)), b = azHareket || Math.sin(t / 500 + i * 2) > -.3 ? 1 : 0;
        g.fillStyle = "#ffd76e"; g.fillRect(x - 3, y - 3, 6, 6);
        g.fillStyle = "#fefbf9"; g.fillRect(x - 1, y - 3 - b * 3, 2, 6 + b * 6); g.fillRect(x - 3 - b * 3, y - 1, 6 + b * 6, 2);
      });
    }
  }
  for (const [k, ad] of [["m", B.m.kim], ["v", B.v.kim], ["biz", t("ikimiz")]]) {
    const b = el("button", { "data-k": k }, ad);
    b.onclick = () => { secili = k; efekt.tik(); ciz(); };
    sekme.append(b);
  }
  ciz();
  fetch("assets/yildizlar.json").then((r) => (r.ok ? r.json() : null)).then((v) => { veri = v; if (!kapandi) boya(0); })
    .catch(() => { /* takımyıldız çizimi olmadan da yorumlar okunur */ });
  let son = 0;
  const don = (t) => { if (t - son > 90) { son = t; boya(t); } raf = requestAnimationFrame(don); };
  raf = requestAnimationFrame(don);
  return () => { kapandi = true; cancelAnimationFrame(raf); };
}
