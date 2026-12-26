// Zaman kapsülü: ayarlardaki an gelene kadar mühürlü kalır.
import { ayar, t, tarih, Y } from "./dil.js";
import { azHareket, kalp, kopya, R } from "./piksel.js";
import { efekt, titre } from "./ses.js";
import { bekle, el } from "./yardim.js";

export function zaman(govde) {
  const an = Date.parse(ayar.kapsul), M = Y.kapsul;
  let kapandi = false, saat = null;
  function ac() {
    clearInterval(saat);
    const zarf = el("button.zarf", { "aria-label": t("mektubuAc") }, el("i.zarf-kapak"), kopya(kalp(R.kirmizi), "", 9), el("span", {}, M.zarf));
    govde.replaceChildren(el("div.orta.mektup-zemin", {}, zarf, el("p", {}, t("zamaniGeldi"))));
    zarf.onclick = async () => {
      zarf.disabled = true; zarf.classList.add("acildi"); efekt.kazan(); titre([50, 50, 150]);
      await bekle(azHareket ? 0 : 750);
      if (kapandi) return;
      const kagit = el("article.kagit", {}, el("h3", {}, M.hitap), ...M.paragraflar.map((p) => el("p", {}, p)), el("p.imza", {}, M.imza));
      [...kagit.children].forEach((e, i) => e.style.setProperty("--gecik", `${i * 0.9}s`));
      govde.replaceChildren(el("div.mektup-zemin.acik", {}, kagit)); govde.scrollTop = 0;
    };
  }
  function bekleyen() {
    const kutular = ["gun", "saat", "dakika", "saniye"].map((ad) => [el("b"), t(ad)]);
    const mesaj = el("p", { "aria-live": "polite" }, M.sozler.at(-1));
    const zarf = el("button.zarf.muhurlu", { "aria-label": t("muhurlu") }, el("i.zarf-kapak"), kopya(kalp(R.kirmizi), "", 9), el("span", {}, tarih(an)));
    let n = 0;
    zarf.onclick = () => { efekt.kalp(); titre(40); mesaj.textContent = M.sozler[n++ % M.sozler.length]; zarf.classList.remove("salla"); void zarf.offsetWidth; zarf.classList.add("salla"); };
    govde.replaceChildren(el("div.orta.zaman", {}, el("h3", {}, t("app_zaman")), zarf,
      el("div.sayac", { role: "timer", "aria-label": t("kalanSure") }, ...kutular.map(([b, ad]) => el("div", {}, b, el("small", {}, ad)))),
      el("p.zaman-alt", {}, t("acilacak", { tarih: tarih(an, { dateStyle: "long", timeStyle: "short" }) })), mesaj));
    const ciz = () => {
      const s = Math.ceil((an - Date.now()) / 1000);
      if (s <= 0) return ac();
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { kutular[i][0].textContent = v; });
    };
    ciz(); saat = setInterval(ciz, 1000);
    if (an <= Date.now()) clearInterval(saat);
  }
  if (an <= Date.now()) ac(); else bekleyen();
  return () => { kapandi = true; clearInterval(saat); };
}
