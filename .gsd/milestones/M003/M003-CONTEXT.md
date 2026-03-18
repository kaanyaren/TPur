# M003: Visual Polish & UI — Context

**Gathered:** 2026-03-18
**Status:** Ready for planning

## Project Description

Milestone 3 focuses on making the Trivial Pursuit Kids Edition feel "juicy" and professionally finished for the target 7-10 age group.

## Why This Milestone

To increase engagement and positive reinforcement. Kids in this age group respond strongly to clear, satisfying feedback for correct answers and friendly, non-punishing feedback for errors.

## User-Visible Outcome

### When this milestone is complete, the user can:

- See a "confetti" or celebratory animation when they get a correct answer.
- Experience a "shake" or subtle visual cue when they get a wrong answer.
- Hear satisfying sound effects for correct/wrong answers (if audio is enabled).
- See smoother transitions between game screens.

### Entry point / environment

- Entry point: Throughout the game loop (Correct/Wrong/Menu transitions).
- Environment: Browser / Native App UI.

## Completion Class

- Contract complete means: All game transitions and feedback events (Correct/Wrong/GameOver) trigger their respective visual/audio animations.
- Integration complete means: The animations don't interfere with the speed of gameplay for quick-playing kids.

## Final Integrated Acceptance

To call this milestone complete, we must prove:
- Correct answers trigger a celebratory visual effect.
- Wrong answers trigger a clear "Oops" visual effect.
- The UI feels snappy and fun, with consistent themes across all 6 categories.

## Risks and Unknowns

- **Performance:** Too many animations (e.g., heavy confetti) might lag on older Android tablets.
- **Audio Autoplay:** Browsers often block sound until the first interaction.

## Relevant Requirements

- R006: Category-Specific Color Themes (Expanding polish)
- R003: Endless Mode (Enhancing feedback)

## Integration Points

- GameContainer.
- `framer-motion` or `canvas-confetti` (for animations).
