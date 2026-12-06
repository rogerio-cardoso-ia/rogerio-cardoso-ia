---
title: "Saga: how to undo a purchase that went through 3 systems"
description: "When inventory, payment and shipping each have their own database, there is no single COMMIT. A saga splits the operation into local steps and, if one fails, runs compensations that undo the previous ones."
cover: "3 steps, 1 undo"
summary: ["With microservices, each service has its own database and no transaction spans all of them. If payment fails after inventory reserved the item, the item gets stuck.", "A saga breaks the operation into local steps (reserve, charge, schedule) and gives each step an undo (release, refund, cancel). If a step fails, the previous ones are undone in reverse order.", "It can be orchestrated, with one service coordinating and keeping the state, or choreographed, with each service reacting to events. Either way, steps and compensations must be idempotent."]
---

You check out. Inventory reserves the item, payment declines the card. Now **who tells inventory to put the item back on the shelf?**

In the old system, this was not even a question. Today, it is one of the most common questions in architecture interviews.

## How it worked in the monolith

In a single system with a single database, everything went inside one transaction:

```sql
BEGIN;
  UPDATE inventory ...;
  INSERT payment   ...;
  INSERT shipping  ...;
COMMIT; -- or ROLLBACK, and the database undoes everything for you
```

If any line failed, `ROLLBACK` left everything as it was. Anyone who worked on legacy systems knows that safety: either everything happens, or nothing does.

## The problem with microservices

When inventory, payment and shipping become separate services, each one gets **its own database**. And there is no `COMMIT` that spans three databases.

Distributed transactions (two-phase commit) exist, but they lock all three databases while waiting for every answer. With services talking over the network, queues and the cloud, that gets slow and fragile, and many modern databases and queues do not even support it.

With nothing in its place, you get the opening scenario: item reserved, payment declined, item stuck.

## The saga: steps with an undo

The saga, described in 1987 by Garcia-Molina and Salem for long-lived transactions, replaces the giant transaction with a **sequence of local transactions**. Each step writes to its own database and, for each step, there is a **compensation**: the action that undoes its effect.

| Step | Compensation |
| :--- | :--- |
| Reserve the item | Release the reservation |
| Charge the card | Refund |
| Schedule the delivery | Cancel the schedule |

If step 3 fails, the compensation for step 2 runs, then the one for step 1, **in reverse order**.

Compensating is not erasing history. A refund is a new entry that shows up on the statement. In financial systems that is even desirable: what happened, and why, stays on record.

## Orchestration or choreography

**Orchestration:** one service coordinates. It sends each step, keeps track of where the saga is and, if something fails, triggers the compensations. It is easy to read and to investigate, because the whole saga lives in one place. Tools like Temporal and Camunda were built for this.

**Choreography:** nobody coordinates. Each service listens to [events](/artigos/eventos-e-mensageria/) and publishes the next one: "order created", "stock reserved", "payment declined". It works well with 2 or 3 steps. With more, the flow is scattered and nobody can tell at a glance where the saga stopped.

Rule of thumb: few steps and independent teams, choreography. Critical business flow with many steps and deadlines, orchestration.

## What to watch

- **Idempotency everywhere.** The queue may deliver the same message twice. A repeated refund pays the money back twice. Every step and every compensation keeps the id and ignores what it already processed.
- **Compensations fail too.** They need retries and, in the end, someone watching (error queue and alert). A forgotten compensation is the same stuck item as before.
- **Intermediate states show up.** During the saga, the order is "processing". The screen should say so, not "confirmed" too early.
- **Not everything can be undone.** A sent email does not come back. Leave the steps without a compensation for last, after everything else worked.
- **Save and publish together.** If the service writes to its database and crashes before publishing the event, the saga stops halfway. The [Outbox](/artigos/outbox-pattern/) pattern solves it: the event is saved in the same local transaction and published afterwards.

## Where it shows up

Store checkout, travel booking (flight, hotel and car), account opening, and financial operations where one stage reserves a limit, another moves the money and another registers the operation outside the company. Whenever **one business request goes through several systems with different databases**, there is a saga, even if nobody gave it that name.

If your app talks to these services through a [BFF](/artigos/bff-backend-for-frontend/), it is common for checkout to start the saga and answer "order received" while it finishes.

---

**References:** [Sagas, by Hector Garcia-Molina and Kenneth Salem (SIGMOD, 1987)](https://dl.acm.org/doi/10.1145/38713.38742); [Pattern: Saga, by Chris Richardson](https://microservices.io/patterns/data/saga.html); [Saga distributed transactions pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga).
