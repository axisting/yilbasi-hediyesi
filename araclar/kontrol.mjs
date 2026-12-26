// Ayarları denetler. Kullanım: node araclar/kontrol.mjs
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
const kok = fileURLToPath(new URL("..", import.meta.url)), hata = [], uyari = [];
const ayar = (await import(`${kok}ayarlar.js`)).default;
const sec = (ad, v, liste) => { if (!liste.includes(v)) hata.push(`${ad}: "${v}" geçersiz. Seçenekler: ${liste.join(", ")}`); };
sec("cicek", ayar.cicek, ["gul", "lale", "papatya", "kiraz", "menekse", "orkide"]);
sec("cikolata", ayar.cikolata, ["kalp", "bitter", "beyaz", "matcha", "cilek"]);
for (const [k, q] of Object.entries(ayar.kisiler)) {
  if (!q.ad?.trim()) hata.push(`kisiler.${k}.ad boş`);
  const [a, g] = (q.dogum ?? "").split("-").map(Number);
  if (!/^\d\d-\d\d$/.test(q.dogum) || a < 1 || a > 12 || g < 1 || g > 31) hata.push(`kisiler.${k}.dogum "AY-GÜN" biçiminde olmalı, örnek "01-15"`);
  sec(`kisiler.${k}.gorunum.sac`, q.gorunum.sac, ["uzun", "kisa", "kel"]);
  sec(`kisiler.${k}.gorunum.sapka`, q.gorunum.sapka, ["noel", "bere", "kep", "nonla", "yok"]);
}
if (Number.isNaN(Date.parse(ayar.baslangic))) hata.push("baslangic okunamadı"); else if (Date.parse(ayar.baslangic) > Date.now()) uyari.push("baslangic gelecekte: sayaç sıfırdan başlar");
if (Number.isNaN(Date.parse(ayar.kapsul))) hata.push("kapsul okunamadı");
for (const d of ayar.diller) for (const y of ["diller", "icerik"]) if (!existsSync(`${kok}${y}/${d}.js`)) hata.push(`${y}/${d}.js yok`);
for (const s of ayar.sehirler) try { new Date().toLocaleTimeString("tr", { timeZone: s.saatDilimi }); } catch { hata.push(`${s.ad}: saatDilimi "${s.saatDilimi}" geçersiz`); }
for (const y of [...ayar.fotolar, ...ayar.videolar].map((f) => f.dosya).concat(ayar.muzik.dosya, ayar.cikolataResmi || [])) {
  if (!existsSync(kok + y)) hata.push(`Dosya yok: ${y}`);
  else if (statSync(kok + y).size > 24e6) uyari.push(`${y} 24 MB'tan büyük: bazı ücretsiz sunucular kabul etmez`);
}
const anahtarlar = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? anahtarlar(v, `${p}${k}.`) : [p + k]));
const okunan = {};
for (const y of ["diller", "icerik"]) for (const d of ["tr", ...ayar.diller]) try { okunan[`${y}/${d}`] = anahtarlar((await import(`${kok}${y}/${d}.js`)).default); } catch (h) { hata.push(`${y}/${d}.js okunamadı: ${h.message}`); }
for (const [ad, l] of Object.entries(okunan)) { const eksik = (okunan[`${ad.split("/")[0]}/tr`] ?? []).filter((k) => !l.includes(k)); if (eksik.length) hata.push(`${ad}.js içinde eksik: ${eksik.join(", ")}`); }
for (const u of uyari) console.log(`Uyarı: ${u}`);
for (const h of hata) console.log(`Hata: ${h}`);
console.log(hata.length ? `${hata.length} hata var.` : "Ayarlar tamam.");
process.exitCode = hata.length ? 1 : 0;
