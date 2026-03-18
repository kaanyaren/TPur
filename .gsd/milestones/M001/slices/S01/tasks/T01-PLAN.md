---
estimated_steps: 6
estimated_files: 5
---

# T01: Initialize Next.js + TypeScript project and add Tailwind

**Slice:** S01 — Project Scaffold
**Milestone:** M001

## Description

Initialize a Next.js TypeScript project skeleton in the repository root and install/configure Tailwind CSS so downstream work can use Tailwind utility classes. If `create-next-app` cannot run in the executor environment, the executor may create the minimal required files manually (package.json, tsconfig.json, pages/_app.tsx) following Next.js conventions.

## Steps

1. Run `npx create-next-app@latest --ts .` OR create minimal manifests if the environment blocks installers.
2. Install Tailwind CSS, PostCSS, and autoprefixer (npm i -D tailwindcss postcss autoprefixer) and run `npx tailwindcss init -p` if available.
3. Configure `tailwind.config.js` to include `./pages/**/*.{js,ts,jsx,tsx}`, `./components/**/*.{js,ts,jsx,tsx}`, and `./src/**/*.{js,ts,jsx,tsx}` in content.
4. Create `pages/_app.tsx` that imports `globals.css` (Tailwind base). Create `styles/globals.css` with Tailwind directives.
5. Add npm scripts to `package.json`: `dev`, `build`, `start`, `export` (the last for static export readiness).

## Must-Haves

- [ ] `package.json` with Next scripts
- [ ] `tsconfig.json` present
- [ ] Tailwind configured and basic `globals.css` with Tailwind directives

## Verification

- Run `npm run -s build` — should exit 0.
- Run `bash .gsd/milestones/M001/slices/S01/scripts/verify-s01.sh` to run static checks.

## Observability Impact

This task only creates build tooling and static files — no runtime observability changes.

## Inputs

- None

## Expected Output

- `package.json`, `tsconfig.json`, `pages/_app.tsx`, `styles/globals.css`, `tailwind.config.js` created or validated
