// Copy for the animated events and messaging diagram (src/components/article/EventFlow.tsx).
// {n} and {s} are filled in by the component while the scenario runs.

export const eventFlow = {
  ariaLabel: "Animated diagram: the orders service publishes an event to a queue and inventory, email and invoicing each react at their own pace",
  again: "Replay",
  columns: [
    {
      label: "You",
      nodes: [{ id: "app", name: "App", detail: "checks out" }],
    },
    {
      label: "Publisher",
      nodes: [{ id: "orders", name: "Orders", detail: "saves and publishes" }],
    },
    {
      label: "Queue",
      nodes: [{ id: "queue", name: "Event queue", detail: "keeps and delivers", db: true }],
    },
    {
      label: "Subscribers",
      nodes: [
        { id: "stock", name: "Inventory", detail: "sets items aside" },
        { id: "email", name: "Email", detail: "sends the confirmation" },
        { id: "invoice", name: "Invoicing", detail: "issues the invoice" },
        { id: "loyalty", name: "Loyalty", detail: "awards points" },
      ],
    },
  ],
  scenarios: [
    { id: "sync", label: "No queue: calling one by one" },
    { id: "events", label: "With events" },
    { id: "down", label: "Email down" },
    { id: "dup", label: "Duplicate message" },
    { id: "new", label: "New subscriber" },
  ],
  tags: { unused: "no queue", none: "doesn't exist yet", down: "down", back: "back up", waiting: "{s} queued", dup: "ignored duplicate", fresh: "new" },
  messages: {
    sync: [
      "No queue: Orders calls each system and waits for each answer, one by one.",
      "Inventory answered. You keep waiting: {n} s so far.",
      "Now email. You're still waiting: {n} s.",
      "And invoicing: {n} s.",
      "Done, but you waited {n} s, and if one of them is down, the whole purchase fails.",
    ],
    events: [
      "Orders saves the order and publishes a single event: \"order created\".",
      "You get the confirmation right away. Nobody waits for inventory, email or invoice.",
      "The queue delivers the event to each subscriber, at the same time.",
      "Each one reacted at its own pace. Orders doesn't even know who they are.",
    ],
    down: [
      "The email service is down. The purchase goes through anyway.",
      "Inventory and invoicing get the event as usual.",
      "Email's event stays in the queue, waiting.",
      "Email is back and picks up what was left in the queue. No confirmation was lost.",
    ],
    dup: [
      "Queues guarantee delivery at least once. Sometimes they deliver twice.",
      "Inventory gets the same \"order created\" again.",
      "It checks the event id: already processed, so it ignores it. Nothing is set aside twice.",
    ],
    new: [
      "The loyalty team wants to award points for every purchase.",
      "It just starts listening to \"order created\". Orders doesn't change a line.",
      "New subscriber plugged in without touching the publisher.",
    ],
  },
  note: "Illustrative simulation. Response times are examples.",
} as const;
