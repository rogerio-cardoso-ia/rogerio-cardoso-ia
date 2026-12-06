---
title: "Outbox: save and notify without losing the event halfway"
description: "Saving to the database and publishing to the queue are two separate operations, and the service can crash between them. The Outbox saves the event in the same transaction as the data and a publisher delivers it later, without losing anything."
cover: "1 transaction, 0 lost"
summary: ["Saving the order to the database and publishing the event to the queue are two steps. If the service crashes between them, the event is gone; if it publishes first and the database fails, a phantom event is born.", "The Outbox saves the order and the event together, in a single transaction on the same database. A separate publisher reads that table and delivers to the queue.", "It guarantees delivery at least once, not exactly once: consumers must be idempotent."]
---

The order service saves the purchase to the database and publishes "order created" to the [queue](/artigos/eventos-e-mensageria/). It looks like one step. **It is two.** And the server can crash right between them.

## The dual write problem

The database and the queue are different systems. There is no `COMMIT` that covers both at once. That leads to two failures:

- **Save, then crash before publishing.** The order exists, the customer paid, and inventory never finds out.
- **Publish, then the database fails.** Inventory picks the item for an order that was rolled back. That is the phantom event.

Swapping the order does not fix it, it only changes which of the two failures you get. And they show up on peak days, when the server is under the most pressure.

## The Outbox idea

Instead of publishing directly, the service saves the event to a table in the **same database**, the outbox, **inside the same transaction** as the order:

```sql
BEGIN;
  INSERT INTO orders (id, customer, total) VALUES (...);
  INSERT INTO outbox (id, type, payload) VALUES ('evt-42', 'order.created', '{...}');
COMMIT;
```

Now it is all or nothing: either the order and the event are saved, or neither is. That is the whole point. The guarantee comes from the database, which has always been good at this.

## Who publishes

A separate process, the **publisher**, reads pending rows from the outbox, delivers them to the queue and marks them as sent. It can work in two ways:

- **Polling:** queries the table every few seconds. Simple, and enough for most cases.
- **CDC (Change Data Capture):** reads the database change log and publishes each new row. Faster and lighter on the database, but it needs more infrastructure. Debezium is the best-known example.

If the publisher goes down, purchases keep working. Events wait in the outbox and go out when it comes back.

## What to watch

- **It may publish twice.** If the publisher delivers and crashes before marking the row as sent, it publishes again when it comes back. That is why consumers must be idempotent: keep the event id and ignore what was already processed.
- **The table grows.** Delete or archive sent rows after a few days.
- **Ordering.** Publish in creation order, and by key (the order id) when there are several publishers.
- **Monitor the lag.** How many rows are pending, and how long the oldest one has been waiting. It is the best alert that the publisher stopped.

## When to use it

Whenever **saving data and notifying another system** must go together: order created, payment approved, profile changed. It is the piece that makes a [saga](/artigos/saga-pattern/) reliable, because each step saves and notifies without stopping halfway.

If the notification can be lost without harm, like a metric or a log, publishing directly is enough.

---

**References:** [Pattern: Transactional outbox, by Chris Richardson](https://microservices.io/patterns/data/transactional-outbox.html); [Debezium: Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html).
