// The only entry point for site content. Validates the raw data once with Zod and
// re-exports typed values. Human pages, the Agent view and the agent routes all read from here.
import { SiteDataSchema } from "@/lib/schemas";
import * as raw from "./site-data";
import { ui } from "./ui-copy";

// Anything still holding a template placeholder like [CARGO] or [SEU E-MAIL] stays off the public site.
// Fill it in site-data.ts and it shows up on the next build.
const PLACEHOLDER = /\[[A-ZÁÉÍÓÚÂÊÔÃÕÇX][^\]]*\]/;
export const isDraft = (v: unknown): boolean => PLACEHOLDER.test(JSON.stringify(v));
const filled = <T,>(items: readonly T[]): T[] => items.filter((i) => !isDraft(i));
const rawContact = {
  ...raw.contact,
  whatsapp: isDraft(raw.contact.whatsapp) || raw.contact.whatsapp.includes("5511000000000") ? "" : raw.contact.whatsapp,
  email: isDraft(raw.contact.email) ? "" : raw.contact.email,
};

const data = SiteDataSchema.parse({
  siteUrl: raw.siteUrl,
  author: raw.author,
  contact: rawContact,
  photo: raw.photo,
  credentials: raw.credentials,
  timeline: raw.timeline,
  // Tracks with a journey map list their topics in the branches; the flat list is derived for the agent views.
  tracks: raw.devTracks.map((t) => ("branches" in t && t.branches ? { ...t, topics: t.branches.flatMap((b) => b.topics.map((x) => x.title)) } : t)),
  ecosystem: raw.ecosystem,
  contexts: raw.contexts,
  projects: filled(raw.projects),
  techStats: raw.techStats,
  techResults: filled(raw.techResults),
});

export const siteData = data;
export const {
  siteUrl,
  author,
  contact,
  photo,
  credentials,
  timeline,
  ecosystem,
  contexts,
  projects,
  techStats,
  techResults,
} = data;
export const devTracks = data.tracks;

// UI-only content (not part of the agent contract).
export { stageLabel, steps, homeStats, ecosystemPage, impactGoal } from "./site-data";

// Main call to action: WhatsApp when filled in, LinkedIn otherwise.
export const primaryContact = data.contact.whatsapp
  ? { href: data.contact.whatsapp, label: ui.whatsapp }
  : { href: data.contact.linkedin, label: ui.linkedin };

