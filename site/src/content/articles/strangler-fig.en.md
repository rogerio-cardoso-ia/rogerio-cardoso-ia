---
title: "Strangler Fig: replace the legacy in slices, without living with it forever"
description: "A facade in front of the legacy system lets you switch gradually and go back if something breaks. With AI, it stopped being a way to build in slices for years and became a way to switch safely, after designing the whole journey."
cover: "slice by slice"
summary: ["The facade in front of the legacy decides who serves each route. Callers keep using the same address, and going back means changing one rule.", "The classic way was building slice by slice, for years. With AI, understanding the legacy and building the new system got fast: design the whole journey before switching anything.", "Use the facade to switch safely: run both in parallel comparing results and switch by journey or customer group, never by screen, in months rather than years."]
take: "With AI, strangling stopped being a way to build and became a way to switch."
---

Rewriting a whole legacy system, to swap everything on one big cutover day, is the project that most often runs late and over budget. The Strangler Fig proposes the opposite: **replace it in slices, with the system running**.

The name comes from a fig tree that sprouts on top of another tree, grows around it and, years later, stands on its own. Martin Fowler used the image in 2004.

That is the classic way. With AI, the pattern is still useful, but its role changed. That is what this article argues.

## The facade in front

The first step has nothing to do with the new system. You put a **facade** in front of the legacy: an API gateway, a proxy or your own [BFF](/artigos/bff-backend-for-frontend/). At first, it just passes everything through.

It looks like little, but it changes the game: now there is **a single point** where you can decide who serves each route. The app, partners and integrations keep calling the same address.

## The classic way: one slice at a time

Pick a feature with clear boundaries, for example customer registration. Build it in the new system, with its own database, and change the router rule: `/customers` goes to the new one, everything else stays on the legacy.

Good first slices:

- **Have few dependencies** on the rest of the legacy.
- **Hurt today:** they change often, are slow or nobody wants to touch them.
- **Can be measured:** you can compare errors and response time before and after.

If the new slice fails, going back means changing the rule back. No emergency deploy, no late night.

## With AI, the slice is about switching

Classic strangling existed because rewriting was expensive and slow: building everything at once took years. AI changed that math. Reading the old code, mapping integrations, designing the new journey and building the new system got much faster.

So strangling screen by screen, without knowing the whole journey, no longer makes sense. You pay the price of running two systems to save a cost that has almost disappeared.

What AI does not solve is **the risk of the switch**: migrating data, telling partners, keeping a system that cannot stop on its feet and finding the hidden rule that only shows up in production. That is where the facade still pays off:

1. **Design the whole journey** and build the new system, without copying the legacy.
2. **Run in parallel.** The facade sends the same call to both, the customer gets the legacy answer, and you compare. Each difference is a rule nobody had documented.
3. **Switch by journey or by customer group**, starting with the lowest risk, with instant rollback if anything diverges.
4. **Switch the legacy off** in months, not years.

The slice is no longer about building. It is about switching.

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

For a small system, the facade is overkill: run both in parallel for a while and switch at once.

It is also not worth it or when nobody can put anything in front of it, like a closed batch process that only reads and writes files. Then the path is different: understand the integrations and offer a new contract.

---

**References:** [Strangler Fig Application, by Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html); [Strangler Fig pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [Anti-corruption Layer pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
