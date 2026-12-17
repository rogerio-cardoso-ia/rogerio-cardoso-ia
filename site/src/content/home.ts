// Copy for the home sections below the entry chat: newsletter, skills, articles, lab and roadmap.
// English only. No personal identity: the site is kept by volunteer contributors.

export const newsletterCopy = {
  title: "One short email when something new is out.",
  text: "New articles, skills and simulations. No spam, no tracking.",
  label: "Your email",
  placeholder: "you@example.com",
  send: "Subscribe",
  sending: "Sending...",
  done: "You're in. See you in the next one.",
  invalid: "That email doesn't look right. Check it and try again.",
  tooMany: "Too many tries in a row. Try again in an hour.",
  failed: "Couldn't subscribe right now. Try again in a moment.",
  privacy: "We keep only your email, use it only for this list and delete it when you ask through Contribute.",
};

export const skillsCopy = {
  eyebrow: "Skills",
  title: "Skills for your AI agent",
  text: "Plain SKILL.md files that work in Claude, Cursor and any agent that reads skills. Copy the install request, paste it into your agent and it does the rest.",
  copyInstall: "Copy install request",
  copied: "Copied. Paste it into your agent.",
  open: "Read the SKILL.md",
};

export const contextCopy = {
  eyebrow: "Articles",
  title: "Read it, or hand it to your agent",
  text: "Each article has a plain Markdown version. Copy the context, paste it into your agent and ask it to explain the idea with your own system, or to quiz you.",
  copy: "Copy context",
  copied: "Copied",
  all: "See all articles →",
  // {url} is replaced by the article's /context/<slug>.md address.
  prompt:
    "Read {url} and use it as context. Then explain the idea with an example from the system I work on (ask me about it first), and finish with 3 questions to check that I understood. Don't give the answers until I try.",
};

export const labCopy = {
  eyebrow: "Lab",
  title: "Hands-on simulations and experiments",
  text: "Click through how real systems behave, break them on purpose and see what holds. Experiments still in progress are marked.",
  live: "Live",
  soon: "In progress",
};

// href points to a page on this site; items without href are experiments still in progress.
export const labItems: { title: string; text: string; tags: string[]; href?: string; cta?: string }[] = [
  {
    title: "One click, start to finish",
    text: "Follow a Checkout click through DNS, CDN, load balancer, pods, BFF, services and an event queue. Switch scenarios to see what fails and how each piece holds up.",
    tags: ["Simulation", "Architecture"],
    href: "/ecossistema/",
    cta: "Open the simulation",
  },
  {
    title: "Strangler Fig switch",
    text: "Put a facade in front of a legacy system and move routes to the new one, with a way back at every step.",
    tags: ["Simulation", "Legacy"],
    href: "/artigos/strangler-fig/",
    cta: "Try it",
  },
  {
    title: "Saga under failure",
    text: "A distributed purchase where one step fails halfway, and the compensations that undo the rest.",
    tags: ["Simulation", "Events"],
    href: "/artigos/saga-pattern/",
    cta: "Try it",
  },
  {
    title: "Outbox, never lose an event",
    text: "Save the data and the event in the same transaction, then watch the relay publish it even after a crash.",
    tags: ["Simulation", "Events"],
    href: "/artigos/outbox-pattern/",
    cta: "Try it",
  },
  {
    title: "Golden sample migration",
    text: "Migrate a legacy codebase by hand-building one complete reference slice with tests first, then letting AI replicate the pattern slice by slice.",
    tags: ["Method", "Legacy", "AI"],
  },
  {
    title: "From messages to orders",
    text: "A chat assistant that turns customer messages into structured orders for small local shops, using order history to resolve vague requests.",
    tags: ["AI", "Chatbot"],
  },
];

export const roadmapCopy = {
  eyebrow: "Roadmap",
  title: "From legacy to AI, in seven questions",
  text: "For people who know how systems used to work and want to catch up without starting over. Each stage answers one question; each topic is one short read.",
  soon: "soon",
  cta: "Get my own module",
  full: "See the full cycle →",
};
