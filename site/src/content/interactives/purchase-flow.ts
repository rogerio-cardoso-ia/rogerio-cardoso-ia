// Copy for the animated "one click" diagram on /ecossistema (src/components/article/PurchaseFlow.tsx).
// {n}, {a} and {b} are filled in by the component while the scenario runs.

export const purchaseFlow = {
  ariaLabel: "Animated diagram: one Checkout click going through CDN, load balancer, BFF pods, services, database and an event queue",
  again: "Replay",
  columns: [
    {
      label: "You",
      nodes: [
        { id: "app", name: "App", detail: "taps Checkout" },
        { id: "web", name: "Website", detail: "clicks Checkout" },
      ],
    },
    {
      label: "Entry",
      nodes: [
        { id: "cdn", name: "DNS and CDN", detail: "finds the address" },
        { id: "lb", name: "Load balancer", detail: "picks a pod" },
      ],
    },
    {
      label: "BFF in pods",
      nodes: [
        { id: "bff1", name: "BFF · pod 1", detail: "container from the image" },
        { id: "bff2", name: "BFF · pod 2", detail: "identical copy" },
      ],
    },
    {
      label: "Services",
      nodes: [
        { id: "auth", name: "Login", detail: "checks the token" },
        { id: "orders", name: "Orders", detail: "saves the order" },
        { id: "payments", name: "Payments", detail: "charges the card" },
      ],
    },
    {
      label: "Data",
      nodes: [
        { id: "pg", name: "Database", detail: "stores the order", db: true },
        { id: "queue", name: "Event queue", detail: "notifies inventory and email", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "ok", label: "Purchase went through" },
    { id: "expired", label: "Login expired" },
    { id: "down", label: "One pod down" },
    { id: "slow", label: "Payment slow" },
    { id: "peak", label: "Black Friday" },
  ],
  tags: { expired: "expired", down: "down", out: "off the list", slow: "slow", timeout: "timeout", event: "order created", waiting: "pending" },
  messages: {
    ok: [
      "You tap Checkout. The app sends a POST /orders.",
      "DNS finds the address and the CDN serves what's static (images, CSS). The request moves on to the load balancer.",
      "The load balancer picks a ready BFF pod.",
      "First, who are you? The login service checks the token (JWT).",
      "Orders saves the order to the database.",
      "Payments charges the card.",
      "Orders publishes the \"order created\" event to the queue. Inventory and email react later, without you waiting.",
      "The BFF merges everything into a single response, sized to the screen.",
      "Order confirmed on screen. One round trip, eight pieces at work.",
    ],
    expired: [
      "You spent ages on the cart page and only now tapped Checkout.",
      "Login answers 401: the token expired.",
      "The BFF calls nobody else and returns the 401 right away.",
      "The app asks you to log in again and keeps the cart. Nothing was charged.",
    ],
    down: [
      "BFF pod 1 went down: it ran out of memory or the server stopped.",
      "The health check fails and the load balancer takes pod 1 off the list.",
      "The request goes to pod 2, a copy of the same image.",
      "Purchase confirmed. You didn't even notice a pod went down.",
    ],
    slow: [
      "All normal until payment.",
      "Payments doesn't answer. The BFF waits at most 3 s: {n} s left.",
      "Time's up. Instead of freezing the screen, the order is left pending payment.",
      "The queue keeps the order and retries the charge in the background.",
      "You see: order received, payment confirmation will arrive by email.",
    ],
    peak: [
      "Black Friday: 10 purchases almost at the same time.",
      "Pod 1 served {a}, pod 2 served {b}. The queue got {e} events.",
      "The two pods shared the load and the queue held the notices. Inventory processes at its own pace.",
    ],
  },
  note: "Illustrative simulation. Timings and paths vary from system to system; the order of the pieces is what matters.",
} as const;
