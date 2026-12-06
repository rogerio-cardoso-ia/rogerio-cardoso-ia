---
title: "BFF: why doesn't the app call the microservices directly?"
description: "A BFF (Backend for Frontend) is a layer between the screen and the microservices: it turns many calls into one, returns only what the screen uses and absorbs failures along the way."
cover: "1 call, 4 services"
summary: ["The app makes a single call. The BFF calls the microservices in parallel, merges the answers and returns a JSON sized to the screen.", "In a critical operation, like checkout, it runs the steps in order and uses an idempotency key so the customer is never charged twice.", "When a service is down or slow, the BFF returns what worked (206) or a standard message, and the screen doesn't break."]
---

Open a store's app. The home screen shows your name, the deals and your cart. Behind it there are three different services. If the phone called each one on its own over a mobile network, that would be three round trips, three error handlers and a lot of data the screen never uses.

The **BFF (Backend for Frontend)** solves this with a layer in the middle, tailored to each kind of client: one BFF for mobile, another for the web.

## What the BFF does

- **Aggregates:** takes one call and fires several at the microservices, in parallel (fan-out).
- **Trims:** returns only the fields that screen uses. A lean payload on the phone, a rich dashboard on the web.
- **Protects:** validates the token, applies timeouts and a circuit breaker, and decides what to do when something fails.

## Reading: the home screen

1. The app sends a single `GET /home` with the JWT in the header.
2. The BFF calls, at the same time, **Auth** (profile, answered by Redis), **Catalog** (the storefront, almost always cached) and **Orders** (the cart, in PostgreSQL).
3. It merges everything, cuts what's left over and returns `200 OK` with a single JSON.

## Writing: checkout

1. The web app sends `POST /checkout` with an **idempotency key**. If the same order arrives again (double click, flaky network), the BFF recognizes it and does not charge twice.
2. The steps run in order: confirm the session, reserve the items and save the order, charge the card.
3. Only when everything is confirmed does the web app get the consolidated receipt.

If the charge fails after the reservation, the reservation has to be undone. That "undo across several services" has a name: [saga](/artigos/saga-pattern/).

## When something fails

| Failure | Without a BFF | With a BFF |
| :--- | :--- | :--- |
| Catalog down (503) | The home screen breaks or shows a generic error. | Only the storefront disappears. Profile and cart stay, with `206 Partial Content`. |
| Payments slow | The front end juggles several timeouts on its own. | Controlled timeout and circuit breaker, with a standard message. |
| Read spike | The database takes every repeated read. | Redis answers most of them before they reach PostgreSQL. |

A **circuit breaker** works like the one in your house: after a few failures in a row it "trips" and stops calling the sick service for a while. That way one slow service doesn't take the others down.

## When it isn't worth it

- **There's only one screen.** A single client doesn't need a layer of its own.
- **Mobile and web ask for the same thing.** A regular API Gateway may be enough.
- **Maintenance cost.** Each BFF is one more service to deploy, monitor and evolve, and some logic tends to repeat across them.

---

**References:** [Pattern: Backends For Frontends, Sam Newman](https://samnewman.io/patterns/architectural/bff/); [Backends for Frontends pattern, Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends); [Circuit Breaker, Martin Fowler](https://martinfowler.com/bliki/CircuitBreaker.html).
