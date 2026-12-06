// Copy for the animated outbox diagram (src/components/article/OutboxFlow.tsx).
// {n} is filled in by the component while the scenario runs.

export const outboxFlow = {
  ariaLabel: "Animated diagram: the orders service saves the order and the event in the same transaction, and a publisher reads the outbox table and delivers the event to the queue",
  again: "Replay",
  columns: [
    {
      label: "Service",
      nodes: [{ id: "orders", name: "Orders", detail: "takes the purchase" }],
    },
    {
      label: "Same database",
      nodes: [
        { id: "table", name: "Orders table", detail: "the business data", db: true },
        { id: "outbox", name: "Outbox table", detail: "events to publish", db: true },
      ],
    },
    {
      label: "Delivering the notice",
      nodes: [
        { id: "relay", name: "Publisher", detail: "reads the outbox and publishes" },
        { id: "queue", name: "Event queue", detail: "keeps and delivers", db: true },
      ],
    },
    {
      label: "Subscriber",
      nodes: [{ id: "stock", name: "Inventory", detail: "sets items aside" }],
    },
  ],
  scenarios: [
    { id: "crash", label: "No outbox: crash halfway" },
    { id: "ghost", label: "No outbox: ghost event" },
    { id: "outbox", label: "With outbox" },
    { id: "relaydown", label: "Publisher down" },
    { id: "dup", label: "Published twice" },
  ],
  tags: {
    unused: "not used",
    unusedM: "not used",
    saved: "saved",
    rolledback: "rolled back",
    down: "down",
    back: "back up",
    neverknew: "never knew",
    phantom: "set aside for nothing",
    pending: "{n} pending",
    sent: "sent",
    tx: "1 transaction",
    dup: "ignored duplicate",
  },
  messages: {
    crash: [
      "Without an outbox, Orders does two separate things: saves to the database and then publishes to the queue.",
      "The order was saved.",
      "The service crashed before publishing. The event was lost.",
      "The customer paid, the order exists, and inventory never knew. Nobody sets the item aside.",
    ],
    ghost: [
      "Flipping the order: Orders publishes first and saves later.",
      "Inventory already got \"order created\" and set the item aside.",
      "The database write fails and the order is rolled back.",
      "Inventory set aside an item for an order that doesn't exist. Swapping the order just swaps the problem.",
    ],
    outbox: [
      "With an outbox, the order and the event are saved together, in a single transaction in the same database.",
      "Either both are saved, or neither is. There's no in between.",
      "The publisher reads the outbox and delivers the event to the queue.",
      "It marks the row as sent. Inventory reacts. No lost notices, no ghosts.",
    ],
    relaydown: [
      "The publisher is down. Purchases keep going: the event stays saved in the outbox.",
      "More orders arrive. The outbox piles up: {n} pending.",
      "The publisher comes back and delivers everything that was kept, in order.",
      "It was late, but nothing was lost. Eventual consistency with a guarantee.",
    ],
    dup: [
      "The publisher delivers the event to the queue.",
      "It crashes before marking the row as sent.",
      "When it comes back, it sees the pending row and publishes again.",
      "Inventory checks the event id: already processed, ignored. The outbox delivers at least once, so the consumer must be idempotent.",
    ],
  },
  note: "Illustrative simulation. The publisher can read the outbox every so often (polling) or from the database log (CDC).",
} as const;
