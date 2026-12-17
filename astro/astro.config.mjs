// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// Static by default: every page is prerendered. The Cloudflare adapter is there for routes that
// opt out later (`export const prerender = false`), such as progress or ranking APIs on D1.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://reskilltrail.dev",
  trailingSlash: "ignore",
  // No server sessions and no image transforms yet: keeps the Worker free of KV and Images bindings.
  session: false,
  adapter: cloudflare({ imageService: "passthrough" }),
  vite: { plugins: [tailwindcss()] },
});
