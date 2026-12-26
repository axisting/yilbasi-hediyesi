// Doğum gününden ("AY-GÜN") burç hesabı.
const SINIR = [["Cap", 120], ["Aqr", 219], ["Psc", 321], ["Ari", 420], ["Tau", 521], ["Gem", 622], ["Cnc", 723], ["Leo", 823], ["Vir", 923], ["Lib", 1023], ["Sco", 1122], ["Sgr", 1222], ["Cap", 1232]];
export function burcBul(dogum) { const [a, g] = dogum.split("-").map(Number); return SINIR.find(([, s]) => a * 100 + g < s)[0]; }
