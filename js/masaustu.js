// Piksel masaüstü: ikonlar, pencereler, görev çubuğu, gezen karakterler ve stickerlar.
import { R, KH, azHareket, ikon, kCiz, kalp, kelepce, kopya, rast, sec, cicek } from "./piksel.js";
import { ortak, yenile } from "./birlikte.js";
import { ayar, t, Y } from "./dil.js";
import { efekt } from "./ses.js";
import { bildir, el, kayit, sayaclar } from "./yardim.js";
import { stickerBul, stickerEl } from "./stickerlar.js";
import { anilar, film } from "./app-medya.js";
import { cikolata, kupon, mektup, notlar } from "./app-kalp.js";
import { kapsul, nisan } from "./app-oyun.js";
import { gece } from "./app-gece.js";
import { saril } from "./app-saril.js";
import { ev } from "./app-ev.js";
import { burclar } from "./app-burc.js";
import { bahce } from "./app-bahce.js";
import { hayaller } from "./app-hayal.js";
import { zaman } from "./app-zaman.js";
import { kure } from "./app-kure.js";
import { agac, agacDurumu } from "./app-agac.js";
import { lixi } from "./app-lixi.js";

const $ = (id) => document.getElementById(id);
// id: [genişlik, yükseklik, kuran işlev]. Adlar dil dosyasındaki app_<id> satırlarından gelir.
const UYG = Object.fromEntries(Object.entries({
  mektup: [620, 680, mektup], agac: [560, 740, agac], kure: [560, 700, kure], anilar: [960, 660, anilar], film: [940, 640, film],
  ev: [1060, 760, ev], nisan: [860, 640, nisan], cikolata: [760, 620, cikolata], kapsul: [860, 660, kapsul], bahce: [820, 760, bahce],
  gece: [820, 720, gece], burc: [700, 660, burclar], kupon: [720, 590, kupon], not: [620, 540, notlar], hayal: [900, 680, hayaller],
  zaman: [600, 660, zaman], saril: [820, 560, saril], ...(ayar.vietnam ? { lixi: [620, 640, lixi] } : {}),
}).filter(([id]) => !ayar.gizliUygulamalar?.includes(id)).map(([id, q]) => [id, [t(`app_${id}`), ...q]]));

let acik = new Map(), z = 10, kurulu = false, bastanIzle = null, petler = null;

const alan = () => {
  const r = $("masa").getBoundingClientRect(), c = $("cubuk").offsetHeight;
  const ust = parseFloat(getComputedStyle($("muzik")).top) + 50;
  return { w: r.width, h: r.height - c, ust };
};

function odakla(id) {
  for (const [k, p] of acik) {
    const e = k === id;
    p.kok.classList.toggle("etkin", e); p.cubuk.classList.toggle("etkin", e);
    if (e) { p.kok.style.zIndex = ++z; p.kok.hidden = false; }
  }
}
function yerlestir(p) {
  const a = alan(), s = p.kok.style, mobil = a.w < 720;
  const tam = mobil || p.buyuk;
  const w = tam ? a.w - (mobil ? 12 : 24) : Math.min(p.w, a.w - 24), h = tam ? a.h - a.ust - 10 : Math.min(p.h, a.h - a.ust - 10);
  s.width = `${w}px`; s.height = `${h}px`;
  if (tam) { s.left = mobil ? "6px" : "12px"; s.top = `${a.ust}px`; return; }
  p.x = kelepce(p.x ?? (a.w - w) / 2 + (acik.size % 4) * 26, 70 - w, a.w - 80);
  p.y = kelepce(p.y ?? Math.min(Math.max(a.ust, (a.h - h) / 2) + (acik.size % 3) * 14, a.h - h - 10), a.ust, Math.max(a.ust, a.h - 46));
  s.left = `${p.x}px`; s.top = `${p.y}px`;
}

export function ac(id) {
  if (!UYG[id]) return;
  menuKapat();
  if (acik.has(id)) return odakla(id);
  const [ad, w, h, kur] = UYG[id];
  efekt.ac();
  const govde = el("div.govde"), baslik = el("h2", { id: `b-${id}` }, ad);
  const buyut = el("button.buyut", { "aria-label": t("buyut") }), kapatD = el("button.kapat", { "aria-label": t("pencereKapat", { ad }) });
  const tut = el("header", {}, kopya(ikon(id), "", 1), baslik, buyut, kapatD);
  const kok = el("section.pencere", { role: "dialog", "aria-labelledby": `b-${id}`, tabindex: "-1" }, tut, govde);
  const cubuk = el("button", { "aria-label": ad }, kopya(ikon(id), "", 1), el("span", {}, ad));
  const p = { kok, cubuk, w, h, buyuk: false, once: document.activeElement };
  acik.set(id, p);
  cubuk.onclick = () => {
    if (kok.classList.contains("etkin") && !kok.hidden) { kok.hidden = true; kok.classList.remove("etkin"); cubuk.classList.remove("etkin"); } else odakla(id);
  };
  kok.addEventListener("pointerdown", () => { if (!kok.classList.contains("etkin")) odakla(id); }, true);
  kok.addEventListener("keydown", (e) => { if (e.key === "Escape" && !e.defaultPrevented) { e.stopPropagation(); kapat(id); } });
  kapatD.onclick = () => kapat(id);
  buyut.onclick = () => { p.buyuk = !p.buyuk; yerlestir(p); };
  let s = null;
  tut.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || p.buyuk || alan().w < 720) return;
    s = [e.clientX - p.x, e.clientY - p.y]; tut.setPointerCapture(e.pointerId);
  });
  tut.addEventListener("pointermove", (e) => { if (s) { p.x = e.clientX - s[0]; p.y = e.clientY - s[1]; yerlestir(p); } });
  const birak = () => { s = null; };
  tut.addEventListener("pointerup", birak); tut.addEventListener("pointercancel", birak);
  $("pencereler").append(kok); $("acik").append(cubuk);
  yerlestir(p); odakla(id);
  kok.focus({ preventScroll: true });
  p.temizle = kur(govde, { ac, kapat: () => kapat(id), yapistir, kok });
}
export function kapat(id) {
  const p = acik.get(id);
  if (!p) return;
  acik.delete(id);
  p.temizle?.();
  p.kok.remove(); p.cubuk.remove();
  efekt.kapat();
  const ust = [...acik].filter(([, q]) => !q.kok.hidden).sort((a, b) => b[1].kok.style.zIndex - a[1].kok.style.zIndex)[0];
  if (ust) odakla(ust[0]); else if (p.once?.isConnected) p.once.focus({ preventScroll: true });
}

// ---------- Masaüstüne yapıştırılan stickerlar ----------
function stickerCiz() {
  const kok = $("masa-sticker"), liste = kayit.oku("yapisan", []);
  kok.replaceChildren();
  liste.forEach((s, i) => {
    const v = stickerBul(s.id);
    if (!v) return;
    const im = stickerEl(v, "yapisan"); im.setAttribute("title", t("stickerIpucu"));
    const koy = () => { im.style.left = `calc(${s.x * 100}% - 55px)`; im.style.top = `calc(${s.y * 100}% - 55px)`; };
    koy(); im.style.rotate = `${s.r}deg`;
    let tutuyor = false, sonTik = 0, oynadi = false;
    im.addEventListener("pointerdown", (e) => { tutuyor = true; oynadi = false; im.setPointerCapture(e.pointerId); });
    im.addEventListener("pointermove", (e) => {
      if (!tutuyor) return;
      const r = kok.getBoundingClientRect();
      const x = kelepce((e.clientX - r.left) / r.width, .04, .96), y = kelepce((e.clientY - r.top) / r.height, .08, .94);
      if (Math.hypot((x - s.x) * r.width, (y - s.y) * r.height) > 60 || oynadi) { oynadi = true; s.x = x; s.y = y; koy(); }
    });
    im.addEventListener("pointerup", () => {
      tutuyor = false;
      if (oynadi) return kayit.yaz("yapisan", liste);
      const an = Date.now();
      if (an - sonTik < 420) { liste.splice(i, 1); kayit.yaz("yapisan", liste); efekt.pop(); stickerCiz(); }
      sonTik = an;
    });
    im.addEventListener("pointercancel", () => { tutuyor = false; });
    im.addEventListener("contextmenu", (e) => e.preventDefault());
    kok.append(im);
  });
}
function yapistir(id) {
  const l = kayit.oku("yapisan", []).filter((s) => s.id !== id);
  const dar = innerWidth < 720;
  l.push({ id, x: dar ? rast(.15, .85) : rast(.42, .9), y: dar ? rast(.62, .84) : rast(.3, .75), r: Math.round(rast(-9, 9)) });
  kayit.yaz("yapisan", l); stickerCiz(); efekt.pop();
}

// ---------- Gezen karakterler ----------
function petKur(sahne) {
  const k = [{ kim: "v", x: .35, h: .35, s: 1 }, { kim: "m", x: .68, h: .68, s: 3 }].map((q) => ({ ...q, yon: 1, adim: 0 }));
  let onceki = 0, saril = 0, balonBitis = 0, soz = null;
  const balon = $("balon");
  sahne.cizen = (g, W, H, sn) => {
    const dt = Math.min(.1, sn - onceki); onceki = sn;
    const y = H - 2;
    if (fisekBitis > sn) fisekCiz(g, W, H, sn, dt);
    const bul = saril > sn;
    k.forEach((q, i) => {
      if (bul) { const orta = (k[0].x + k[1].x) / 2; q.h = orta + (i ? 10 : -10) / W * (k[0].x < k[1].x ? 1 : -1); }
      else if ((q.s -= dt) < 0 && !azHareket) { q.s = rast(3, 8); q.h = rast(.08, .92); }
      const f = (q.h - q.x) * W, v = Math.min(Math.abs(f), dt * (bul ? 46 : 17));
      const yuruyor = Math.abs(f) > 1;
      if (yuruyor) { q.x += Math.sign(f) * v / W; q.yon = Math.sign(f); q.adim += v * .2; }
      else if (bul) q.yon = q.x < k[1 - i].x ? 1 : -1;
      const yakin = bul && !yuruyor;
      kCiz(g, q.kim, q.x * W, y, { poz: yakin ? "saril" : yuruyor ? ((q.adim | 0) % 2 ? "yuru0" : "yuru1") : "dur", yuz: bul || soz === q ? "mutlu" : "normal", yon: q.yon }, sn);
    });
    if (bul) for (let i = 0; i < 5; i++) {
      const f = (sn * .6 + i / 5) % 1;
      g.globalAlpha = 1 - f;
      g.drawImage(kalp(), Math.round((k[0].x + k[1].x) / 2 * W - 4 + Math.sin(i * 2 + f * 4) * 15), Math.round(y - KH - f * 24));
    }
    g.globalAlpha = 1;
    if (soz) {
      if (sn > balonBitis) { soz = null; balon.hidden = true; }
      else {
        const gw = balon.offsetWidth / 2 + 8;
        balon.style.left = `${kelepce(soz.x * W * sahne.olcek, gw, innerWidth - gw)}px`;
        balon.style.top = `${(y - KH - 3) * sahne.olcek}px`;
      }
    }
  };
  return (x, yy) => {
    const W = sahne.W * sahne.olcek, taban = innerHeight - $("cubuk").offsetHeight;
    if (yy < taban - (KH + 6) * sahne.olcek || yy > taban) return false;
    const q = k.find((c) => Math.abs(c.x * W - x) < 17 * sahne.olcek);
    if (!q) return false;
    const sn = performance.now() / 1000;
    soz = q; balonBitis = sn + 3.4; balon.textContent = sec(Y.masaSoz[q.kim]); balon.hidden = false;
    saril = sn + 6; efekt.ask();
    return true;
  };
}

// ---------- Havai fişek ve özel günler ----------
let fisekBitis = 0, kivilcim = [], siradakiFisek = 0;
function kutla(sure) { fisekBitis = performance.now() / 1000 + (azHareket ? 0 : sure); efekt.kazan(); }
function fisekCiz(g, W, H, sn, dt) {
  if (sn > siradakiFisek && fisekBitis - sn > 1.5) {
    siradakiFisek = sn + rast(.35, .9);
    const x = rast(W * .12, W * .88), y = rast(H * .12, H * .5), renk = sec([R.altin, "#ff8f8f", "#9fd8ff", "#b8f0b0", "#ffffff"]), n = 34;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, h = rast(24, 40); kivilcim.push({ x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h, o: rast(.8, 1.4), renk }); }
    efekt.pop();
  }
  for (const q of kivilcim) { q.o -= dt; q.vy += 16 * dt; q.vx *= .98; q.x += q.vx * dt; q.y += q.vy * dt; g.globalAlpha = kelepce(q.o); g.fillStyle = q.renk; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  kivilcim = kivilcim.filter((q) => q.o > 0); g.globalAlpha = 1;
}
/** Yılbaşı gecesi, doğum günleri ve yıl dönümünde masaüstü açılırken kutlar. */
function ozelGun() {
  const d = new Date(), iki = (n) => String(n).padStart(2, "0"), gun = `${iki(d.getMonth() + 1)}-${iki(d.getDate())}`, mesajlar = [];
  if (gun === "12-31" || gun === "01-01") mesajlar.push(t(gun === "01-01" ? "mutluYillar" : "sonGun"));
  for (const k of ["m", "v"]) if (ayar.kisiler[k].dogum === gun) mesajlar.push(t("dogumGunu", { ad: ayar.kisiler[k].ad }));
  if (!mesajlar.length) return;
  setTimeout(() => { bildir(mesajlar.join(" "), 9000); kutla(14); }, 1200);
}

function menuKapat() { $("menu").hidden = true; $("basla").setAttribute("aria-expanded", "false"); }

function kur() {
  kurulu = true;
  for (const [id, [ad]] of Object.entries(UYG)) {
    const b = el("button.ikon", { "data-uyg": id }, kopya(ikon(id), "", 2), ad);
    b.onclick = () => ac(id);
    $("ikonlar").append(b);
    const m = el("button", {}, kopya(ikon(id), "", 1), ad);
    m.onclick = () => ac(id);
    $("menu").append(m);
  }
  const bas = el("button", {}, kopya(kalp(), "", 3), t("bastanIzle"));
  bas.onclick = () => { menuKapat(); bastanIzle?.(); };
  const fisek = el("button", {}, kopya(cicek(0), "", 2), t("havaiFisek"));
  fisek.onclick = () => { menuKapat(); kutla(12); };
  $("menu").append(el("hr"), fisek, bas);
  document.addEventListener("ortak", seriRozeti);
  $("basla").append(kopya(kalp(R.kirmizi), "", 2), t("basla2"));
  $("basla").onclick = (e) => {
    e.stopPropagation();
    const a = $("menu").hidden;
    $("menu").hidden = !a; $("basla").setAttribute("aria-expanded", a); efekt.tik();
  };
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#menu, #basla")) menuKapat(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menuKapat(); });
  $("masa").addEventListener("click", (e) => { if (!e.target.closest(".pencere, button, footer, aside, .yapisan")) petler?.(e.clientX, e.clientY); });
  addEventListener("resize", () => { for (const p of acik.values()) yerlestir(p); });
  const saat = () => {
    const saatler = ayar.sehirler.map((q) => [q.ad, new Date().toLocaleTimeString(Y.yerel, { hour: "2-digit", minute: "2-digit", timeZone: ayar.sehirler.length > 1 ? q.saatDilimi : undefined })]);
    $("saat").replaceChildren(...saatler.map(([ad, s]) => el("span", {}, saatler.length > 1 ? el("small", {}, ad) : null, s)));
    const yil = new Date(ayar.yeniYil, 0, 1), bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    const n = Math.round((yil - bugun) / 86400000);
    $("yeni-yil").textContent = n > 0 ? t("yeniYilaKaldi", { n }) : t("mutluYillar");
  };
  saat(); setInterval(saat, 5000);
}

/** Bahçe ikonunun köşesinde seri sayısı durur; bugün sulanmadıysa renk değiştirir. */
function seriRozeti() {
  const ikonD = document.querySelector('[data-uyg="bahce"]');
  if (!ikonD) return;
  ikonD.querySelector(".seri-rozet")?.remove();
  const S = ortak.seri;
  if (!S) return;
  const bekliyor = !S.bugunTam;
  if (!S.seri) return;
  ikonD.append(el(bekliyor ? "span.seri-rozet.bekliyor" : "span.seri-rozet", {},
    el("span", { "aria-hidden": "true" }, String(S.seri)), el("span.gizli", {}, t("nGunSeri", { n: S.seri }))));
}

export function masaAc(sahne, bastan) {
  bastanIzle = bastan;
  sahne.dalli = true; sahne.agacSus = agacDurumu; sahne.fener = ayar.vietnam;
  $("masa").hidden = false;
  if (!kurulu) kur();
  sayaclar(); stickerCiz();
  petler = petKur(sahne);
  yenile(); ozelGun();
}
export function masaKapat(sahne) {
  for (const id of [...acik.keys()]) kapat(id);
  $("masa").hidden = true; $("balon").hidden = true;
  sahne.cizen = null; petler = null; sahne.dalli = false; sahne.agacSus = null; sahne.fener = false;
}
