// Dilek listesi: hazır dilekler dil dosyasından gelir, eklenenler bu cihazda saklanır.
import { kopya } from "./piksel.js";
import { t, tarih as tarihYaz, Y } from "./dil.js";
import { hayalCizimi } from "./hayal-cizim.js";
import { efekt, titre } from "./ses.js";
import { bildir, el, kayit } from "./yardim.js";

export function hayaller(govde) {
  const S = kayit.oku("hayal", { ek: [], tamam: {}, gizli: [] });
  const liste = () => [...Y.hayaller.map((h, i) => ({ id: `h${i}`, ...h })).filter((h) => !S.gizli.includes(h.id)), ...S.ek];
  const kaydet = () => { if (!kayit.yaz("hayal", S)) bildir(t("kayitYok"), 5000); ciz(); };
  const ozet = el("p", { "aria-live": "polite" }), ekle = el("button.dugme", {}, t("dilekEkle")), izgara = el("div.hayaller");
  const yazi = el("textarea", { id: "hayal-yazi", rows: "2", maxlength: "120", placeholder: t("dilekSoru") }), gun = el("input", { id: "hayal-tarih", type: "date" });
  const hata = el("p.form-hata", { role: "alert" }), kaydetD = el("button.dugme", {}, t("listeyeEkle")), vazgec = el("button.dugme.mavi", {}, t("vazgec"));
  kaydetD.type = "submit";
  const form = el("form.hayal-form", { hidden: true }, el("label", { for: "hayal-yazi" }, t("dilegin")), yazi, el("label", { for: "hayal-tarih" }, t("tarihIstersen")), gun, hata, el("div.satir", {}, kaydetD, vazgec));
  ekle.onclick = () => { form.hidden = false; govde.scrollTop = 0; yazi.focus({ preventScroll: true }); };
  vazgec.onclick = () => { form.hidden = true; form.reset(); hata.textContent = ""; };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!yazi.value.trim()) { hata.textContent = t("onceYaz"); yazi.focus(); return; }
    S.ek.push({ id: `e${Date.now().toString(36)}`, metin: yazi.value.trim(), tarih: gun.value, cizim: "yildiz" });
    vazgec.onclick(); kaydet(); efekt.kazan();
  });
  const gunMs = (g) => Date.parse(`${g}T12:00:00`);
  function kart(h) {
    const tam = S.tamam[h.id], bilgi = tam ? t("gercekOlduGun", { tarih: tarihYaz(gunMs(tam)) }) : h.tarih ? tarihYaz(gunMs(h.tarih)) : "";
    const oldu = el(tam ? "button.dugme.mavi" : "button.dugme", {}, t(tam ? "geriAl" : "gercekOldu")), sil = el("button.yazi-dugme", {}, t("sil"));
    oldu.onclick = () => {
      if (tam) delete S.tamam[h.id]; else { S.tamam[h.id] = new Date().toLocaleDateString("sv-SE"); efekt.kazan(); titre([40, 40, 120]); bildir(t("dilekGercek"), 5000); }
      kaydet();
    };
    let emin = false;
    sil.onclick = () => {
      if (!emin) { emin = true; sil.textContent = t("silinsinMi"); efekt.tik(); setTimeout(() => { if (sil.isConnected) { emin = false; sil.textContent = t("sil"); } }, 3000); return; }
      if (h.id[0] === "h") S.gizli.push(h.id); else S.ek = S.ek.filter((q) => q.id !== h.id);
      kaydet();
    };
    return el(tam ? "article.hayal-kart.gercek" : "article.hayal-kart", {},
      el("div.hayal-resim", {}, kopya(hayalCizimi(h.cizim ?? "yildiz"), "", 0), tam ? el("span", {}, t("gercekOldu")) : null),
      el("div.hayal-yazi", {}, el("h3", {}, h.metin), bilgi ? el("p", {}, bilgi) : null), el("div.hayal-eylem", {}, oldu, sil));
  }
  function ciz() {
    const l = liste();
    ozet.textContent = t("dilekOzet", { n: l.length, k: l.filter((h) => S.tamam[h.id]).length });
    izgara.replaceChildren(...l.sort((a, b) => !!S.tamam[a.id] - !!S.tamam[b.id]).map(kart));
  }
  govde.append(el("div.hayal-listesi", {}, el("div.foto-ust", {}, ozet, ekle), form, izgara));
  ciz();
}
