import { veri, SON, sayi, katsayi } from './hesap'
import { OLAYLAR } from './data/olaylar'

export default function posterIndir(ad, dogum) {
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 1350
  const g = c.getContext('2d')
  g.fillStyle = '#12142b'
  g.fillRect(0, 0, c.width, c.height)
  g.textAlign = 'center'
  const yaz = (metin, y, boyut, renk = '#f4f1ff') => {
    g.fillStyle = renk
    g.font = `bold ${boyut}px system-ui, sans-serif`
    g.fillText(metin, 540, y, 980)
  }
  yaz('ZAMAN YOLCUSU', 120, 44, '#ffc857')
  yaz(ad, 210, 56)
  yaz(String(dogum), 420, 200, '#ffc857')
  yaz('yılında yolculuğa başladı', 490, 40)
  yaz(`O yıl Türkiye: ${sayi(veri[dogum].turkiye / 1e6, 1)} milyon kişi`, 610, 42)
  yaz(`Bugünkü Türkiye (${SON}): ${sayi(veri[SON].turkiye / 1e6, 1)} milyon kişi`, 680, 42)
  yaz(`Fiyatlar ${sayi(katsayi(dogum, SON), 1)} katına çıktı`, 750, 42)
  OLAYLAR.filter((o) => o[0] >= dogum)
    .slice(0, 6)
    .forEach(([y, , simge, metin], i) => yaz(`${simge}  ${y} · ${metin}`, 880 + i * 70, 32))
  const a = document.createElement('a')
  a.download = `zaman-karti-${dogum}.png`
  a.href = c.toDataURL('image/png')
  a.click()
}
