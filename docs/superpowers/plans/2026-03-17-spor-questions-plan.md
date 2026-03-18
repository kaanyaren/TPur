# Spor Soruları Üretimi Uygulama Planı

I'm using the writing-plans skill to create the implementation plan.

# Spor Soruları Üretimi Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 8–12 yaş için 500 adet "Spor" kategorisi çoktan seçmeli soru üretip `spor_500.csv` olarak köke yazmak.

**Architecture:** Parti-bazlı içerik üretimi. 10 konu başlığı (her birinden ~50 soru) ile ilerleyip her partiyi doğrulama ve birleştirme. Dosya çıktısı CSV formatında olacak.

**Tech Stack:** Python 3 (standart kütüphaneler), CSV yazımı, basit kontrol scriptleri.

---

## Chunk 1: Örnek üretim

**Files:**
- Create: `scripts/generate_sports_questions.py`

- [ ] Step 1: Basit örnek script yaz

```python
#!/usr/bin/env python3
import csv, random

EXAMPLES = [
    ("Spor","Futbolda kaç kişi sahada oynar?","11","7","5","9"),
    ("Spor","Basketbolda kaç sayılık atış üç sayıdır?","3","2","1","4"),
    ("Spor","Olimpiyatlar her kaç yılda bir düzenlenir?","4","2","5","3"),
    ("Spor","Teniste oyun kaç set üzerinden oynanır (erkeklerde Grand Slam)?","5","3","1","7"),
    ("Spor","Maraton kaç kilometredir?","42.195","26.2","50","10"),
]

with open('spor_500_sample.csv','w',newline='',encoding='utf-8') as f:
    w=csv.writer(f)
    w.writerow(['Kategori','Soru','Doğru Cevap','1. Yanlış Cevap','2. Yanlış Cevap','3. Yanlış Cevap'])
    for r in EXAMPLES:
        w.writerow(r)
```

- [ ] Step 2: Çalıştırma ve örnek kontrol
- [ ] Step 3: Commit

## Chunk 2: Tam üretim (500 soru)

- [ ] Adım: 10 konu × ~50 soru üret
- [ ] Adım: Doğrulama scripti çalıştır
- [ ] Adım: CSV yaz

Plan complete and saved to `docs/superpowers/plans/2026-03-17-spor-questions-plan.md`.
