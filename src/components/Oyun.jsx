import { useState } from 'react'
import { veri, SON, sayi } from '../hesap'
import useLocalStorage from '../useLocalStorage'

const rastgele = (a, b) => a + Math.floor(Math.random() * (b - a + 1))

function yeniSoru() {
  const yil = rastgele(1961, SON)
  const turler = [
    { metin: `${yil} yılında Türkiye nüfusu kaç milyondu?`, cevap: veri[yil].turkiye / 1e6, min: 20, max: 100, adim: 1, birim: 'milyon' },
    { metin: `${yil} yılında dünya nüfusu kaç milyardı?`, cevap: veri[yil].dunya / 1e9, min: 2, max: 10, adim: 0.1, birim: 'milyar' },
    { metin: `${yil} yılında Türkiye’de yıllık enflasyon yüzde kaçtı?`, cevap: veri[yil].enflasyon, min: 0, max: 120, adim: 1, birim: '%' },
  ]
  return turler[rastgele(0, 2)]
}

const TUR = 5

export default function Oyun() {
  const [soru, setSoru] = useState(yeniSoru)
  const [tahmin, setTahmin] = useState(null)
  const [acik, setAcik] = useState(false)
  const [no, setNo] = useState(1)
  const [puan, setPuan] = useState(0)
  const [rekor, setRekor] = useLocalStorage('zy-rekor', 0)

  const secim = tahmin ?? (soru.min + soru.max) / 2
  // Hata, kaydırıcı aralığının dörtte birine ulaşınca puan sıfırlanır
  const kazanc = Math.max(0, Math.round(100 * (1 - (Math.abs(secim - soru.cevap) * 4) / (soru.max - soru.min))))
  const bitti = acik && no === TUR

  function onayla() {
    setAcik(true)
    setPuan(puan + kazanc)
    if (no === TUR) setRekor(Math.max(rekor, puan + kazanc))
  }

  function ileri() {
    if (bitti) { setNo(1); setPuan(0) } else setNo(no + 1)
    setSoru(yeniSoru())
    setTahmin(null)
    setAcik(false)
  }

  return (
    <section className="kart oyun">
      <div className="baslik">
        <h2>Tahmin Oyunu</h2>
        <span>Soru {no}/{TUR} · Puan {puan} · Rekor {rekor}</span>
      </div>
      <p className="soru">{soru.metin}</p>
      <strong className="sonuc">{sayi(secim, 1)} {soru.birim}</strong>
      <input type="range" aria-label="Tahminin" min={soru.min} max={soru.max} step={soru.adim}
        value={secim} disabled={acik} onChange={(e) => setTahmin(+e.target.value)} />
      {acik && (
        <p role="status">
          Doğru cevap <b className="vurgu">{sayi(soru.cevap, 1)} {soru.birim}</b>. Bu turdan {kazanc} puan.
          {bitti && <><br /><b>Oyun bitti! Toplam {puan} / {TUR * 100}</b></>}
        </p>
      )}
      <button className="ana genis" onClick={acik ? ileri : onayla}>
        {!acik ? 'Tahminimi onayla' : bitti ? 'Yeniden oyna' : 'Sonraki soru'}
      </button>
    </section>
  )
}
