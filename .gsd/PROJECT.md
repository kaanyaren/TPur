# Trivial Pursuit Kids Edition (Türkçe)

## What This Is

A digital trivia game in Turkish, specifically designed for kids aged 7-10. It uses an endless mode where the player tries to break their own highscore by answering questions correctly. Each wrong answer ends the game and saves the score to a local Top 10 leaderboard.

## Core Value

Engaging, educational fun for kids with a "one-wrong-and-you're-out" challenge that builds persistence and general knowledge.

## Current State

Completed. The app is a fully functional Next.js static site, wrapped with Capacitor 6 for native Android portability. 1,500+ questions across 6 categories are integrated.

## Architecture / Key Patterns

- **Next.js (Static Export):** Core application framework, built for offline performance and native portability.
- **Tailwind CSS:** For high-contrast, category-coded visual themes.
- **Capacitor 6:** For native Android portability (APK production).
- **LocalStorage:** For persistent, local Top 10 highscore tracking.
- **PapaParse:** For client-side CSV parsing of question banks.
- **Framer Motion & Confetti:** For high-energy visual feedback (juice).

## Capability Contract

See `.gsd/REQUIREMENTS.md` for the explicit capability contract, requirement status, and coverage mapping.

## Milestone Sequence

- [x] M001: Core Trivia Engine — CSV parsing, random/category question loop, and endless game logic.
- [x] M002: Persistence & Highscores — Player name input and persistent Top 10 leaderboard.
- [x] M003: Visual Polish & UI — High-contrast themes, confetti, and smooth transitions.
- [x] M004: Android Native Build — Capacitor 6 integration and Android project configuration.
