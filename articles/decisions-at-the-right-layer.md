---
title: Put Each Decision at the Right Layer
summary: "Text is a suggestion. Put each decision at the simplest layer that can make it, and firm gates only where you can't be wrong."
date: 2026-11-25
source: "Distilled from my conversations on agent and software-factory work, October to November 2026."
---

Put each decision at the simplest layer that can make it. Most of what we call an AI software factory is pipelines: automation on a trigger, with an agent dropped in only for the part a script can't do. The smaller the footprint an agent has in other systems, the less risk.

## 1. Static first

Any quality gate you care about that can be checked statically belongs in CI: a lint job, or a script that refuses a specific API. Agents usually follow written rules, but you can't always trust that, so anything relating to security needs a static check.

## 2. Text is a suggestion

A rule in a ticket or prompt can be missed or ignored. A rule that must be guaranteed lives in the harness, as deterministic code, such as a hook that blocks a push. Each harness rule adds complexity, so add one only for an observed failure or something that must never happen. Otherwise start with written guidance, watch whether the failure occurs, and judge whether a rule is justified. Check, too, that the guardrail covers the worst case you fear.

## 3. Firm gates for what you can't get wrong

The test: is this enough of a risk that it needs a firm gate, or can guidance and judgment handle it? Something too ambitious may need an engineer to sign off on the plan before an agent starts.

## 4. Measure the non-determinism

When you rely on judgment, measure how often it misses. A new classifier can run as data before it blocks anything. Simplify the questions you ask, and a cheap model can answer most of them. Where the risk is real, as with a classifier that gates changes, don't skip the evals.

## 5. Balance it with adoption

Firm where it must be, light everywhere else. See [Meet People Where They Work](/writing/meet-people-where-they-work/).
