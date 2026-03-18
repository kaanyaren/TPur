Eğlence Kategorisi: 500 Çoktan Seçmeli Soru - Tasarım Belgesi
Tarih: 2026-03-17
Hazırlayan: OpenCode (assistant)

Amaç
----
8–12 yaş arası çocuklar için "Eğlence" kategorisinde 500 adet çoktan seçmeli soru üretmek. Sorular eğlenceli, öğretici ve yaşa uygun olacak; çıktı köke `eglence_500.csv` olarak kaydedilecek.

Kapsam ve Kısıtlar
------------------
- Dil: Türkçe
- Kategori: "Eğlence" (filmler, oyunlar, çizgi filmler, oyuncular, etkinlikler)
- Soru başına 4 seçenek (1 doğru + 3 yanlış)
- CSV formatı, ayırıcı: virgül `,`
- CSV başlığı: Kategori,Soru,Doğru Cevap,1. Yanlış Cevap,2. Yanlış Cevap,3. Yanlış Cevap
- Yaşa uygun: şiddetli veya tartışmalı içerik yok; telif hakkı ihlali olmayan kısa bilgi

Konular (önerilen dağılım — her birinden ~50 soru)
-------------------------------------------------
1) Çizgi filmler ve karakterler
2) Popüler çocuk filmleri
3) Video oyunları ve oyun türleri
4) Oyuncular ve yapımcılar (yaşa uygun)
5) Eğlence etkinlikleri (fuar, festival)
6) Müzik ve şarkılar (çocuk şarkıları)
7) Eğlenceli bulmacalar ve oyunlar
8) TV programları
9) Eğlence tarihi (kısa bilgi)
10) Eğlence ve medya teknolojileri

Zorluk Dağılımı (öneri)
------------------------
- Kolay: 300
- Orta: 150
- Zor: 50

Dosya ve Depolama
------------------
- Nihai CSV: `/eglence_500.csv` (çalışma dizini kökü)
- Tasarım dokümanı: `docs/superpowers/specs/2026-03-17-eglence-design.md`

İlerleme
--------
1) Kullanıcı onayı alındı (hazırlandı)
2) 500 soru üretilecek ve `eglence_500.csv` köke yazılacak
