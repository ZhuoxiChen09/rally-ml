# Project notes

Design goals, release checklist, and data rules for anyone working on Rally ML. Visitors can start with the [README](../README.md).

## Experience we are building

An English-language, question-led learning website. Each lesson follows:

1. A tennis situation.
2. An initial judgment.
3. An interactive experiment.
4. An explanation of the result.
5. Optional mathematics.
6. Assumptions and limitations.
7. Reflection questions.
8. A bridge to the next lesson.

### Opening scene

A clay court at dusk: forest-green surroundings, terracotta court, warm cream text, tennis-ball yellow accents. Two original miniature pixel-style characters represent Djokovic and Fonseca. The reader chooses who to back before seeing data. That choice is a fan preference, not a trained forecast.

Characters should use original designs and unbranded clothing, with names presented as text. Do not copy photographs, tournament graphics, sponsor logos, or existing game sprites. Pixel style is not itself a grant of rights. This is an independent educational project, not affiliated with or endorsed by the players.

### First interactions

- **Pick your player:** select Djokovic or Fonseca; change the choice at any time.
- **Choose the question:** compare serve-speed regression, winner classification, and win-probability estimation.
- **Freeze the clock:** inspect which features exist before the match, after set one, and after completion.
- **Probability is not a promise:** seeded synthetic outcomes illustrate uncertainty; no manufactured current odds.
- **Under the math:** expandable derivations and definitions.

Animation should communicate a change: feature availability, outcome accumulation, fitted curves, or shrinking coefficients. Respect reduced-motion preferences; provide pause/reset, keyboard operation, and tap alternatives to dragging.

## Implementation

Plain HTML, CSS, and JavaScript modules, with no package dependencies. Fonts (DM Sans and Libre Caslon Display) load from Google Fonts. Python notebooks for reproducible deeper experiments remain a proposal.

First release needs no accounts, backend, live tennis feed, or paid API. Keep calculations separate from UI components. A seed must reproduce simulations, and controls must never silently modify claimed historical player data.

## First release acceptance criteria

- [x] Implement the introduction and Chapter 1.
- [x] Create original miniature player figures and court background.
- [x] Make prediction timing and data leakage observable through interaction.
- [x] Include reproducible synthetic probability simulation.
- [x] Verify numerical behavior and show assumptions beside results.
- [ ] Test keyboard, mobile layout, and reduced-motion behavior.
- [x] Document local setup and reproducibility.
- [x] Publish only when a working build is ready; maintain truthful implementation status.

## Relationship to DEUCE

Rally ML explains the concepts through teaching experiments. DEUCE is a separate applied tennis modeling project. Do not copy its data or claim its metrics as results of this repository.

## Data and attribution

The Djokovic–Fonseca setup is hypothetical, not a scheduled-match claim. All teaching numbers are synthetic unless a source and permitted usage are documented. Player names provide narrative context, not evidence for current form or calibrated probabilities.
