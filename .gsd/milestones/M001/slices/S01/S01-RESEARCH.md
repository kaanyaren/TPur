# S01 — Project Scaffold — Research

**Date:** 2026-03-18

## Summary

This slice establishes the initial project scaffold for a Turkish trivia game targeting children 7–10. The primary requirements are a Next.js application with Tailwind CSS for rapid, accessible frontend styling, and UI labels/content fully in Turkish. The outcome is a minimal but functional web app serving as the base for subsequent slices.

The scaffold will feature a blank homepage, Turkish labeling, and tailwind.config ready for distinctive, high-contrast category themes to be elaborated in later milestones. Initial files for category constants and core layout will be created, enabling downstream work.

## Recommendation

Use Next.js (per D001) to maximize performance, enable static export, and support later Android containerization. Tailwind CSS (D002) ensures rapid styling with kid-friendly, high-contrast visuals. All UI and labels should default to Turkish (R001). Avoid hand-rolling CSS or build config — follow standard Next.js/Tailwind patterns.

## Implementation Landscape

### Key Files

- `pages/index.tsx` — Blank Turkish homepage; confirms Next.js and Tailwind setup.
- `tailwind.config.js` — Category color palette and contrast settings, ready for expansion.
- `constants.ts` — Category definitions (names, colors, CSV file paths) for trivia questions.
- `components/Layout.tsx` — Basic layout wrapper with Turkish application title.

### Build Order

1. Bootstrap Next.js app with Tailwind CSS (recommended: `npx create-next-app` + Tailwind installation).
2. Confirm Turkish content appears on homepage (`pages/index.tsx`).
3. Create `constants.ts` for six trivia categories with Turkish names, high-contrast color codes, and CSV file paths.
4. Add minimal `components/Layout.tsx` — app wrapper, Turkish app branding.
5. Set up `tailwind.config.js` for category color palette & contrast, with comments to guide later theme work.

### Verification Approach

- Run `npm run dev` and load `http://localhost:3000` — homepage displays Turkish welcome/title.
- Inspect Tailwind config and constants; confirm category data is present and colors are correct.
- No backend/server; confirm static export readiness via `next export` (optional at this stage).

## Don't Hand-Roll

| Problem         | Existing Solution | Why Use It       |
|-----------------|------------------|------------------|
| Styling/theme   | Tailwind CSS     | Fast, accessible |
| Frontend        | Next.js          | Static export, integration with Capacitor |

## Constraints

- Must use Next.js with static export capability (required for Capacitor later).
- All UI and content must be in Turkish from initial commit.
- Tailwind config must allow high-contrast, kid-optimized themes.

## Common Pitfalls

- **Incorrect Turkish encoding:** Use UTF-8 in CSV and all project files to prevent text glitches.
- **Low contrast or small text:** Tailwind configs must be adapted for large, bold visuals suitable for kids.

## Open Risks

- None material for scaffold, but validate all Turkish characters on homepage and in early category constants.

## Skills Discovered

| Technology    | Skill           | Status      |
|---------------|-----------------|-------------|
| Frontend      | frontend-design | installed   |

## Dependency Slice Summaries

- (none)

Slice S01 researched.