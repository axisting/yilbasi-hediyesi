// Gökyüzü hesabı (tarayıcıdan bağımsız). Ay ~0,3°, gezegenler ~0,1° doğrulukta; görsel harita için yeterli.
const D = Math.PI / 180, sn = (a) => Math.sin(a * D), cs = (a) => Math.cos(a * D);
const mod = (a) => ((a % 360) + 360) % 360;
const EGIM = 23.4393;

export const jd = (ms) => ms / 86400000 + 2440587.5;

/** Sağ açıklık/dik açıklıktan ufuk koordinatlarına (derece). Azimut kuzeyden doğuya. */
export function ufuk(ra, dek, ms, enlem, boylam) {
  const lst = 280.46061837 + 360.98564736629 * (jd(ms) - 2451545) + boylam, sa = mod(lst - ra);
  const yuk = Math.asin(sn(enlem) * sn(dek) + cs(enlem) * cs(dek) * cs(sa)) / D;
  const az = mod(Math.atan2(-sn(sa) * cs(dek), sn(dek) * cs(enlem) - cs(dek) * cs(sa) * sn(enlem)) / D);
  return { yuk, az };
}
function ekvator(l, b) {
  const x = cs(b) * cs(l), y = cs(b) * sn(l), z = sn(b);
  const y2 = y * cs(EGIM) - z * sn(EGIM), z2 = y * sn(EGIM) + z * cs(EGIM);
  return { ra: mod(Math.atan2(y2, x) / D), dek: Math.asin(z2) / D };
}

export function ay(ms) {
  const T = (jd(ms) - 2451545) / 36525;
  const l = 218.32 + 481267.881 * T + 6.29 * sn(135 + 477198.87 * T) - 1.27 * sn(259.3 - 413335.36 * T)
    + 0.66 * sn(235.7 + 890534.22 * T) + 0.21 * sn(269.9 + 954397.74 * T) - 0.19 * sn(357.5 + 35999.05 * T) - 0.11 * sn(186.5 + 966404.03 * T);
  const b = 5.13 * sn(93.3 + 483202.02 * T) + 0.28 * sn(228.2 + 960400.89 * T) - 0.28 * sn(318.3 + 6003.15 * T) - 0.17 * sn(217.6 - 407332.21 * T);
  const g = 357.528 + 35999.05 * T, gunes = 280.46 + 36000.771 * T + 1.915 * sn(g) + 0.02 * sn(2 * g);
  return { ...ekvator(l, b), isik: (1 - cs(b) * cs(l - gunes)) / 2, buyuyor: mod(l - gunes) < 180 };
}

// JPL yaklaşık yörünge öğeleri (1800–2050): a, e, I, L, ϖ, Ω ve yüzyıllık değişimleri
const O = {
  Merkür: [.38709927, .20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, .00000037, .00001906, -.00594749, 149472.67411175, .16047689, -.12534081],
  Venüs: [.72333566, .00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, .0000039, -.00004107, -.0007889, 58517.81538729, .00268329, -.27769418],
  Dünya: [1.00000261, .01671123, -.00001531, 100.46457166, 102.93768193, 0, .00000562, -.00004392, -.01294668, 35999.37244981, .32327364, 0],
  Mars: [1.52371034, .0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, .00001847, .00007882, -.00813131, 19140.30268499, .44441088, -.29257343],
  Jüpiter: [5.202887, .04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -.00011607, -.00013253, -.00183714, 3034.74612775, .21252668, .20469106],
  Satürn: [9.53667594, .05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -.0012506, -.00050991, .00193609, 1222.49362201, -.41897216, -.28867794],
};
function konum(ad, T) {
  const [a, e, I, L, w, N] = O[ad].slice(0, 6).map((v, i) => v + O[ad][i + 6] * T);
  const M = mod(L - w) * D;
  let E = M;
  for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), o = w - N;
  return [
    (cs(o) * cs(N) - sn(o) * sn(N) * cs(I)) * x + (-sn(o) * cs(N) - cs(o) * sn(N) * cs(I)) * y,
    (cs(o) * sn(N) + sn(o) * cs(N) * cs(I)) * x + (-sn(o) * sn(N) + cs(o) * cs(N) * cs(I)) * y,
    sn(o) * sn(I) * x + cs(o) * sn(I) * y,
  ];
}
export function gezegenler(ms) {
  const T = (jd(ms) - 2451545) / 36525, d = konum("Dünya", T);
  return Object.keys(O).filter((k) => k !== "Dünya").map((ad) => {
    const [x, y, z] = konum(ad, T).map((v, i) => v - d[i]);
    return { ad, ...ekvator(Math.atan2(y, x) / D, Math.atan2(z, Math.hypot(x, y)) / D) };
  });
}
