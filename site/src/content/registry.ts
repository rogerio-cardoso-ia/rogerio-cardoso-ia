// The only entry point for site content. Validates the raw data once with Zod and re-exports typed values.
import { SiteDataSchema } from "@/lib/schemas";
import * as raw from "./site-data";

const data = SiteDataSchema.parse({ siteUrl: raw.siteUrl, ecosystem: raw.ecosystem });

export const { siteUrl, ecosystem } = data;

// UI-only content.
export { ecosystemPage } from "./site-data";
