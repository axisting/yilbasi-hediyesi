import { anahtar, ayar, cevir, dil, dilDegistir, t, tarih, Y } from "./dil.js";
import { Sahne } from "./piksel.js";
import { hikayeBaslat, kutuBaslat } from "./giris.js";
import { masaAc, masaKapat } from "./masaustu.js";
import { efekt, muzik } from "./ses.js";
import { bekle, kayit } from "./yardim.js";

const $ = (id) => document.getElementById(id);
for (const e of document.querySelectorAll("[data-t]")) e.textContent = t(e.dataset.t);
for (const e of document.querySelectorAll("[data-t-aria]")) e.setAttribute("aria-label", t(e.dataset.tAria));
document.title = t("sekmeKapali");
document.querySelector(".muzik-ad").textContent = cevir(ayar.muzik.ad);
$("sayim-ust").textContent = tarih(Date.parse(ayar.baslangic), { day: "numeric", month: "long", year: "numeric", timeZone: ayar.sehirler[0].saatDilimi });
if (ayar.diller.length > 1) {
  $("dil").hidden = false;
  $("dil").textContent = dil.toUpperCase();
  $("dil").setAttribute("aria-label", t("dilDegistir"));
  $("dil").onclick = dilDegistir;
}

const sahne = new Sahne($("sahne"));
let son = 0, hikayeBitir = null, geciyor = false;
(function dongu(z) {
  if (z - son > 30) { son = z; sahne.ciz(z); }
  requestAnimationFrame(dongu);
})(0);

function hikaye() { hikayeBitir?.(); hikayeBitir = hikayeBaslat(sahne); }

async function masaustu(hizli = false) {
  if (geciyor) return;
  geciyor = true;
  muzik.baslat();
  if (!hizli) {
    $("acilis").hidden = false;
    const y = $("acilis-yazi"); y.textContent = "";
    for (const s of Y.acilis) {
      y.textContent += `${s}\n`;
      if (s) efekt.tik();
      await bekle(s ? 330 : 120);
    }
    await bekle(900);
  }
  hikayeBitir?.(); hikayeBitir = null;
  $("kutu").hidden = true;
  document.body.classList.remove("kapali");
  document.body.classList.add("masada");
  document.title = t("sekmeAcik");
  scrollTo(0, 0);
  sahne.p = 1;
  $("acilis").hidden = true;
  kayit.yaz("geldi", true);
  masaAc(sahne, () => {
    masaKapat(sahne);
    document.body.classList.remove("masada");
    sahne.p = 0;
    hikaye();
  });
  geciyor = false;
}

$("gir").addEventListener("click", () => masaustu());
$("atla").addEventListener("click", () => masaustu(true));
$("atla").hidden = !kayit.oku("geldi", false);
kutuBaslat(() => { if (!document.body.classList.contains("masada")) hikaye(); });
// Dil masaüstündeyken değiştirildiyse hediye kutusuna dönmeden devam et.
try { if (sessionStorage.getItem(anahtar("masada"))) { sessionStorage.removeItem(anahtar("masada")); masaustu(true); } } catch { /* baştan açılır */ }
