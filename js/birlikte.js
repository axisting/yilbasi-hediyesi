// Bahçenin bu cihazdaki kaydı. Sunucu olmadığı için sulama yalnızca bu tarayıcıda tutulur.
import { seriHesapla } from "./seri.js";
import { kayit } from "./yardim.js";

export const ortak = { gunler: {}, bugun: "", seri: null };
const gunYaz = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function yenile() {
  ortak.gunler = kayit.oku("bahce", {}); ortak.bugun = gunYaz(new Date());
  ortak.seri = seriHesapla(ortak.gunler, ortak.bugun);
  document.dispatchEvent(new Event("ortak"));
}
export function sula() {
  yenile();
  kayit.yaz("bahce", { ...ortak.gunler, [ortak.bugun]: ["m", "v"] });
  yenile();
}
export function geceyeKadar() { const y = new Date(); y.setHours(24, 0, 0, 0); return y - Date.now(); }
