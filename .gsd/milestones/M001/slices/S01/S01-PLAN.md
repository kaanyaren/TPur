# S01: Project Scaffold

**Goal:** Başlangıç Next.js uygulaması ve Tailwind yapılandırması; Türkçe UI etiketleriyle boş ana sayfa.
**Demo:** Tarayıcıda http://localhost:3000 açıldığında sayfa başlığında ve ana sayfada Türkçe başlık/metin görünür; proje kökünde kategori sabitleri ve temel Layout bileşeni bulunur.

## Requirements Covered

- R001: Tüm kullanıcı görünen metinler Türkçe olmalıdır — this slice ensures the UI labels and homepage copy are Turkish.

## Must-Haves

- Next.js + TypeScript uygulaması (statik dışa aktarma hazırlıklı)
- Tailwind CSS kurulumu ve temel yapılandırması
- `constants.ts` içinde 6 kategori için Türkçe isimler, renk kodları ve CSV yollari
- `components/Layout.tsx` ile basit, Türkçe başlıklı uygulama sarmalayıcısı

## Proof Level

- This slice proves: contract
- Real runtime required: yes
- Human/UAT required: no

## Verification

- Run the bundled verification script: bash scripts/verify-s01.sh
- Start dev server and load index: npm run dev && curl -sS http://localhost:3000 | grep -i "Merhaba" || true
- Check that files exist: test -f src/constants.ts && test -f src/components/Layout.tsx

At least one verification step emits structured diagnostics on failure: scripts/verify-s01.sh writes JSON to stdout on failure with keys: phase, ok (false), message.

## Observability / Diagnostics

- Runtime signals: Next.js dev server stdout/stderr (visible when running npm run dev)
- Inspection surfaces: scripts/verify-s01.sh (produces exit code + JSON diagnostics), filesystem checks for expected files
- Failure visibility: verify script prints JSON with `phase`, `ok:false`, and `message` describing the failure; CI can parse this easily

## Integration Closure

- Upstream surfaces consumed: none
- New wiring introduced in this slice: project entrypoints and Tailwind config for downstream UI work
- What remains before the milestone is truly usable end-to-end: CSV parsing, question store, and game loop (S02+)

## Tasks

- [x] **T01: Bootstrap Next.js + Tailwind (TypeScript)** `est:1h`
  - Why: Provides the real runtime and build system required by downstream slices and matches D001/D002 decisions.
  - Files: package.json, tsconfig.json, tailwind.config.js (created/modified by task), postcss.config.js
  - Do: Run `npx create-next-app@latest --ts` or equivalent to create a TypeScript Next.js app in the current directory; install Tailwind (tailwindcss, postcss, autoprefixer) and follow Tailwind setup (create tailwind.config.js, postcss.config.js, add Tailwind directives to globals.css). Ensure package.json includes scripts: dev, build, start, export.
  - Verify: `npm run build` completes; `npm run dev` starts and listens on :3000; `npx --yes wait-on http://localhost:3000` can verify readiness in CI.
  - Done when: A runnable Next.js TypeScript app with Tailwind is present and `npm run dev` serves a page.

- [ ] **T02: Add category constants and Layout component** `est:45m`
  - Why: Exposes the category contract (names, colors, csv paths) and provides a core UI wrapper used across pages.
  - Files: `src/constants.ts`, `src/components/Layout.tsx`
  - Do: Create `src/constants.ts` exporting an array of 6 categories (id, turkishName, color, csvPath) with high-contrast hex colors and CSV relative paths (e.g. `/data/ bilim.csv`). Create `src/components/Layout.tsx` implementing a simple layout wrapper that renders a header with Turkish app title (e.g. "Merhaba — Bilgi Yarışı") and accepts children. Use Tailwind classes and ensure text is in Turkish.
  - Verify: `node -e "require('./src/constants.ts')"` (TypeScript-aware verification will be in T03) or ensure files exist and compile in TypeScript build.
  - Done when: `src/constants.ts` and `src/components/Layout.tsx` exist, TypeScript compiles, and the header title shows Turkish text on the homepage.

- [ ] **T03: Create index page, Tailwind theme palette, and verification script** `est:45m`
  - Why: Provides the Turkish homepage and a machine-readable verification step that proves Turkish UI is present and diagnostics surfaced on failures.
  - Files: `src/pages/index.tsx`, `tailwind.config.js` (ensure category colors present), `scripts/verify-s01.sh`
  - Do: Implement `src/pages/index.tsx` that uses `Layout` and shows a Turkish welcome title and short instruction. Add category colors to `tailwind.config.js` under `theme.extend.colors` with names mapping to constants (e.g., kategoriBilim: '#0f9d58'). Add `scripts/verify-s01.sh` that checks: files exist, runs `npm run build` (or `tsc --noEmit`), and makes an HTTP GET to the dev server to ensure Turkish text appears. On any failure, the script must print a single-line JSON diagnostic: {"phase":"<step>","ok":false,"message":"..."} and exit non-zero. On success, print JSON with ok:true.
  - Verify: Run `bash scripts/verify-s01.sh` (when dev server is started for the HTTP check, the script should timeout gracefully if unavailable and return structured failure JSON).
  - Done when: The verification script returns ok:true locally on a healthy dev server and returns structured JSON error on failure.


## Files Likely Touched

- `package.json`
- `tailwind.config.js`
- `src/constants.ts`
- `src/components/Layout.tsx`
- `src/pages/index.tsx`
- `scripts/verify-s01.sh`

---

Narrative / Decomposition reasoning

This slice is small but requires a runnable Next.js runtime to validate that Turkish UI and Tailwind integration work end-to-end. Tasks are ordered so the runtime is available first (T01), then the contract artifacts (constants + Layout) are added (T02), and finally the user-facing page and machine-verification script are created (T03). The verify script addresses the pre-flight observability gap by emitting structured JSON diagnostics for any failure, enabling CI or later agents to detect and parse failures reliably.

Relevant skills for executors: frontend-design (for UI polish and Tailwind usage).
