# Requirements

This file is the explicit capability and coverage contract for the project.

## Active

- (None)

## Validated

### R001 — Turkish Interface & Content
- Class: core-capability
- Status: validated
- Description: All user-visible text, buttons, and trivia content must be in Turkish.
- Why it matters: The target audience (kids 7-10 in Turkey) needs a native-language experience.
- Source: user
- Primary owning slice: M001/S01
- Validation: validated
- Notes: UI labels and constants created in Turkish.

### R002 — 6 Trivia Categories
- Class: core-capability
- Status: validated
- Description: Science (Bilim), Geography (Coğrafya), Entertainment (Eğlence), Arts (Sanat), Sports (Spor), and History (Tarih).
- Why it matters: Provides diverse educational content matching the Trivial Pursuit feel.
- Source: inferred
- Primary owning slice: M001/S02
- Validation: validated
- Notes: All 6 categories successfully parsed from CSV.

### R003 — Endless Mode
- Class: primary-user-loop
- Status: validated
- Description: Play until a wrong answer is given.
- Why it matters: Simple, engaging loop for kids that focuses on streak-building.
- Source: user
- Primary owning slice: M001/S03
- Validation: validated
- Notes: Score (streak) counting and Game Over logic implemented.

### R004 — Top 10 Highscore Table
- Class: core-capability
- Status: validated
- Description: Persistent leaderboard stored on the device.
- Why it matters: Allows kids to track their personal best or compete with friends/family.
- Source: user
- Primary owning slice: M002/S01
- Validation: validated
- Notes: `highscoreService` handles LocalStorage persistence.

### R005 — User Name Input for Scores
- Class: primary-user-loop
- Status: validated
- Description: Capture a name when a new highscore is achieved.
- Why it matters: Personalizes the competition.
- Source: user
- Primary owning slice: M002/S02
- Validation: validated
- Notes: Name entry UI only shown when eligible.

### R006 — Category-Specific Color Themes
- Class: quality-attribute
- Status: validated
- Description: High-contrast, color-coded themes and animations.
- Why it matters: Instant visual recognition and engaging UI for kids.
- Source: user
- Primary owning slice: M003/S01
- Validation: validated
- Notes: Integrated `framer-motion` and `canvas-confetti`.

### R007 — Android Native Build (Capacitor)
- Class: integration
- Status: validated
- Description: Wrap the web app into a native Android container (APK).
- Why it matters: Users want a native app experience on Android devices.
- Source: user
- Primary owning slice: M004/S01
- Validation: validated
- Notes: `android/` project created with Capacitor 6.

### R008 — Offline Play Support
- Class: operability
- Status: validated
- Description: The game must be fully playable without an internet connection.
- Why it matters: Kids often play on tablets without constant connectivity.
- Source: inferred
- Primary owning slice: M001/S05
- Validation: validated
- Notes: Bundled as a static export.

## Traceability

| ID | Class | Status | Primary owner | Supporting | Proof |
|---|---|---|---|---|---|
| R001 | core-capability | validated | M001/S01 | none | validated |
| R002 | core-capability | validated | M001/S02 | none | validated |
| R003 | primary-user-loop | validated | M001/S03 | none | validated |
| R004 | core-capability | validated | M002/S01 | none | validated |
| R005 | primary-user-loop | validated | M002/S02 | none | validated |
| R006 | quality-attribute | validated | M003/S01 | none | validated |
| R007 | integration | validated | M004/S01 | none | validated |
| R008 | operability | validated | M001/S05 | none | validated |

## Coverage Summary

- Active requirements: 0
- Mapped to slices: 0
- Validated: 8
- Unmapped active requirements: 0
