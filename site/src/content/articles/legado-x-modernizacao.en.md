---
title: "Legacy vs modernization: the era of the million-dollar project is over"
description: "Rewriting everything over years of project time is a thing of the past. Don't start from the old code: understand the integrations that make the pipeline work and design the journey without the legacy."
cover: "legacy → journey"
summary: ["What's expensive is no longer writing code, it's understanding the pipeline that keeps the business moving.", "Spend two months, with no production code, mapping integrations, designing the journey without the legacy and discarding what's dysfunction.", "Then offer a new contract (events, API or webhook), give each dependent system a deadline and set the date to switch the legacy off."]
---

For years, modernizing a legacy system followed a known script: an estimate in the tens of millions, a three-year project and a complete rewrite. Many of those projects ran late, went over budget or were cancelled halfway.

That model is over. With AI, writing code got much cheaper. **What's expensive now is understanding how the pipeline works**, and deciding what's worth carrying into the new system.

## Careful with strangling

The most cited pattern in modernization is **strangling** (Strangler Fig): you build the new system around the old one and replace one part at a time, until the legacy can be switched off.

The idea is good. In practice, it has three traps:

- **Coexistence becomes permanent.** The legacy never dies, and the team ends up maintaining two systems forever.
- **Data lives in two places.** Every sync between old and new is a new point of failure.
- **You copy the past.** Strangling screen by screen tends to reproduce in the new system the same patches the old one piled up over the years.

Strangling without a clear destination is just dressing the legacy in new clothes. How to do it right, with a destination and a date, is in [Strangler Fig](/artigos/strangler-fig/).

## Focus on the new journey

Before asking "how do I migrate this screen?", ask: **"how should this journey work today, if we started from scratch?"**

Many legacy rules exist because of limitations that no longer exist. Others are essential and nobody remembers why. Designing the new journey forces the team to tell one from the other.

## Don't start from the old code

Every team's instinct is to open the legacy and read every screen, every procedure, every rule. It's a trap.

The old code tells **how** things were done, with the limitations of the time. It doesn't tell **what the business needs today**. Whoever dives into it ends up reproducing the legacy in the new system, just in another language.

What matters is understanding the **pipeline**: what comes in, what goes out, who depends on whom and what needs to happen for the process to run end to end.

## Two months without a line of code

It looks like waste, but it's the opposite. Use the first two months to:

- **Map the main integrations** that make the pipeline work: what comes in, what goes out, from whom and to whom.
- **Design the pipeline without the legacy**, with business and engineering together. If the old system didn't exist, which integrations would really be needed? An Event Storming helps a lot here.
- **Discard what doesn't make sense.** Many integrations exist only to work around legacy limitations, are duplicated or nobody uses them anymore. They're dysfunctions, and they shouldn't go to the new system.
- **Prototype the journey**, with no production code, to validate it with the people who will use it.

AI speeds this phase up a lot: it helps build the integration map from documentation, contracts and logs, and organize what the team gathers in conversations. That's why the million-dollar estimate stopped making sense. But deciding what to keep and what to discard is still the team's call.

**One important exception:** some rules can't be lost, like calculations and legal requirements. For those, don't read the code line by line. **Validate by behavior:** take real cases, run them in the old system and in the new one and compare the results.

## Deadlines for dependent systems

Every system that depends on the legacy is a **blocker**: until it migrates, the legacy can't be switched off.

- Make the complete list of blockers.
- Give each one a **date to migrate**, agreed with the team that owns it.
- Publish that calendar and track it every week.
- Set the legacy **shutdown date** from the start. Without a date, coexistence becomes permanent.

## Offer a new contract

Blockers only migrate if they have somewhere to go. Offer clear ways to integrate with the new system:

- **Events**, for those who need to react when something happens. Example: "order approved" triggers picking in the warehouse.
- **API**, for those who need to look something up or request something right away.
- **Webhook**, for external partners who just need to be notified, without connecting to your infrastructure.

With the contract ready, migrating stops being a favor and becomes an easy path.

---

**References:** [Strangler Fig Application, by Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html), the text that named the pattern.
