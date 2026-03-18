# M004: Android Native Build — Context

**Gathered:** 2026-03-18
**Status:** Ready for planning

## Project Description

Milestone 4 wraps the Next.js trivia game into a native Android container using Capacitor, making it a "real" app that can be installed on Android devices.

## Why This Milestone

To satisfy the user's requirement for a native Android application. This allows the game to reside in the app drawer, be pinned to the home screen, and operate with the performance and UX expectations of a native app.

## User-Visible Outcome

### When this milestone is complete, the user can:

- Run a build script to generate a Capacitor project.
- Open the project in Android Studio or build it via Gradle.
- Install the resulting APK on an Android device.

### Entry point / environment

- Entry point: `android/app/src/main/res/values/strings.xml` (App Name).
- Environment: Next.js + Capacitor + Android SDK.

## Completion Class

- Contract complete means: The Capacitor bridge is correctly initialized and points to the `out/` directory of the Next.js build.
- Integration complete means: The `npx cap sync` command successfully generates the `android/` directory and prepares it for a build.

## Final Integrated Acceptance

To call this milestone complete, we must prove:
- The project is fully configured for Capacitor.
- The `android/` directory exists and contains the necessary Gradle and manifest files.
- The app name and package ID are correctly set to Turkish/Kids context.

## Risks and Unknowns

- **Build Environment:** The current AI environment lacks the Android SDK, so the final "Build APK" step must be verified conceptually and through valid file structure.

## Relevant Requirements

- R007: Android Native Build (Capacitor)
- R008: Offline Play Support (Prerequisite for standalone APK)

## Integration Points

- Capacitor CLI.
- Next.js `output: 'export'`.
