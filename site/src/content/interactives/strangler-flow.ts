// Copy for the animated strangler fig diagram (src/components/article/StranglerFlow.tsx).

export const stranglerFlow = {
  ariaLabel: "Animated diagram: a facade in front of the legacy starts sending one feature at a time to the new system, until the legacy can be switched off",
  again: "Replay",
  columns: [
    {
      label: "Callers",
      nodes: [{ id: "app", name: "App and partners", detail: "call the same address" }],
    },
    {
      label: "Facade",
      nodes: [{ id: "router", name: "Router", detail: "decides who serves each route" }],
    },
    {
      label: "Systems",
      nodes: [
        { id: "legacy", name: "Legacy", detail: "does everything today" },
        { id: "new", name: "New system", detail: "built from the new journey" },
      ],
    },
    {
      label: "Data",
      nodes: [
        { id: "dblegacy", name: "Legacy database", detail: "today's data", db: true },
        { id: "dbnew", name: "New database", detail: "only the new slices", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "before", label: "Before: all in the legacy" },
    { id: "parallel", label: "In parallel: compare" },
    { id: "slice", label: "First switch" },
    { id: "rollback", label: "The new one failed" },
    { id: "sync", label: "Data in two places" },
    { id: "off", label: "Switch off the legacy" },
  ],
  tags: {
    notyet: "doesn't exist yet",
    same: "998 of 1000 match",
    diff: "2 differences",
    shadow: "compare only",
    facade: "pass-through only",
    slice: "customers → new",
    back: "customers → legacy",
    down: "error",
    sync: "needs syncing",
    all: "everything → new",
    off: "switched off",
    archived: "archived",
  },
  messages: {
    before: [
      "First step: put a facade in front of the legacy. For now, it only passes calls through.",
      "Customers, orders and reports keep going to the legacy. Nobody notices the change.",
      "Now there's a single point where you can change the path of each route.",
    ],
    parallel: [
      "The new system was built from the whole journey. Before switching, it runs in parallel.",
      "The facade sends the same call to both. The customer gets the legacy's answer.",
      "The answers are compared. 998 of 1000 match.",
      "The 2 differences are rules nobody had documented. Fix them in the new one, and only then switch.",
    ],
    slice: [
      "Clean comparison: the customers journey switches to the new system.",
      "The router sends /customers to the new one, with its own database.",
      "/orders stays on the legacy. The app calls the same address and notices nothing.",
    ],
    rollback: [
      "The new system starts throwing errors on /customers.",
      "Going back means changing one rule in the router, not an emergency deploy.",
      "/customers goes back to the legacy while the team fixes it. The customer never knew.",
    ],
    sync: [
      "The customer was registered in the new system.",
      "But reports still read the legacy database. Someone has to copy the data over there.",
      "Every sync is a new point of failure. That's why each slice needs a date to stop existing in the legacy.",
    ],
    off: [
      "Every route has already moved to the new system, slice by slice.",
      "The legacy gets nothing anymore. On the set date, it's switched off.",
      "The old database becomes an archive for lookups. The strangling is over: there's only one system.",
    ],
  },
  note: "Illustrative simulation. The facade can be an API gateway, a proxy or the BFF itself.",
} as const;
