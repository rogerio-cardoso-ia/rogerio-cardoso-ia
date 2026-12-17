import { defineConfig } from "cf/config";

// Cloudflare Worker config, read by @astrojs/cloudflare through the Cloudflare Vite plugin.
// Add bindings here later (for example a D1 database for progress and ranking).
export default defineConfig({
  worker: {
    name: "reskill-trail",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
  },
});
