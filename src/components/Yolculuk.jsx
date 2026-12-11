import { useEffect, useState } from 'react'
import { veri, SON, sayi, katsayi } from '../hesap'
import { OLAYLAR } from '../data/olaylar'
import Grafik from './Grafik'
import posterIndir from '../poster'

const KATEGORILER = ['Hepsi', 'Türkiye', 'Teknoloji', 'Bilim', 'Dünya', 'Anılarım']

export default function Yolculuk({ dogum, ad, anilar, onAniEkle, onAniSil }) {
  const [yil, setYil] = useState(dogum)
  const [oynuyor, setOynuyor] = useState(false)
  const [kategori, setKategori] = useState('Hepsi')
  const [ani, setAni] = useState('')

  // Renk teması seçili yılın onyılına göre değişir
  useEffect(() => {
    document.documentElement.dataset.donem = Math.floor(yil / 10) * 10
    return () => delete document.documentElement.dataset.donem
  }, [yil])

  function aniKaydet(e) {
    e.preventDefault()
    if (!ani.trim()) return
    onAniEkle(yil, ani.trim())
    setAni('')
  }

  useEffect(() => {
    if (!oynuyor) return
    const t = setTimeout(() => {
      if (yil < SON) setYil(yil + 1)
      else setOynuyor(false)
    }, 600)
    return () => clearTimeout(t)
  }, [oynuyor, yil])

  const yas = yil - dogum
  const v = veri[yil]
  const yillar = []
  for (let y = dogum; y <= SON; y++) yillar.push(y)
  const olaylar = [...OLAYLAR, ...anilar.map((a) => [a.yil, 'Anılarım', '💛', a.metin, a.id])]
    .filter((o) => o[0] >= dogum && o[0] <= yil && (kategori === 'Hepsi' || o[1] === kategori))
    .sort((a, b) => b[0] - a[0])

  return (
    <>
      <section className="kart makine">
        <p className="soluk">{yas === 0 ? 'Doğduğun yıl' : `${yas} yaşındasın`}</p>
        <div className="buyukyil" aria-live="polite">{yil}</div>
        <input type="range" aria-label="Yıl" min={dogum} max={SON} value={yil}
          onChange={(e) => { setOynuyor(false); setYil(+e.target.value) }} />
        <div className="dugmeler">
          <button onClick={() => setYil(Math.max(dogum, yil - 1))}>‹ Geri</button>
          <button className="ana" onClick={() => { if (yil === SON) setYil(dogum); setOynuyor(!oynuyor) }}>
            {oynuyor ? '❚❚ Durdur' : '▶ Yolculuğu oynat'}
          </button>
          <button onClick={() => setYil(Math.min(SON, yil + 1))}>İleri ›</button>
        </div>
      </section>

      <div className="olculer">
        <div className="kart"><span className="soluk">Türkiye nüfusu</span><strong>{sayi(v.turkiye / 1e6, 1)} milyon</strong></div>
        <div className="kart"><span className="soluk">Dünya nüfusu</span><strong>{sayi(v.dunya / 1e9, 2)} milyar</strong></div>
        <div className="kart"><span className="soluk">Yıllık enflasyon</span><strong>%{sayi(v.enflasyon, 1)}</strong></div>
        <div className="kart"><span className="soluk">Doğumundan beri fiyatlar</span><strong>{sayi(katsayi(dogum, yil), 1)} kat</strong></div>
      </div>

      <div className="ikili">
        <Grafik baslik="Enflasyon" secili={yil} onSec={setYil} bicim={(x) => `%${sayi(x, 1)}`}
          veriler={yillar.map((y) => ({ yil: y, deger: veri[y].enflasyon }))} />
        <Grafik baslik="Türkiye nüfusu" secili={yil} onSec={setYil} bicim={(x) => `${sayi(x / 1e6, 1)} milyon`}
          veriler={yillar.map((y) => ({ yil: y, deger: veri[y].turkiye }))} />
      </div>

      <section className="kart">
        <div className="baslik">
          <h2>{dogum} – {yil} arasında neler oldu?</h2>
          <div className="filtre">
            {KATEGORILER.map((k) => (
              <button key={k} className={k === kategori ? 'etkin' : ''} onClick={() => setKategori(k)}>{k}</button>
            ))}
          </div>
        </div>
        <form className="satir" onSubmit={aniKaydet}>
          <input maxLength="140" value={ani} onChange={(e) => setAni(e.target.value)}
            aria-label="Anı" placeholder={`${yil} yılından bir anı ekle (örn. okula başladım)`} />
          <button className="ana">Anıyı ekle</button>
        </form>
        {olaylar.length === 0 && <p className="soluk">Bu aralıkta kayıtlı olay yok. Yılı ilerlet.</p>}
        <ol className="cizelge">
          {olaylar.map(([y, kat, simge, metin, aniId]) => (
            <li key={aniId ?? metin}>
              <span className="simge">{simge}</span>
              <div><b>{y}</b> · {y - dogum} yaşında <small>{kat}</small><br />{metin}
                {aniId && <button className="sil" onClick={() => onAniSil(aniId)} aria-label="Anıyı sil">×</button>}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <button className="ana genis" onClick={() => posterIndir(ad, dogum)}>⬇ Zaman kartımı indir (PNG)</button>
    </>
  )
}
