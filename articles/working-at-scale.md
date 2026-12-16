---
title: Working at Scale With Agents
summary: "Shipping an epic in days works, and it silos context. Front-load the collaboration and put the standards in the tooling."
date: 2026-06-22
source: "My answers to a readiness self-assessment on delivering with agents, June 2026."
---

I have lost count of the epics I have shipped solo in a few days with agents, work that used to take a couple of sprints. Here is what my loop looks like, where it breaks down, and what it needs to last.

## RFC first, full auto

Every epic gets an RFC with a test plan, and the RFC is the source of truth. I don't use plan mode. A session starts with brainstorming that produces the RFC and the plan, then runs in full auto. Working with AI is highly iterative: a lot changes after the first pass, once I review the work with my own eyes.

## The siloing failure mode

A pattern shows up at the tail end of every one of these epics: my work becomes siloed, and my peers have little or no context on what I built. Changes get much larger while reviewers have less context than ever, so merges slow down.

That is harmful for long-term ownership, and it is risky to trust one engineer with large deliverables and no other human input. The decisions that need cross-team alignment, such as data models, messaging patterns and infrastructure, are the hardest to change.

The fix is to front-load collaboration. Teams spend time together at the **start** of a workstream, in RFC office hours and technical discussion, then each person delivers independently.

## Sustainability is the real constraint

Working this way is fun, but without the outer loops it is exhausting. The endgame is architectural decisions, quality standards and the delivery process built into the tooling, SDKs and pipelines. Agents operate on guardrails, and people focus on the *what* instead of the *how*.
