// Anılar ve Film Şeridi. Dosyalar ayarlar.js içindeki fotolar ve videolar listesinden gelir.
import { ayar, cevir, t } from "./dil.js";
import { azHareket } from "./piksel.js";
import { yanaSurukle } from "./giris.js";
import { efekt, muzik } from "./ses.js";
import { bildir, el } from "./yardim.js";

function buyukFoto(dizi, bas, donus) {
  let i = bas, x0 = null;
  const img = el("img", { alt: "" }), yazi = el("p", { "aria-live": "polite" });
  const kapat = el("button.dugme", {}, t("kapat")), geri = el("button.dugme.mavi", {}, t("onceki")), ileri = el("button.dugme.mavi", {}, t("sonraki"));
  const kok = el("div.buyuk-foto", { role: "dialog", "aria-modal": "true", "aria-label": t("fotograf") }, el("figure", {}, img, yazi), el("div.satir", {}, geri, kapat, ileri));
  const git = (n) => {
    i = (n + dizi.length) % dizi.length;
    const ad = cevir(dizi[i].baslik);
    img.src = dizi[i].dosya; img.alt = ad || t("fotograf"); yazi.textContent = ad; efekt.tik();
    img.classList.remove("gel"); void img.offsetWidth; img.classList.add("gel");
    new Image().src = dizi[(i + 1) % dizi.length].dosya;
  };
  const bitir = () => { kok.remove(); if (donus?.isConnected) donus.focus({ preventScroll: true }); };
  geri.onclick = () => git(i - 1); ileri.onclick = () => git(i + 1); kapat.onclick = bitir;
  kok.addEventListener("click", (e) => { if (e.target === kok) bitir(); });
  kok.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  kok.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 55) git(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  img.addEventListener("dragstart", (e) => e.preventDefault());
  kok.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); bitir(); }
    else if (e.key === "ArrowLeft") git(i - 1);
    else if (e.key === "ArrowRight") git(i + 1);
    else if (e.key === "Tab") { const d = [geri, kapat, ileri], k = d.indexOf(document.activeElement); e.preventDefault(); d[(k + (e.shiftKey ? 2 : 1)) % 3].focus(); }
  });
  document.body.append(kok);
  git(i); kapat.focus();
  return bitir;
}

export function anilar(govde) {
  let kapatFoto;
  const l = ayar.fotolar;
  if (!l.length) { govde.append(el("div.orta", {}, el("p", {}, t("fotoYok")))); return null; }
  govde.append(el("div.anilar", {}, el("div.duvar", {}, ...l.map((f, i) => {
    const b = el("button.polaroid", { style: `--aci:${[-3, 2, -1.5, 3, -2][i % 5]}deg;--gecik:${Math.min(i, 9) * 70}ms` },
      el("img", { src: f.dosya, alt: "", loading: "lazy" }), el("span", {}, cevir(f.baslik) || t("fotograf")));
    b.onclick = () => { kapatFoto = buyukFoto(l, i, b); };
    return b;
  }))));
  return () => kapatFoto?.();
}

export function film(govde) {
  const l = ayar.videolar;
  let raf, dur = 0, v, kapandi = false;
  const sahne = el("div.perdecik"), yazi = el("p.film-yazi", {}, t(l.length ? "filmSec" : "filmYok"));
  const serit = el("div.serit", { role: "group", "aria-label": t("kareSec") }), kok = el("div.sinema", {}, sahne, yazi, serit);
  // İlk kare kapak olarak kullanılır; ayrı bir kapak resmi gerekmez.
  const kapak = (f) => { const k = el("video", { src: `${f.dosya}#t=0.6`, preload: "metadata", playsinline: "", tabindex: "-1" }); k.muted = true; return k; };
  const oynat = (f) => {
    v?.pause();
    const ad = cevir(f.baslik);
    v = el("video", { src: f.dosya, controls: "", playsinline: "", preload: "auto" });
    v.addEventListener("play", () => { muzik.videoBasladi(); kok.classList.add("oynuyor"); });
    const bu = v;
    v.addEventListener("pause", () => { if (v === bu && !bu.seeking && !kapandi) { muzik.videoBitti(); kok.classList.remove("oynuyor"); } });
    v.addEventListener("error", () => { if (!kapandi) bildir(t("videoHata")); });
    sahne.replaceChildren(v); yazi.textContent = ad;
    v.play().catch(() => { /* kullanıcı oynat düğmesine basar */ });
  };
  const kareler = (kopyaMi) => {
    for (const f of l) {
      const b = el("button.kare", { "aria-label": cevir(f.baslik) || t("film"), ...(kopyaMi ? { tabindex: "-1", "aria-hidden": "true" } : {}) }, kapak(f));
      b.onclick = () => { efekt.ac(); oynat(f); };
      serit.append(b);
    }
  };
  govde.append(kok);
  yanaSurukle(serit);
  if (!l.length) return null;
  const b = el("button.afis", { "aria-label": t("oynat", { ad: cevir(l[0].baslik) }) }, kapak(l[0]), el("i"));
  b.onclick = () => oynat(l[0]);
  sahne.append(b);
  kareler(false);
  // Şerit genişliği dolana kadar kopyala, sonra sonsuz döndür.
  if (!azHareket) {
    let konum = 0, son = 0;
    const n = Math.max(2, Math.ceil(serit.clientWidth / Math.max(1, l.length * 130)) + 1);
    for (let k = 1; k < n; k++) kareler(true);
    for (const o of ["pointerdown", "wheel", "touchmove", "focusin"]) serit.addEventListener(o, () => { dur = performance.now() + 3500; }, { passive: true });
    const don = (z) => {
      const dt = Math.min(.05, (z - son) / 1000); son = z;
      const adim = serit.children[l.length].offsetLeft - serit.children[0].offsetLeft;
      if (z > dur && !kok.classList.contains("oynuyor")) { konum += dt * 32; if (konum >= adim) konum -= adim; serit.scrollLeft = konum; } else konum = serit.scrollLeft % adim;
      raf = requestAnimationFrame(don);
    };
    raf = requestAnimationFrame(don);
  }
  return () => { kapandi = true; cancelAnimationFrame(raf); if (v) { v.pause(); v.removeAttribute("src"); v.load(); } muzik.videoBitti(); };
}
