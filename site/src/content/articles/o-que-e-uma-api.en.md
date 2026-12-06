---
title: "What an API is, explained without code"
description: "For PMs and anyone who works close to engineering: what an API is, why it blocks so many things and which questions to ask the team."
cover: "API = waiter"
---

In every product meeting someone says: "that depends on the API". Everyone nods. Half the room doesn't know exactly what it means.

You don't need to code to understand it. You need a restaurant.

## The waiter

In a restaurant, you don't walk into the kitchen. You give your order to the waiter, who takes it to the kitchen and comes back with the dish.

**The API is the waiter.** It's the agreed way for one system to ask another system for something, without needing to know how the kitchen works inside.

When your banking app shows your balance, it's asking a "waiter": "bring me this customer's balance". When a website calculates shipping, it asks the postal service's or the carrier's system.

## The menu

The waiter only takes what's on the menu. You can't order a dish that doesn't exist.

Every API has a "menu", which devs call **documentation** or **contract**: what you can ask for, what information you need to pass and what comes back as the answer.

In practice, a request and the response from a fictional orders API look roughly like this:

```json
// Request: GET /orders/123
{
  "id": 123,
  "status": "being_prepared",
  "items": [{ "product": "Cheese bread", "quantity": 6 }],
  "estimated_delivery": "2026-12-02T18:30:00-03:00"
}
```

You don't need to know how to write this. But looking at an example like this helps you ask the team what comes in the response and what doesn't.

That's why the team sometimes says "the API doesn't have that". The dish isn't on the menu. Either someone creates that dish, or you change the order.

## Why the API blocks so many things

Three situations show up in almost every project:

- **The API belongs to another company.** You don't control their menu. If it doesn't offer what you need, your team can't make it up.
- **The kitchen is slow.** If the system on the other side is slow, your screen is slow too.
- **The menu changes.** When the other company changes the API, what worked yesterday can break today.

## Four questions to ask the team

At the next meeting, instead of just nodding, ask:

1. **Is this API ours or a third party's?** That defines who can change it.
2. **Does it already have what we need, or will someone have to build it?** That defines the timeline.
3. **What happens if it goes down?** That defines plan B.
4. **Is there a usage limit or a cost per call?** Some charge per request, and that becomes a product cost.

These four questions don't require knowing how to code. They show you understand where the risk is, and the team starts seeing you as a partner in the decision.

## Summary

- An API is the waiter between two systems.
- The documentation is the menu: you can only order what's on it.
- Depending on a third-party API is a risk to timelines, cost and stability.
- Asking well is worth more than knowing the code.

---

**References:** [API, in the MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/API), by Mozilla.
