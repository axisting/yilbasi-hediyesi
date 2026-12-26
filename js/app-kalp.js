// Mektup, notlar, çikolata kutusu ve kuponlar.
import { ayar, t, Y } from "./dil.js";
import { R, azHareket, cikolataCiz, cicek, kalp, kopya } from "./piksel.js";
import { efekt } from "./ses.js";
import { bekle, bildir, el, kayit } from "./yardim.js";
import { stickerBul, stickerEl } from "./stickerlar.js";

export function mektup(govde) {
  let kapandi = false;
  const M = Y.mektup;
  const zarf = el("button.zarf", { "aria-label": t("mektubuAc") }, el("i.zarf-kapak"), kopya(kalp(R.kirmizi), "", 9), el("span", {}, M.zarf));
  govde.append(el("div.orta.mektup-zemin", {}, zarf, el("p", {}, t("muhreDokun"))));
  zarf.onclick = async () => {
    zarf.disabled = true; zarf.classList.add("acildi"); efekt.ac();
    await bekle(azHareket ? 0 : 750);
    if (kapandi) return;
    const kagit = el("article.kagit", {}, el("h3", {}, M.hitap), ...M.paragraflar.map((p) => el("p", {}, p)),
      el("p.imza", {}, M.imza), stickerEl(stickerBul("cicek-veren")));
    [...kagit.children].forEach((e, i) => { e.style.setProperty("--gecik", `${i * 0.75}s`); });
    govde.replaceChildren(el("div.mektup-zemin.acik", {}, kagit)); govde.scrollTop = 0;
  };
  return () => { kapandi = true; };
}

const NOT_SINIRI = 30;
function notlariOku() {
  const v = kayit.oku("notlar", null);
  if (Array.isArray(v)) return v.filter((n) => n && typeof n.id === "string").map((n) => ({ id: n.id, ad: String(n.ad ?? ""), metin: String(n.metin ?? "") }));
  return [{ id: "ilk", ad: t("ilkNot"), metin: "" }];
}

export function notlar(govde) {
  const liste = notlariOku();
  let secili = "hazir", zaman, emin = false, eminZaman, kirli = false;
  const sekme = el("div.sekmeler", { role: "group", "aria-label": t("app_not") });
  const ad = el("input", { id: "not-adi", type: "text", maxlength: "28", autocomplete: "off", placeholder: t("notAdi"), "aria-label": t("notAdi") });
  const sil = el("button.dugme.mavi", {}, t("notuSil"));
  const arac = el("div.not-arac", {}, ad, sil);
  const alan = el("textarea", { id: "not-alani", "aria-label": t("not"), spellcheck: "false" });
  const durum = el("p.not-durum", { "aria-live": "polite" });
  const bul = () => liste.find((n) => n.id === secili);

  function kaydet() {
    clearTimeout(zaman);
    if (!kirli) return;
    kirli = false;
    durum.textContent = t(kayit.yaz("notlar", liste) ? "notKayitli" : "kayitYok");
  }
  function eminSifirla() { clearTimeout(eminZaman); emin = false; sil.textContent = t("notuSil"); }
  function sekmeler() {
    const ekle = el("button.not-ekle", { disabled: liste.length >= NOT_SINIRI }, t("yeniNot"));
    ekle.onclick = () => {
      kaydet();
      let no = liste.length + 1;
      while (liste.some((n) => n.ad === t("notNo", { n: no }))) no++;
      const n = { id: `n${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`, ad: t("notNo", { n: no }), metin: "" };
      liste.push(n); kirli = true; kaydet();
      efekt.ac(); ac(n.id); alan.focus();
      durum.textContent = t("notAcildi");
    };
    sekme.replaceChildren(...[{ id: "hazir", ad: Y.not.baslik }, ...liste].map((n) => {
      const b = el("button", { "data-k": n.id, "aria-pressed": String(n.id === secili) }, n.ad.trim() || t("adsizNot"));
      b.onclick = () => { efekt.tik(); kaydet(); ac(n.id); };
      return b;
    }), ekle);
    sekme.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function ac(id) {
    secili = id;
    eminSifirla();
    const n = bul();
    arac.hidden = !n;
    alan.readOnly = !n;
    alan.value = n ? n.metin : Y.not.metin;
    alan.placeholder = n ? t("notYaz") : "";
    ad.value = n ? n.ad : "";
    alan.scrollTop = 0;
    durum.textContent = t(n ? "notCihazda" : "sanaYazdim");
    sekmeler();
  }
  const degisti = () => { kirli = true; clearTimeout(zaman); durum.textContent = t("yaziyorsun"); zaman = setTimeout(kaydet, 500); };
  alan.addEventListener("input", () => { const n = bul(); if (n) { n.metin = alan.value; degisti(); } });
  ad.addEventListener("input", () => {
    const n = bul();
    if (!n) return;
    n.ad = ad.value;
    for (const b of sekme.children) if (b.dataset.k === n.id) b.textContent = n.ad.trim() || t("adsizNot");
    degisti();
  });
  sil.onclick = () => {
    if (!emin) { emin = true; sil.textContent = t("silinsinMi"); efekt.tik(); eminZaman = setTimeout(eminSifirla, 3000); return; }
    const i = liste.findIndex((n) => n.id === secili);
    if (i < 0) return;
    liste.splice(i, 1); kirli = true; kaydet(); efekt.kapat();
    ac(liste[Math.max(0, i - 1)]?.id ?? "hazir");
    durum.textContent = t("notSilindi");
  };
  govde.append(el("div.defter", {}, sekme, arac, alan, durum));
  ac("hazir");
  return () => { clearTimeout(eminZaman); kaydet(); };
}

/** Ayarda resim varsa onu, yoksa çizilen kalpli çikolatayı verir. */
const cikolataEl = () => (ayar.cikolataResmi ? el("img", { src: ayar.cikolataResmi, alt: "" }) : kopya(cikolataCiz(), "", 0));

export function cikolata(govde) {
  const C = Y.cikolataNotlari;
  let acilan = kayit.oku("cikolata", []).filter((i) => i < C.length);
  const mesaj = el("p.cikolata-mesaj", { "aria-live": "polite" }, t("cikolataSec"));
  const sayi = el("p.cikolata-sayi"), izgara = el("div.cikolata-izgara");
  const say = () => { sayi.textContent = t("acildiSayi", { k: acilan.length, n: C.length }); };
  C.forEach((m, i) => {
    const b = el("button", { "aria-label": t("cikolataNo", { n: i + 1 }) }, cikolataEl(), el("small", {}, String(i + 1)));
    if (acilan.includes(i)) b.classList.add("acilmis");
    b.onclick = () => {
      efekt.pop();
      mesaj.textContent = m;
      mesaj.classList.remove("gel"); void mesaj.offsetWidth; mesaj.classList.add("gel");
      for (const q of izgara.children) q.classList.toggle("secili", q === b);
      if (acilan.includes(i)) return;
      acilan = [...acilan, i]; kayit.yaz("cikolata", acilan); b.classList.add("acilmis"); say();
      if (acilan.length === C.length) { efekt.kazan(); bildir(Y.cikolataSon, 9000); }
    };
    izgara.append(b);
  });
  say();
  govde.append(el("div.cikolatalar", {}, mesaj, izgara, sayi));
}

export function kupon(govde) {
  const ciz = () => {
    const biten = kayit.oku("kupon", []);
    const k = el("div.kuponlar");
    Y.kuponlar.forEach((q, i) => {
      const bitti = biten.includes(i);
      const b = el("button.dugme", { disabled: bitti }, t(bitti ? "kullanildi" : "kullan"));
      let emin = false;
      b.onclick = () => {
        if (!emin) { emin = true; b.textContent = t("eminMisin"); efekt.tik(); setTimeout(() => { if (b.isConnected && !b.disabled) { emin = false; b.textContent = t("kullan"); } }, 3000); return; }
        kayit.yaz("kupon", [...kayit.oku("kupon", []), i]);
        efekt.kazan(); bildir(t("kuponKullandin", { ad: q.ad }), 6000); ciz();
      };
      k.append(el(bitti ? "article.kupon.bitti" : "article.kupon", {}, kopya(cicek(i), "", 4), el("div", {}, el("h3", {}, q.ad), el("p", {}, q.not)), b));
    });
    govde.replaceChildren(el("p.kupon-ust", {}, t("kuponUst")), k);
  };
  ciz();
}
