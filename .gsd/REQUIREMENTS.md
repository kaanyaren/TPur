# Requirements

This file is the explicit capability and coverage contract for the project.

## Active

### R001 — Turkish Interface & Content
- Class: core-capability
- Status: active
- Description: All user-visible text, buttons, and trivia content must be in Turkish.
- Why it matters: The target audience (kids 7-10 in Turkey) needs a native-language experience.
- Source: user
- Primary owning slice: M001/S01
- Supporting slices: none
- Validation: mapped
- Notes: Uses existing CSV question banks.

### R002 — 6 Trivia Categories
- Class: core-capability
- Status: active
- Description: Science (Bilim), Geography (Coğrafya), Entertainment (Eğlence), Arts (Sanat), Sports (Spor), and History (Tarih).
- Why it matters: Provides diverse educational content matching the Trivial Pursuit feel.
- Source: inferred
- Primary owning slice: M001/S02
- Supporting slices: none
- Validation: mapped
- Notes: Each category has its own CSV file.

### R003 — Endless Mode
- Class: primary-user-loop
- Status: active
- Description: Play until a wrong answer is given.
- Why it matters: Simple, engaging loop for kids that focuses on streak-building.
- Source: user
- Primary owning slice: M001/S03
- Supporting slices: none
- Validation: mapped
- Notes: Wrong answer ends the game immediately.

### R004 — Top 10 Highscore Table
- Class: core-capability
- Status: active
- Description: Persistent leaderboard stored on the device.
- Why it matters: Allows kids to track their personal best or compete with friends/family.
- Source: user
- Primary owning slice: M002/S01
- Supporting slices: none
- Validation: mapped
- Notes: Uses LocalStorage.

### R005 — User Name Input for Scores
- Class: primary-user-loop
- Status: active
- Description: Capture a name when a new highscore is achieved.
- Why it matters: Personalizes the competition.
- Source: user
- Primary owning slice: M002/S02
- Supporting slices: none
- Validation: mapped
- Notes: Required before saving to highscore table.

### R006 — Category-Specific Color Themes
- Class: quality-attribute
- Status: active
- Description: High-contrast, color-coded themes (e.g., Green for Science).
- Why it matters: Instant visual recognition of categories and engaging UI for kids.
- Source: user
- Primary owning slice: M003/S01
- Supporting slices: none
- Validation: mapped
- Notes: Should include kid-friendly icons.

### R007 — Android Native Build (Capacitor)
- Class: integration
- Status: active
- Description: Wrap the web app into a native Android container (APK).
- Why it matters: Users want a native app experience on Android devices.
- Source: user
- Primary owning slice: M004/S01
- Supporting slices: none
- Validation: mapped
- Notes: Uses Capacitor to target Android SDK.

### R008 — Offline Play Support
- Class: operability
- Status: active
- Description: The game must be fully playable without an internet connection.
- Why it matters: Kids often play on tablets without constant connectivity.
- Source: inferred
- Primary owning slice: M001/S05
- Supporting slices: none
- Validation: mapped
- Notes: All questions must be bundled in the app.

## Traceability

| ID | Class | Status | Primary owner | Supporting | Proof |
|---|---|---|---|---|---|
| R001 | core-capability | active | M001/S01 | none | mapped |
| R002 | core-capability | active | M001/S02 | none | mapped |
| R003 | primary-user-loop | active | M001/S03 | none | mapped |
| R004 | core-capability | active | M002/S01 | none | mapped |
| R005 | primary-user-loop | active | M002/S02 | none | mapped |
| R006 | quality-attribute | active | M003/S01 | none | mapped |
| R007 | integration | active | M004/S01 | none | mapped |
| R008 | operability | active | M001/S05 | none | mapped |

## Coverage Summary

- Active requirements: 8
- Mapped to slices: 8
- Validated: 0
- Unmapped active requirements: 0
