---
title: "Events and messaging: notify without waiting"
description: "Instead of calling inventory, email and invoicing one by one, the service publishes an event to a queue and each interested party reacts at its own pace. The purchase stays fast and doesn't fail when one of them is down."
cover: "1 event, many react"
summary: ["Without a queue, the service calls each system and waits for each one: the user waits for the sum of all of them, and if one is down, the whole purchase fails.", "With events, it publishes a single notice (\"order created\") to a queue and answers right away. Inventory, email and invoicing each react at their own pace, and whoever was down picks up what was kept later.", "Watch out: the same message can arrive twice (handle it with idempotency) and the result doesn't show up in the same second for everyone."]
---

You finish a purchase. Behind the scenes, inventory has to set the items aside, email has to send the confirmation and the invoice has to be issued. The question is: **do you need to wait for all of that to see "order confirmed"?**

You don't. And that's exactly what events solve.

## Calling one by one

The most direct way is for the orders service to call each system and wait for the answer (a synchronous call, usually an API).

- **You wait for the sum.** If each one takes 1 or 2 seconds, that's several seconds of spinning screen.
- **One goes down, all go down.** If email is offline, the purchase fails, even with inventory and payment working.
- **Orders knows everybody.** Every new system that wants to know about the purchase means changing the orders code.

## What an event is

An event is **a notice that something already happened**, written in the past tense: "order created", "payment approved", "item returned".

Whoever publishes it asks nothing of anyone. It just publishes the fact. Whoever is interested listens and decides what to do.

If you've done an [Event Storming](/artigos/event-storming-para-pm-e-po/), you know these events: they're the orange sticky notes. Messaging is how those notes get into the system.

## The queue in the middle

Between who notifies and who reacts there's a **queue** (or topic). It keeps the message and delivers it to each interested party. The best known are Kafka, RabbitMQ and the cloud queue services, like Amazon SQS and Google Pub/Sub.

What changes with it:

- **Fast response.** Orders saves, publishes the event and answers. You see the confirmation right away.
- **Isolated failure.** If email goes down, the message stays in the queue. When it comes back, it processes what was left. Nothing is lost.
- **New subscribers without touching anyone.** The loyalty team wants to give points per purchase? They start listening to "order created". Orders doesn't change a line.

## When to use it, and when not

Use an event when **the publisher doesn't need the answer to move on**: email, invoice, inventory, analytics, partner integrations.

Keep a direct call (API) when **the answer changes what happens now**: checking the card was approved before confirming, looking up a balance, validating a login. In most systems, both live together.

And when a purchase goes through several services and one fails halfway, someone has to undo what the others already did. That's a [saga](/artigos/saga-pattern/).

## Watch out for

- **It can arrive twice.** Most queues guarantee delivery *at least* once, not *exactly* once. The consumer has to be **idempotent**: it keeps the event id and ignores it if already processed. Without that, inventory sets the same item aside twice.
- **Not everything in the same second.** The email may arrive a few seconds later. This is called eventual consistency. The screen should tell the truth: "order received", not "invoice issued".
- **A message that always fails.** A broken message can't block the queue. After a few retries, it goes to a separate queue (dead letter queue) for someone to look at.
- **Order.** If "order cancelled" arrives before "order created", the consumer has to cope. Many queues only guarantee order within the same key, like the order id.
- **Seeing the path.** With events, the flow gets spread out. Logs with a correlation id, which follows the message from start to finish, are what let you investigate a problem later.

## In practice

An event is usually a small JSON, with what happened and the minimum for whoever reacts:

```json
{
  "id": "evt-42",
  "type": "order.created",
  "occurredAt": "2026-12-02T21:30:00-03:00",
  "data": { "orderId": "123", "customerId": "987", "total": 249.90 }
}
```

The `id` is what lets you ignore repeats. The past-tense `type` says what happened. And `data` carries only what's needed: whoever needs more detail asks the orders API.

---

**References:** [What do you mean by "Event-Driven"?, by Martin Fowler](https://martinfowler.com/articles/201701-event-driven.html); [Enterprise Integration Patterns: Idempotent Receiver](https://www.enterpriseintegrationpatterns.com/IdempotentReceiver.html); [Amazon SQS: dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html).
