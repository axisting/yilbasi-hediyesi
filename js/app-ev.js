// Ev simülasyonu: odalar, eylemler ve mini oyun. Konuşmalar dil dosyasındaki "ev" bölümündedir.
import { AD, ayar, t as ceviri, Y } from "./dil.js";
import { R, azHareket, ara, kelepce, kopya, rast, sec, tuval } from "./piksel.js";
import { DH, DW, MERDIVEN, ODALAR, ZEMIN, evCiz, hedefCanavar } from "./ev-cizim.js";
import { efekt, titre } from "./ses.js";
import { el, kayit } from "./yardim.js";
import { stickerBul, stickerEl } from "./stickerlar.js";

const S = Y.ev;
export function ev(govde) {
  // Pencere kapanınca süren sahneler hiç devam etmez; bekleyen sözler çözülmeden bırakılır.
  let kapandi = false, raf, t = 0, son = 0, odak = "m", kaydirma = null, genel = false;
  const yapilar = new Set();
  const kisi = (kim, x, kat) => ({ kim, x, kat, y: ZEMIN[kat], yon: 1, d: { poz: "dur", yuz: "normal" }, gorunur: true, tirman: false, otur: 0, yol: 0, adim: 0 });
  const D = { k: { m: kisi("m", 120, 1), v: kisi("v", 250, 1) }, gece: new Date().getHours() >= 20 || new Date().getHours() < 7, yatak: [], parca: [],
    tv: null, pc: null, secili: "m", mesgul: false, yemek: false, kartopu: null };
  const { m: E, v: V } = D.k;
  const olcu = { ask: 80, enerji: 75, tokluk: 65, nese: 70, ...kayit.oku("ev", {}) };
  let bosZaman = 3;

  // ---------- Arayüz ----------
  const cv = el("canvas", { role: "img", "aria-label": ceviri("evResim") });
  const g = cv.getContext("2d"), dunya = tuval(DW, DH);
  const balon = { m: el("p.ev-balon", { hidden: true }), v: el("p.ev-balon", { hidden: true }) };
  const oda = el("p.ev-oda"), durum = el("p.ev-durum", { "aria-live": "polite" }, ceviri("evBasla"));
  const stk = el("div.ev-sticker", { hidden: true });
  const genelD = el("button.dugme.mavi.ev-genel", { "aria-pressed": "false" }, ceviri("tumEv"));
  const sahne = el("div.ev-sahne", {}, cv, balon.m, balon.v, oda, genelD, stk);
  const olculer = el("div.olculer"), secici = el("div.secici", { role: "group", "aria-label": ceviri("kimYapsin") }), dugmeler = el("div.eylemler");
  const panel = el("div.ev-panel", {}, olculer, durum, secici, dugmeler);
  const kok = el("div.ev", {}, sahne, panel);
  govde.append(kok);

  const cubuklar = {};
  for (const [k, ad] of ["ask", "enerji", "tokluk", "nese"].map((q) => [q, ceviri(`olcu_${q}`)])) {
    const c = cubuklar[k] = el("i");
    olculer.append(el("div", {}, el("span", {}, ad), el("div.olcu", {}, c)));
  }
  function degis(f = {}) {
    for (const [k, v] of Object.entries(f)) olcu[k] = kelepce(olcu[k] + v, 0, 100);
    for (const [k, c] of Object.entries(cubuklar)) { c.style.width = `${olcu[k]}%`; c.parentNode.setAttribute("aria-label", `%${Math.round(olcu[k])}`); }
    kayit.yaz("ev", olcu);
  }
  degis();
  for (const k of ["m", "v"]) {
    const b = el("button", { "aria-pressed": String(k === "m"), "data-k": k }, AD[k]);
    b.onclick = () => { D.secili = odak = k; kaydirma = null; efekt.tik(); for (const q of secici.children) q.setAttribute("aria-pressed", q.dataset.k === k); };
    secici.append(b);
  }
  genelD.onclick = () => { genel = !genel; kaydirma = null; genelD.setAttribute("aria-pressed", genel); boyutla(); efekt.tik(); };

  // ---------- Motor ----------
  const surec = (fn) => new Promise((coz) => { const f = (dt) => { const r = fn(dt); if (r === null) yapilar.delete(f); else if (r) { yapilar.delete(f); coz(); } }; yapilar.add(f); });
  const bekle = (s) => { let k = s; return surec((dt) => (k -= dt) <= 0); };
  const poz = (q, p, y) => { q.d = { ...q.d, poz: p, ...(y ? { yuz: y } : {}) }; };
  function dur(q) { q.yol++; q.otur = 0; q.ziplama = false; poz(q, "dur"); }

  function yuru(q, x, kat = q.kat, hiz = 62) {
    const no = ++q.yol;
    q.otur = 0; q.gorunur = true;
    const adimla = (hx) => surec((dt) => {
      if (q.yol !== no) return null; // yeni bir yürüyüş başladı
      const f = hx - q.x, m = Math.min(Math.abs(f), hiz * dt);
      if (Math.abs(f) < .6) { q.x = hx; return true; }
      q.x += Math.sign(f) * m; q.yon = Math.sign(f); q.adim += m * .17;
      poz(q, (q.adim | 0) % 2 ? "yuru0" : "yuru1");
      return false;
    });
    const tirman = () => surec((dt) => {
      if (q.yol !== no) return null; // yeni bir yürüyüş başladı
      const f = ZEMIN[kat] - q.y, m = Math.min(Math.abs(f), hiz * 1.15 * dt);
      q.tirman = true; q.y += Math.sign(f) * m; q.adim += m * .17;
      poz(q, (q.adim | 0) % 2 ? "yuru0" : "yuru1");
      if (Math.abs(ZEMIN[kat] - q.y) > .5) return false;
      q.y = ZEMIN[kat]; q.kat = kat; q.tirman = false;
      return true;
    });
    return (async () => {
      if (q.kat !== kat || q.tirman) { if (!q.tirman) await adimla(MERDIVEN); await tirman(); }
      await adimla(x);
      poz(q, "dur");
    })();
  }
  const otur = (q, yon, yuk = 8) => { poz(q, "otur"); q.yon = yon; q.otur = yuk; };

  const balonSon = { m: 0, v: 0 };
  function de(q, m, s = 2.6) { balon[q.kim].textContent = m; balon[q.kim].hidden = false; balonSon[q.kim] = t + s; durum.textContent = `${AD[q.kim]}: ${m}`; }
  let stkSon = 0;
  function goster(id, yazi = "") {
    const s = stickerBul(id);
    if (!s) return;
    stk.replaceChildren(stickerEl(s), ...(yazi ? [el("p", {}, yazi)] : []));
    stk.classList.toggle("solda", (D.k[odak].x - kx) * olcek > W * .45); // karakterleri kapatmasın
    stk.hidden = false; stk.style.animation = "none"; void stk.offsetWidth; stk.style.animation = "";
    stkSon = t + 3;
    if (yazi) durum.textContent = yazi;
  }
  function sac(x, y, tur, n, renk) {
    for (let i = 0; i < n; i++) D.parca.push({ x: x + rast(-12, 12), y: y + rast(-6, 6), vx: rast(-12, 12), vy: rast(-34, -12), omur: rast(.7, 1.5), tur,
      renk: renk || sec([R.gul, R.kirmizi, R.seker]), b: rast(2, 4) | 0, g: tur === "toz" ? 70 : 0 });
  }
  async function sarilma(sure = 3) {
    const orta = (E.x + V.x) / 2, sol = E.x < V.x ? E : V, sag = sol === E ? V : E;
    sol.x = orta - 8; sag.x = orta + 8; sol.yon = 1; sag.yon = -1;
    poz(E, "saril", "mutlu"); poz(V, "saril", "mutlu");
    efekt.ask(); titre(50);
    let k = 0;
    const bas = t;
    await surec((dt) => { if ((k -= dt) < 0) { k = .22; sac(orta - 3, sol.y - 40, "kalp", 1); } return t - bas > sure; });
    poz(E, "dur"); poz(V, "dur");
    sol.x -= 6; sag.x += 6;
  }
  const normal = () => { for (const q of [E, V]) { poz(q, "dur", "normal"); q.otur = 0; q.ziplama = q.cicek = false; q.gorunur = true; q.d.kulaklik = false; } };

  // ---------- Eylemler ----------
  async function yap(ad, fn) {
    if (D.mesgul || kapandi) return;
    D.mesgul = true; kaydirma = null;
    dur(E); dur(V);
    durum.textContent = ad;
    panelCiz(); efekt.tik();
    try { await fn(); } catch (h) { console.error(h); durum.textContent = ceviri("aksilik"); }
    normal();
    Object.assign(D, { mesgul: false, tv: null, pc: null, yemek: false, kartopu: null, yatak: [] });
    bosZaman = 5; panelCiz();
  }

  async function aynayaGit(q) {
    odak = q.kim;
    de(q, S.uyandi[q.kim]);
    if (q === E) goster("yeni-uyanmis", S.yeniUyandi);
    await bekle(1.7);
    await yuru(q, 278, 0); q.yon = -1; poz(q, "kol", "saskin");
    for (let i = 0; i < 7; i++) { sac(q.x - 2, q.y - 34, "toz", 3, i % 2 ? R.mavi : R.altin); efekt.tik(); poz(q, i % 2 ? "kol" : "dur"); await bekle(.32); }
    q.d = { ...q.d, daginik: false };
    poz(q, "dur", "mutlu"); sac(q.x, q.y - 36, "kalp", 6); efekt.kazan();
    de(q, S.toparlandi[q.kim]);
    await bekle(2.2);
  }
  const uyu = (kisiler) => yap(kisiler.length > 1 ? S.birlikteUyku : ceviri("uyumaya", { ad: AD[kisiler[0].kim] }), async () => {
    const eskiGece = D.gece;
    odak = kisiler[0].kim;
    de(kisiler[0], sec(S.uykum));
    await Promise.all(kisiler.map((q) => yuru(q, q === E ? 78 : 42, 0)));
    for (const q of kisiler) q.gorunur = false;
    D.yatak = kisiler.map((q) => q.kim); D.gece = true;
    if (kisiler.length > 1) goster("beraber-uyku", S.iyiGeceler); else if (kisiler[0] === E) goster("uyku", S.iyiGeceler);
    for (let i = 0; i < 6; i++) { for (const q of kisiler) sac(q === E ? 80 : 46, 92, "z", 1); await bekle(.75); }
    D.gece = kisiler.length > 1 || kisiler[0] === D.k[D.secili] ? false : eskiGece;
    D.yatak = [];
    for (const q of kisiler) { q.gorunur = true; q.d = { ...q.d, poz: "dur", yuz: "normal", daginik: true }; }
    degis({ enerji: 45, tokluk: -12, nese: 5 });
    await bekle(.6);
    for (const q of kisiler) { await aynayaGit(q); if (kisiler.length > 1) await yuru(q, q === E ? 220 : 300, 0); }
  });

  const oyun = (q) => yap(ceviri("oyunaGeciyor", { ad: AD[q.kim] }), async () => {
    const o = q === E ? V : E;
    odak = q.kim;
    de(q, S.birEl);
    const gel = yuru(o, 300, 1);
    await yuru(q, 440, 1); otur(q, 1); q.d = { ...q.d, kulaklik: true };
    D.pc = "oyun";
    await gel;
    const kazandi = await miniOyun(q);
    q.d = { ...q.d, kulaklik: false }; q.otur = 0; D.pc = null;
    degis({ enerji: -12, tokluk: -6, nese: kazandi ? 18 : -4 });
    if (kazandi) {
      efekt.kazan(); poz(q, "kol", "mutlu"); q.ziplama = true; de(q, S.kazandim);
      goster("sampiyon", ceviri("kazandi", { ad: AD[q.kim] }));
      await bekle(1.8); q.ziplama = false;
      q.d.yuz = "mutlu"; o.d.yuz = "mutlu"; o.yon = 1;
      await yuru(q, o.x + 20, 1, 135);
      goster("sarilma", S.kosupSarildi); await sarilma(3.2); degis({ ask: 10 });
      return;
    }
    efekt.kaybet(); poz(q, "dur", "saskin"); de(q, S.kaybettim); await bekle(1.8);
    q.yon = -1; await yuru(o, 418, 1); o.yon = 1; de(o, S.teselli); goster("cikolata", S.teselliNot);
    await bekle(2.4); q.d.yuz = "mutlu"; await sarilma(2.5);
    degis({ ask: 6, nese: 14, tokluk: 6 });
  });

  /** 5 hedefli küçük refleks oyunu. 3 isabet kazandırır. */
  function miniOyun(q) {
    return new Promise((coz) => {
      let tur = 0, isabet = 0, hedef = null, zaman, bekler = false;
      const alan = el("div.mini-alan"), skor = el("p", { "aria-live": "polite" }, ceviri("miniAnlat"));
      const basla = el("button.dugme", {}, ceviri("basla")), sans = el("button.dugme.mavi", {}, ceviri("sansaBirak"));
      const kutu = el("div.mini", { role: "group", "aria-label": ceviri("miniOyun") }, el("h3", {}, ceviri("oynuyor", { ad: AD[q.kim] })), skor, alan, el("div.satir", {}, basla, sans));
      const bitir = (k) => { clearTimeout(zaman); kutu.remove(); if (!kapandi) coz(k); };
      sans.onclick = () => bitir(Math.random() < .5);
      const sonraki = () => {
        hedef?.remove(); hedef = null;
        if (kapandi) return;
        if (tur === 5) { skor.textContent = ceviri(isabet >= 3 ? "elBizim" : "elGitti"); zaman = setTimeout(() => bitir(isabet >= 3), 900); return; }
        bekler = true;
        zaman = setTimeout(() => {
          tur++; bekler = false;
          hedef = el("button.canavar", { "aria-label": ceviri("hedefiVur") }, kopya(hedefCanavar(), "", 3));
          hedef.style.left = `${rast(3, 97)}%`; hedef.style.top = `${rast(3, 97)}%`;
          hedef.style.translate = `-${parseFloat(hedef.style.left)}% -${parseFloat(hedef.style.top)}%`;
          const vur = () => {
            if (!hedef || bekler) return;
            clearTimeout(zaman); isabet++; efekt.pop(); titre(20); skor.textContent = ceviri("miniDurum", { a: isabet, b: 5 - tur }); sonraki();
          };
          hedef.addEventListener("pointerdown", vur);
          hedef.addEventListener("click", (e) => { if (e.detail === 0) vur(); });
          alan.append(hedef);
          zaman = setTimeout(() => { efekt.hata(); skor.textContent = `${ceviri("kacti")} ${ceviri("miniDurum", { a: isabet, b: 5 - tur })}`; sonraki(); }, 1150 - tur * 60);
        }, rast(450, 1200));
      };
      basla.onclick = () => { basla.parentNode.remove(); skor.textContent = ceviri("hazirOl"); sonraki(); };
      kok.append(kutu); basla.focus({ preventScroll: true });
    });
  }

  const kurabiye = () => yap(S.kurabiye.ad, async () => {
    odak = "m"; de(E, S.kurabiye.m);
    await Promise.all([yuru(V, 246, 1), yuru(E, 224, 1)]);
    V.yon = -1; E.yon = 1;
    for (let i = 0; i < 6; i++) { sac(236, 194, "toz", 4, i % 2 ? "#ffffff" : "#e8c99b"); efekt.tik(); poz(i % 2 ? E : V, "kol", "mutlu"); poz(i % 2 ? V : E, "dur", "mutlu"); await bekle(.5); }
    de(V, S.kurabiye.v); await bekle(1.4);
    await Promise.all([yuru(V, 270, 1), yuru(E, 322, 1)]);
    otur(V, 1, 5); otur(E, -1, 5); D.yemek = true; goster("zencefil", S.kurabiye.not);
    for (let i = 0; i < 5; i++) { sac(295, 198, "toz", 2, "#b9733c"); efekt.pop(); E.d.yuz = V.d.yuz = i % 2 ? "normal" : "mutlu"; await bekle(.7); }
    await bekle(1); degis({ tokluk: 40, ask: 4, nese: 8 });
  });
  const film = () => yap(S.film.ad, async () => {
    odak = "m"; D.gece = true; de(V, S.film.v);
    await Promise.all([yuru(V, 40, 1), yuru(E, 68, 1)]);
    otur(V, 1, 10); otur(E, 1, 10); D.tv = "film"; goster("kakao", S.film.not); await bekle(4.5);
    E.d.yuz = "uyku"; sac(70, 180, "z", 2); de(V, S.film.v2); await bekle(3.6);
    degis({ ask: 8, nese: 12, enerji: 6, tokluk: 5 });
  });
  const dans = () => yap(S.dans.ad, async () => {
    odak = "m"; de(E, S.dans.m);
    await Promise.all([yuru(V, 108, 1), yuru(E, 140, 1)]);
    D.tv = "muzik"; goster("dans"); E.ziplama = V.ziplama = true;
    for (let i = 0; i < 11; i++) { for (const q of [E, V]) { q.yon = (i + (q === E)) % 2 ? 1 : -1; poz(q, i % 2 ? "kol" : "dur", "mutlu"); } sac(124, 182, "nota", 2, sec([R.peri, R.erik, R.gul])); await bekle(.5); }
    E.ziplama = V.ziplama = false; await sarilma(2); degis({ nese: 22, ask: 7, enerji: -14, tokluk: -8 });
  });
  const yastik = () => yap(S.yastik.ad, async () => {
    odak = "m"; de(E, S.yastik.m);
    await Promise.all([yuru(V, 106, 0), yuru(E, 136, 0)]); V.yon = 1; E.yon = -1;
    for (let i = 0; i < 9; i++) { poz(E, i % 2 ? "at" : "dur", "mutlu"); poz(V, i % 2 ? "kol" : "dur", "saskin"); if (i % 2) { sac(V.x, V.y - 36, "toz", 8, "#fff"); efekt.pop(); } await bekle(.42); }
    de(V, S.yastik.v); goster("sampiyon", ceviri("kazandi", { ad: AD.m })); await bekle(1.6);
    await sarilma(2); degis({ nese: 20, ask: 6, enerji: -16 });
  });
  const yildiz = () => yap(S.yildiz.ad, async () => {
    odak = "m"; D.gece = true; de(E, S.yildiz.m);
    await Promise.all([yuru(V, 424, 0), yuru(E, 446, 0)]); otur(V, 1, 5); otur(E, 1, 5); await bekle(1);
    let x = 380, k = 0; efekt.ask();
    await surec((dt) => { x += dt * 120; if ((k -= dt) < 0) { k = .03; D.parca.push({ x, y: 8 + (x - 380) * .16, vx: 0, vy: 0, omur: .55, tur: "toz", renk: "#fff", b: 2, g: 0 }); } return x > 540; });
    de(V, S.yildiz.v); await bekle(2.4); E.d.yuz = "mutlu"; goster("yildiz", S.yildiz.not);
    E.otur = V.otur = 0; await sarilma(3); degis({ ask: 14, nese: 10 });
  });
  const kartopu = () => yap(S.kartopu.ad, async () => {
    odak = "m"; de(E, S.kartopu.m);
    await Promise.all([yuru(V, 392, 0), yuru(E, 470, 0)]); V.yon = 1; E.yon = -1;
    for (let i = 0; i < 6; i++) {
      const [a, h] = i % 2 ? [V, E] : [E, V], x0 = a.x + a.yon * 12, y0 = a.y - 26, x1 = h.x - h.yon * 2, y1 = h.y - 30; let f = 0;
      odak = h.kim; poz(a, "at", "mutlu"); poz(h, "dur", "normal"); efekt.tik();
      await surec((dt) => { f = Math.min(1, f + dt * 1.9); D.kartopu = { x: ara(x0, x1, f), y: ara(y0, y1, f) - Math.sin(f * Math.PI) * 20 }; return f >= 1; });
      D.kartopu = null; sac(x1, y1, "toz", 14, "#ffffff"); efekt.pop(); titre(25); poz(h, "kol", "saskin"); poz(a, "dur", "mutlu"); await bekle(.35);
    }
    goster("kartopu", S.kartopu.not); de(V, S.kartopu.v); await bekle(2);
    await yuru(V, E.x - 20, 0); await sarilma(2.4); degis({ nese: 24, ask: 7, enerji: -15, tokluk: -8 });
  });
  const hediye = () => yap(S.hediye.ad, async () => {
    odak = "m"; de(V, S.hediye.v);
    await Promise.all([yuru(E, 482, 0), yuru(V, 446, 0)]); V.yon = 1; E.yon = 1;
    for (let i = 0; i < 6; i++) { poz(E, i % 2 ? "at" : "dur", "mutlu"); sac(502, 112, "toz", 3, i % 2 ? R.altin : R.gul); efekt.tik(); await bekle(.35); }
    efekt.kazan(); titre([40, 40, 90]); poz(E, "kol", "mutlu"); sac(502, 104, "kalp", 10); goster("hediye", sec(S.hediye.icler)); await bekle(3);
    de(E, S.hediye.m); E.yon = -1; await sarilma(2.4); degis({ ask: 12, nese: 16 });
  });

  function panelCiz() {
    const s = () => D.k[D.secili];
    const liste = [["uyu", () => uyu([s()])], ["birlikteUyu", () => uyu([E, V])], ["oyun", () => oyun(s())], ["hediye", hediye], ["kartopu", kartopu, 1],
      ["kurabiye", kurabiye, 1], ["film", film, 1], ["dans", dans, 1], ["yastik", yastik, 1], ["yildiz", yildiz, 1]].filter(([ad]) => !ayar.gizliEylemler?.includes(ad));
    dugmeler.replaceChildren(...liste.map(([ad, fn, mavi]) => {
      const b = el(mavi ? "button.dugme.mavi" : "button.dugme", { disabled: D.mesgul }, S.eylem[ad]);
      b.onclick = fn;
      return b;
    }));
    for (const b of secici.children) b.disabled = D.mesgul;
  }
  panelCiz();

  // ---------- Kamera ve dokunma ----------
  let W = 1, H = 1, olcek = 1, kx = 0, ky = 0;
  function boyutla() {
    const r = { width: sahne.clientWidth, height: sahne.clientHeight }, d = Math.min(devicePixelRatio || 1, 2);
    if (!r.width || !r.height) return;
    W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = false;
    const sigdir = Math.min(W / DW, H / DH);
    olcek = genel || W > 760 ? sigdir : Math.max(sigdir, Math.min(1.9, H / 128));
    genelD.hidden = W > 760;
    yerine(true);
  }
  function yerine(aninda) {
    const gw = W / olcek, gh = H / olcek, q = D.k[odak];
    const hx = gw >= DW ? (DW - gw) / 2 : kelepce(kaydirma ? kaydirma.x : q.x - gw / 2, 0, DW - gw);
    const hy = gh >= DH ? (DH - gh) / 2 : kelepce(kaydirma ? kaydirma.y : q.y - gh * .68, 0, DH - gh);
    const f = aninda || kaydirma ? 1 : .12;
    kx += (hx - kx) * f; ky += (hy - ky) * f;
  }
  let dokun = null;
  cv.addEventListener("pointerdown", (e) => { dokun = { x: e.clientX, y: e.clientY, kx, ky, oynadi: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => {
    if (!dokun) return;
    const dx = e.clientX - dokun.x, dy = e.clientY - dokun.y;
    if (Math.hypot(dx, dy) > 7) dokun.oynadi = true;
    if (dokun.oynadi) kaydirma = { x: dokun.kx - dx / olcek, y: dokun.ky - dy / olcek };
  });
  cv.addEventListener("pointercancel", () => { dokun = null; });
  cv.addEventListener("pointerup", (e) => {
    const d = dokun; dokun = null;
    if (!d || d.oynadi || D.mesgul) return;
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / olcek + kx, y = (e.clientY - r.top) / olcek + ky;
    for (const k of ["m", "v"]) if (Math.abs(D.k[k].x - x) < 14 && y < D.k[k].y && y > D.k[k].y - 44) {
      secici.querySelector(`[data-k=${k}]`).click(); D.k[k].d.yuz = "mutlu"; de(D.k[k], sec(S.efendim)); sac(D.k[k].x, D.k[k].y - 42, "kalp", 3); return;
    }
    if (y < 26 || y > 240) return;
    kaydirma = null; odak = D.secili; bosZaman = 7;
    D.k[D.secili].d.yuz = "normal";
    yuru(D.k[D.secili], kelepce(x, 18, 536), y < 132 ? 0 : 1);
    efekt.tik();
  });

  // ---------- Döngü ----------
  let cizim = 0;
  function kare(z) {
    if (kapandi) return;
    raf = requestAnimationFrame(kare);
    const dt = Math.min(.06, (z - son) / 1000); son = z;
    if (!sahne.offsetParent) return;
    t += dt;
    for (const f of [...yapilar]) f(dt);
    for (const p of D.parca) { p.omur -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    D.parca = D.parca.filter((p) => p.omur > 0);
    if (!D.mesgul && (bosZaman -= dt) < 0) {
      bosZaman = rast(4, 8);
      const q = sec([E, V]);
      q.d.yuz = "normal";
      if (!azHareket && !q.tirman) yuru(q, rast(24, 530), Math.random() < .25 ? 1 - q.kat : q.kat, 38);
      if (olcu.enerji < 15) durum.textContent = ceviri("enerjiAz");
      else if (olcu.tokluk < 15) durum.textContent = ceviri("tokAz");
    }
    if (z - cizim < 30) return;
    cizim = z;
    evCiz(dunya.g, D, t);
    yerine();
    (D.gece ? ["#0f1c33", "#172b4f", "#2d4776"] : ["#93cdf6", "#bfe3ff", "#efe2d9"]).forEach((r, i) => {
      g.fillStyle = r; const y = i ? (i * 84 - ky) * olcek : 0; g.fillRect(0, y, W, H - y);
    });
    const zemin = (DH - 12 - ky) * olcek;
    if (zemin < H) { g.fillStyle = D.gece ? "#6d8bb5" : "#f1f7fd"; g.fillRect(0, zemin, W, H - zemin); }
    if (D.gece) { g.fillStyle = "rgb(27 7 56 / .17)"; g.fillRect(0, 0, W, H); }
    g.drawImage(dunya.c, -kx * olcek, -ky * olcek, DW * olcek, DH * olcek);
    for (const k of ["m", "v"]) {
      const b = balon[k], q = D.k[k];
      if (b.hidden) continue;
      if (t > balonSon[k]) { b.hidden = true; continue; }
      const gx = (q.x - kx) * olcek, gy = (q.y - 48 - (q.otur || 0) - ky) * olcek, yari = b.offsetWidth / 2 + 5;
      // Yakın dururlarken balonlar üst üste binmesin.
      const diger = balon[k === "m" ? "v" : "m"], cakis = k === "v" && !diger.hidden && Math.abs(E.x - V.x) * olcek < 190 && E.kat === V.kat;
      b.style.left = `${kelepce(gx, yari, Math.max(yari, W - yari))}px`;
      b.style.top = `${kelepce(gy - (cakis ? diger.offsetHeight + 5 : 0), b.offsetHeight + 4, H)}px`;
    }
    if (!stk.hidden && t > stkSon) stk.hidden = true;
    const q = D.k[odak], o = ODALAR.find((r) => r.kat === q.kat && q.x >= r.x - 4 && q.x <= r.x + r.w + 4);
    const ad = q.tirman || !o ? ceviri("oda_merdiven") : ceviri(`oda_${o.ad}`);
    if (oda.textContent !== ad) oda.textContent = ad;
  }
  const goz = new ResizeObserver(boyutla); goz.observe(sahne);
  boyutla(); raf = requestAnimationFrame(kare);
  return () => { kapandi = true; cancelAnimationFrame(raf); goz.disconnect(); yapilar.clear(); };
}
