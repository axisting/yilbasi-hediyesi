// Müzik ve küçük oyun sesleri.
import { ayar, cevir, t } from "./dil.js";
const ses = new Audio(ayar.muzik.dosya);
ses.loop = true; ses.preload = "metadata"; ses.volume = 0.65;
let ctx, istek = false, secti = false, videoIcin = false;
const dugme = document.getElementById("muzik");

function goster() {
  const c = !ses.paused;
  dugme.setAttribute("aria-pressed", c);
  dugme.setAttribute("aria-label", t(c ? "muzikDurdur" : "muzikCal", { ad: cevir(ayar.muzik.ad) }));
}
ses.addEventListener("play", goster);
ses.addEventListener("pause", goster);

async function cal() {
  istek = true;
  try { await ses.play(); } catch { /* tarayıcı izin verince aşağıdaki dinleyici tekrar dener */ }
}
// Mobil tarayıcılar sesi ancak parmak kalkınca açar; o anda yeniden dener.
for (const o of ["pointerup", "touchend", "click", "keyup"]) {
  addEventListener(o, () => {
    ctx?.state === "suspended" && ctx.resume();
    if (istek && ses.paused && !videoIcin) cal();
  }, { passive: true });
}
dugme.addEventListener("click", (e) => {
  e.stopPropagation();
  secti = true;
  videoIcin = false;
  if (ses.paused) cal();
  else { istek = false; ses.pause(); }
});

export const muzik = {
  /** Kutu açılınca başlatır; kullanıcı daha önce kendisi durdurduysa karışmaz. */
  baslat() { if (!secti) cal(); },
  videoBasladi() { if (!ses.paused) { videoIcin = true; ses.pause(); } },
  videoBitti() { if (videoIcin) { videoIcin = false; cal(); } },
};

// Tarayıcı sese izin vermeden efekt sıraya alınmaz; yoksa izin gelince hepsi aynı anda çalar.
const izinVar = () => navigator.userActivation?.hasBeenActive !== false;
function sesHazir() {
  if (!izinVar()) return false;
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "running") return true;
  ctx.resume().catch(() => {});
  return false;
}

function nota(f, sure, { tur = "square", v = 0.05, bas = 0, son = f } = {}) {
  try {
    if (!sesHazir()) return;
    const t = ctx.currentTime + bas, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tur;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, son), t + sure);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + sure);
  } catch { /* ses desteklenmiyorsa site sessiz devam eder */ }
}
const dizi = (n, ara, ayar) => n.forEach((f, i) => nota(f, ara * 1.6, { ...ayar, bas: i * ara }));
export const efekt = {
  tik: () => nota(620, 0.05, { v: 0.03 }),
  ac: () => dizi([523, 784], 0.06, { v: 0.035 }),
  kapat: () => dizi([659, 392], 0.06, { v: 0.03 }),
  pop: () => nota(500, 0.11, { v: 0.05, son: 1150 }),
  hata: () => nota(190, 0.26, { v: 0.05, son: 85, tur: "sawtooth" }),
  kazan: () => dizi([523, 659, 784, 1047, 784, 1047], 0.09),
  kaybet: () => dizi([392, 349, 311, 233], 0.15),
  kalp: (g = 1) => { nota(72, 0.13, { tur: "sine", v: 0.26 * g, son: 42 }); nota(60, 0.15, { tur: "sine", v: 0.2 * g, son: 36, bas: 0.16 }); },
  patla: () => { nota(120, 0.6, { tur: "triangle", v: 0.2, son: 30 }); dizi([523, 659, 784, 1047, 1319, 1568], 0.07, { v: 0.045 }); },
  ask: () => dizi([784, 988, 1175], 0.1, { tur: "triangle", v: 0.08 }),
  kir: () => { nota(1900, 0.12, { v: 0.05, son: 500 }); nota(1400, 0.22, { v: 0.04, son: 170, bas: 0.05, tur: "sawtooth" }); },
};
export const titre = (d) => { try { if (izinVar()) navigator.vibrate?.(d); } catch { /* destek yok */ } };
