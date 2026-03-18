Tarih Kategorisi: 500 Çoktan Seçmeli Soru - Tasarım Belgesi
Tanggal: 2026-03-17
Hazırlayan: OpenCode (assistant)

Amaç
----
8–12 yaş arası çocuklar için "Tarih" kategorisinde 500 adet çoktan seçmeli soru üretmek. Sorular eğlenceli, öğretici ve yaşa uygun olacak; çıktı kök dizine `tarih_500.csv` olarak kaydedilecek.

Kapsam ve Kısıtlar
------------------
- Dil: Türkçe
- Kategori: Sadece "Tarih"
- Soru başına 4 seçenek (1 doğru + 3 yanlış)
- CSV formatı, ayırıcı: virgül `,`
- CSV başlığı: Kategori,Soru,Doğru Cevap,1. Yanlış Cevap,2. Yanlış Cevap,3. Yanlış Cevap
- Yaşa uygun: şiddetli, siyasi propaganda içermeyen; kültürel ve tarihsel bilgi odaklı

Konular (önerilen dağılım — her birinden ~50 soru)
-------------------------------------------------
1) Türkiye tarihi (ilkçağdan Cumhuriyet dönemine kadar)
2) Osmanlı İmparatorluğu — temel kavramlar ve şahsiyetler
3) Antik uygarlıklar (Mısır, Mezopotamya, Yunan, Roma)
4) Keşifler ve icatlar
5) Ünlü tarihi şahsiyetler (kaşifler, bilim insanları, liderler)
6) Tarihi yerler ve anıtlar
7) Önemli olaylar ve savaşlar (basitleştirilmiş)
8) Günlük yaşam ve kültür tarihi (giyim, yiyecek, ulaşım)
9) Ulusal bayramlar ve önemli tarihler
10) Tarih bilimi, arkeoloji ve kaynaklar

Zorluk Dağılımı (öneri)
------------------------
- Kolay: 300
- Orta: 150
- Zor: 50

Soru Stil Kuralları
-------------------
- Net, kısa ve açık cümleler kullan. Karmaşık tarihsel tartışmalara girme.
- Muğlak ifadelerden kaçın: "hepsi", "hiçbiri" gibi seçenekler kullanılmayacak.
- Yanlış seçenekler (distractor) mantıklı ama hatalı olmalı; çocukların yanlış seçme ihtimali düşük ama mümkün olmalı.

Üretim Yaklaşımı (önerilen)
--------------------------
1. Parti bazlı üretim: 10 konu × 50 soru = 500. Her partiyi ayrı ayrı üretip doğrula.
2. Otomatik doğrulama: her soru için 6 alanın varlığı, doğru cevabın seçenekler arasında olması, tekrarlayan soruların engellenmesi.
3. Manuel spot-check: her partiden rastgele örnekler alınarak insan gözüyle kontrol edilir (ilk adım: 10 örnek tamamen görüntülenip kullanıcının onayı alınacak).

Dosya ve Depolama
------------------
- Nihai CSV: `/tarih_500.csv` (çalışma dizini kökü)
- Tasarım dokümanı: `docs/superpowers/specs/2026-03-17-tarih-design.md` (bu dosya)

Doğrulama Kriterleri
---------------------
- Dosya mevcut ve okunabilir olmalı: `tarih_500.csv`
- Her satır 6 alana sahip olmalı (Kategori + Soru + 4 seçenek)
- Her sorunun en az bir doğru cevabı ve 3 mantıklı yanlış seçeneği olmalı
- Tekrarlayan sorular eşleştirme ile tespit edilip engellenecek

Onay ve İlerleme Akışı
----------------------
1. Bu tasarım dosyası oluşturuldu (buradasınız). Kullanıcı tasarımı onayladı.
2. Şu anda (ilk adım) 10 örnek soru oluşturulup kullanıcıya gösterilecek — kullanıcı onaylarsa 500 sorunun geri kalanı üretilecek.
3. Üretim tamamlandıktan sonra otomatik kontroller çalıştırılacak; sorun yoksa `tarih_500.csv` köke yazılacak.

Commit Politikası
------------------
Bu dosyayı proje içine yazdım ancak git commit işlemine başlamadan önce kullanıcı onayı isteyeceğim. Öneri: önce 10 örneği onaylayın; ardından isterseniz tasarım dosyasını ve/veya CSV'yi commit edebilirim.

Kabul Kriterleri
-----------------
- Kullanıcı 10 örneği onaylayacak
- 500 soru üretimi tamamlanacak ve temel doğrulamalardan geçecek
- `tarih_500.csv` köke kaydedilecek

Sonraki Adımlar (yapılacaklar)
-----------------------------
1) 10 örnek soru üretildi — kullanıcıya gösterilecek (bu mesaj)
2) Kullanıcı onaylarsa: tüm 500 soru üretilecek, doğrulanacak ve CSV yazılacak
3) Kullanıcı isterse tasarım dosyası ve/veya CSV git commit edilecek
