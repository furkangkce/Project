import { useEffect, useState } from 'react'

export default function useLocalStorage(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayit = localStorage.getItem(anahtar)
      return kayit ? JSON.parse(kayit) : baslangic
    } catch {
      return baslangic
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch {
      // depolama kapalıysa uygulama yine çalışır
    }
  }, [anahtar, deger])
  return [deger, setDeger]
}
