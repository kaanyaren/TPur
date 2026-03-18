---
estimated_steps: 6
estimated_files: 3
---

# T02: Add category constants and Layout component

**Slice:** S01 — Project Scaffold
**Milestone:** M001

## Description

Create the `src/constants.ts` module exporting the six category definitions (Turkish names, color hex codes, CSV file paths) and a simple `src/components/Layout.tsx` React component that wraps pages and renders a Turkish header. These artifacts are the contract that downstream slices (CSV parser, game loop) will consume.

## Steps

1. Create `src/constants.ts` exporting a typed array `categories` with fields: id (string), name (string, Turkish), color (hex string), csvPath (string relative path under `/data/`). Include six categories (e.g., Bilim, Tarih, Coğrafya, Edebiyat, Matematik, Genela Kültür) with high-contrast colors.
2. Create `src/components/Layout.tsx` which accepts `children` and renders a header with Turkish title (e.g., "Merhaba — Bilgi Yarışı") and uses Tailwind classes for large, kid-friendly typography.
3. Import and use `Layout` in `src/pages/_app.tsx` or `src/pages/index.tsx` depending on scaffold.
4. Run `npm run build` to ensure TypeScript types and imports compile.
5. Commit the files: `git add src/constants.ts src/components/Layout.tsx && git commit -m "feat(S01): add category constants and Layout"`.

## Must-Haves

- [ ] `src/constants.ts` exists and exports categories
- [ ] `src/components/Layout.tsx` exists and is used by the homepage

## Verification

- `npm run build` exits 0
- The homepage renders the Turkish header (manual or via verify script in T03)

## Observability Impact

- Signals added/changed: build logs when compiling TypeScript
- How a future agent inspects this: run `npm run build` to catch type errors and missing imports
- Failure state exposed: compile-time TypeScript errors

## Inputs

- `tailwind.config.js` (from T01) — to ensure Tailwind classes are resolved

## Expected Output

- `src/constants.ts` and `src/components/Layout.tsx` committed to repo
