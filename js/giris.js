// Hediye kutusu, çikolata patlaması ve kaydırılan hikâye.
import { ayar, t as ceviri, Y } from "./dil.js";
import { R, Sahne, azHareket, ara, kelepce, kCiz, kalp, kopya, kutuParca, cicek, cikolataCiz, rast } from "./piksel.js";
import { efekt, muzik, titre } from "./ses.js";
import { bekle, sayaclar } from "./yardim.js";

const $ = (id) => document.getElementById(id);

export function kutuBaslat(bitince) {
  const kok = $("kutu"), cv = $("kutu-tuval"), g = cv.getContext("2d"), tut = $("tut");
  // Kendi resmini koyduysan o, koymadıysan çizilen çikolata saçılır.
  let cik = cikolataCiz();
  if (ayar.cikolataResmi) { const im = new Image(); im.onload = () => { cik = im; }; im.src = ayar.cikolataResmi; }
  const cikolataKoy = (en) => { const o = Math.min(en / cik.width, en / cik.height); g.drawImage(cik, -cik.width * o / 2, -cik.height * o / 2, cik.width * o, cik.height * o); };
  const kalpler = Array.from({ length: 9 }, () => kopya(kalp(), "", 3));
  $("kalpler").append(...kalpler);

  let W, H, olcek, p = 0, basili = false, tus = false, acildi = 0, onceki = 0, atis = 0, biriken = 0, bitti = false, birakti = false;
  const parca = [];
  const icerdekiler = [[-19, -15, -.5], [15, -18, .35], [-2, -5, .05], [-16, 9, .4], [17, 6, -.45], [2, 21, -.1], [0, -22, .7]];

  const boyutla = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = false;
    olcek = Math.min(W / 165, H / 235, 4.6);
  };
  boyutla(); addEventListener("resize", boyutla);

  function firlat(guc) {
    const a = rast(0, Math.PI * 2), h = rast(.15, 1) * guc;
    parca.push({ x: rast(-28, 28), y: rast(-22, 18), z: 1, vx: Math.cos(a) * 85 * h, vy: Math.sin(a) * 65 * h - 72 * guc,
      vz: -rast(.15, .75) * guc, r: rast(0, 6.3), vr: rast(-5, 5), b: rast(.36, .56), tur: Math.random() < .74 ? 0 : Math.random() < .5 ? 1 : 2, c: (Math.random() * 4) | 0 });
  }
  function ac() {
    if (acildi) return;
    acildi = performance.now(); p = 1; basili = false;
    for (let i = 0; i < (azHareket ? 14 : 95); i++) firlat(rast(.7, 1.9));
    efekt.patla(); titre([40, 40, 160]); muzik.baslat();
    kok.classList.add("bitti");
    setTimeout(bitince, azHareket ? 300 : 1100);
    setTimeout(() => { kok.style.opacity = 0; }, azHareket ? 600 : 3000);
    setTimeout(() => { bitti = true; kok.hidden = true; removeEventListener("resize", boyutla); }, azHareket ? 1300 : 4100);
  }
  const basla = () => { if (acildi) return; basili = true; efekt.tik(); $("tut-yazi").textContent = ceviri("sakinBirakma"); if (azHareket) ac(); };
  const birak = () => { if (!basili) return; basili = false; birakti = true; $("tut-yazi").textContent = ceviri("birazDaha"); };
  tut.addEventListener("pointerdown", (e) => { if (e.button) return; try { tut.setPointerCapture(e.pointerId); } catch { /* yapay olay */ } basla(); });
  tut.addEventListener("pointerup", birak); tut.addEventListener("pointercancel", birak); tut.addEventListener("lostpointercapture", birak);
  tut.addEventListener("contextmenu", (e) => e.preventDefault());
  tut.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); tus = true; basla(); } });
  tut.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); birak(); setTimeout(() => { tus = false; }); } });
  tut.addEventListener("blur", birak);
  tut.addEventListener("click", (e) => { if (e.detail === 0 && !tus && !birakti) ac(); }); // ekran okuyucu

  function kare(t) {
    if (bitti) return;
    const dt = Math.min(.05, (t - onceki) / 1000 || 0); onceki = t;
    if (!acildi) p = kelepce(p + (basili ? dt / 3.8 : -dt / 2.6));
    kalpler.forEach((k, i) => k.classList.toggle("dolu", p * 9 > i + .2));
    if (basili) {
      atis -= dt;
      if (atis <= 0) { atis = ara(.95, .34, p); efekt.kalp(.5 + p * .5); titre(22 + p * 40); }
      if (p > .3) {
        biriken += dt * (p - .25) * 34;
        while (biriken > 1) { biriken--; firlat(.45 + p * .65); }
      }
      if (p >= 1) ac();
    }
    const sonra = acildi ? (t - acildi) / 1000 : 0, yum = p * p * (3 - 2 * p);
    const nabiz = azHareket ? 0 : Math.max(0, Math.sin(t / (basili ? 110 : 420))) * (basili ? .035 : .018);
    const zum = olcek * (1 + yum * 1.15 + nabiz + sonra * sonra * 5), sars = azHareket || acildi ? 0 : p * p * 7;
    const cx = W / 2 + rast(-sars, sars), cy = H * .43 + yum * H * .05 + rast(-sars, sars);
    g.clearRect(0, 0, W, H);

    g.save();
    g.globalAlpha = kelepce(1 - sonra * 1.5);
    g.translate(cx, cy); g.scale(zum, zum);
    const alt = kutuParca("alt"), ust = kutuParca("ust"), acik = kelepce((p - .22) / .6);
    g.fillStyle = "rgb(4 12 28 / .42)";
    g.fillRect(-35, 57, 70, 4); g.fillRect(-26, 61, 52, 3);
    g.drawImage(alt, -57, -60);
    if (acik > 0) for (const [i, [x, y, r]] of icerdekiler.entries()) {
      if (p > .55 + i * .06) continue;
      g.save(); g.translate(x, y - acik * 2 + Math.sin(t / 60 + i * 2) * acik * 1.4); g.rotate(r); cikolataKoy(20); g.restore();
    }
    g.save();
    g.translate(0, -acik * acik * 95 - (p < .22 ? Math.abs(Math.sin(t / 55)) * p * 12 : 0)); g.rotate(-acik * .42);
    if (acik > .75) g.globalAlpha *= 1 - (acik - .75) * 4;
    g.drawImage(ust, -57, -66);
    g.restore(); g.restore();

    for (let i = parca.length - 1; i >= 0; i--) {
      const q = parca[i];
      q.vy += 78 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt;
      q.z += q.vz * dt * (basili || acildi ? 1 : .3);
      const s = olcek * (1 + yum * .5) / Math.max(q.z, .1), x = W / 2 + q.x * s, y = H * .45 + q.y * s;
      if (q.z < .11 || y > H + 280) { parca.splice(i, 1); continue; }
      g.save();
      g.globalAlpha = kelepce((q.z - .1) * 7);
      g.translate(x, y); g.rotate(q.r); g.scale(s * q.b, s * q.b);
      if (q.tur === 0) { cikolataKoy(66); }
      else { const m = q.tur === 1 ? cicek(q.c) : kalp(); g.scale(2.6, 2.6); g.drawImage(m, -m.width / 2, -m.height / 2); }
      g.restore();
    }
    if (acildi && sonra < .4 && !azHareket) { g.fillStyle = `rgb(255 246 230 / ${.65 * (1 - sonra / .4)})`; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(kare);
  }
  requestAnimationFrame(kare);
}

export function hikayeBaslat(sahne) {
  const hikaye = $("hikaye"), G = Y.giris;
  hikaye.hidden = false;
  document.body.classList.remove("kapali");
  scrollTo(0, 0);
  sayaclar();

  $("soz-okuyucu").textContent = `${G.sabit} ${[...G.kelimeler, G.son].join(", ")}.`;
  const kartlar = $("kartlar");
  if (!kartlar.childElementCount) {
    Y.kartlar.forEach((k, i) => {
      const e = document.createElement("article"); e.className = "kart";
      const h = document.createElement("h2"), y = document.createElement("p");
      h.textContent = k.baslik; y.textContent = k.yazi;
      e.append(kopya(cicek(i), "", 7), h, y);
      kartlar.append(e);
    });
    yanaSurukle(kartlar);
  }

  // Kaydırma → şafak. Son bölümde karakterler birbirine yürür.
  let hedef = 0, iz = [], oncekiX = null, adim = 0, yagmur = false, calisiyor = true, sarildi = false;
  const kaydi = () => {
    const b = document.documentElement.scrollHeight - innerHeight;
    hedef = b > 0 ? kelepce(scrollY / b) : 0;
  };
  addEventListener("scroll", kaydi, { passive: true });
  addEventListener("resize", kaydi);

  sahne.cizen = (g, W, H, t) => {
    sahne.p += (hedef - sahne.p) * (azHareket ? 1 : .09);
    if (yagmur && !azHareket) {
      if (iz.length < W / 7 && Math.random() < .35) iz.push([rast(0, W), -8, rast(.25, .7), rast(0, 6), Math.random() < .6 ? (Math.random() * 4) | 0 : -1]);
      iz = iz.filter((q) => q[1] < H);
      for (const q of iz) {
        q[1] += q[2];
        const x = Math.round(q[0] + Math.sin(t + q[3]) * 7), y = Math.round(q[1]);
        g.globalAlpha = kelepce(1.1 - sahne.p * 1.6);
        if (q[4] >= 0) g.drawImage(cicek(q[4]), x, y);
        else { g.fillStyle = "#ffc15e"; g.fillRect(x, y, 4, 2); g.fillRect(x + 1, y - 1, 2, 4); g.fillStyle = "#e08a4c"; g.fillRect(x + 1, y, 2, 1); }
      }
      g.globalAlpha = 1;
    }
    const q = kelepce((sahne.p - .58) / .36);
    if (q > 0) {
      const u = q * q * (3 - 2 * q), d = ara(W / 2 + 22, 8, u), y = H - 13;
      const yuruyor = oncekiX !== null && Math.abs(d - oncekiX) > .08;
      if (yuruyor) adim += Math.abs(d - oncekiX) * .16;
      oncekiX = d;
      const sarilma = q > .985;
      const poz = sarilma ? "saril" : yuruyor ? (adim | 0) % 2 ? "yuru0" : "yuru1" : "dur";
      kCiz(g, "v", W / 2 - d, y, { poz, yuz: q > .6 ? "mutlu" : "normal" }, t);
      kCiz(g, "m", W / 2 + d, y, { poz, yuz: q > .6 ? "mutlu" : "normal", yon: -1 }, t);
      if (sarilma) {
        if (!sarildi) { sarildi = true; efekt.ask(); }
        for (let i = 0; i < 6; i++) {
          const f = (t * .42 + i / 6) % 1;
          g.globalAlpha = 1 - f;
          g.drawImage(kalp(i % 2 ? R.gul : R.kirmizi), Math.round(W / 2 - 4 + Math.sin(i * 2.4 + f * 3) * 22), Math.round(y - 42 - f * 34));
        }
        g.globalAlpha = 1;
      } else sarildi = false;
    }
  };

  (async () => {
    const yaz = async (el, m, hiz = 62) => {
      if (azHareket) { el.textContent = m; return; }
      for (let i = 1; i <= m.length && calisiyor; i++) { el.textContent = m.slice(0, i); await bekle(hiz); }
    };
    const sil = async (el) => {
      for (let i = el.textContent.length - 1; i >= 0 && calisiyor; i--) { el.textContent = el.textContent.slice(0, i); await bekle(27); }
    };
    for (const id of ["soz-ust", "soz-alt", "soz-sabit", "kelime"]) $(id).textContent = "";
    $("soz-son").classList.remove("tamam");
    await bekle(azHareket ? 0 : 700);
    await yaz($("soz-ust"), G.ust, 92); await bekle(450);
    await yaz($("soz-alt"), G.alt, 52); await bekle(450);
    await yaz($("soz-sabit"), G.sabit, 80);
    setTimeout(() => $("kaydir").classList.add("gorun"), 3500);
    if (!azHareket) for (const [i, k] of G.kelimeler.entries()) {
      if (!calisiyor) return;
      await yaz($("kelime"), k, 70); await bekle(i === 0 ? 1500 : 900); await sil($("kelime")); await bekle(120);
    }
    await yaz($("kelime"), G.son, 115);
    if (!calisiyor) return;
    $("soz-son").classList.add("tamam"); yagmur = true;
    if (scrollY < innerHeight) efekt.ask();
  })();

  return () => {
    calisiyor = false; hikaye.hidden = true; sahne.cizen = null;
    removeEventListener("scroll", kaydi); removeEventListener("resize", kaydi);
    $("kaydir").classList.remove("gorun");
  };
}

/** Fareyle de parmak gibi yana kaydırma. */
export function yanaSurukle(el) {
  let bas = null, sol = 0, oynadi = false;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && !e.button) { bas = e.clientX; sol = el.scrollLeft; oynadi = false; } });
  addEventListener("pointermove", (e) => {
    if (bas === null || !el.isConnected) return;
    if (Math.abs(e.clientX - bas) > 5) { oynadi = true; el.classList.add("surukle"); }
    if (oynadi) el.scrollLeft = sol - (e.clientX - bas);
  });
  addEventListener("pointerup", () => { bas = null; el.classList.remove("surukle"); });
  el.addEventListener("click", (e) => { if (oynadi) { e.stopPropagation(); e.preventDefault(); oynadi = false; } }, true);
  el.addEventListener("dragstart", (e) => e.preventDefault());
}
