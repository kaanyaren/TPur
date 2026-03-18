# Trivial Pursuit Kids Edition (Türkçe)

## What This Is

A digital trivia game in Turkish, specifically designed for kids aged 7-10. It uses an endless mode where the player tries to break their own highscore by answering questions correctly. Each wrong answer ends the game and saves the score to a local Top 10 leaderboard.

## Core Value

Engaging, educational fun for kids with a "one-wrong-and-you're-out" challenge that builds persistence and general knowledge.

## Current State

Initial planning. 6 CSV files with ~1,500 questions in Turkish are available in the repository root.

## Architecture / Key Patterns

- **Next.js (Static Export):** Core application framework, built for offline performance and native portability.
- **Tailwind CSS:** For high-contrast, category-coded visual themes.
- **Capacitor:** For native Android portability (APK production).
- **LocalStorage:** For persistent, local Top 10 highscore tracking.
- **PapaParse:** For client-side CSV parsing of question banks.

## Capability Contract

See `.gsd/REQUIREMENTS.md` for the explicit capability contract, requirement status, and coverage mapping.

## Milestone Sequence

- [ ] M001: Core Trivia Engine — CSV parsing, random category selection, and the endless game loop.
- [ ] M002: Persistence & Highscores — Player name input and persistent Top 10 leaderboard.
- [ ] M003: Visual Polish & UI — High-contrast category themes, animations, and kid-friendly icons.
- [ ] M004: Android Native Build — Capacitor integration and APK generation.
