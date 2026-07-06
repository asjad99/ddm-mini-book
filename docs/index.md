# Dynamic Decision Making Mini-Book

For business students with high-school mathematics.

Primary course sources:

- `DDM Slides.pdf`
- `DDM Tutorials.pdf`

Textbook enrichment sources:

- Mykel J. Kochenderfer, Tim A. Wheeler, and Kyle H. Wray, `Algorithms for Decision Making`
- Warren B. Powell, `Reinforcement Learning and Stochastic Optimization: A Unified Framework for Sequential Decisions`

How the sources are used:

- The DDM slides and tutorials are the exam authority. Their notation wins when sources differ.
- Kochenderfer, Wheeler, and Wray support probability, expected utility, MDPs, approximate values, receding horizon planning, rollout, sampling, Monte Carlo tree search, and validation.
- Powell supports the universal modeling framework for sequential decisions, policy classes, cost function approximations, lookup tables, aggregation, stochastic search, and the blend of learning and optimization.
- Textbook ideas are paraphrased and simplified. This note does not copy textbook prose.

---


## How To Read This Mini-Book

This mini-book is designed for someone who can do high-school algebra but does not feel comfortable with mathematical notation yet. Each topic follows the same rhythm:

1. **Intuition:** what the idea means in plain business language.
2. **Formal notation:** the smallest useful mathematical version.
3. **Properties:** what must be true, what the method assumes, and what it is good or bad at.
4. **Worked example:** a small example you can calculate by hand.
5. **Exam framing:** sentences and traps that help in the written exam.

The main course notation is:

| Object | Notation | Business meaning |
| --- | --- | --- |
| Decision point | \(k=0,\ldots,K\) | A time or event where a decision is made |
| Decision state | \(S_k\in\mathcal{S}\) | All information available before the decision |
| Feasible decisions | \(x\in X(S_k)\) | Choices allowed in the current state |
| Reward/cost | \(R(S_k,x)\) | Immediate performance of choosing \(x\) |
| Post-decision state | \(S_k^x\) | State after the decision, before new randomness |
| New information | \(\omega_{k+1}\) | Random information revealed after the decision |
| Transition probability | \(P:\mathcal{S}\times X\times\mathcal{S}\rightarrow[0,1]\) | Probability of moving from one state to another |
| Value function | \(V(S_k^x)\) | Expected future reward/cost from a post-decision state |
| Approximate value | \(\hat{V}(S_k^x)\) | Estimated future value when exact value is infeasible |
| Policy | \(\pi\) | A rule that maps states to decisions |

The core loop:

$$
S_k
\rightarrow x\in X(S_k)
\rightarrow R(S_k,x)
\rightarrow S_k^x
\rightarrow \omega_{k+1}
\rightarrow S_{k+1}
$$

```mermaid
flowchart LR
    A["S_k<br/>decision state"] --> B["x in X(S_k)<br/>decision"]
    B --> C["R(S_k,x)<br/>immediate reward/cost"]
    B --> D["S_k^x<br/>post-decision state"]
    D --> E["omega_{k+1}<br/>new information"]
    E --> F["S_{k+1}<br/>next state"]
    F --> A
```

---


## Table Of Contents

1. [Overview](lectures/01-overview.md)
2. [Information Modeling and Decision Making](lectures/02-information-modeling-and-decision-making.md)
3. [Stochasticity](lectures/03-stochasticity.md)
4. [Dynamism](lectures/04-dynamism.md)
5. [Stochastic and Dynamic Decision Problems](lectures/05-stochastic-and-dynamic-decision-problems.md)
6. [Approximate Dynamic Programming](lectures/06-approximate-dynamic-programming.md)
7. [Sampling Methods I](lectures/07-sampling-methods-i.md)
8. [Sampling Methods II](lectures/08-sampling-methods-ii.md)
9. [Supervised Learning](lectures/09-supervised-learning.md)
10. [Reinforcement Learning](lectures/10-reinforcement-learning.md)
11. [Combined Methods](lectures/11-combined-methods.md)
12. [Preparation for the Exam](lectures/12-preparation-for-the-exam.md)
13. [Extended Study Notes](appendices/extended-study-notes.md)
14. [Worked Tutorial Bank](appendices/worked-tutorial-bank.md)
15. [Formula Sheet](appendices/formula-sheet.md)
16. [Source Map](appendices/source-map.md)

---



## Start Reading

Use the navigation sidebar to read the book by lecture. The source note remains in each chapter, and the original full note is preserved at `DDM/DDM Exam Notes v2.md`.

!!! tip "Best reading path"
    Start with **Overview**, then read **Information Modeling and Decision Making**, **Stochasticity**, and **Dynamism** before moving into MDPs and ADP methods.
