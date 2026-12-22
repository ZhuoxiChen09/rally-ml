# Rally ML
### Learn machine learning through tennis.

> My roommate trusts the legend. I'm backing the next generation. What would the data say?

## Why this exists

As a tennis fan, I love every serve, every rally, and every winner. Watching the incredible skill and relentless grind on court, I keep turning to my roommate with the same question:

**“Who do you think will win?”**

Eventually, I wanted to see how far I could get with data. What could past matches tell us? How would we turn that information into a probability? And how would we know whether our predictions were any good?

That curiosity became this little project. Through tennis examples and interactive experiments, I'll walk you through how we can model the game—and what happens when our models get it wrong.

My roommate backs Novak Djokovic. I prefer João Fonseca. Their hypothetical matchup gives us a place to start.

## Status

Chapter 1 is a working interactive website, in [`site/`](site/). It includes a choice of eight players, a three-match forecast challenge, a prediction-time slider, and a seeded 100-match simulator. Chapters 2–10 are planned.

There is no trained matchup model. The forecasts and simulations are synthetic. The one exception to synthetic numbers is a French Open scorecard shown as a discussion prompt, which the site labels as not independently verified. Any future numerical examples must be labeled as simulated or sourced.

- [Chapter 1: Before the First Serve](content/chapter-01.md)
- [Full question-to-concept map](docs/curriculum.md)

## Run locally

The site is static: no install or build step. From the repository root, with Python 3:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Then open http://localhost:8000. Serve it over HTTP rather than opening the file directly, because it uses JavaScript modules.

Run the tests with Node.js:

```bash
cd site && npm test
```

| Path | Contents |
|---|---|
| `site/dist/` | The website source: HTML, CSS, JavaScript, and images. Edit these files directly; they are not build output. |
| `site/dist/model.js` | Simulation, feature availability, and log loss, separate from the UI |
| `site/test.mjs` | Tests for `model.js` |
| `content/`, `docs/` | Chapter 1 text and the curriculum. The website does not load these files, so update both when the content changes. |

## GitHub Pages

The target address is https://zhuoxichen09.github.io/rally-ml/. To enable deployment, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.

Pull requests to `main` run the tests only. Pushes to `main` and manual runs of the **GitHub Pages** workflow from `main` run the tests first. If they pass, the workflow publishes the contents of `site/dist/` unchanged, with no build step.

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
- [ ] Publish only when a working build is ready; maintain truthful implementation status.

## Roadmap

1. Define the prediction problem.
2. Fitting and generalization.
3. Losses and likelihood.
4. Bias, variance, and noise.
5. Ridge, Lasso, and Elastic Net.
6. Logistic regression.
7. Probability evaluation and calibration.
8. Decisions under uncertainty.
9. Honest validation.
10. A grounded tennis language assistant.

Later extensions: Naive Bayes, SVM, trees and ensembles, clustering, neural networks, generative models, and reinforcement learning.

## Relationship to DEUCE

Rally ML explains the concepts through teaching experiments. DEUCE is a separate applied tennis modeling project. Do not copy its data or claim its metrics as results of this repository.

## Data and attribution

The Djokovic–Fonseca setup is hypothetical, not a scheduled-match claim. All teaching numbers are synthetic unless a source and permitted usage are documented. Player names provide narrative context, not evidence for current form or calibrated probabilities.
