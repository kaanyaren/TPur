---
id: S04
parent: M001
milestone: M001
provides:
  - Category-specific play mode
  - Randomized "Mixed" play mode
  - Visual category buttons on Main Menu
requires:
  - slice: S03
    provides: Gameplay loop and UI
affects: [S05]
key_files:
  - src/components/GameContainer.tsx
key_decisions:
  - "Mixed mode chooses a random category for each question"
  - "Category-locked mode keeps the same category until Game Over"
patterns_established:
  - "State-driven category filtering in gameStore retrieval"
drill_down_paths:
  - .gsd/milestones/M001/slices/S04/S04-PLAN.md
duration: 20min
verification_result: pass
completed_at: 2026-03-18T14:40:00Z
---

# S04: Category Pick & Randomizer

**Enabled players to choose a specific category or play in mixed mode**

## What Happened

The Main Menu was redesigned to include large, colorful buttons for each of the 6 trivia categories. Clicking a category button locks the game into that category for the duration of the endless streak. A "Karışık Oyna" (Mixed Play) button was added to enable the original random-category-per-question behavior. The `GameContainer` state was updated to track the `activeCategoryId` and pass it to the `gameStore`.

## Deviations
None.

## Files Created/Modified
- `src/components/GameContainer.tsx` — Updated Menu UI and state logic.
