import { useState } from 'react'
import { ILK, SON } from '../hesap'

const metinMi = (x) => typeof x === 'string'

function gecerliMi(v) {
  return Boolean(v) && Array.isArray(v.kisiler) && Array.isArray(v.anilar) && Array.isArray(v.mektuplar) &&
    v.kisiler.every((k) => metinMi(k?.id) && metinMi(k.ad) && Number.isInteger(k.dogum) && k.dogum >= ILK && k.dogum <= SON) &&
    v.anilar.every((a) => metinMi(a?.id) && metinMi(a.kisiId) && metinMi(a.metin) && Number.isInteger(a.yil)) &&
    v.mektuplar.every((m) => metinMi(m?.id) && metinMi(m.kisiId) && metinMi(m.metin) && metinMi(m.acilis))
}

export default function Yedek({ veriler, onYukle }) {
  const [durum, setDurum] = useState('')

  function indir() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(veriler)], { type: 'application/json' }))
    a.download = 'zaman-yolcusu-yedek.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function yukle(e) {
    const dosya = e.target.files[0]
    e.target.value = ''
    if (!dosya) return
    try {
      const v = JSON.parse(await dosya.text())
      if (!gecerliMi(v)) throw new Error()
      if (!confirm('Mevcut kayıtların yerine yedek yüklenecek. Devam edilsin mi?')) return
      onYukle(v)
      setDurum('Yedek yüklendi.')
    } catch {
      setDurum('Bu dosya geçerli bir yedek değil.')
    }
  }

  return (
    <section className="kart">
      <h2>Yedekle ve geri yükle</h2>
      <p className="soluk">Kayıtlar yalnızca bu tarayıcıda durur. Başka bilgisayara taşımak için yedek al.</p>
      <button className="ana" onClick={indir}>Yedeği indir</button>
      <p><label>Yedek dosyası yükle <input type="file" accept=".json" onChange={yukle} /></label></p>
      <p role="status">{durum}</p>
    </section>
  )
}
