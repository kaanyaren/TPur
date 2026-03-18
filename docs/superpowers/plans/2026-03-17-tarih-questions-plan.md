# Tarih Soruları Üretimi Uygulama Planı

I'm using the writing-plans skill to create the implementation plan.

# Tarih Soruları Üretimi Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 8–12 yaş için 500 adet "Tarih" kategorisi çoktan seçmeli soru üretip `tarih_500.csv` olarak köke yazmak.

**Architecture:** Parti-bazlı içerik üretimi. 10 konu başlığı (her birinden ~50 soru) ile ilerleyip her partiyi doğrulama ve birleştirme. Dosya çıktısı CSV formatında olacak.

**Tech Stack:** Python 3 (standart kütüphaneler), CSV yazımı, basit kontrol scriptleri.

---

## Chunk 1: Üretim altyapısı ve örnek üretim (Hazırla ve test et)

**Files:**
- Create: `scripts/generate_questions.py`
- Create: `tarih_500_sample.csv` (örnek çıktı, zaten oluşturuldu)

- [ ] Step 1: Yazma - `scripts/generate_questions.py`

```python
#!/usr/bin/env python3
"""Generate History multiple-choice questions for children and write CSV."""
import csv
import random

TOPICS = [
    "Türkiye tarihi",
    "Osmanlı İmparatorluğu",
    "Antik uygarlıklar",
    "Keşifler ve icatlar",
    "Ünlü şahsiyetler",
    "Tarihi yerler",
    "Önemli olaylar",
    "Günlük yaşam tarihi",
    "Ulusal bayramlar",
    "Tarih bilimi"
]

def generate_question(topic, difficulty):
    # Placeholder simple generator for plan; implementation will expand
    q = f"{topic} ile ilgili örnek soru ({difficulty})?"
    correct = "Doğru cevap"
    wrongs = ["Yanlış 1","Yanlış 2","Yanlış 3"]
    options = [correct] + wrongs
    random.shuffle(options)
    return ("Tarih", q, options[0], options[1], options[2], options[3])

def main():
    out='tarih_500.csv'
    rows=[]
    # produce small sample for chunk
    for topic in TOPICS:
        for i in range(5):
            rows.append(generate_question(topic,'kolay'))

    with open(out, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(['Kategori','Soru','Doğru Cevap','1. Yanlış Cevap','2. Yanlış Cevap','3. Yanlış Cevap'])
        for r in rows:
            w.writerow(r)

if __name__=='__main__':
    main()
```

- [ ] Step 2: Çalıştırma - `python scripts/generate_questions.py` — beklenen: `tarih_500.csv` yazılır.

- [ ] Step 3: İncele ve commit

```
git add scripts/generate_questions.py
git commit -m "chore: add question generator script (plan chunk 1)"
```

## Chunk 2: Gerçek soru üretimi (500 soru)

**Files:**
- Modify: `scripts/generate_questions.py` (gerçek sorularla dolduracak)
- Create: `tarih_500.csv`

- [ ] Step 1: Expand generator rules
  - Implement topic-specific templates and difficulty pools
  - Ensure age-appropriate language

- [ ] Step 2: Implement uniqueness checks (no duplicate questions)

- [ ] Step 3: Run generation to produce 500 rows

- [ ] Step 4: Run automated validation (6 alan, doğru cevap seçeneklerde, vs.)

- [ ] Step 5: Commit generated CSV (onay sonrası)

## Chunk 3: Kontroller ve kalite güvencesi

**Files:**
- Create: `scripts/validate_csv.py`

- [ ] Step 1: Write validator script
  - checks: 6 sütun, non-empty, unique questions count=500, correct answer present in row

- [ ] Step 2: Run validator on `tarih_500.csv`

## Chunk 4: Kullanıcı onay ve finalizasyon

- [ ] Step 1: Sunum - kullanıcıya ilk 10 örneği göster
- [ ] Step 2: Kullanıcı onayı alınırsa CSV yazılır (zaten yazıldı; commit edilecek)
- [ ] Step 3: İsteğe bağlı: `git commit` ve PR hazırlama

## Tests (manual and automated)

- `scripts/generate_questions.py` çalışmalı ve çıktı üretmeli
- `scripts/validate_csv.py` 500 satır doğrulamalı

---

Plan complete and saved to `docs/superpowers/plans/2026-03-17-tarih-questions-plan.md`. Ready to execute?
