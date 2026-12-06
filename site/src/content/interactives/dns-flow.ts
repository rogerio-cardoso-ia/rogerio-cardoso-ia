// Copy for the animated DNS and CDN diagram (src/components/article/DnsFlow.tsx).
// {n} is filled in by the component while the scenario runs.

export const dnsFlow = {
  ariaLabel: "Animated diagram: the browser asks DNS for the shop's address, then fetches the page from the nearest CDN, which only goes to the server when it doesn't have a copy",
  again: "Replay",
  columns: [
    {
      label: "Visitors",
      nodes: [
        { id: "sp", name: "You in São Paulo", detail: "types shop.com" },
        { id: "pt", name: "Customer in Lisbon", detail: "same address" },
      ],
    },
    {
      label: "DNS",
      nodes: [
        { id: "resolver", name: "Resolver", detail: "your provider's, keeps answers" },
        { id: "auth", name: "Shop's DNS", detail: "the official answer" },
      ],
    },
    {
      label: "CDN",
      nodes: [
        { id: "edgeSp", name: "CDN · São Paulo", detail: "copies close to you" },
        { id: "edgePt", name: "CDN · Lisbon", detail: "copies close to there" },
      ],
    },
    {
      label: "Origin",
      nodes: [
        { id: "origin", name: "Server", detail: "load balancer and pods" },
        { id: "files", name: "Files", detail: "images, CSS, JS", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "first", label: "First visit" },
    { id: "again", label: "Second visit" },
    { id: "far", label: "Customer in Lisbon" },
    { id: "down", label: "Server down" },
    { id: "ttl", label: "Changed server (TTL)" },
  ],
  tags: { miss: "didn't have it", hit: "had it", cached: "kept a copy", down: "down", stale: "old copy", old: "old IP", fresh: "new IP", ttl: "TTL {n} s" },
  messages: {
    first: [
      "You type shop.com. The browser doesn't know where that is and asks your provider's resolver.",
      "The resolver doesn't know either. It asks the shop's authoritative DNS.",
      "Answer: the CDN's address. The resolver keeps it for 5 minutes (TTL).",
      "Now the browser asks the nearest CDN for the page: São Paulo.",
      "First time, the CDN has no copy. It fetches from the server and the files, and keeps it.",
      "Page on screen. It walked the whole path, because it was the first time.",
    ],
    again: [
      "You come back to the shop. The resolver already has the answer stored.",
      "Images and CSS come straight from the CDN, without going to the server.",
      "Only what changes per person, like the cart, goes to the server.",
      "Faster, and the server did much less work.",
    ],
    far: [
      "A customer in Lisbon types the same shop.com.",
      "DNS answers, and they land on the Lisbon CDN, close to them.",
      "The Lisbon CDN already has a copy of the images. Nothing crosses the ocean.",
      "Same address, each one served by the nearest edge.",
    ],
    down: [
      "The server is down. You open the shop anyway.",
      "The CDN tries the server and can't reach it.",
      "It serves the copy it kept of the page and the images.",
      "The storefront opens. Only what depends on the server, like the cart, is unavailable.",
    ],
    ttl: [
      "You moved the shop to a new server and updated the authoritative DNS.",
      "But the resolver still holds the old answer: {n} s of TTL left.",
      "The TTL expired. The resolver asks again and gets the new address.",
      "That's why, before a migration, you lower the TTL well in advance.",
    ],
  },
  note: "Illustrative simulation. TTL and response times are examples.",
} as const;
