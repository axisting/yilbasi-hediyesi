// "Hediye Yakala" refleks oyunu ve sticker kapsül makinesi.
import { R, ara, azHareket, kalp, kelepce, kontur, kopya, rast, sec, tuval } from "./piksel.js";
import { t, Y } from "./dil.js";
import { efekt, titre } from "./ses.js";
import { bekle, bildir, el, kayit } from "./yardim.js";
import stickerlar, { stickerBul as bul, stickerEl } from "./stickerlar.js";

// ---------- Hediye Yakala ----------
const TUZAK = [bul("komur")];
const ALTIN = ["yildiz", "kalbimiz", "sampiyon"].map(bul);
const NORMAL = stickerlar.filter((s) => !ALTIN.includes(s) && s.id !== "mum");
const SURE = 30;

export function nisan(govde) {
  let raf, hedefler = [], calisiyor = false, kalan, puan, seri, enSeri, vurus, kacan, tepki, yeni, son;
  const pE = el("b", {}, "0"), sE = el("b", {}, "0"), zE = el("b", {}, String(SURE));
  const saha = el("div.saha"), kok = el("div.nisan", {}, el("div.skor", {}, el("span", {}, `${t("puan")} `, pE), el("span", {}, `${t("seri")} `, sE), el("span", {}, `${t("sure")} `, zE)), saha);
  govde.append(kok);
  const ornek = (s, sinif, m) => el(`div.ornek.${sinif}`, {}, stickerEl(s), el("span", {}, m));

  function menu(sonuc) {
    const b = el("button.dugme.buyuk", {}, t(sonuc ? "tekrarOyna" : "basla"));
    b.onclick = basla;
    const rekor = kayit.oku("rekor", 0);
    saha.replaceChildren(el("div.oyun-menu", {}, ...(sonuc || [el("h3", {}, t("oyunBaslik")),
      el("p", {}, t("oyunAnlat", { n: SURE })),
      el("div.ornekler", {}, ornek(bul("hediye"), "normal", t("yakala")), ornek(ALTIN[0], "altin", t("ucKat")), ornek(TUZAK[0], "tuzak", t("dokunma"))),
      rekor ? el("p", {}, t("rekorun", { n: rekor })) : null]).filter(Boolean), b));
  }
  function basla() {
    saha.replaceChildren(); hedefler = [];
    kalan = SURE; puan = seri = enSeri = vurus = kacan = 0; tepki = []; yeni = .4; son = performance.now();
    calisiyor = true; efekt.ac(); cancelAnimationFrame(raf); raf = requestAnimationFrame(kare);
    yaz();
  }
  function yaz() { pE.textContent = puan; sE.textContent = seri; zE.textContent = Math.ceil(kalan); }
  function ucan(x, y, m, sinif = "") {
    const e = el("span.ucan", {}, m);
    if (sinif) e.classList.add(sinif);
    e.style.left = `${x}px`; e.style.top = `${y}px`;
    saha.append(e); setTimeout(() => e.remove(), 700);
  }
  function cikar() {
    const W = saha.clientWidth, H = saha.clientHeight, z = 1 - kalan / SURE;
    const boy = ara(Math.min(136, W * .31), Math.min(96, W * .24), z) * rast(.9, 1.05);
    const rr = Math.random(), tur = rr < .16 ? "tuzak" : rr < .27 ? "altin" : "normal";
    const veri = sec(tur === "tuzak" ? TUZAK : tur === "altin" ? ALTIN : NORMAL);
    let x, y;
    for (let i = 0; i < 14; i++) {
      x = rast(boy / 2 + 4, W - boy / 2 - 4); y = rast(boy / 2 + 4, H - boy / 2 - 4);
      if (hedefler.every((h) => Math.hypot(h.x - x, h.y - y) > (h.boy + boy) / 2)) break;
      if (i === 13) return;
    }
    const e = el(`div.hedef.${tur}`, {}, stickerEl(veri));
    e.style.cssText = `left:${x - boy / 2}px;top:${y - boy / 2}px;width:${boy}px;height:${boy}px`;
    const h = { e, x, y, boy, tur, yas: 0, omur: ara(1.7, .88, z) * (tur === "altin" ? .85 : 1) };
    hedefler.push(h); saha.append(e);
  }
  function kaldir(h, sinif) {
    hedefler = hedefler.filter((q) => q !== h);
    h.e.classList.add(sinif); setTimeout(() => h.e.remove(), 180);
  }
  saha.addEventListener("pointerdown", (e) => {
    if (!calisiyor) return;
    e.preventDefault();
    const r = saha.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const h = hedefler.findLast((q) => Math.hypot(q.x - x, q.y - y) < q.boy * .52);
    if (!h) { kacan++; seri = 0; ucan(x, y, t("iska")); yaz(); return; }
    if (h.tur === "tuzak") {
      puan = Math.max(0, puan - 25); seri = 0; kacan++;
      ucan(x, y, t("komurGeldi"), "kotu"); efekt.kir(); titre(150);
      saha.classList.remove("salla"); void saha.offsetWidth; saha.classList.add("salla");
      kaldir(h, "vuruldu"); yaz(); return;
    }
    vurus++; seri++; enSeri = Math.max(enSeri, seri); tepki.push(h.yas);
    const kat = Math.min(5, 1 + Math.floor(seri / 5)), p = (h.tur === "altin" ? 30 : 10) * kat;
    puan += p; efekt.pop(); titre(18);
    ucan(x, y, `+${p}${kat > 1 ? ` (${kat}x)` : ""}`, h.tur === "altin" ? "iyi" : "");
    kaldir(h, "vuruldu"); yaz();
  });
  function kare(z0) {
    const dt = Math.min(.1, (z0 - son) / 1000); son = z0;
    if (saha.offsetParent) { // pencere simge durumundayken oyun durur
      kalan -= dt; yeni -= dt;
      for (const h of [...hedefler]) {
        h.yas += dt;
        if (h.yas > h.omur) { if (h.tur !== "tuzak") seri = 0; kaldir(h, "kacti"); }
      }
      const z = 1 - kalan / SURE;
      if (yeni <= 0) { yeni = ara(.78, .4, z); if (hedefler.length < 5) cikar(); }
      yaz();
    }
    if (kalan > 0) { raf = requestAnimationFrame(kare); return; }
    calisiyor = false;
    const eski = kayit.oku("rekor", 0), rekor = puan > eski;
    if (rekor) kayit.yaz("rekor", puan);
    const s = bul(puan >= 700 ? "sampiyon" : puan >= 350 ? "dans" : puan >= 120 ? "hediye" : "penguen");
    const isabet = vurus + kacan ? Math.round(vurus / (vurus + kacan) * 100) : 0;
    const ort = tepki.length ? Math.round(tepki.reduce((a, b) => a + b) / tepki.length * 1000) : 0;
    efekt[puan >= 350 ? "kazan" : "ask"]();
    menu([stickerEl(s), el("h3", {}, t("puanSonuc", { n: puan })), rekor ? el("p.rekor", {}, t("yeniRekor")) : el("p", {}, t("rekorun", { n: eski })),
      el("p", {}, t(ort ? "oyunOzetTam" : "oyunOzet", { a: isabet, b: enSeri, c: ort }))]);
  }
  menu();
  return () => cancelAnimationFrame(raf);
}

// ---------- Kapsül makinesi ----------
const KAPSUL = [R.gul, "#7ebea6", R.gok, R.altin, "#de656d", R.peri];
const kapsulCiz = (renk, b = 13) => {
  const { c, g } = tuval(b, b), m = b / 2;
  for (let y = 0; y < b; y++) for (let x = 0; x < b; x++) if (Math.hypot(x + .5 - m, y + .5 - m) < m) g.k(y < m - 1 ? renk : y < m ? R.mor : R.beyaz, x, y);
  g.k("#ffffff", 3, 2, 2, 2);
  return kontur(c, R.mor);
};

export function kapsul(govde, ctx) {
  const S = stickerlar;
  let sahip = kayit.oku("kapsul", []).filter((id) => S.some((s) => s.id === id)), raf, kapandi = false, dolu = false, calkala = 0, kol = 0;
  const { c: cv, g } = tuval(110, 150);
  cv.className = "pks makine"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", t("makine"));
  const d = el("button.dugme.buyuk", {}, t("koluCevir")), say = el("p"), vitrin = el("div.vitrin"), sonuc = el("div.kapsul-sonuc", { hidden: true });
  govde.append(el("div.kapsul", {}, el("div.makine-kutu", {}, cv, d, say), el("div.koleksiyon", {}, el("h3", {}, t("koleksiyonun")), vitrin)), sonuc);

  const top = Array.from({ length: 20 }, (_, i) => ({ x: rast(22, 86), y: rast(20, 70), vx: rast(-10, 10), vy: 0, s: kapsulCiz(KAPSUL[i % 6]) }));
  let dusen = null, son = 0;
  function kare(z0) {
    if (kapandi) return;
    raf = requestAnimationFrame(kare);
    if (z0 - son < 30) return;
    const dt = Math.min(.04, (z0 - son) / 1000); son = z0;
    calkala = Math.max(0, calkala - dt);
    for (const q of top) {
      q.vy += 150 * dt;
      if (calkala > 0) { q.vx += rast(-60, 60) * dt * 9; q.vy -= rast(0, 95) * dt * 8; }
      q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .985;
      if (q.x < 20) { q.x = 20; q.vx = Math.abs(q.vx) * .6; } if (q.x > 90) { q.x = 90; q.vx = -Math.abs(q.vx) * .6; }
      if (q.y > 81) { q.y = 81; q.vy = -Math.abs(q.vy) * .3; } if (q.y < 17) { q.y = 17; q.vy = Math.abs(q.vy) * .4; }
    }
    for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) {
      const a = top[i], b = top[j], dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
      if (m < 13) { const f = (13 - m) / 2 / m; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; const v = a.vy; a.vy = ara(a.vy, b.vy, .4); b.vy = ara(b.vy, v, .4); }
    }
    g.clearRect(0, 0, 110, 150);
    const k = g.k;
    k(R.mor, 10, 6, 90, 86); k("#cdeaff", 12, 8, 86, 82); k("#e6f5ff", 12, 8, 86, 24);
    for (const q of top) g.drawImage(q.s, Math.round(kelepce(q.x, 20, 90)) - 7, Math.round(kelepce(q.y, 16, 81)) - 7);
    g.globalAlpha = .6; k(R.beyaz, 17, 13, 4, 42); k(R.beyaz, 23, 13, 2, 20); g.globalAlpha = 1;
    k(R.mor, 5, 0, 100, 9); k(R.gul, 7, 2, 96, 6); k("#f7ddc9", 7, 2, 96, 2);
    k(R.mor, 5, 89, 100, 60); k(R.gul, 7, 91, 96, 54); k("#fbb4ac", 7, 91, 96, 4); k("#c44c54", 7, 138, 96, 7); k(R.erik, 7, 145, 96, 3);
    k(R.mor, 20, 101, 30, 30); k(R.pembe, 22, 103, 26, 26);
    g.save(); g.translate(35, 116); g.rotate(kol); k(R.peri, -11, -3, 22, 6); k(R.mavi, -11, -3, 22, 2); g.restore();
    k(R.altin, 33, 114, 4, 4);
    k(R.mor, 62, 103, 32, 32); k("#1a315a", 64, 105, 28, 28); k(R.gece, 64, 105, 28, 9);
    if (dusen) { dusen.t += dt; const y = Math.min(122, 104 + dusen.t * dusen.t * 90); g.drawImage(dusen.s, 71, Math.round(y)); k(R.gece, 64, 105, 28, 5); }
  }
  raf = requestAnimationFrame(kare);

  function ciz() {
    say.textContent = sahip.length === S.length ? t("koleksiyonTamam") : t("stickerSayi", { k: sahip.length, n: S.length });
    vitrin.replaceChildren(...S.map((s) => {
      const var_ = sahip.includes(s.id);
      const b = el("button", { "aria-label": var_ ? s.ad : t("henuzCikmadi"), disabled: !var_, style: var_ ? `background:${s.bg}` : "" },
        stickerEl(s));
      if (var_) b.onclick = () => goster(s, false);
      return b;
    }));
  }
  function goster(s, yeni) {
    const yap = el("button.dugme", {}, t("yapistir")), tamam = el("button.dugme.mavi", {}, t(yeni ? "harika" : "kapat"));
    const kapat = () => { sonuc.hidden = true; d.focus({ preventScroll: true }); };
    yap.onclick = () => { ctx.yapistir(s.id); bildir(t("yapisti")); kapat(); };
    tamam.onclick = kapat;
    sonuc.replaceChildren(el("div.kapsul-kart", { style: `background:${s.bg}` }, stickerEl(s)),
      el("h3", {}, s.ad), el("p", {}, s.soz), el("div.satir", {}, yap, tamam));
    sonuc.hidden = false; sonuc.scrollTop = 0; yap.focus({ preventScroll: true });
  }
  d.onclick = async () => {
    if (dolu) return;
    dolu = true; d.disabled = true; calkala = azHareket ? 0 : 1.3; dusen = null;
    for (let i = 0; i < 12; i++) { kol += Math.PI / 6; if (i % 3 === 0) efekt.tik(); await bekle(azHareket ? 10 : 95); if (kapandi) return; }
    const kalan = S.filter((s) => !sahip.includes(s.id)), s = sec(kalan.length ? kalan : S);
    dusen = { t: 0, s: kapsulCiz(sec(KAPSUL)) }; efekt.pop();
    await bekle(azHareket ? 50 : 900);
    if (kapandi) return;
    dusen = null;
    if (kalan.length) { sahip = [...sahip, s.id]; kayit.yaz("kapsul", sahip); }
    efekt[sahip.length === S.length && kalan.length ? "kazan" : "ask"](); titre([30, 30, 60]);
    ciz(); goster(s, true);
    if (kalan.length === 1) bildir(Y.koleksiyonSon, 7000);
    dolu = false; d.disabled = false;
  };
  ciz();
  return () => { kapandi = true; cancelAnimationFrame(raf); };
}
