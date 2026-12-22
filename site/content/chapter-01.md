# Chapter 1: Before the First Serve
*Turning a tennis question into a machine learning problem.*

## From the couch to the model

“Who do you think will win?”

My roommate backs Novak Djokovic. I prefer João Fonseca. Before either of us reaches for statistics, we already have a favorite.

Imagine a hypothetical match between them on clay. No actual fixture, current form assessment, or real win probability is implied. Our disagreement gives us a question to investigate:

**Using information available before the match, how could we estimate the probability that one player wins?**

Picking a favorite is a starting judgment. It is not yet a model.

## Make your call

Three questions can arise from the same match:

| Question | Illustrative answer | Task |
|---|---|---|
| How fast will the next serve be? | 185 km/h | Regression |
| Who will win? | Player A | Classification |
| How likely is Player A to win? | 65% | Probability estimation for a binary outcome |

These numbers are teaching examples, not player statistics.

A probability estimate can become a classification by applying a threshold. But the label loses information: “Player A wins” might mean a narrow favorite or an overwhelming one.

For this project, we focus on pre-match win probability.

## Freeze the clock

It is five minutes before the first serve. What information can we use?

| Candidate feature | Available now? | Why |
|---|---|---|
| Match surface | Yes | Known before play |
| Serve statistics from completed previous matches | Yes, if already recorded | Historical information |
| Days since each player's last match | Yes | Calculated from past dates |
| Total aces in the upcoming match | No | Depends on future play |
| Final match duration | No | Known only after the match ends |

The last two might help explain a result afterward. They cannot support an honest pre-match forecast.

Using unavailable future information is a form of **data leakage**. It can make an experiment look impressive while making the model unusable for its intended task.

**Freeze the information at the moment you make the prediction.**

After the first set, the first-set score becomes available. The eventual match duration still does not. Using the first-set score changes the task to an in-match forecast.

## One historical match becomes one example

To show the data structure without inventing statistics about real players, use a fictional record:

| Field | Synthetic value |
|---|---|
| Player A | Alex |
| Player B | Jamie |
| Pre-match rating difference, A minus B | +80 |
| Rest-day difference, A minus B | -2 |
| Surface | Clay |
| Did Player A win? | 1 |

The input features form \(x\). The observed result is the label \(y\):

\[
y=
\begin{cases}
1 & \text{if Player A wins}\\
0 & \text{if Player A loses}
\end{cases}
\]

A historical match does not give us its true pre-match win probability. It gives us one realized outcome. We try to learn probability patterns across many matches.

Keep the target definition explicit. For example, if a future dataset includes retirements or walkovers, decide and document how to handle them before evaluating the model.

## Under the math

Our target is:

\[
p(x)=P(Y=1\mid X=x)
\]

Read this as: the probability that Player A wins, given the information in \(x\).

A model produces an estimate:

\[
\hat p=f_\theta(x)
\]

- \(x\): available match information.
- \(\theta\): parameters learned from training data.
- \(\hat p\): estimated win probability.

We have not chosen a model family yet. First we define what to predict and which information is admissible.

## The favorite loses. Was the model wrong?

Suppose a hypothetical model gives Player A a 70% chance of winning. Player B wins.

One outcome does not establish that the probability estimate was poor. A 70% win probability leaves a 30% chance of losing.

We need many forecasts made before their outcomes were known. Among matches assigned probabilities near 70%, do the selected players win roughly 70% of the time? Does the model improve on a simple baseline?

This first question concerns calibration. It is one part of evaluation, not the whole story.

A probability forecast describes uncertainty. It does not promise an outcome.

## Where the setup can fail

- Features may omit useful information such as fatigue or injury.
- Past matches may not represent future conditions.
- A data field labeled “rating” might have been updated after the match.
- An association with winning does not establish an effective intervention.
- A favorite-player selection is not evidence that a player has a higher true win probability.

## Explain it back

1. What does a 65% forecast tell you that “Player A will win” does not?
2. Why can previous-match ace counts be valid while the upcoming match's final ace count is not?
3. If labels are only wins and losses, what are we learning across many matches?
4. Which new information becomes available after set one? Which still remains in the future?

### Suggested explanations

1. The forecast quantifies estimated uncertainty; the class alone hides its magnitude.
2. The distinction is information availability at the prediction moment.
3. We estimate the relationship between observable features and the conditional probability of winning.
4. The first-set score is available; the final result and total duration are still unknown.

## Next: The Perfect Fit Trap

We have a task, inputs, and an outcome. Many rules could connect them.

**Why trust one model over another if both explain historical observations equally well?**

That is where fitting and generalization begin.

---

## Implementation storyboard (not yet built)

1. **Pick your player:** original Djokovic/Fonseca miniature figures; accessible buttons; no numerical prediction. State: no selection, Djokovic selected, or Fonseca selected. Allow changing the selection.
2. **Choose the question:** three task buttons update an illustrative output and explanation.
3. **Freeze the clock:** buttons for pre-match, end of set one, and match completion. Each feature has an availability timestamp and a short explanation. At completion, explicitly say the original outcome is already known and cannot constitute a pre-match forecast.
4. **Build one example:** reveal feature fields first; show the label as the later observed outcome. No fake statistics attached to real players.
5. **Probability simulation:** explicitly synthetic, independent Bernoulli trials under a fixed probability. Show probability, seed, number of trials, wins, and observed frequency. Provide step, run, pause, and reset. Do not force exactly 70 wins in 100 trials.
6. **Math and reflection:** expandable, keyboard accessible, readable without animation.

Acceptance: correct availability at every time point; reproducible simulation; no stale outcomes after reset or parameter change; semantic labels; touch support; reduced motion; no live-data claims.

