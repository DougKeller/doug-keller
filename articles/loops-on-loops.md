---
title: Loops on Loops
summary: "Attention is the scarcest resource. Push decisions into layered checks, and spend yours where they give the most leverage."
date: 2026-07-30
source: "Written up from a talk I gave at an engineering all-hands, July 2026."
---

Attention is our most finite resource. Every decision a person makes is cognitive load, and cognitive load causes context switching, fatigue and burnout. So the game is to delegate as much decision-making as possible into infrastructure, and to spend the decisions you do make where they give the most leverage.

I picture the system as orbits: loops on loops, each inside the next. The further out you work, the more leverage each decision has. My goal as an engineer is to zoom out as far as the tooling allows.

| Orbit | Layer | What checks the work |
| --- | --- | --- |
| 1, innermost | Deterministic code checks | Linting, unit tests, static types. Static types earn their keep here as guardrails for agents. |
| 2 | Contract checks | Component tests and API tests. Still isolated, but deterministic checks of the contracts you build. |
| 3 | Agent judgment | Agent code review that captures taste, natural-language tests, end-to-end tests, and lint rules that encode known test gotchas so agents do not re-learn them. |
| 4 | Production evidence | Observability. Agents prove that what they built works by reading logs and dashboards. |
| 5, outermost | The human layer | Writing RFCs, reviewing product specs, and making agents prove their work with recordings, screenshots and dashboards. I try to spend nearly all my time here. |

## Distrust is a map

The trust we withhold from autonomous agents is proportional to the checks we have not built yet. Distrust is not an argument against autonomy. It is a map of which inner loops are missing.
