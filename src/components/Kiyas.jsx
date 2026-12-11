import { useState } from 'react'
import { veri, ILK, SON, sayi, katsayi } from '../hesap'
import { OLAYLAR } from '../data/olaylar'

const YILLAR = Array.from({ length: SON - ILK + 1 }, (_, i) => ILK + i)

function YilSec({ etiket, deger, onSec }) {
  return (
    <label>{etiket}{' '}
      <select value={deger} onChange={(e) => onSec(+e.target.value)}>
        {YILLAR.map((y) => <option key={y}>{y}</option>)}
      </select>
    </label>
  )
}

export default function Kiyas({ dogum }) {
  const [a, setA] = useState(dogum)
  const [b, setB] = useState(SON)
  const [once, sonra] = a <= b ? [a, b] : [b, a]
  const satirlar = [
    ['Türkiye nüfusu', (y) => veri[y].turkiye / 1e6, 'milyon'],
    ['Dünya nüfusu', (y) => veri[y].dunya / 1e9, 'milyar'],
    ['Yıllık enflasyon', (y) => veri[y].enflasyon, '%'],
  ]

  return (
    <section className="kart">
      <h2>İki yılı kıyasla</h2>
      <div className="satir">
        <YilSec etiket="Birinci yıl" deger={a} onSec={setA} />
        <YilSec etiket="İkinci yıl" deger={b} onSec={setB} />
      </div>
      {satirlar.map(([ad, f, birim]) => {
        const enCok = Math.max(f(a), f(b))
        return (
          <div key={ad} className="kiyas">
            <b>{ad}</b>
            {[a, b].map((y, i) => (
              <div key={i}>
                <span>{y}</span>
                <div className="serit"><i style={{ width: `${(f(y) / enCok) * 100}%` }} /></div>
                <span>{sayi(f(y), 2)} {birim}</span>
              </div>
            ))}
          </div>
        )
      })}
      <p>{once} yılından {sonra} yılına fiyatlar <b className="vurgu">{sayi(katsayi(once, sonra), 1)} katına</b> çıktı.
        Arada listedeki {OLAYLAR.filter((o) => o[0] > once && o[0] <= sonra).length} olay yaşandı.</p>
    </section>
  )
}
