---
estimated_steps: 6
estimated_files: 5
---

# T01: Bootstrap Next.js + Tailwind (TypeScript)

**Slice:** S01 — Project Scaffold
**Milestone:** M001

## Description

Create a runnable Next.js TypeScript app scaffold with Tailwind CSS installed and configured so downstream UI work can proceed. This establishes the project's runtime, scripts, and build pipeline.

## Steps

1. Run `npx create-next-app@latest . --ts --eslint --import-alias "@/*"` (or equivalent) in the working directory to scaffold a TypeScript Next.js app. If prompts appear, choose defaults and confirm.
2. Install Tailwind dependencies: `npm install -D tailwindcss postcss autoprefixer` and run `npx tailwindcss init -p` to generate `tailwind.config.js` and `postcss.config.js`.
3. Add Tailwind directives to `src/styles/globals.css`: `@tailwind base; @tailwind components; @tailwind utilities;`.
4. Ensure package.json contains scripts: `dev`, `build`, `start`, `export` (next export for static readiness). Adjust if needed.
5. Run `npm run build` to verify TypeScript compilation and CSS build. Fix any immediate compilation errors (e.g., missing files) by creating minimal placeholders.
6. Commit scaffold changes: `git add -A && git commit -m "chore(S01): bootstrap Next.js + Tailwind"`.

## Must-Haves

- [ ] A working Next.js TypeScript app in repository root
- [ ] Tailwind config and PostCSS present

## Verification

- `npm run build` exits 0
- `npm run dev` starts and listens on :3000 (manual check or CI uses `npx wait-on http://localhost:3000`)

## Observability Impact

- Signals added/changed: dev server stdout; build exit codes
- How a future agent inspects this: run `npm run build` and parse output; `npm run dev` logs
- Failure state exposed: non-zero build exit code and error logs

## Inputs

- None (fresh scaffold)

## Expected Output

- `package.json`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `src/pages/index.tsx` (placeholder)