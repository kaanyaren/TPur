# M004: Android Native Build

**Vision:** A native Android application wrapper for the Trivial Pursuit Kids Edition, enabling it to function as a standalone app on any Android device.

## Success Criteria

- [ ] Capacitor initialized in the project.
- [ ] Android platform added to the project.
- [ ] Build configuration that points to the Next.js `out/` directory.
- [ ] App name and package ID configured in Turkish context.

## Key Risks / Unknowns

- **Asset Paths:** Next.js static exports must use relative paths to work correctly in a local Android WebView.

## Proof Strategy

- **Capacitor Init** → retire in S01 by proving the `capacitor.config.ts` exists and is correct.
- **Android Sync** → retire in S01 by proving the `android/` directory is successfully generated.

## Verification Classes

- Integration verification: `npx cap sync` command and file existence checks.
- Build verification: Gradle file structure and manifest attributes.

## Milestone Definition of Done

This milestone is complete only when all are true:
- The project can be successfully exported as a static site and synced to a native Android project.
- The `android/` folder is populated with valid Java/Kotlin source and Gradle build files.
- The app icon and name are correctly set in the Android manifest.

## Requirement Coverage

- Covers: R007
- Leaves for later: none

## Slices

- [ ] **S01: Capacitor Initialization** `risk:low` `depends:[]`
  > After this: A project with `capacitor.config.ts` and the `android/` native folder.
- [ ] **S02: Android Config & App Name** `risk:low` `depends:[S01]`
  > After this: App named "Bilgi Yarışması" with package ID `com.tpur.kids`.
- [ ] **S03: Build & Sync Script** `risk:low` `depends:[S02]`
  > After this: A `npm run build:android` script that exports and syncs the app in one go.

## Boundary Map

### S01 → S02
Produces:
- `capacitor.config.ts` -> App configuration
- `android/` -> Native Android project

Consumes: nothing

### S02 → S03
Produces:
- `android/app/src/main/res/values/strings.xml` -> App display name

Consumes from S01:
- `package.json` -> Script integration points
