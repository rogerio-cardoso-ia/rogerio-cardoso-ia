// Copy for the animated BFF diagram (src/components/article/BffFlow.tsx).
// {n}, {hit} and {miss} are filled in by the component while the scenario runs.

export const bffFlow = {
  ariaLabel: "Animated diagram: client, BFF, microservices and data",
  again: "Replay",
  columns: [
    {
      label: "Clients",
      nodes: [
        { id: "mobile", name: "Mobile", detail: "HTTP/3, lean payload" },
        { id: "web", name: "Web", detail: "HTTP/2, rich dashboard" },
      ],
    },
    {
      label: "Gateway",
      nodes: [{ id: "bff", name: "API Gateway e BFF", detail: "JWT, fan-out, merge JSON" }],
    },
    {
      label: "Microservices",
      nodes: [
        { id: "auth", name: "Auth", detail: "Profile, gRPC" },
        { id: "catalog", name: "Catalog", detail: "Storefront, REST" },
        { id: "orders", name: "Orders", detail: "Cart, gRPC" },
        { id: "payments", name: "Payments", detail: "Critical POST" },
      ],
    },
    {
      label: "Data",
      nodes: [
        { id: "redis", name: "Redis", detail: "Cache, under 2 ms", db: true },
        { id: "pg", name: "PostgreSQL", detail: "ACID", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "home", label: "GET /home (mobile)" },
    { id: "checkout", label: "POST /checkout (web)" },
    { id: "down", label: "Catalog down" },
    { id: "slow", label: "Payments slow" },
    { id: "peak", label: "Traffic spike" },
  ],
  tags: { down: "503", slow: "slow", timeout: "timeout", circuit: "circuit open" },
  messages: {
    home: [
      "The app sends a single GET /home call, with the JWT in the header.",
      "The BFF fires three calls at the same time (fan-out).",
      "The BFF cuts what the small screen doesn't use and builds a single JSON.",
      "One round trip over the mobile network, instead of three.",
    ],
    checkout: [
      "The web app sends POST /checkout with an idempotency key.",
      "If the same order arrives again, the key prevents a double charge.",
      "Step 1: confirm the session.",
      "Step 2: reserve the items and save the order.",
      "Step 3: charge the card.",
      "All confirmed: the web app gets a consolidated receipt.",
    ],
    down: [
      "The catalog is down. The app asks for the home screen anyway.",
      "Normal fan-out: one of the three calls is going to fail.",
      "The BFF drops the storefront and returns profile and cart.",
      "The screen opens without recommendations. Nothing breaks for the user.",
    ],
    slow: [
      "Normal checkout until it reaches payment.",
      "Payments doesn't answer. The BFF waits at most 3 s: {n} s left.",
      "Timeout reached. The circuit breaker opens and the next calls don't even reach Payments.",
      "The web app gets a friendly, standard message without handling any timeout.",
    ],
    peak: [
      "A burst of 10 storefront requests at the same time.",
      "Redis answered {hit}, PostgreSQL answered {miss}.",
      "The cache held {hit} of 10 reads. Only {miss} reached the database.",
    ],
  },
  note: "Timings and the 8-in-10 cache ratio are illustrative.",
} as const;
