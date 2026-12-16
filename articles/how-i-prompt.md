---
title: "How I Prompt: Five Patterns"
summary: "From about 1,000 of my own prompts. Describe the target state, set limits, think out loud, keep it two-way, and ask for proof."
date: 2026-10-08
source: "Measured from about 1,000 of my own prompts, September to October 2026."
---

These are five patterns in how I prompt Claude, drawn from about 1,000 prompts I sent over one month while building an AI software factory. Quotes are lightly trimmed.

Most of my turns are short: a median of about 140 characters, and about 44% contain a question. The long prompts do most of the steering. The short turns ("continue", "yes, accept") keep the session moving.

## 1. Describe the target state and the principle, not the steps

I describe how the system should behave and why. I rarely list the actions to take.

> Reviewing changes is a feature. Building a change is a feature. Moving tickets to Done after merge is a feature… These are cleanly separated, independent components. Whether they have their own workflows or a shared one is 100% an implementation detail.

When I do give rules, they are short if/then statements about state, not a procedure:

> If CI is green and the reviewer has approved, mark the change ready. Otherwise, mark it as a draft.

## 2. Set clear limits: scope, non-goals and audience

I say what not to do as often as what to do. I name what is out of scope, what "too much" looks like, and who will read the result.

> We don't want to hand over a massive endless slop of context. We want to be context and token efficient by teeing up hints to other things the agent may need.

## 3. Think out loud, then ask for a recommendation

On design questions, I share my mental model and the tradeoffs I see, then ask for a recommendation instead of giving a final instruction.

> I'm not telling you what we're gonna do right now. I'm just openly thinking… I want to weigh the considerations and see what your recommendation would be for the simplest loop.

## 4. Make it a two-way conversation

I answer proposals point by point: accept, amend or push back on each item. I check that I am understood, and I ask for critique of my own work.

> Does this make sense to you? Repeat back to me what I'm saying.

> Look at the changes I made. Is this right? What did I do wrong? What's contradictory?

## 5. Anchor to real artifacts, and ask for proof

I give concrete anchors: an example change, the tools to use, and what "done" means. Before I approve work, I ask for evidence and ask why.

> Prove the issue to me with logs. What are you seeing, and where can I go to observe the same thing?
