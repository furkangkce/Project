import { useState } from 'react'

// Yerel tarihi YYYY-AA-GG biçiminde verir
const gun = (d) => d.toLocaleDateString('sv-SE')
const goster = (s) => new Date(`${s}T00:00`).toLocaleDateString('tr-TR', { dateStyle: 'long' })

export default function Kapsul({ mektuplar, onEkle, onSil }) {
  const [metin, setMetin] = useState('')
  const [acilis, setAcilis] = useState('')
  const [bugun] = useState(() => gun(new Date()))
  const [yarin] = useState(() => gun(new Date(Date.now() + 86400000)))

  function gonder(e) {
    e.preventDefault()
    if (!metin.trim()) return
    onEkle(metin.trim(), acilis)
    setMetin('')
    setAcilis('')
  }

  return (
    <section className="kart">
      <h2>Zaman Kapsülü</h2>
      <p className="soluk">Gelecekteki kendine yaz. Mektup, seçtiğin güne kadar uygulamada kapalı görünür.</p>
      <form onSubmit={gonder}>
        <textarea required rows="4" maxLength="1000" aria-label="Mektup" placeholder="Sevgili gelecekteki ben..."
          value={metin} onChange={(e) => setMetin(e.target.value)} />
        <div className="satir">
          <input required type="date" aria-label="Açılış tarihi" min={yarin} value={acilis}
            onChange={(e) => setAcilis(e.target.value)} />
          <button className="ana">Kapsülü mühürle</button>
        </div>
      </form>
      <ol className="cizelge">
        {mektuplar.map((m) => {
          const acik = m.acilis <= bugun
          const kalan = Math.round((Date.parse(m.acilis) - Date.parse(bugun)) / 86400000)
          return (
            <li key={m.id}>
              <span className="simge">{acik ? '💌' : '🔒'}</span>
              <div>
                <b>{goster(m.acilis)}</b>
                <button className="sil" onClick={() => confirm('Mektup silinsin mi?') && onSil(m.id)} aria-label="Mektubu sil">×</button>
                <br />{acik ? m.metin : `Açılmasına ${kalan} gün var.`}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
