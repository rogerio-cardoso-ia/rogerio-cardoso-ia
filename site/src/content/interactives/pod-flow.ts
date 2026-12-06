// Copy for the animated pods x load balancer diagram (src/components/article/PodFlow.tsx).
// {a} and {b} are filled in by the component while the scenario runs.

export const podFlow = {
  ariaLabel: "Animated diagram: users, load balancer, two pods and data",
  again: "Replay",
  columns: [
    {
      label: "Users",
      nodes: [
        { id: "app", name: "App", detail: "on the phone" },
        { id: "web", name: "Browser", detail: "on the computer" },
      ],
    },
    {
      label: "In front",
      nodes: [{ id: "lb", name: "Load balancer", detail: "Only sends to ready pods" }],
    },
    {
      label: "Pods · same API",
      nodes: [
        { id: "pod1", name: "Pod 1", detail: "on server A", api: "GET /operation" },
        { id: "pod2", name: "Pod 2", detail: "on server B", api: "GET /operation" },
      ],
    },
    {
      label: "Outside the pod",
      nodes: [
        { id: "redis", name: "Redis", detail: "Session and cache", db: true },
        { id: "pg", name: "Database", detail: "PostgreSQL", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "one", label: "1 request" },
    { id: "many", label: "Many at once" },
    { id: "down", label: "One pod down" },
    { id: "single", label: "Only 1 pod" },
    { id: "session", label: "Session in memory" },
  ],
  tags: { down: "down", none: "doesn't exist", back: "recreated", session: "session here", out: "off the list" },
  messages: {
    one: [
      "The app calls GET /operation. The request reaches the load balancer first.",
      "Both pods run the same API. The load balancer picks a ready one: Pod 1.",
      "With a single request, one pod handles it. Pod 2 didn't even work.",
    ],
    many: [
      "10 requests arrive almost at the same time.",
      "Pod 1 served {a}, Pod 2 served {b}.",
      "Each pod did half the work. Nobody waited in line for a single checkout.",
    ],
    down: [
      "All normal: requests are split between the two pods.",
      "Pod 1 went down: it ran out of memory or server A stopped.",
      "The health check fails and the load balancer takes Pod 1 off the list.",
      "Everything goes to Pod 2. The user doesn't even notice.",
      "Meanwhile, Kubernetes recreates Pod 1. Both share the load again.",
    ],
    single: [
      "Now there's only one pod. While it's up, everything works.",
      "Pod 1 went down.",
      "The load balancer has nowhere to send traffic: the system is down until the pod comes back.",
    ],
    session: [
      "Wrong: the user logs in and Pod 1 keeps the session in its own memory.",
      "Pod 1 went down and took the session with it.",
      "The next request goes to Pod 2, which doesn't know who the user is: log in again.",
      "Right: same scene, with the session stored in Redis, outside the pod.",
      "Pod 1 went down again.",
      "Pod 2 fetches the session from Redis. The user stays logged in.",
    ],
  },
  note: "Illustrative simulation. In real life the load balancer uses rules like round robin or least connections.",
} as const;
