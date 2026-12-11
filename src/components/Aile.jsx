import { useState } from 'react'
import { veri, ILK, SON, sayi, katsayi } from '../hesap'
import { OLAYLAR } from '../data/olaylar'

export default function Aile({ kisiler, onEkle, onSil }) {
  const [ad, setAd] = useState('')
  const [yil, setYil] = useState('')

  function gonder(e) {
    e.preventDefault()
    onEkle(ad.trim(), +yil)
    setAd('')
    setYil('')
  }

  const satirlar = [
    ['Doğum yılı', (k) => k.dogum],
    [`Yaş (${SON})`, (k) => SON - k.dogum],
    ['Doğduğunda Türkiye', (k) => `${sayi(veri[k.dogum].turkiye / 1e6, 1)} milyon`],
    ['Doğduğunda dünya', (k) => `${sayi(veri[k.dogum].dunya / 1e9, 2)} milyar`],
    ['O yılki enflasyon', (k) => `%${sayi(veri[k.dogum].enflasyon, 1)}`],
    ['Fiyat artışı', (k) => `${sayi(katsayi(k.dogum, SON), 1)} kat`],
    ['İlk tanık olduğu olay', (k) => OLAYLAR.find((o) => o[0] >= k.dogum)?.[3]],
  ]

  return (
    <section className="kart">
      <h2>Aile ve arkadaş karşılaştırması</h2>
      <form className="satir" onSubmit={gonder}>
        <input required maxLength="20" placeholder="İsim (örn. Annem)" aria-label="İsim"
          value={ad} onChange={(e) => setAd(e.target.value)} />
        <input required type="number" min={ILK} max={SON} placeholder="Doğum yılı" aria-label="Doğum yılı"
          value={yil} onChange={(e) => setYil(e.target.value)} />
        <button className="ana">Ekle</button>
      </form>
      <div className="kaydir">
        <table>
          <thead>
            <tr>
              <th />
              {kisiler.map((k) => (
                <th key={k.id}>{k.ad} <button onClick={() => onSil(k.id)} aria-label={`${k.ad} sil`}>×</button></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {satirlar.map(([etiket, f]) => (
              <tr key={etiket}>
                <th>{etiket}</th>
                {kisiler.map((k) => <td key={k.id}>{f(k)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
