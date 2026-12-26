// Kar küresi: sallayınca kar yağar, durulunca bir yeni yıl dileği çıkar.
import { t, Y } from "./dil.js";
import { agacCiz, azHareket, karakter, kalp, R, rast, tuval } from "./piksel.js";
import { efekt, titre } from "./ses.js";
import { el, kayit } from "./yardim.js";

export function kure(govde) {
  const { c: cv, g } = tuval(140, 150), k = g.k;
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", t("kure"));
  const yazi = el("p", { "aria-live": "polite" }, t("kureSalla")), d = el("button.dugme.buyuk", {}, t("salla"));
  govde.append(el("div.kure", {}, cv, yazi, d));
  const kar = Array.from({ length: 130 }, () => ({ x: rast(20, 120), y: rast(96, 112), vx: 0, vy: 0, b: Math.random() < .3 ? 2 : 1 }));
  let raf, son = 0, enerji = 0, bekliyor = false, sars = 0, tut = null, yol = 0;
  const salla = (g2 = 1) => { enerji = Math.min(1.4, enerji + g2); sars = .5; if (!bekliyor) { bekliyor = true; yazi.textContent = t("kureBekle"); } };
  d.onclick = () => { salla(); efekt.pop(); titre([30, 30, 30]); };
  cv.addEventListener("pointerdown", (e) => { tut = [e.clientX, e.clientY]; yol = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => {
    if (!tut) return;
    const m = Math.hypot(e.clientX - tut[0], e.clientY - tut[1]); yol += m; tut = [e.clientX, e.clientY];
    if (yol > 90) { yol = 0; salla(.35); efekt.tik(); }
  });
  for (const o of ["pointerup", "pointercancel"]) cv.addEventListener(o, () => { tut = null; });
  const icinde = (x, y) => Math.hypot(x - 70, y - 64) < 55;
  const kare = (z) => {
    raf = requestAnimationFrame(kare);
    if (z - son < 30) return;
    const dt = Math.min(.05, (z - son) / 1000), s = z / 1000; son = z;
    enerji = Math.max(0, enerji - dt * .42); sars = Math.max(0, sars - dt);
    if (bekliyor && enerji < .12) {
      bekliyor = false;
      const n = (kayit.oku("dilek", -1) + 1) % Y.dilekler.length; kayit.yaz("dilek", n);
      yazi.textContent = Y.dilekler[n]; efekt.ask();
    }
    g.clearRect(0, 0, 140, 150);
    g.save(); if (!azHareket) g.translate(Math.round(Math.sin(s * 42) * sars * 9), 0);
    for (let j = -58; j <= 58; j++) { const w = Math.round(Math.sqrt(58 * 58 - j * j)); k(R.mor, 70 - w - 1, 64 + j, w * 2 + 2, 1); }
    g.save(); g.beginPath(); g.arc(70, 64, 57, 0, 7); g.clip();
    k("#17355f", 0, 0, 140, 60); k("#25507f", 0, 45, 140, 30); k("#6d8bb5", 0, 72, 140, 20);
    for (let i = 0; i < 22; i++) k("#fdf0dc", 18 + (i * 37) % 104, 10 + (i * 17) % 50);
    k("#e6f1fb", 0, 98, 140, 40); k("#ffffff", 0, 101, 140, 40);
    agacCiz(g, 14, 20, s, { sus: [{ ad: "kirmizi", x: 26, y: 32 }, { ad: "altin", x: 38, y: 40 }, { ad: "mavi", x: 22, y: 60 }, { ad: "kalp", x: 42, y: 64 }] });
    g.drawImage(karakter("v", { poz: "saril", yuz: "mutlu" }), 68, 66); g.drawImage(karakter("m", { poz: "saril", yuz: "mutlu", yon: -1 }), 84, 66); g.drawImage(kalp(), 87, 56);
    for (const q of kar) {
      if (!azHareket) {
        q.vx += rast(-1, 1) * enerji * 900 * dt; q.vy += rast(-1.15, .85) * enerji * 900 * dt + 30 * dt;
        q.vx *= .94; q.vy = Math.min(q.vy * .95, 26); const nx = q.x + q.vx * dt, ny = q.y + q.vy * dt;
        if (icinde(nx, ny) && ny < 113) { q.x = nx; q.y = ny; } else { q.vx *= -.4; q.vy *= -.2; }
      }
      k("#ffffff", Math.round(q.x), Math.round(q.y), q.b, q.b);
    }
    g.globalAlpha = .35; k("#ffffff", 21, 46, 3, 16); k("#ffffff", 23, 40, 3, 7); k("#ffffff", 26, 35, 3, 5); g.globalAlpha = 1;
    g.restore();
    k(R.mor, 28, 116, 84, 30); k("#8a5a3a", 30, 118, 80, 26); k("#b07a50", 30, 118, 80, 5); k("#6d4229", 30, 139, 80, 5); k(R.altin, 52, 126, 36, 9); k("#c98a1f", 52, 133, 36, 2); g.drawImage(kalp(), 66, 127);
    g.restore();
  };
  raf = requestAnimationFrame(kare);
  return () => cancelAnimationFrame(raf);
}
