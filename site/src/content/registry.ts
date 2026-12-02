// The only entry point for site content. Validates the raw data once with Zod and
// re-exports typed values. Human pages, the Agent view and the agent routes all read from here.
import { SiteDataSchema } from "@/lib/schemas";
import * as raw from "./site-data";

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
  tracks: raw.devTracks,
  bentoTracks: raw.bentoTracks,
  projects: filled(raw.projects),
  techStats: raw.techStats,
  techResults: filled(raw.techResults),
  writingNote: raw.writingNote,
});

export const siteData = data;
export const {
  siteUrl,
  author,
  contact,
  photo,
  credentials,
  timeline,
  bentoTracks,
  projects,
  techStats,
  techResults,
  writingNote,
} = data;
export const devTracks = data.tracks;

// UI-only content for the study project page (not part of the agent contract).
export { stageLabel, studySteps, studyPrinciples, steps, homeStats } from "./site-data";
export const studyStats = filled(raw.studyStats);
export const studyResults = filled(raw.studyResults);
export const pilotCapacity = { text: raw.pilotCapacity.text, slots: isDraft(raw.pilotCapacity.slots) ? "" : raw.pilotCapacity.slots };

// Main call to action: WhatsApp when filled in, LinkedIn otherwise.
export const primaryContact = data.contact.whatsapp
  ? { href: data.contact.whatsapp, label: "Chamar no WhatsApp" }
  : { href: data.contact.linkedin, label: "Falar comigo no LinkedIn" };
