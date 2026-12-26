import { anahtar, ayar, t } from "./dil.js";

export const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

/** Kısa DOM kurucu: el("div.sinif", { onclick }, çocuk, "metin") */
export function el(tanim, ozellik = {}, ...cocuk) {
  const [etiket, ...sinif] = tanim.split(".");
  const e = document.createElement(etiket || "div");
  if (sinif.length) e.className = sinif.join(" ");
  if (etiket === "button") e.type = "button";
  for (const [k, v] of Object.entries(ozellik)) {
    if (k in e && typeof v !== "string") e[k] = v;
    else if (k === "style") e.style.cssText = v;
    else e.setAttribute(k, v);
  }
  e.append(...cocuk.filter((c) => c !== null && c !== undefined));
  return e;
}

/** Bu cihazda saklanan küçük kayıtlar (gizli sekmede bellekte kalır). */
const bellek = {};
export const kayit = {
  oku(ad, yedek) {
    try { const v = localStorage.getItem(anahtar(ad)); return v === null ? bellek[ad] ?? yedek : JSON.parse(v); } catch { return bellek[ad] ?? yedek; }
  },
  yaz(ad, v) {
    bellek[ad] = v;
    try { localStorage.setItem(anahtar(ad), JSON.stringify(v)); return true; } catch { return false; }
  },
};

export function bildir(metin, sure = 3200) {
  const p = el("p", {}, metin), kok = document.getElementById("bildirim");
  while (kok.childElementCount > 1) kok.firstChild.remove();
  kok.append(p);
  setTimeout(() => p.remove(), sure);
}

export function gecen() {
  const s = Math.max(0, Math.floor((Date.now() - Date.parse(ayar.baslangic)) / 1000));
  return { [t("gun")]: Math.floor(s / 86400), [t("saat")]: Math.floor(s / 3600) % 24, [t("dakika")]: Math.floor(s / 60) % 60, [t("saniye")]: s % 60 };
}
let kurulu = false;
export function sayaclar() {
  const ciz = () => {
    const veri = Object.entries(gecen());
    for (const k of document.querySelectorAll("[data-sayac]")) {
      if (!k.childElementCount) veri.forEach(([ad]) => k.append(el("div", {}, el("b"), el("small", {}, ad))));
      veri.forEach(([, v], i) => {
        const b = k.children[i].firstChild, m = String(v);
        if (b.textContent !== m) b.textContent = m;
      });
    }
  };
  ciz();
  if (!kurulu) { kurulu = true; setInterval(ciz, 1000); }
}
