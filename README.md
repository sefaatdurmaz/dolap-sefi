# 🥕 Dolap Şefi

Evdeki malzemeleri son kullanma tarihleriyle takip eden ve elindekilerle yapılabilecek tarifleri öneren bir web uygulaması.

![Dolap Şefi ekran görüntüsü](screenshot.png)

## Özellikler

- Malzeme ekleme ve silme
- Son kullanma tarihine göre otomatik sıralama
- Tarihi 3 gün veya daha az kalan malzemelerin kırmızı uyarısı
- Eldeki malzemelere göre tarif önerisi (eksik malzemeler gösterilir)
- Veriler LocalStorage'da saklanır, sayfa yenilense de kaybolmaz

## Kullanılan Teknolojiler

- React (Vite ile)
- Tailwind CSS
- LocalStorage
- JavaScript

## Kurulum

1. Depoyu klonlayın: `git clone <depo-adresi>`
2. Klasöre girin: `cd dolap-sefi`
3. Paketleri kurun: `npm install`
4. Geliştirme sunucusunu başlatın: `npm run dev`
5. Tarayıcıda `http://localhost:5173` adresini açın

## Canlı Demo

<yayın linkini buraya ekleyin>

## Yapay Zekanın Kullanımı

Bu projede yapay zeka asistanı olarak Claude kullanıldı.

- **Fikir üretme:** Proje fikri (Dolap Şefi) yapay zeka ile birlikte belirlendi.
- **Kurulum:** Vite ile React kurulumu ve Tailwind CSS ayarları adım adım yapay zeka rehberliğinde yapıldı.
- **Geliştirme:** Ana bileşen, LocalStorage kaydı ve tarif öneri mantığı yapay zeka ile yazıldı.
- **Hata ayıklama:** Koddaki söz dizimi hatası ve "yağ" kelimesinin "tereyağı" ile yanlış eşleşmesi yapay zeka ile bulunup düzeltildi.
- **Doğrulama:** Üretilen kod tarayıcıda denenerek kontrol edildi.
- **Dokümantasyon:** README taslağı yapay zeka ile hazırlandı.