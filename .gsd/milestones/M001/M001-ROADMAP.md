# M001: Core Trivia Engine

**Vision:** A stable, performant trivia engine in Turkish that handles 6 categories in an endless "one-wrong-and-you're-out" mode.

## Success Criteria

- [ ] All 6 CSV categories loaded and playable.
- [ ] Endless mode correctly tracks streaks and ends on the first wrong answer.
- [ ] UI is fully in Turkish and optimized for kids 7-10.
- [ ] Dynamic color-coding and icons switch based on the active question's category.

## Key Risks / Unknowns

- **CSV Encoding:** Turkish characters must be correctly parsed and displayed.
- **Randomization:** Questions must be shuffled effectively to avoid repetition.

## Proof Strategy

- **CSV Encoding** → retire in S02 by proving all Turkish characters display correctly in the UI.
- **Randomization** → retire in S03 by proving a user can play 20+ questions without seeing a repeat.

## Verification Classes

- Contract verification: Question parsing logic and streak counting.
- Integration verification: Seamless transition between questions and categories.
- Operational verification: Static export capability (prerequisite for Capacitor).

## Milestone Definition of Done

This milestone is complete only when all are true:
- Core game loop (Question -> Answer -> Result -> Next) is 100% functional.
- All 6 categories are correctly mapped to their respective CSV files.
- The UI follows the Turkish language and high-contrast requirement.

## Requirement Coverage

- Covers: R001, R002, R003, R008
- Leaves for later: R004, R005, R006, R007

## Slices

- [ ] **S01: Project Scaffold** `risk:low` `depends:[]`
  > After this: A blank Next.js app with Tailwind CSS and Turkish UI labels.
- [ ] **S02: CSV Question Parser** `risk:medium` `depends:[S01]`
  > After this: Questions from all 6 categories loaded, parsed, and ready for retrieval.
- [ ] **S03: Endless Game Loop** `risk:high` `depends:[S02]`
  > After this: Playable trivia with scoring, category selection, and Game Over logic.
- [ ] **S04: Responsive UI for Kids** `risk:medium` `depends:[S03]`
  > After this: High-contrast buttons, large text, and clear "Correct/Wrong" feedback.
- [ ] **S05: Static Export Primes** `risk:low` `depends:[S04]`
  > After this: The app can be exported as a static site (preparation for Capacitor).

## Boundary Map

### S01 → S02
Produces:
- `constants.ts` -> Category definitions (names, colors, file paths)
- `components/Layout.tsx` -> Core UI wrapper

Consumes: nothing

### S02 → S03
Produces:
- `lib/parser.ts` -> CSV to JSON logic
- `lib/store.ts` -> In-memory question bank

Consumes from S01:
- `constants.ts` -> File paths for CSV files

### S03 → S04
Produces:
- `hooks/useGame.ts` -> Core game logic (streak, current question, validation)

Consumes from S02:
- `lib/store.ts` -> Question retrieval methods
