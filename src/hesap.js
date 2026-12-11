import veri from './data/veri.json'

export const ILK = 1961
export const SON = 2025
export { veri }

// bas yılından son yılına fiyatların kaç katına çıktığı (yıllık ortalama TÜFE)
export function katsayi(bas, son) {
  let k = 1
  for (let y = bas + 1; y <= son; y++) k *= 1 + veri[y].enflasyon / 100
  return k
}

// 2005 öncesi tutarlar eski TL'dir: 1.000.000 eski TL = 1 TL
export function bugunkuDeger(tutar, yil) {
  const yeni = yil < 2005 ? tutar / 1_000_000 : tutar
  return yeni * katsayi(yil, SON)
}

export const sayi = (x, hane = 0) =>
  x.toLocaleString('tr-TR', { maximumFractionDigits: hane })

export const para = (x) =>
  x > 0 && x < 0.01 ? '1 kuruştan az' : `${sayi(x, x < 100 ? 2 : 0)} TL`
