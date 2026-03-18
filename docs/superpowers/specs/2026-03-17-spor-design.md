Spor Kategorisi: 500 Çoktan Seçmeli Soru - Tasarım Belgesi
Tarih: 2026-03-17
Hazırlayan: OpenCode (assistant)

Amaç
----
8–12 yaş arası çocuklar için "Spor" kategorisinde 500 adet çoktan seçmeli soru üretmek. Sorular eğlenceli, öğretici ve yaşa uygun olacak; çıktı köke `spor_500.csv` olarak kaydedilecek.

Kapsam ve Kısıtlar
------------------
- Dil: Türkçe
- Kategori: "Spor"
- Soru başına 4 seçenek (1 doğru + 3 yanlış)
- CSV formatı, ayırıcı: virgül `,`
- CSV başlığı: Kategori,Soru,Doğru Cevap,1. Yanlış Cevap,2. Yanlış Cevap,3. Yanlış Cevap
- Yaşa uygun: şiddetli veya tartışmalı içerik yok; çocukların anlayacağı sade dil

Konular (önerilen dağılım — her birinden ~50 soru)
-------------------------------------------------
1) Futbol
2) Basketbol
3) Atletizm ve Olimpiyatlar
4) Takım/Bireysel sporlar
5) Ekipman
6) Ünlü sporcular
7) Stadyumlar ve yarışmalar
8) Geleneksel sporlar
9) Fair-play ve spor ahlakı
10) Sağlık ve antrenman

Zorluk Dağılımı (öneri)
------------------------
- Kolay: 300
- Orta: 150
- Zor: 50

Soru Stil Kuralları
-------------------
- Kısa, anlaşılır cümleler; çocukların bileceği veya öğrenebileceği bilgiler
- Muğlak ifadelerden kaçın: net doğru/yanlış ayrımı
- Yanlış seçenekler mantıklı ama hatalı olmalı

Dosya ve Depolama
------------------
- Nihai CSV: `/spor_500.csv` (çalışma dizini kökü)
- Tasarım dokümanı: `docs/superpowers/specs/2026-03-17-spor-design.md`

Doğrulama Kriterleri
---------------------
- Her satır 6 alana sahip olmalı
- Doğru cevap bir seçenek olarak görünecek
- Toplam 500 soru

İlerleme
--------
1) Kullanıcı onayı alındı (hazırlandı)
2) 500 soru üretilecek ve `spor_500.csv` köke yazılacak
