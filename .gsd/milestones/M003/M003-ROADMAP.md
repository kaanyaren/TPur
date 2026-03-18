# M003: Visual Polish & UI

**Vision:** A "juicy" trivia experience that provides satisfying, high-energy feedback for kids, making every correct answer feel like a celebration.

## Success Criteria

- [ ] Confetti celebration on correct answers.
- [ ] Screen shake or subtle "Oops" feedback on wrong answers.
- [ ] Animated screen transitions (Framer Motion).
- [ ] More polished "Game Over" and Menu screens.
- [ ] Correct/Wrong sound effects (if possible/enabled).

## Key Risks / Unknowns

- **Performance:** Complex animations should not lag on budget Android tablets.
- **Visual Clutter:** Avoid distracting the player from the trivia content itself.

## Proof Strategy

- **Screen Transitions** → retire in S01 by proving the menu smoothly slides into the game view.
- **Confetti/Shake** → retire in S02 by proving the feedback is instant and visually clear.

## Verification Classes

- Integration verification: Transitions, animations, and sound triggers.
- UAT: Kid-tested (simulated) feel of "juice" and reward.

## Milestone Definition of Done

This milestone is complete only when all are true:
- Correct and Wrong answers have distinct, high-energy animations.
- The UI transitions feel smooth and modern.
- Visual elements (buttons, icons, scores) have consistent, high-contrast styles.

## Requirement Coverage

- Covers: R006, R003
- Leaves for later: R007

## Slices

- [ ] **S01: Animated Transitions** `risk:low` `depends:[]`
  > After this: Smooth fades and slides between screens using Framer Motion.
- [ ] **S02: Gameplay Juice** `risk:medium` `depends:[S01]`
  > After this: Confetti on Correct, Shake on Wrong, and animated Score numbers.
- [ ] **S03: Theme Refinement** `risk:low` `depends:[S02]`
  > After this: Polished buttons, icons, and final high-contrast theme adjustments.

## Boundary Map

### S01 → S02
Produces:
- `components/AnimatedLayout.tsx` -> Core wrapper for transitions

Consumes: nothing

### S02 → S03
Produces:
- `lib/juice.ts` -> Logic for triggering confetti and shake

Consumes from S01:
- `GameContainer` -> Integration points for Correct/Wrong animations
