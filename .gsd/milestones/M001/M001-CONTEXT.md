# M001: Core Trivia Engine — Context

**Gathered:** 2026-03-18
**Status:** Ready for planning

## Project Description

A digital trivia game in Turkish for kids 7-10. It uses an endless mode where the player tries to achieve the highest possible streak. The game ends on the first wrong answer. 

## Why This Milestone

To establish the primary game loop: loading questions, presenting multiple-choice answers, and managing the "correct/wrong" logic. This milestone focuses on getting the core functionality working and playable on a browser.

## User-Visible Outcome

### When this milestone is complete, the user can:

- Open the web app and start a trivia game.
- See a random question from one of the 6 categories (Science, Geography, etc.).
- Pick an answer from four choices.
- See their current streak increase with each correct answer.
- Experience a "Game Over" screen when they pick the wrong answer.

### Entry point / environment

- Entry point: Browser URL (http://localhost:3000 during development).
- Environment: Local web server (Next.js).
- Live dependencies: None (all CSV data is bundled).

## Completion Class

- Contract complete means: All 6 CSV question files can be loaded, parsed, and their content accessed by the game loop.
- Integration complete means: The category randomizer, question display, and answer verification work together to create a continuous game experience.

## Final Integrated Acceptance

To call this milestone complete, we must prove:

- A player can answer at least 10 questions correctly in a row and see their score reach 10.
- When the player intentionally picks the wrong answer, the game clearly ends.
- The UI is fully in Turkish.

## Risks and Unknowns

- **CSV Character Encoding:** Turkish characters (ö, ç, ş, ı, ğ, ü) must be handled correctly by the parser to ensure readability for kids.
- **Endless Shuffling:** Ensuring questions don't repeat too frequently in a long session.

## Existing Codebase / Prior Art

- `trivial_pursuit_*.csv` — Source data for 6 categories: Bilim, Coğrafya, Eğlence, Sanat, Spor, Tarih.

## Relevant Requirements

- R001: Turkish Interface & Content
- R002: 6 Trivia Categories
- R003: Endless Mode
- R008: Offline Play Support

## Technical Constraints

- Must work in a browser without any backend server (fully static export later).
- Needs large text and high-contrast colors suitable for children 7-10.

## Integration Points

- PapaParse (for CSV processing).
- Tailwind CSS (for the 6 distinct category themes).
