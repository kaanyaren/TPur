# S01: Project Scaffold

**Goal:** Bootstrapped Next.js app with Tailwind CSS and Turkish UI labels; minimal homepage and core layout component to serve downstream slices.
**Demo:** A Next.js project that starts locally and serves a Turkish homepage titled "Merhaba — Bilgi Yarışı". Category constants and a Layout component exist so downstream slices can wire CSV loading and game logic.

## Must-Haves

- Next.js app initialized with TypeScript and Tailwind CSS
- Turkish UI strings on the homepage (R001)
- `constants.ts` with 6 category definitions (Turkish names, high-contrast colors, CSV file paths)
- `components/Layout.tsx` providing a simple Turkish-branded wrapper

## Proof Level

- This slice proves: contract (scaffold and UI language contract)
- Real runtime required: no (verification uses static file checks and a lightweight script)
- Human/UAT required: no

## Verification

- Run: bash .gsd/milestones/M001/slices/S01/scripts/verify-s01.sh
- The script asserts that:
  - a Next.js project manifest (`package.json`) exists
  - `pages/index.tsx` exists and contains Turkish title text such as "Merhaba" or "Bilgi Yarışı"
  - `src/constants.ts` (or `constants.ts`) contains definitions for 6 categories

## Integration Closure

- Upstream surfaces consumed: none
- New wiring introduced in this slice: file-level contracts used by later slices:
  - `constants.ts` defines CATEGORY metadata used by S02 (CSV parser) and S03 (game loop)
  - `components/Layout.tsx` is the core wrapper for all pages
- What remains before the milestone is truly usable end-to-end: S02 (CSV parsing) and S03 (game loop)

## Tasks

- [ ] **T01: Initialize Next.js + TypeScript project and add Tailwind** `est:2h`
  - Why: Provides the runtime, build system, and styling foundation required for all downstream slices.
  - Files: `package.json`, `tsconfig.json`, `pages/_app.tsx`, `tailwind.config.js`
  - Do: 
    1. Initialize a Next.js app (TypeScript) in the repo root using the team's chosen starter or manual manifest if automation not possible for the executor environment.
    2. Add Tailwind CSS and PostCSS following official Tailwind + Next.js instructions.
    3. Add scripts: `dev`, `build`, `start`, `export` to `package.json`.
    4. Ensure project uses UTF-8 by adding `"files.encoding": "utf8"` in project config if applicable.
  - Verify: `npm run -s build` exits 0 and `package.json` contains scripts; run `bash .gsd/milestones/M001/slices/S01/scripts/verify-s01.sh` to run static checks.
  - Done when: `package.json`, `tsconfig.json`, and Tailwind config exist and `npm run build` completes without errors.

- [ ] **T02: Add Turkish UI files: constants, Layout component, and homepage** `est:1h`
  - Why: Provides the Turkish-language entrypoint and category contract that S02/S03 depend on.
  - Files: `src/constants.ts` (or `constants.ts`), `components/Layout.tsx`, `pages/index.tsx`, `tailwind.config.js` (palette additions)
  - Do:
    1. Create `src/constants.ts` exporting an array/object with six categories: Bilim, Tarih, Coğrafya, Spor, Sanat, Genel Kültür. Each entry must include: id, turkishName, color (high-contrast hex), csvPath (e.g. `/data/bilim.csv`).
    2. Create `components/Layout.tsx` — simple React component that renders a header with Turkish app title "Bilgi Yarışı — Sonsuz Mod" and wraps children.
    3. Create `pages/index.tsx` that uses `Layout` and displays a large Turkish welcome message (e.g. "Merhaba — Bilgi Yarışı") and a single button labeled "Başla".
    4. Add a small palette to `tailwind.config.js` for category colors (comments for future expansion).
  - Verify: Run `bash .gsd/milestones/M001/slices/S01/scripts/verify-s01.sh` which checks files exist and contain Turkish strings and 6 category entries.
  - Done when: Files created and verification script passes locally.

## Files Likely Touched

- `package.json`
- `tsconfig.json`
- `tailwind.config.js`
- `src/constants.ts` or `constants.ts`
- `components/Layout.tsx`
- `pages/index.tsx`

## Skills to Load for Executors

- frontend-design — for UI/UX and component styling guidance
- lint — to run formatting and lint checks (optional)

---

Plan author notes

I grouped platform/tooling setup (T01) separately from content and contract files (T02) because executors may have different permissions for running initializers (create-next-app) and it's simpler to validate the contract files independently. The verification script is intentionally lightweight: it confirms file existence and Turkish strings so executors don't need to boot a dev server to prove the slice.

Slice S01 planned.
