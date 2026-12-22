# Rally ML: Question-to-Concept Map

This is a content backlog derived from our learning discussion, not a claim that all lessons or experiments are implemented. Chapter 1 has a prose draft; the remaining chapters are outlines. The ordering is pedagogical, not a strict invention timeline.

## 1. Before the First Serve
1. Are predicting serve speed, a winner, and win probability the same task? — Regression, classification, probability estimation.
2. What information should describe a match? — Features and labels.
3. Can a pre-match model use this match's final serve statistics? — Prediction timing and leakage.
4. Does an upset mean no useful pattern exists? — Signal and noise.
5. Can adding injury information make some “noise” predictable? — Conditional information and residual uncertainty.

Experiment: place features on a prediction-time timeline.

## 2. The Perfect Fit Trap
6. How can training records predict a new serve speed? — Function approximation.
7. Why begin with a straight line? — Linear regression and inductive bias.
8. Why can many curves explain the same observations? — Finite samples and underdetermination.
9. Why can equally good training fits disagree on unseen cases? — Generalization, interpolation, extrapolation.
10. How do a model, its parameters, and an optimizer differ? — Learning-system components.

Experiment: reveal two functions that match the same three synthetic points but disagree outside them. Use f1(x)=2x and f2(x)=2x+100(x-1)(x-2)(x-3). At x=4 their predictions are 8 and 608. Label this as a constructed example, not an empirical athletic relationship.

## 3. Keeping Score on Predictions
11. Can a 10 km/h overestimate cancel a 10 km/h underestimate? — Loss design.
12. Why square errors? — MSE and large-error penalties.
13. What if one speed sensor reading is an outlier? — Robustness and MAE.
14. Are the mean and median the same prediction target? — Conditional estimands.
15. Why can minimizing squared error correspond to maximizing likelihood? — Gaussian observation model.
16. How do parameters know which way to move? — Gradients and optimization.

Experiment: move an outlier and compare squared-error and absolute-error fits. Explain assumptions without presenting normal errors as a requirement to compute least squares.

## 4. Learning the Game, Not the Noise
17. Is a model that explains every historical upset necessarily better? — Overfitting.
18. Can a model be too simple to capture useful structure? — Underfitting.
19. Why can a larger nested model family achieve no worse optimal training loss? — Hypothesis spaces.
20. Must lower training error mean lower test error? — Generalization gap.
21. Why can resampling historical matches change the fitted model? — Estimation variance.
22. Should we prefer an unbiased but unstable prediction or a slightly biased stable one? — Bias–variance tradeoff.
23. Why does uncertainty remain even at a true 70% win probability? — Conditional noise variance.

Experiment: fit across independently sampled datasets and show predictions at one fixed input. Distinguish variability across fitted models from variation across players. Restrict the standard bias-squared + variance + noise identity to its squared-error assumptions.

## 5. Giving the Model Some Restraint
24. Why might training loss rise while validation loss falls? — Regularization.
25. Can we limit prediction sensitivity in a linear model? — L2 norm and Ridge.
26. Why do measurement units affect coefficient penalties? — Feature scaling.
27. Is stronger regularization always better? — Hyperparameters and underfitting.
28. Can irrelevant inputs be removed automatically? — Lasso and sparsity.
29. Why does L1 produce exact zeros while L2 generally shrinks smoothly? — Soft-thresholding.
30. If Lasso drops recent-12-match win rate but keeps recent-10-match win rate, is the dropped variable useless? — Correlated features and selection instability.
31. Can we combine sparsity with stabilization? — Elastic Net.

Experiment: compare Ridge a/(1+lambda) and Lasso sign(a) max(abs(a)-lambda,0) for one-coordinate loss 0.5(w-a)^2 with appropriately defined penalties. Do not imply this independently solves general correlated-feature Lasso.

## 6. Turning a Score into a Probability
32. What is wrong with predicting a 130% chance of winning? — Linear probability model limits.
33. How can a real-valued score become a probability? — Sigmoid.
34. How does 80% relate to 4:1 odds? — Probability versus odds, not bookmaker payouts.
35. Why take the logarithm of odds? — Logit link.
36. Does a one-unit feature increase add a fixed probability or multiply odds? — Coefficient interpretation.
37. Why can a nonlinear probability curve have a linear classification boundary? — Decision geometry.
38. What changes when we add squared features and surface interactions? — Feature transformation.

Experiment: show z, exp(z), and sigmoid(z) side by side; any coefficients are teaching settings, not fitted player measurements.

## 7. A Probability Is Not a Promise
39. Does losing after a 70% forecast prove the model failed? — Single outcomes versus probabilistic evaluation.
40. How do we assign probability to an observed win or loss? — Bernoulli likelihood.
41. Why does maximum likelihood yield binary cross-entropy? — Negative log-likelihood.
42. Why is a confident mistake penalized more? — Log loss.
43. Why not predict 100% for every favorite? — Expected loss and proper scoring.
44. Why does accuracy miss the difference between 51% and 99%? — Thresholding and lost information.
45. Can squared error evaluate probabilities? — Brier score.
46. Do players assigned 80% win roughly 80% of the time? — Calibration.

Experiment: accumulate seeded synthetic outcomes and compare accuracy, log loss, and Brier score. Any numerical clipping for log loss must be documented; exact p=0 or p=1 can imply infinite loss for the contrary outcome. Do not force synthetic samples to match their expectation exactly.

## 8. From Forecast to Action
47. Why can 51% and 99% risk forecasts imply different training decisions? — Expected cost.
48. Why is 0.5 not a universal action threshold? — Cost-sensitive decisions.
49. Why can a coach and player choose different thresholds? — Utilities and constraints.
50. Does lower overall log loss guarantee a better particular decision? — Prediction versus decision evaluation.
51. Does predicting second-serve trouble prove extra practice will help? — Prediction versus causal effects.

Experiment: hypothetical extra practice costs C and reduces conditional damage L by fraction r. No practice costs pL in expectation; practice costs C+p(1-r)L. Practice has lower expected cost when p>C/(rL), assuming rL>0 and the specified effect model. State that r is assumed, not inferred from the risk prediction.

## 9. Predicting the Next Match Honestly
52. Why not evaluate on the same matches used for training? — Held-out evaluation.
53. Why not repeatedly tune against test results? — Test-set contamination.
54. Which data choose lambda? — Validation and model selection.
55. Why preserve chronology in future-match forecasting? — Temporal evaluation.
56. Why fit a scaler only on training data? — Preprocessing leakage.
57. Does one improved validation score guarantee future improvement? — Sampling variability and distribution change.

Experiment: prediction-time timeline and splits. Explain what each splitting scheme estimates; avoid claiming random splits are always invalid for every task.

## 10. A Tennis Language Assistant
58. Why do hand-written commentary rules miss new expressions? — Rule-based systems.
59. What could follow “He wins the point with a…”? — Conditional token prediction.
60. Why can a short word window forget the server's identity? — N-gram context.
61. Should unseen but plausible commentary receive zero probability? — Sparsity and smoothing.
62. Can learning “forehand winner” help with “backhand winner”? — Embeddings and shared representations.
63. Who labels the next word in a commentary corpus? — Self-supervision.
64. How can a model retain a score mentioned much earlier? — RNNs and LSTMs.
65. Why not compress all match details into one fixed vector? — Encoder bottleneck and attention.
66. How does a model use context to interpret “he”? — Self-attention.
67. Why can training process positions in parallel while generation remains sequential? — Causal masks and autoregression.
68. Did three translation examples retrain the model? — In-context learning versus fine-tuning.
69. Why does fluent continuation not guarantee useful answers? — Instruction tuning and preference optimization.
70. How can the assistant know the result of a newly finished match? — Retrieval and tools.
71. How can a language assistant explain a prediction without inventing evidence? — Grounding and division of responsibility.

Experiment: highlight the source fields supporting each commentary sentence. Flag unsupported explanations; never invent injuries, player form, or model feature contributions.

## Further lessons, not yet written

Naive Bayes and LDA/QDA; kNN; perceptrons, SVMs and kernels; trees and ensembles; PCA, clustering and mixture models; neural networks and backpropagation; generative models; reinforcement learning.

## Reusable chapter template

1. Tennis situation and a concrete question.
2. Initial judgment before the explanation.
3. One central experiment with clear controls and outcomes.
4. Conceptual explanation.
5. Optional derivation with assumptions.
6. Failure cases and limits.
7. Reflection prompts and suggested explanations.
8. A causal bridge to the next question.

## Scientific and editorial standards

- Write all reader-facing content in English.
- Separate fictional examples, synthetic simulations, and sourced real data.
- Treat animations as illustrations unless they execute the stated calculation.
- Add primary sources when expanding historical claims; do not fabricate dates or citations.
- Provide deterministic seeds and document units and normalization.
- Keep claims about implementation status accurate.
- Do not label the narrative matchup as an actual scheduled event or current forecast.

