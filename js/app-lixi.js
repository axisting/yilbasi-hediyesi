// Tết: geri sayım ve şans zarfları (ayarlar.js içinde vietnam: true olunca görünür).
import { t, tarih, Y } from "./dil.js";
import { efekt, titre } from "./ses.js";
import { el, kayit } from "./yardim.js";

// Vietnam takvimine göre Tết (ayın ilk günü) tarihleri
const TET = ["2027-02-06", "2028-01-26", "2029-02-13", "2030-02-02", "2031-01-23"];
export function lixi(govde) {
  const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
  const gun = TET.map((g) => new Date(`${g}T00:00:00`)).find((g) => g >= bugun);
  const n = gun ? Math.round((gun - bugun) / 86400000) : null;
  let acik = kayit.oku("lixi", []);
  const mesaj = el("p.lixi-mesaj", { "aria-live": "polite" }, t("lixiSec"));
  const zarflar = el("div.zarflar", {}, ...Y.lixi.map((m, i) => {
    const b = el("button", { "aria-label": t("zarfNo", { n: i + 1 }) }, "♥");
    b.classList.toggle("acik", acik.includes(i));
    b.onclick = () => {
      mesaj.textContent = m; mesaj.classList.remove("gel"); void mesaj.offsetWidth; mesaj.classList.add("gel");
      efekt.kazan(); titre(40); b.classList.add("acik");
      if (!acik.includes(i)) { acik = [...acik, i]; kayit.yaz("lixi", acik); }
    };
    return b;
  }));
  govde.append(el("div.lixi", {}, el("h3", {}, t("tetBaslik")),
    n === null ? null : el("p", {}, n === 0 ? t("tetBugun") : t("tetKaldi", { n, tarih: tarih(gun) })), mesaj, zarflar));
}
