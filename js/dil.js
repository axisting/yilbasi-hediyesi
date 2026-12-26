// Seçili dil ve ayarlardaki ad, çiçek, çikolata gibi değerlerin yazılara yerleştirilmesi.
import ayar from "../ayarlar.js";

const KOK = `yh:${location.pathname.replace(/[^/]*$/, "")}`;
export const anahtar = (ad) => `${KOK}${ad}`;
const sakli = (() => { try { return JSON.parse(localStorage.getItem(anahtar("dil"))); } catch { return null; } })();
const cihaz = (navigator.languages ?? [navigator.language]).map((d) => d.slice(0, 2)).find((d) => ayar.diller.includes(d));
export const dil = ayar.diller.includes(sakli) ? sakli : cihaz ?? ayar.diller[0];
const [arayuz, kisisel] = await Promise.all([import(`../diller/${dil}.js`), import(`../icerik/${dil}.js`)]);
const ham = { ...arayuz.default, ...kisisel.default };

/** Tek yazı ya da { tr, vi } biçimindeki değerden seçili dili alır. */
export const cevir = (v) => (v && typeof v === "object" ? v[dil] ?? Object.values(v)[0] : v ?? "");
const buyuk = (s) => s.charAt(0).toLocaleUpperCase(ham.yerel) + s.slice(1);
const cicek = ham.cicekler[ayar.cicek] ?? ham.cicekler.gul, cik = cevir(ayar.cikolataAdi) || ham.cikolatalar[ayar.cikolata] || ham.cikolatalar.kalp;
const ORTAK = { M: ayar.kisiler.m.ad, V: ayar.kisiler.v.ad, cicek, Cicek: buyuk(cicek), cikolata: cik, Cikolata: buyuk(cik), yil: ayar.yeniYil };
export const doldur = (s, ek) => s.replace(/\{(\w+)\}/g, (tam, k) => ek[k] ?? tam);
const derin = (v) => (typeof v === "string" ? doldur(v, ORTAK) : Array.isArray(v) ? v.map(derin)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, d]) => [k, derin(d)])) : v);

/** Bütün yazılar: Y.mektup.hitap gibi. */
export const Y = derin(ham);
/** Arayüz yazısı: t("kapat"), t("kaldi", { n: 3 }). */
export const t = (k, ek = {}) => { if (!(k in Y.arayuz)) console.warn(`Eksik yazı: ${k}`); return doldur(Y.arayuz[k] ?? k, ek); };
export const AD = { m: ORTAK.M, v: ORTAK.V };
export const tarih = (ms, ayr = { day: "numeric", month: "long", year: "numeric" }) => new Date(ms).toLocaleString(Y.yerel, ayr);
export { ayar };

document.documentElement.lang = dil;
document.documentElement.dataset.dil = dil;
export function dilDegistir() {
  const d = ayar.diller[(ayar.diller.indexOf(dil) + 1) % ayar.diller.length];
  try { localStorage.setItem(anahtar("dil"), JSON.stringify(d)); } catch { /* gizli sekme: tarayıcı dili geçerli kalır */ }
  if (document.body.classList.contains("masada")) try { sessionStorage.setItem(anahtar("masada"), "1"); } catch { /* baştan açılır */ }
  location.reload();
}
