// Ağacı süsle: buradaki süsler masaüstündeki çam ağacında da görünür.
import { t } from "./dil.js";
import { agacCiz, kopya, susCiz, SUSLER, tuval } from "./piksel.js";
import { efekt } from "./ses.js";
import { bildir, el, kayit } from "./yardim.js";

const HAZIR = [["kirmizi", 30, 27], ["altin", 25, 42], ["mavi", 39, 38], ["kalp", 32, 47], ["baston", 17, 62], ["can", 44, 59], ["kirmizi", 38, 68], ["altin", 24, 70]].map(([ad, x, y]) => ({ ad, x, y }));
const oku = () => kayit.oku("agac", { sus: HAZIR, isik: true });
let durum = null;
export const agacDurumu = () => (durum ??= oku());
/** Bu nokta ağacın yapraklarında mı? */
const agacta = (x, y) => [[46, 30, 30], [27, 28, 23], [10, 24, 15]].some(([u, b, gen]) => y >= u && y < u + b && Math.abs(x - 32) <= gen * (y - u + 2) / b);

export function agac(govde) {
  let secili = "kirmizi", raf, son = 0;
  const d = agacDurumu(), { c: cv, g } = tuval(64, 86);
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", t("agac"));
  const say = el("p", { "aria-live": "polite" });
  const yaz = (m) => { say.textContent = m ?? t("susSayisi", { n: d.sus.length }); };
  const kaydet = () => { kayit.yaz("agac", d); };
  const kutu = el("div.suslukler", { role: "group", "aria-label": t("susSec") }, ...Object.keys(SUSLER).map((ad) => {
    const b = el("button", { "aria-label": t(`sus_${ad}`), "aria-pressed": String(ad === secili) }, kopya(susCiz(ad), "", 4));
    b.onclick = () => { secili = ad; efekt.tik(); for (const q of kutu.children) q.setAttribute("aria-pressed", String(q === b)); };
    return b;
  }));
  const rastgele = el("button.dugme", {}, t("susEkle")), isik = el("button.dugme.mavi", { "aria-pressed": String(d.isik) }, t("isiklar")), topla = el("button.dugme.mavi", {}, t("susTopla"));
  function ekle(x, y) {
    if (d.sus.length >= 40) { bildir(t("agacDoldu")); return; }
    d.sus.push({ ad: secili, x, y }); kaydet(); efekt.pop(); yaz();
  }
  cv.addEventListener("pointerdown", (e) => {
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 64, y = (e.clientY - r.top) / r.height * 86;
    const i = d.sus.findLastIndex((s) => Math.hypot(s.x - x, s.y - y) < 4);
    if (i >= 0) { d.sus.splice(i, 1); kaydet(); efekt.kapat(); yaz(); return; }
    if (agacta(x, y)) ekle(x, y); else { efekt.tik(); yaz(t("agacaDokun")); }
  });
  rastgele.onclick = () => { let x, y; do { x = 4 + Math.random() * 56; y = 18 + Math.random() * 56; } while (!agacta(x, y)); ekle(x, y); };
  isik.onclick = () => { d.isik = !d.isik; isik.setAttribute("aria-pressed", String(d.isik)); kaydet(); efekt.tik(); };
  topla.onclick = () => { d.sus = []; kaydet(); efekt.kapat(); yaz(); };
  govde.append(el("div.agac", {}, el("div.agac-sahne", {}, cv), el("div.agac-panel", {}, say, kutu, el("div.satir", {}, rastgele, isik, topla))));
  yaz(t("agacaDokun"));
  const kare = (z) => { raf = requestAnimationFrame(kare); if (z - son < 40) return; son = z; g.clearRect(0, 0, 64, 86); agacCiz(g, 0, 0, z / 1000, d); };
  raf = requestAnimationFrame(kare);
  return () => cancelAnimationFrame(raf);
}
