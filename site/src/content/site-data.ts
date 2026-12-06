// Raw content (pt-BR). Source of truth for the ecosystem (the trail order) and the /ecossistema page.
// Do not import this file directly: use @/content/registry, which validates it with Zod.
// Privacy rule: no personal data on this site. Nobody's name, photo or employer.

// Public base URL, used by metadata, the sitemap and the feed.
export const siteUrl = (process.env.SITE_URL ?? "https://rogerio-cardoso-ia.rogeriocardososp.workers.dev").replace(/\/$/, "");

// The ecosystem: the product cycle seen by a product engineer (FDE), from the problem to the product running and back.
// Shown on /ecossistema and at the end of each article (previous and next published stop).
// A topic with slug links to that article (the build fails if it does not exist); without slug it shows as "em breve".
export const ecosystem = {
  title: "From the problem to the product running",
  text: "The cycle of building products with AI: each stage answers one question, and each article is a stop along the way.",
  stages: [
    {
      id: "descobrir",
      title: "Discover",
      question: "Which problem is worth solving?",
      topics: [
        { title: "Discovery: what it's really for", slug: "para-que-serve-discovery" },
        { title: "Discovery with AI: from weeks to hours", slug: "discovery-com-ia" },
        { title: "How much to invest: validation, MVP, pilot or product" },
      ],
    },
    {
      id: "modelar",
      title: "Model",
      question: "How does the business really work?",
      topics: [
        { title: "Event Storming explained for PMs", slug: "event-storming-para-pm-e-po" },
        { title: "Legacy vs modernization", slug: "legado-x-modernizacao" },
        { title: "Strangler Fig", slug: "strangler-fig" },
      ],
    },
    {
      id: "desenhar",
      title: "Design",
      question: "What is the solution, and why?",
      topics: [
        { title: "Testable spec and ADR: decide before you code" },
        { title: "What an API is", slug: "o-que-e-uma-api" },
        { title: "BFF", slug: "bff-backend-for-frontend" },
        { title: "Events and messaging", slug: "eventos-e-mensageria" },
        { title: "Saga", slug: "saga-pattern" },
        { title: "Outbox", slug: "outbox-pattern" },
      ],
    },
    {
      id: "construir",
      title: "Build with AI",
      question: "How do you code fast without losing control?",
      topics: [
        { title: "AI with rules: skills, review and tests" },
        { title: "Security and privacy from day one" },
      ],
    },
    {
      id: "entregar",
      title: "Deliver",
      question: "How does the code reach production?",
      topics: [
        { title: "Jar, Docker, image, container and pod", slug: "jar-docker-imagem-container-pod" },
        { title: "Secrets vault", slug: "cofre-de-senhas" },
        { title: "CI/CD pipeline: from commit to live" },
        { title: "Cloud at close to zero cost" },
      ],
    },
    {
      id: "rodar",
      title: "Run",
      question: "How does it stay up under pressure?",
      topics: [
        { title: "DNS and CDN", slug: "dns-e-cdn" },
        { title: "Pod vs load balancer", slug: "pod-x-load-balancer" },
        { title: "Logs, metrics and alerts: see it before the customer complains" },
      ],
    },
    {
      id: "aprender",
      title: "Measure and learn",
      question: "Did it work? What changes now?",
      topics: [{ title: "Product metrics: what to measure after launch" }],
    },
  ],
};

// Copy for /ecossistema. Each piece of the click simulation points to the article that explains it
// (slug) or to the upcoming topic of the same name in the ecosystem.
export const ecosystemPage = {
  eyebrow: "Ecosystem",
  heading: "From the problem to the product running.",
  lead: "The cycle of building products with AI, thinking like a product engineer: discover, model, design, build, deliver, run and learn. Each stage answers a question, and each article is a stop along the way.",
  cycleTitle: "The cycle, in 7 questions",
  loop: "And back to the start: what you learned becomes the next discovery.",
  clickTitle: "One click, from start to finish",
  clickText: "Now the system is live. See what happens when someone taps Checkout, and switch scenarios to see what goes wrong and how each piece holds up.",
  // The same click before the cloud: those who lived it recognize it, those who started later see why today's flow exists.
  before: {
    title: "And how was it before?",
    text: "If you started with servers in the company's data room, you'll recognize yourself here. If you started in the cloud, this is where every piece of today's flow comes from.",
    beforeLabel: "Before",
    nowLabel: "Now",
    rows: [
      { piece: "Where the system runs", before: "An infrastructure room with physical servers on 24 hours a day, air conditioning and a UPS", now: "Pods in the cloud that scale up and down on their own, paying for what you use" },
      { piece: "How the click arrives", before: "The address pointed straight at one server in the room, with no plan B", now: "DNS and CDN close to the customer, with more than one path" },
      { piece: "Traffic spike", before: "Buying a server took weeks, and Black Friday took the site down", now: "The load balancer splits the load and new pods start in minutes" },
      { piece: "The system", before: "A single system did everything: screen, rules and database in the same package", now: "A BFF and small services, each with one job" },
      { piece: "Shipping a version", before: "A ticket to infrastructure, an overnight window and files copied by hand to the server", now: "A pipeline: code goes in, tests run and deploy is automatic" },
      { piece: "Notifying other systems", before: "A file generated at night and processed the next day", now: "An event queue, right away" },
      { piece: "When it goes wrong", before: "Someone logged into the server to open the log, after the customer complained", now: "Logs, metrics and alerts warn before the customer does" },
    ],
    unchanged: "What didn't change: the customer just wants to click and see the order placed.",
  },
  piecesTitle: "Each piece, one article",
  pieces: [
    { name: "DNS and CDN", slug: "dns-e-cdn" },
    { name: "Load balancer and 2 pods", slug: "pod-x-load-balancer" },
    { name: "What runs in each pod", slug: "jar-docker-imagem-container-pod" },
    { name: "Passwords out of the code", slug: "cofre-de-senhas" },
    { name: "BFF", slug: "bff-backend-for-frontend" },
    { name: "Login and token", topic: "Security and privacy from day one" },
    { name: "Services talking", slug: "o-que-e-uma-api" },
    { name: "Event queue", slug: "eventos-e-mensageria" },
    { name: "Seeing when it goes wrong", topic: "Logs, metrics and alerts: see it before the customer complains" },
  ],
};
