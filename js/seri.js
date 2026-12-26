// Seri hesabı (tarayıcıdan bağımsız). Bir gün, ikisi de suladıysa tamamlanır.
const GUN = 86400000;
export const gunKaydir = (gun, n) => new Date(Date.parse(`${gun}T00:00:00Z`) + n * GUN).toISOString().slice(0, 10);
export const gunFarki = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / GUN);

export function seriHesapla(gunler, bugun) {
  const kisiler = (g) => gunler[g] ?? [];
  const tam = (g) => kisiler(g).includes("m") && kisiler(g).includes("v");
  const tamGunler = Object.keys(gunler).filter((g) => g <= bugun && tam(g)).sort();

  let enUzun = 0, uzunluk = 0, onceki = null;
  for (const g of tamGunler) {
    uzunluk = onceki && gunKaydir(onceki, 1) === g ? uzunluk + 1 : 1;
    enUzun = Math.max(enUzun, uzunluk);
    onceki = g;
  }
  // Bugün henüz tamamlanmadıysa seri gece yarısına kadar yaşamaya devam eder.
  const bugunTam = tam(bugun);
  let g = bugunTam ? bugun : gunKaydir(bugun, -1), seri = 0, baslangic = null;
  while (tam(g)) { seri++; baslangic = g; g = gunKaydir(g, -1); }
  return { seri, baslangic, enUzun, toplam: tamGunler.length, bugunTam, bugunku: kisiler(bugun), rozet: Math.floor(enUzun / 10) * 10 };
}
