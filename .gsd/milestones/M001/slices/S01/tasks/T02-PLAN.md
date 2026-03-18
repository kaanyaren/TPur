---
estimated_steps: 7
estimated_files: 6
---

# T02: Add Turkish UI files: constants, Layout component, and homepage

**Slice:** S01 — Project Scaffold
**Milestone:** M001

## Description

Create the contract files downstream slices expect: category constants, a simple Layout component, and a Turkish homepage (`pages/index.tsx`). Add a minimal palette to `tailwind.config.js`. All user-visible text must be in Turkish (R001).

## Steps

1. Create `src/constants.ts` (or top-level `constants.ts`) exporting `CATEGORIES` with six entries: Bilim, Tarih, Coğrafya, Spor, Sanat, Genel Kültür. Each entry: `id`, `name` (Turkish), `color` (hex), `csvPath` (`/data/<id>.csv`).
2. Create `components/Layout.tsx` that renders header with Turkish title "Bilgi Yarışı — Sonsuz Mod" and children area. Keep it accessible and simple for kids (large font sizes).
3. Create `pages/index.tsx` that imports `Layout` and shows a large welcome heading "Merhaba — Bilgi Yarışı" and a primary button labeled "Başla".
4. Update `tailwind.config.js` to include a `theme.extend.colors` section with the six category colors and comments for future icons.
5. Run the verification script to assert files were created and contain expected Turkish strings and six categories.

## Must-Haves

- [ ] `src/constants.ts` exports 6 categories
- [ ] `components/Layout.tsx` exists and uses Turkish title
- [ ] `pages/index.tsx` contains Turkish UI strings

## Verification

- `bash .gsd/milestones/M001/slices/S01/scripts/verify-s01.sh` — script checks for file existence and content probes (Turkish words and 6 category entries).

## Observability Impact

No runtime instrumentation changes.

## Inputs

- Output of T01 (project files and Tailwind integration)

## Expected Output

- `src/constants.ts`, `components/Layout.tsx`, `pages/index.tsx`, updated `tailwind.config.js`
