import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import { ILK, SON } from './hesap'
import Yolculuk from './components/Yolculuk'
import ParaMakinesi from './components/ParaMakinesi'
import Oyun from './components/Oyun'
import Aile from './components/Aile'
import Kiyas from './components/Kiyas'
import Kapsul from './components/Kapsul'
import Yedek from './components/Yedek'

const SEKMELER = ['Yolculuk', 'Para Makinesi', 'Yıl Kıyasla', 'Tahmin Oyunu', 'Aile', 'Zaman Kapsülü', 'Yedek']

function Giris({ onBasla }) {
  const [ad, setAd] = useState('')
  const [yil, setYil] = useState(2000)
  return (
    <form className="kart giris" onSubmit={(e) => { e.preventDefault(); onBasla(ad.trim() || 'Yolcu', yil) }}>
      <h1>⏳ Zaman Yolcusu</h1>
      <p>Doğduğun yıldan bugüne dünya nasıl değişti?</p>
      <input maxLength="20" placeholder="Adın" aria-label="Adın" value={ad} onChange={(e) => setAd(e.target.value)} />
      <div className="buyukyil">{yil}</div>
      <input type="range" aria-label="Doğum yılı" min={ILK} max={SON} value={yil} onChange={(e) => setYil(+e.target.value)} />
      <button className="ana genis">Yolculuğa başla</button>
    </form>
  )
}

export default function App() {
  const [kisiler, setKisiler] = useLocalStorage('zy-kisiler', [])
  const [aktifId, setAktifId] = useLocalStorage('zy-aktif', null)
  const [sekme, setSekme] = useState('Yolculuk')
  const [anilar, setAnilar] = useLocalStorage('zy-anilar', [])
  const [mektuplar, setMektuplar] = useLocalStorage('zy-mektuplar', [])
  const aktif = kisiler.find((k) => k.id === aktifId) ?? kisiler[0]

  const ekle = (ad, dogum) => {
    const id = crypto.randomUUID()
    setKisiler((l) => [...l, { id, ad, dogum }])
    return id
  }

  if (!aktif) return <main><Giris onBasla={(ad, yil) => setAktifId(ekle(ad, yil))} /></main>

  return (
    <main>
      <header>
        <h1>⏳ Zaman Yolcusu</h1>
        <label>Yolcu:{' '}
          <select value={aktif.id} onChange={(e) => setAktifId(e.target.value)}>
            {kisiler.map((k) => <option key={k.id} value={k.id}>{k.ad} ({k.dogum})</option>)}
          </select>
        </label>
      </header>
      <nav>
        {SEKMELER.map((s) => (
          <button key={s} className={s === sekme ? 'etkin' : ''} onClick={() => setSekme(s)}>{s}</button>
        ))}
      </nav>
      {sekme === 'Yolculuk' && <Yolculuk key={aktif.id} dogum={aktif.dogum} ad={aktif.ad}
          anilar={anilar.filter((a) => a.kisiId === aktif.id)}
          onAniEkle={(yil, metin) => setAnilar([...anilar, { id: crypto.randomUUID(), kisiId: aktif.id, yil, metin }])}
          onAniSil={(id) => setAnilar(anilar.filter((a) => a.id !== id))} />}
      {sekme === 'Para Makinesi' && <ParaMakinesi key={aktif.id} dogum={aktif.dogum} />}
      {sekme === 'Tahmin Oyunu' && <Oyun />}
      {sekme === 'Aile' && <Aile kisiler={kisiler} onEkle={ekle} onSil={(id) => setKisiler(kisiler.filter((k) => k.id !== id))} />}
      {sekme === 'Yıl Kıyasla' && <Kiyas key={aktif.id} dogum={aktif.dogum} />}
      {sekme === 'Zaman Kapsülü' && (
        <Kapsul key={aktif.id} mektuplar={mektuplar.filter((m) => m.kisiId === aktif.id)}
          onEkle={(metin, acilis) => setMektuplar([...mektuplar, { id: crypto.randomUUID(), kisiId: aktif.id, metin, acilis }])}
          onSil={(id) => setMektuplar(mektuplar.filter((m) => m.id !== id))} />
      )}
      {sekme === 'Yedek' && (
        <Yedek veriler={{ kisiler, anilar, mektuplar }}
          onYukle={(v) => { setKisiler(v.kisiler); setAnilar(v.anilar); setMektuplar(v.mektuplar) }} />
      )}
      <footer>Nüfus ve enflasyon: Dünya Bankası kaynaklı açık veri (github.com/datasets), 1960–{SON}.</footer>
    </main>
  )
}
