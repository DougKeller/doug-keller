---
title: "Evaluating AI Systems: Start With the Question"
summary: "You can't vibe your way through evaluating non-deterministic systems. Start with a question, know your data, and measure the right layer."
date: 2026-11-25
source: "From my working notes after running evals workshops with teams, November 2026."
---

Evaluating non-deterministic systems takes a different precision than traditional web and API work. It is a learning curve I am still on myself.

## 1. Start with the question

Analysis should start with a question, and the data should tell a story that answers it. How do you know you are building it, and how do you know it provides value? Choose a headline metric that answers *that* question, or solid work can be read the wrong way.

## 2. Everything starts with the data

What you build is only as good as your data. Be open about what the ground-truth dataset is and isn't, and how it was curated. Share the code, data and method so peers can check it.

## 3. Know which layer you are measuring

What we care about is whether agents do the tasks we give them correctly. Asking an agent a question and grading its answer doesn't measure that. It tests retrieval and reasoning at once, and it is a quiz: you told it to look, so you never learn whether it knows *when* to look. Separate the suites:

- **Retrieval:** facts with IDs, queries expected to return them, and a deterministic check of what came back. No LLM involved. This gives you standard recall and precision.
- **Task success:** given a system that surfaces the right facts, does the agent use them to do the job correctly?

## 4. Don't evaluate in a squishy way

Use standard terms, and explain how any non-standard measure is calculated and why you trust it. Many qualities are nuanced, with no clean "is this correct" answer, so distill them into an expected behaviour that passes or fails. For example: when a change breaks a message producer, does the system plan updates for every consumer? Check whether a difference is significant before you call it an improvement.

## 5. Stay hands-on

> You can't vibe your way through evaluating AI systems the way you can deterministic code.

Once you delegate *what* to measure, an agent makes assumptions about your goals and draws takeaways that don't match your intent. Spend time in the data yourself.

## Further reading

- [Hamel Husain: AI Evals FAQ](https://hamel.dev/blog/posts/evals-faq/), on error analysis, LLM judges and who should annotate
- [Google ML Crash Course: accuracy, recall, precision](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall), the standard metrics
