// Bahçe: her gün sulanınca seri uzar ve yeni bir çiçek açar.
import { azHareket, bitki, kalp, kCiz, kopya, cicek, R, rast, tohum, tuval, kontur, sakla, alev } from "./piksel.js";
import { geceyeKadar, ortak, sula, yenile } from "./birlikte.js";
import { AD, t, Y } from "./dil.js";
import { hikayeGorseli } from "./hikaye-gorsel.js";
import { gunKaydir } from "./seri.js";
import { efekt, titre } from "./ses.js";
import { el, kayit } from "./yardim.js";

const ibrik = (ters) => sakla(`ibrik${ters}`, () => {
  const { c, g } = tuval(16, 12), k = g.k;
  k("#7fb2ea", 3, 4, 8, 7); k("#bfe3ff", 3, 4, 8, 2); k("#5f8fca", 1, 5, 2, 5); k("#5f8fca", 4, 2, 6, 1);
  k("#7fb2ea", 11, 6, 2, 2); k("#7fb2ea", 12, 4, 2, 2); k("#5f8fca", 13, 2, 3, 2);
  const o = kontur(c, R.mor);
  if (!ters) return o;
  const t = tuval(o.width, o.height);
  t.g.translate(o.width, 0); t.g.scale(-1, 1); t.g.drawImage(o, 0, 0);
  return t.c;
});

export function bahce(g0) {
  let kapandi = false, raf, saat, mesgul = false, kutlama = null, blobAdres = null;
  const sulama = { m: 0, v: 0 }, damla = [];
  const cv = el("canvas", { role: "img", "aria-label": t("bahceResim") }), g = cv.getContext("2d");
  const alevTuval = el("div.seri-alev"), sayi = el("b", {}, "0"), seriYazi = el("span", {}, t("gunlukSeri"));
  const mesaj = el("p.bahce-mesaj", { "aria-live": "polite" });
  const dugme = el("button.dugme.buyuk", {}, t("sula"));
  const hafta = el("div.hafta", { role: "list", "aria-label": t("sonYedi") });
  const ozet = el("p.bahce-ozet"), ilerleme = el("i"), hedef = el("p"), rozetler = el("div.rozetler");
  g0.append(el("div.bahce", {}, el("div.bahce-gok", {}, cv),
    el("div.bahce-panel", {},
      el("div.seri-kutu", {}, alevTuval, el("div", {}, sayi, seriYazi)),
      mesaj, dugme, hafta,
      el("div.hedef-kutu", {}, hedef, el("div.olcu", {}, ilerleme)), ozet, rozetler)));

  // ---------- Çizim ----------
  let W = 0, H = 0, yerler = [], son = 0;
  function boyutla() {
    const gw = cv.clientWidth, gh = cv.clientHeight;
    if (!gw || !gh) return;
    const o = gw < 560 ? 2 : 3, w = Math.ceil(gw / o), h = Math.ceil(gh / o);
    if (w === W && h === H) return;
    W = cv.width = w; H = cv.height = h; g.imageSmoothingEnabled = false;
    g.k = (r, x, y, bw = 1, bh = 1) => { g.fillStyle = r; g.fillRect(x, y, bw, bh); };
    const r = tohum(924), bas = Math.round(H * .5);
    yerler = [];
    for (let s = 0; s < 4; s++) {
      const y = bas + s * Math.max(9, Math.floor((H - bas - 14) / 4));
      for (let x = 9 + (s % 2) * 7; x < W - 6; x += 14) {
        if (s > 1 && Math.abs(x - W / 2) < 46) continue; // ortası bugünün çiçeğine ayrıldı
        yerler.push({ x: Math.round(x + r() * 4 - 2), y, sira: r() });
      }
    }
    yerler.sort((a, b) => a.sira - b.sira);
  }
  function ciz(z) {
    if (kapandi) return;
    raf = requestAnimationFrame(ciz);
    if (z - son < 33) return;
    const dt = Math.min(.1, (z - son) / 1000), sn = z / 1000; son = z;
    boyutla();
    if (!W) return;
    const k = g.k, S = ortak.seri, ufuk = Math.round(H * .46);
    ["#8fcaf7", "#a9d8fb", "#c9e4fb", "#ede3dc", "#f9e5d6"].forEach((r, i) => {
      const y = Math.round(ufuk / 5 * i);
      k(r, 0, y, W, ufuk - y);
      if (i) for (let x = 0; x < W; x += 2) k(r, x, y - 1);
    });
    k("#fff1b8", W - 44, 12, 18, 18); k("#fff1b8", W - 46, 14, 22, 14); k("#ffe58a", W - 42, 14, 14, 14);
    for (let i = 0; i < 3; i++) {
      const x = Math.round(((azHareket ? 0 : sn * (2 + i)) + i * W / 2.4) % (W + 50)) - 45, y = 9 + i * 10;
      k("#ffffff", x, y + 4, 38, 6); k("#ffffff", x + 7, y, 16, 6); k("#fcf0e6", x + 2, y + 10, 34, 1);
    }
    k("#e6f1fb", 0, ufuk, W, H - ufuk); k("#ffffff", 0, ufuk, W, 2);
    for (let i = 0; i < W; i += 3) k(i % 2 ? "#d3e4f3" : "#ffffff", i, ufuk + 4 + (i * 37) % Math.max(1, H - ufuk - 5), 2, 1);
    for (let x = 2; x < W; x += 11) { k("#fefbf9", x, ufuk - 13, 5, 15); k("#fefbf9", x + 1, ufuk - 15, 3, 2); k("#c4d3dd", x + 4, ufuk - 12, 1, 14); }
    k("#fefbf9", 0, ufuk - 9, W, 2); k("#c4d3dd", 0, ufuk - 7, W, 1); k("#fefbf9", 0, ufuk - 3, W, 2);

    if (S) {
      const eski = S.toplam - (S.bugunTam ? 1 : 0), ilk = Math.max(0, eski - yerler.length), cicekler = [];
      for (let i = ilk; i < eski; i++) cicekler.push([yerler[i % yerler.length], i + 1]);
      cicekler.sort((a, b) => a[0].y - b[0].y);
      for (const [yer, no] of cicekler) {
        const b = bitki(no), sal = azHareket ? 0 : Math.round(Math.sin(sn * 1.2 + yer.x));
        g.drawImage(b, 0, 0, b.width, 12, yer.x - 8 + sal, yer.y - b.height + 12, b.width, 12);
        g.drawImage(b, 0, 12, b.width, b.height - 12, yer.x - 8, yer.y - b.height + 24, b.width, b.height - 12);
        if (no % 10 === 0 && (azHareket || Math.sin(sn * 3 + no) > 0)) { k("#fff", yer.x + 5, yer.y - b.height + 11, 1, 3); k("#fff", yer.x + 4, yer.y - b.height + 12, 3, 1); }
      }
      // bugünün çiçeği
      const mx = Math.round(W / 2), my = H - 9, n = S.bugunku.length;
      k(R.mor, mx - 14, my - 3, 28, 7); k("#8b5a5c", mx - 13, my - 3, 26, 5); k("#a87370", mx - 10, my - 4, 20, 2);
      if (S.bugunTam) { const b = bitki(S.toplam); g.drawImage(b, mx - 16, my - b.height * 2 + 2, b.width * 2, b.height * 2); }
      else if (n) { k("#35706d", mx, my - 13, 2, 11); k("#5aa38a", mx - 6, my - 14, 6, 4); k("#5aa38a", mx + 2, my - 17, 6, 4); k("#8fd0ae", mx - 5, my - 14, 4, 1); k("#8fd0ae", mx + 3, my - 17, 4, 1); }
      else { k("#44536e", mx - 5, my - 4, 2, 2); k("#44536e", mx + 3, my - 4, 2, 2); }

      for (const [kim, yon] of [["v", 1], ["m", -1]]) {
        const x = mx - yon * 36, suladi = S.bugunku.includes(kim), su = sulama[kim] > 0;
        if (su) {
          sulama[kim] -= dt;
          if (damla.length < 60) damla.push({ x: x + yon * rast(23, 27), y: H - 25, vx: yon * rast(8, 26), vy: rast(-6, 12), o: .8 });
        }
        kCiz(g, kim, x, H - 4, { poz: su ? "saril" : "dur", yuz: suladi || su ? "mutlu" : "normal", yon }, sn);
        if (su) g.drawImage(ibrik(yon < 0), Math.round(x + yon * 17 - 9), H - 30);
        if (suladi && !su) g.drawImage(kalp(), Math.round(x - 3), Math.round(H - 55 + (azHareket ? 0 : Math.sin(sn * 3 + yon) * 2)));
      }
    }
    for (let i = 0; i < W / 5; i++) { const x = (i * 53 + Math.sin(sn * .7 + i) * 6 + W) % W, y = azHareket ? (i * 37) % H : (i * 37 + sn * (8 + i % 9)) % H; k("#ffffff", Math.round(x), Math.round(y), 1 + (i % 4 === 0), 1 + (i % 4 === 0)); }
    for (let i = damla.length - 1; i >= 0; i--) {
      const d = damla[i]; d.vy += 90 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.o -= dt;
      if (d.o < 0 || d.y > H - 8) { damla.splice(i, 1); continue; }
      k("#4f9be6", Math.round(d.x), Math.round(d.y), 2, 3);
    }
  }

  // ---------- Panel ----------
  const sure = () => {
    const s = Math.max(0, Math.ceil(geceyeKadar() / 1000)), sa = Math.floor(s / 3600), dk = Math.max(1, Math.floor(s / 60) % 60);
    return sa ? t("saatDakika", { a: sa, b: dk }) : t("dakikaKaldi", { b: dk });
  };
  function mesajYaz() {
    const S = ortak.seri;
    const m = S.bugunTam ? t("bugunAcildi") : S.seri ? t("seriSurer", { sure: sure() }) : S.toplam ? t("seriYeniden") : t("ilkCicek");
    if (mesaj.textContent !== m) mesaj.textContent = m;
  }
  function panel() {
    const S = ortak.seri;
    if (kapandi || !S) return;
    sayi.textContent = S.seri;
    alevTuval.replaceChildren(kopya(alev(S.bugunTam), "", 4));
    dugme.disabled = mesgul || S.bugunTam;
    dugme.textContent = t(S.bugunTam ? "bugunSuladin" : "sula");
    mesajYaz();
    hafta.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
      const gun = gunKaydir(ortak.bugun, i - 6), tam = (ortak.gunler[gun] ?? []).length > 1, d = new Date(`${gun}T12:00:00Z`);
      const anlam = t(tam ? "sulandi" : i === 6 ? "bekliyor" : "sulanmadi");
      return el(i === 6 ? "div.bugun" : "div", { role: "listitem", "aria-label": `${d.toLocaleDateString(Y.yerel, { weekday: "long", timeZone: "UTC" })}, ${anlam}`, title: anlam },
        el("small", {}, d.toLocaleDateString(Y.yerel, { weekday: "short", timeZone: "UTC" })),
        tam ? kopya(cicek(i), "", 3) : kopya(kalp("#c3cfd7"), "", 3));
    }));
    const siradaki = (Math.floor(S.seri / 10) + 1) * 10;
    hedef.textContent = t("hikayeyeKaldi", { a: siradaki, b: siradaki - S.seri });
    ilerleme.style.width = `${S.seri % 10 * 10}%`;
    ozet.textContent = t("bahceOzet", { a: S.toplam, b: S.enUzun });
    const r = [];
    for (let n = S.rozet; n >= 10 && r.length < 12; n -= 10) {
      const b = el("button.dugme.mavi", {}, t("nGun", { n }));
      b.onclick = () => kutla(n, false);
      r.push(b);
    }
    rozetler.replaceChildren(...(r.length ? [el("h4", {}, t("hikayeleriniz")), el("div.satir", {}, ...r)] : []));
    // 10 ve katlarına ulaşınca bir kez kutlanır.
    const esik = Math.floor(S.seri / 10) * 10, im = `${S.baslangic}:${esik}`;
    if (esik && kayit.oku("kutlanan", "") !== im && !kutlama) { kayit.yaz("kutlanan", im); kutla(esik, true); }
  }

  // ---------- Hikâye paylaşımı ----------
  function kutlamaKapat() {
    kutlama?.remove(); kutlama = null;
    if (blobAdres) { URL.revokeObjectURL(blobAdres); blobAdres = null; }
    if (!kapandi && !dugme.disabled) dugme.focus({ preventScroll: true });
  }
  async function kutla(gun, yeni) {
    kutlamaKapat();
    const onizleme = el("div.hikaye-onizleme", {}, el("p", {}, t("hikayeHazir")));
    const paylas = el("button.dugme", { disabled: true }, t("hikayePaylas")), indir = el("button.dugme.mavi", { disabled: true }, t("gorselIndir"));
    const kapat = el("button.yazi-dugme", {}, t("kapat")), ipucu = el("p.hikaye-ipucu", { "aria-live": "polite" });
    const bu = kutlama = el("div.kutlama", { role: "dialog", "aria-modal": "true", "aria-label": t("nGunSeri", { n: gun }) },
      el("h3", {}, t(yeni ? "nGunOldu" : "nGunSeri", { n: gun })), onizleme, el("div.satir", {}, paylas, indir), ipucu, kapat);
    kapat.onclick = kutlamaKapat;
    bu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); kutlamaKapat(); return; }
      if (e.key !== "Tab") return;
      const d = [paylas, indir, kapat].filter((q) => !q.disabled && !q.hidden), i = d.indexOf(document.activeElement);
      e.preventDefault(); d[(i + (e.shiftKey ? d.length - 1 : 1) + (i < 0 && e.shiftKey ? 1 : 0)) % d.length].focus();
    });
    document.body.append(bu);
    kapat.focus({ preventScroll: true });
    if (yeni) { efekt.kazan(); titre([60, 40, 60, 40, 160]); }
    let blob;
    try { blob = await hikayeGorseli(gun); } catch (h) {
      console.error(h);
      onizleme.replaceChildren(el("p", {}, t("gorselHata")));
      return;
    }
    if (kapandi || kutlama !== bu) return;
    // Dosya önceden hazır olmalı: telefonlar paylaşım menüsünü yalnızca dokunuş anında açar.
    const dosya = new File([blob], `${gun}.png`, { type: "image/png" });
    blobAdres = URL.createObjectURL(blob);
    onizleme.replaceChildren(el("img", { src: blobAdres, alt: t("nGunSeri", { n: gun }) }));
    indir.disabled = false;
    indir.onclick = () => {
      const a = el("a", { href: blobAdres, download: dosya.name });
      document.body.append(a); a.click(); a.remove();
      ipucu.textContent = t("gorselIndi");
    };
    let olur = false;
    try { olur = !!navigator.canShare?.({ files: [dosya] }); } catch { /* desteklenmiyor */ }
    if (!olur) { paylas.hidden = true; ipucu.textContent = t("paylasimYok"); indir.focus(); return; }
    paylas.disabled = false; paylas.focus();
    ipucu.textContent = t("paylasIpucu");
    paylas.onclick = async () => {
      try { await navigator.share({ files: [dosya] }); } catch (h) {
        if (h.name !== "AbortError") ipucu.textContent = t("paylasimYok");
      }
    };
  }

  // ---------- Eylemler ----------
  dugme.onclick = () => {
    if (mesgul || ortak.seri?.bugunTam) return;
    sulama.m = sulama.v = 2; mesgul = true; dugme.disabled = true; mesaj.textContent = t("sulaniyor"); efekt.ask(); titre(40);
    setTimeout(() => { mesgul = false; sula(); if (!kapandi) efekt.kazan(); }, azHareket ? 0 : 1900);
  };
  document.addEventListener("ortak", panel);
  saat = setInterval(yenile, 30000); // gece yarısında yeni güne geçer
  yenile();
  raf = requestAnimationFrame(ciz);
  return () => {
    kapandi = true; cancelAnimationFrame(raf); clearInterval(saat); kutlamaKapat();
    document.removeEventListener("ortak", panel);
  };
}
