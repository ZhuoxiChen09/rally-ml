# Rally ML

Learn machine learning by arguing about tennis.

### [▶ Play it in your browser](https://zhuoxichen09.github.io/rally-ml/)

No sign-up, nothing to install, and no machine learning experience needed. Chapter 1 takes about 10 minutes.

[![The Rally ML home page: "Every match tells a story", next to pixel art of two players on a clay court at sunset](docs/images/rally-ml-home.jpg)](https://zhuoxichen09.github.io/rally-ml/)

> My roommate trusts the legend. I'm backing the next generation. What would the data say?

## Where to click first

1. [Pick your players](https://zhuoxichen09.github.io/rally-ml/#roster). There are eight, from Djokovic to Fonseca. Choose any two.
2. [Play the forecast challenge](https://zhuoxichen09.github.io/rally-ml/#game). Decide which clues you could really know before the match, then put a number on who wins. Some of the clues are traps.
3. [Read the lesson](https://zhuoxichen09.github.io/rally-ml/#chapter). Drag the slider from before the match to full time and watch what a model is allowed to know.
4. [Replay a match 100 times](https://zhuoxichen09.github.io/rally-ml/#lab). Give your player a 65% chance and see how often they still lose.

If you only have two minutes, go straight to the forecast challenge.

## Why I made this

I love watching tennis, and I keep turning to my roommate with the same question: "Who do you think will win?"

My roommate backs Novak Djokovic. I prefer João Fonseca. Eventually I wanted to see how far I could get with data. What could past matches tell us? How would we turn that into a probability? And how would we know whether our predictions were any good?

Rally ML is me working through those questions, including what happens when the models get it wrong.

## What's coming

Chapter 1 is ready to play. The other nine are planned:

| | Chapter | What it's about |
|---|---|---|
| 1 | [Before the first serve](https://zhuoxichen09.github.io/rally-ml/#chapter) | Targets, features, uncertainty |
| 2 | The perfect fit trap | Linear models, fitting, and generalization |
| 3 | Keeping score on predictions | Loss functions, likelihood, and optimization |
| 4 | Learning the game, not the noise | Overfitting, bias, variance, and noise |
| 5 | Giving the model some restraint | Ridge, Lasso, and Elastic Net |
| 6 | Turning a score into a probability | Logistic regression, odds, and the sigmoid |
| 7 | A probability is not a promise | Log loss, Brier score, and calibration |
| 8 | From forecast to action | Expected costs, thresholds, and decisions |
| 9 | Predicting the next match honestly | Validation, temporal splits, and leakage |
| 10 | A tennis language assistant | Attention, language models, and grounding |

The [full curriculum](docs/curriculum.md) lists the 71 questions behind these chapters. Later extensions could cover Naive Bayes, SVM, trees and ensembles, clustering, neural networks, generative models, and reinforcement learning.

## Are these real predictions?

No. The matches and simulations are made up for teaching, and there is no trained model behind them. The one exception is a French Open scorecard used as a discussion prompt, which the site labels as not independently verified.

This is an independent fan project. It isn't affiliated with or endorsed by any player.

## Run it yourself

The site is plain HTML, CSS, and JavaScript with no build step. With Python 3, from the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Then open http://localhost:8000. Opening the HTML file directly won't work, because the site uses JavaScript modules.

To run the tests, you need Node.js:

```bash
cd site && npm test
```

| Path | Contents |
|---|---|
| `site/dist/` | The website source. Edit these files directly; they are not build output. |
| `site/dist/model.js` | Simulation, feature availability, and log loss, separate from the UI |
| `site/test.mjs` | Tests for `model.js` |
| [`content/chapter-01.md`](content/chapter-01.md) | The written version of Chapter 1 |
| [`docs/curriculum.md`](docs/curriculum.md) | Questions and experiments for all ten chapters |
| [`docs/project-notes.md`](docs/project-notes.md) | Design goals, release checklist, and data rules |

The website doesn't load the files in `content/` or `docs/`, so update both when a lesson changes. The chapter list above also appears in `site/dist/app.js`.

Pull requests run the tests. Every push to `main` runs them again and, if they pass, publishes `site/dist/` to GitHub Pages.
