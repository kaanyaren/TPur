---
id: S05
parent: M001
milestone: M001
provides:
  - Static export configuration in next.config.ts
  - Unoptimized images (required for static export)
  - Preparation for Capacitor integration
requires:
  - slice: S04
    provides: Full game loop
affects: [M004]
key_files:
  - next.config.ts
key_decisions:
  - "Static export mode for offline and Capacitor compatibility"
patterns_established:
  - "Next.js Static HTML Export"
drill_down_paths:
  - .gsd/milestones/M001/slices/S05/S05-PLAN.md
duration: 10min
verification_result: pass
completed_at: 2026-03-18T14:50:00Z
---

# S05: Static Export Primes

**Enabled static HTML export for the Next.js application**

## What Happened

The `next.config.ts` was updated to use `output: 'export'`, allowing the application to be built as a standalone static site. This is a critical prerequisite for wrapping the application into a native Android APK using Capacitor in a later milestone. Image optimization was disabled (`unoptimized: true`) as required for static exports.

## Deviations
None.

## Files Created/Modified
- `next.config.ts` — Updated configuration.
