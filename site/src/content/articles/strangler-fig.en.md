---
title: "Strangler Fig: replace the legacy in slices, without living with it forever"
description: "A facade in front of the legacy system starts sending one feature at a time to the new system. It works when each slice has a destination and a date, and the legacy has a day set to be switched off."
cover: "slice by slice"
summary: ["Instead of rewriting everything at once, put a facade in front of the legacy system and send one feature at a time to the new system. Callers keep using the same address.", "If the new slice fails, going back means changing one rule in the router. The risk of each switch stays small.", "The trap is living with both forever: data in two places and two systems to maintain. Each slice needs a destination and a date, and the legacy needs a day to be switched off."]
---

Rewriting a whole legacy system, to swap everything on one big cutover day, is the project that most often runs late and over budget. The Strangler Fig proposes the opposite: **replace it in slices, with the system running**.

The name comes from a fig tree that sprouts on top of another tree, grows around it and, years later, stands on its own. Martin Fowler used the image in 2004.

## The facade in front

The first step has nothing to do with the new system. You put a **facade** in front of the legacy: an API gateway, a proxy or your own [BFF](/artigos/bff-backend-for-frontend/). At first, it just passes everything through.

It looks like little, but it changes the game: now there is **a single point** where you can decide who serves each route. The app, partners and integrations keep calling the same address.

## One slice at a time

Pick a feature with clear boundaries, for example customer registration. Build it in the new system, with its own database, and change the router rule: `/customers` goes to the new one, everything else stays on the legacy.

Good first slices:

- **Have few dependencies** on the rest of the legacy.
- **Hurt today:** they change often, are slow or nobody wants to touch them.
- **Can be measured:** you can compare errors and response time before and after.

If the new slice fails, going back means changing the rule back. No emergency deploy, no late night.

## Data in two places

This is the hard part. While both systems are alive, a customer registered in the new one also has to show up in reports that still read the legacy database. Something has to sync.

Two rules help:

- **One owner per piece of data.** Each piece of information is written in one place only. The other side gets a copy and never writes.
- **An anti-corruption layer.** The new system talks to the legacy through a translator and does not inherit the old system's names, codes and crooked rules. To notify, prefer [events](/artigos/eventos-e-mensageria/) with an [Outbox](/artigos/outbox-pattern/) over writing straight into the other database.

## The trap: never finishing

The Strangler Fig fails when it turns into living together forever, as I showed in [legacy vs modernization](/artigos/legado-x-modernizacao/). The team ends up maintaining two systems, every sync is a point of failure and the legacy never dies.

To avoid that:

- **Design the destination before the first slice.** Strangling screen by screen, copying what exists, only reproduces years of patches.
- **Give each slice a date** to leave the legacy, and the legacy a date to be switched off.
- **Really switch it off.** On that date, the legacy stops receiving traffic and its database becomes a read-only archive.
- **Measure what is left:** how many routes still go to the legacy. That number has to drop every month.

## When to use it, and when not

Use it when the system is large, critical and cannot stop, and when you can intercept the calls in front of it.

It is not worth it when the system is small enough to replace at once safely, or when nobody can put anything in front of it, like a closed batch process that only reads and writes files. Then the path is different: understand the integrations and offer a new contract.

---

**References:** [Strangler Fig Application, by Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html); [Strangler Fig pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [Anti-corruption Layer pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
