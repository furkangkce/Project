import { useState } from 'react'
import { ILK, SON, bugunkuDeger, katsayi, para, sayi } from '../hesap'

export default function ParaMakinesi({ dogum }) {
  const [yil, setYil] = useState(dogum)
  const [tutar, setTutar] = useState(dogum < 2005 ? '1000000' : '100')
  const [simdi, setSimdi] = useState('1000')
  const eski = yil < 2005
  const birim = eski ? 'eski TL' : 'TL'
  const tersi = (+simdi / katsayi(yil, SON)) * (eski ? 1_000_000 : 1)

  return (
    <section className="kart">
      <h2>Para Makinesi</h2>
      <label>
        Yıl: <b className="vurgu">{yil}</b>
        <input type="range" min={ILK} max={SON} value={yil} onChange={(e) => setYil(+e.target.value)} />
      </label>
      <div className="ikili">
        <div className="kutu">
          <label>{yil} yılındaki tutar ({birim})
            <input type="number" min="0" value={tutar} onChange={(e) => setTutar(e.target.value)} />
          </label>
          {eski && (
            <div className="filtre">
              {['1000', '100000', '1000000', '10000000'].map((t) => (
                <button key={t} onClick={() => setTutar(t)}>{sayi(+t)}</button>
              ))}
            </div>
          )}
          <p>{SON} yılındaki karşılığı</p>
          <strong className="sonuc">{para(bugunkuDeger(Math.max(+tutar, 0), yil))}</strong>
        </div>
        <div className="kutu">
          <label>{SON} yılındaki tutar (TL)
            <input type="number" min="0" value={simdi} onChange={(e) => setSimdi(e.target.value)} />
          </label>
          <p>{yil} yılındaki karşılığı</p>
          <strong className="sonuc">{sayi(Math.max(tersi, 0), 2)} {birim}</strong>
        </div>
      </div>
      <p className="soluk">
        Yıllık ortalama tüketici enflasyonuyla yaklaşık hesaptır. 2005 öncesinde 1.000.000 eski TL = 1 TL.
      </p>
    </section>
  )
}
