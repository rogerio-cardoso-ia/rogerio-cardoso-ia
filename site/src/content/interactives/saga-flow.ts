// Copy for the animated saga diagram (src/components/article/SagaFlow.tsx).

export const sagaFlow = {
  ariaLabel: "Animated diagram: the orders service coordinates a saga across inventory, payment and shipping and, when a step fails, undoes the previous ones with compensations",
  again: "Replay",
  columns: [
    {
      label: "You",
      nodes: [{ id: "app", name: "App", detail: "checks out" }],
    },
    {
      label: "Coordinator",
      nodes: [{ id: "orders", name: "Orders", detail: "keeps the saga's state" }],
    },
    {
      label: "Queue",
      nodes: [{ id: "queue", name: "Event queue", detail: "carries the notices", db: true }],
    },
    {
      label: "Each service, with its own database",
      nodes: [
        { id: "stock", name: "Inventory", detail: "reserve / release" },
        { id: "payment", name: "Payment", detail: "charge / refund" },
        { id: "shipping", name: "Shipping", detail: "schedule / cancel" },
      ],
    },
  ],
  scenarios: [
    { id: "nosaga", label: "No saga: payment declined" },
    { id: "happy", label: "All good" },
    { id: "payfail", label: "Payment declined" },
    { id: "shipfail", label: "Shipping failed" },
    { id: "choreo", label: "Choreography: no coordinator" },
  ],
  tags: {
    unused: "not used",
    reserved: "reserved",
    released: "released",
    charged: "charged",
    refunded: "refunded",
    refused: "declined",
    scheduled: "scheduled",
    failed: "no carrier",
    stuck: "stuck, no owner",
    publishes: "only publishes",
    confirmed: "confirmed",
    cancelled: "cancelled",
  },
  messages: {
    nosaga: [
      "Each service has its own database. There's no BEGIN/COMMIT that covers all three.",
      "Orders reserves the item in inventory. It worked and is already saved there.",
      "Payment declines the card.",
      "The order fails, but nobody tells inventory. The item stays reserved forever and disappears from the storefront.",
    ],
    happy: [
      "Orders opens the saga and keeps track of which step it's on.",
      "Step 1: reserve the item. Inventory confirms.",
      "Step 2: charge. Payment confirms.",
      "Step 3: schedule the delivery. Confirmed.",
      "Three local transactions, one in each database. Together, they make a complete order.",
    ],
    payfail: [
      "Step 1: inventory reserves the item.",
      "Step 2: payment declines the card.",
      "Orders knows what was already done and fires the compensation: release the reservation.",
      "The item goes back to the storefront and the order is cancelled. Nothing was left half done.",
    ],
    shipfail: [
      "Inventory reserved and payment charged.",
      "Shipping fails: there's no carrier for that postal code.",
      "Compensations run backwards: first refund the payment...",
      "...then release the inventory. The customer gets their money back and a clear message.",
    ],
    choreo: [
      "No coordinator: Orders only publishes \"order created\" and each service knows the next step.",
      "Inventory reacts, reserves and publishes \"inventory reserved\".",
      "Payment listens, declines and publishes \"payment declined\".",
      "Inventory hears the decline and releases on its own. It works, but the flow gets scattered: with many steps, it's hard to know where the saga stopped.",
    ],
  },
  note: "Illustrative simulation. In real life, each step and each compensation also need to be idempotent.",
} as const;
