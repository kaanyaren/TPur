# M002: Persistence & Highscores

**Vision:** A persistent leaderboard that allows players to save their highscores with their names, creating a sense of competition and progress.

## Success Criteria

- [ ] A score-saving service for Top 10 highscores in LocalStorage.
- [ ] A name input UI on the Game Over screen when a Top 10 score is achieved.
- [ ] A dedicated Highscore table view accessible from the Main Menu.
- [ ] Leaderboard data persists across browser sessions.

## Key Risks / Unknowns

- **Empty State:** UI should handle a case with zero highscores elegantly.
- **Top 10 Trimming:** Logic to ensure only the highest 10 scores are kept.

## Proof Strategy

- **Empty State** → retire in S01 by proving the leaderboard shows a "Henüz skor yok" message when empty.
- **Top 10 Trimming** → retire in S01 by proving that an 11th score either enters the list and removes the 11th, or is ignored if too low.

## Verification Classes

- Contract verification: `highscoreService.ts` unit tests (simulated).
- Integration verification: Full loop from Game Over to Name Input to Leaderboard.
- UAT: User can save their score and see it in the Top 10.

## Milestone Definition of Done

This milestone is complete only when all are true:
- The Top 10 leaderboard correctly stores and displays the highest scores and their names.
- A player is prompted for their name only if their score qualifies for the Top 10.
- Scores persist after a hard page refresh.

## Requirement Coverage

- Covers: R004, R005
- Leaves for later: R006, R007

## Slices

- [ ] **S01: Highscore Service Logic** `risk:low` `depends:[]`
  > After this: A `highscoreService` that can add, get, and sort Top 10 scores from LocalStorage.
- [ ] **S02: Name Entry UI** `risk:medium` `depends:[S01]`
  > After this: A kid-friendly name input on the Game Over screen with a "Kaydet" button.
- [ ] **S03: Highscore Leaderboard View** `risk:low` `depends:[S02]`
  > After this: A dedicated screen accessible from the Menu showing the Top 10 names and scores.

## Boundary Map

### S01 → S02
Produces:
- `lib/highscoreService.ts` -> `saveScore`, `getHighscores`, `checkIfHighscore`

Consumes: nothing

### S02 → S03
Produces:
- `components/NameInput.tsx` -> Reusable input component for names

Consumes from S01:
- `highscoreService.ts` -> `saveScore`
