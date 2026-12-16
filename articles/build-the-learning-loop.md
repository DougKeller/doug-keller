---
title: Build the Learning Loop
summary: "An AI system improves when its failures become data that guides what you work on next."
date: 2026-11-25
source: "From my working notes on improving agent systems, November 2026."
---

An AI system improves when its failures become data that guides what we work on next.

## 1. Prevent the class of failure

When an expert says an answer is wrong, fixing each report is whack-a-mole. Collect data on the failures so you can prevent the class of failure.

## 2. Use signals the work already produces

We can't always count on people to label data. Look for feedback the system produces naturally: a review comment that corrects a fact, an AI reviewer pushing back, an agent saying it can't do something or doesn't know something. When an agent gets stuck, have it escalate, or push what it has with a note on what it couldn't do; that note becomes the signal. These still need review to confirm the correction was right. Better still, tie them to reporting you already collect.

## 3. Blockers are failure modes; look for the trends

A blocker isn't a to-do. It is a failure mode. Classify blockers and look for patterns across many sessions, so the most common issues guide what to improve next. I look at two angles: the *fact* that was missing, and the *capability* that was lacking. Viewed as a time series, this also shows whether quality measurably improves.

## 4. Explore openly, then fix the taxonomy

While you explore, let the model propose categories and see what emerges. An ongoing report needs the owner's own taxonomy: yes/no questions, or a few fixed categories, so the data stays comparable over time. Cheap deterministic signals, such as failed tool calls and latency, can be worth more than an expensive LLM analysis.

## 5. Let the data earn the big investment

Large, holistic solutions are complex, and you maintain them indefinitely. Build one when the data shows failures recurring that low-lift changes don't fix. Until then, a script that produces the report is enough. The same goes for vendors: I prefer to build by default, and a tool we buy needs data to justify it. New ways of working also get painful before they get better, and that pain is where you collect the data on what does and doesn't need a person.

## Further reading

- [Hamel Husain: A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/)
