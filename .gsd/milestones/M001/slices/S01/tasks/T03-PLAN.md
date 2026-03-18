---
estimated_steps: 7
estimated_files: 4
---

# T03: Create index page, Tailwind theme palette, and verification script

**Slice:** S01 — Project Scaffold
**Milestone:** M001

## Description

Implement the Turkish homepage that uses `Layout`, add category colors to `tailwind.config.js`, and create `scripts/verify-s01.sh` which performs deterministic checks and emits structured JSON diagnostics on failure. This task provides the machine-verifiable stop condition for the slice.

## Steps

1. Create or update `src/pages/index.tsx` to import `Layout` and display a Turkish welcome heading (e.g., "Merhaba! Bilgi Yarışına Hoşgeldin") and short instructions.
2. Add category color tokens to `tailwind.config.js` under `theme.extend.colors` that mirror names in `src/constants.ts` (e.g., `kategoriBilim`, `kategoriTarih`, etc.).
3. Create `scripts/verify-s01.sh` with the following behavior:
   - Check that `src/constants.ts`, `src/components/Layout.tsx`, and `src/pages/index.tsx` exist; if any are missing, print JSON: {"phase":"files","ok":false,"message":"missing <file>"} and exit 2.
   - Run `npm run build` (or `tsc --noEmit`) and if it fails, print JSON: {"phase":"build","ok":false,"message":"<error summary>"} and exit 3.
   - Optionally (if a `DEV_SERVER` env var is set), attempt to GET http://localhost:3000 and verify the response body contains a Turkish keyword like "Merhaba"; on failure, print JSON: {"phase":"http","ok":false,"message":"dev server not responding or missing Turkish content"} and exit 4.
   - On success, print JSON: {"phase":"all","ok":true,"message":"S01 verification passed"} and exit 0.
4. Make the script executable and commit: `git add scripts/verify-s01.sh src/pages/index.tsx tailwind.config.js && git commit -m "test(S01): add index page, tailwind colors, and verification script"`.

## Must-Haves

- [ ] Turkish homepage present and uses Layout
- [ ] tailwind.config.js contains category colors
- [ ] `scripts/verify-s01.sh` emits structured JSON diagnostics on failure

## Verification

- Run `bash scripts/verify-s01.sh` in a healthy environment (dev server optional). Expect JSON with ok:true on success.

## Observability Impact

- Signals added/changed: scripts/verify-s01.sh emits parseable JSON for CI/agents
- How a future agent inspects this: cat scripts/verify-s01.sh or run it and parse JSON
- Failure state exposed: explicit phase and message in JSON output

## Inputs

- `src/constants.ts`, `src/components/Layout.tsx` (from T02)

## Expected Output

- `src/pages/index.tsx`, `tailwind.config.js` (updated), and `scripts/verify-s01.sh` committed
