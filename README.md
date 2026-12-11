# Zaman Yolcusu

Doğum yılını seç, o günden bugüne Türkiye'nin ve dünyanın nasıl değiştiğini keşfet.

![Ekran görüntüsü](docs/ekran.png)

## Özellikler
- Oynatılabilir zaman çizgisi: yaşın, nüfus, enflasyon ve fiyat artışı
- Tıklanabilir grafikler ve kategoriye göre filtrelenen olaylar
- Para Makinesi: geçmişteki tutarın bugünkü karşılığı (2005 öncesi eski TL dahil)
- Beş soruluk tahmin oyunu ve rekor
- Aile ve arkadaş karşılaştırması
- İndirilebilir zaman kartı (PNG)
- Kendi anılarını zaman çizgisine ekleme
- Geleceğe mektup (Zaman Kapsülü)
- İki yılı kıyaslama
- Döneme göre değişen renk teması
- Yedek indirme ve geri yükleme
- Kayıtlar LocalStorage'da tutulur

## Teknolojiler
React, Vite, saf CSS, SVG, Canvas, LocalStorage

## Kurulum
```bash
npm install
npm run dev
```

## Veri kaynağı
Nüfus ve enflasyon: Dünya Bankası kaynaklı açık veri,
[datasets/population](https://github.com/datasets/population) ve [datasets/cpi](https://github.com/datasets/cpi).
`cpi` dosyasındaki Türkiye değerleri yıllık enflasyon yüzdesidir. Olay listesi elle derlenmiştir (`src/data/olaylar.js`).

## Yapay zeka kullanımı
Araç: Claude

| Aşama | Yapay zekanın rolü |
|---|---|
| Fikir ve planlama | Proje fikirleri, ekranlar ve veri modeli |
| Geliştirme | React bileşenleri, hesaplamalar, CSS |
| Test | Tarayıcı testi |
| Dokümantasyon | README taslağı |
