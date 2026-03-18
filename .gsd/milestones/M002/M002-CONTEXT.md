# M002: Persistence & Highscores — Context

**Gathered:** 2026-03-18
**Status:** Ready for planning

## Project Description

Milestone 2 handles the persistence and social competitive aspect of the Trivial Pursuit Kids Edition. It allows kids to see their achievements on a local Top 10 leaderboard.

## Why This Milestone

To give the game a sense of achievement and replayability. Without persistence, scores are lost on refresh, which removes the incentive for kids to keep playing and improving their knowledge.

## User-Visible Outcome

### When this milestone is complete, the user can:

- After a game over, if their score is high enough, they are prompted to enter their name.
- View a Top 10 Highscore table from the main menu.
- See their scores persist even after closing and reopening the browser or app.

### Entry point / environment

- Entry point: Main Menu "En Yüksek Puanlar" button and Game Over "Kaydet" flow.
- Environment: Browser (LocalStorage) / Native Storage later.
- Live dependencies: None.

## Completion Class

- Contract complete means: A score-saving service can successfully insert, sort, and trim a Top 10 list in LocalStorage.
- Integration complete means: The Game Over screen correctly identifies a new highscore and handles the name entry/saving flow.

## Final Integrated Acceptance

To call this milestone complete, we must prove:
- A user can play, get a score, save it with their name, and see it in the Top 10 leaderboard.
- The leaderboard correctly sorts scores (highest first).
- The leaderboard persists after a page reload.

## Risks and Unknowns

- **Storage Limit:** LocalStorage has a limit, though a Top 10 list is tiny.
- **Empty State:** Handling the leaderboard when no scores have been saved yet.

## Relevant Requirements

- R004: Top 10 Highscore Table
- R005: User Name Input for Scores

## Integration Points

- GameContainer (GameOver state).
- Browser LocalStorage API.
