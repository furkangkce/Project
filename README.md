# Zaman Yolcusu

Doğum yılını seç, o günden bugüne Türkiye'nin ve dünyanın nasıl değiştiğini keşfet.

![Ekran görüntüsü](docs/ekran.png)

## Proje Hakkında

Zaman Yolcusu, kullanıcının seçtiği bir yıl üzerinden Türkiye'nin nüfus, enflasyon ve fiyat değişimini, dünya nüfusunu ve o yıla ait önemli olayları interaktif grafiklerle gösteren bir web uygulamasıdır. Kullanıcı zaman çizgisini oynatabilir, yılları kıyaslayabilir, kendi anılarını ekleyebilir ve geleceğe mektup yazabilir.

## Özellikler
- Oynatılabilir zaman çizgisi: yaşın, nüfus, enflasyon ve fiyat artışı yıllar içinde canlı değişir
- Tıklanabilir grafikler ve kategoriye göre filtrelenen olaylar
- Para Makinesi: geçmişteki bir tutarın bugünkü karşılığı (2005 öncesi eski TL dahil)
- Tahmin oyunu: beş soruluk quiz ve rekor kaydı
- Aile ve arkadaş karşılaştırması
- İndirilebilir zaman kartı (PNG)
- Anı ekleme: kendi anılarını zaman çizgisine ekleyebilirsin
- Geleceğe mektup (Zaman Kapsülü)
- İki yılı kıyaslama
- Döneme göre değişen renk teması
- Yedek indirme ve geri yükleme
- Kalıcı kayıt: tüm veriler tarayıcıda LocalStorage ile tutulur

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
| Hata Ayıklama | Bazı hata mesajlarından karşılık alındı |

🔗 Canlı site: https://zamanyolcusu.netlify.app
