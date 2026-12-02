import type { NextConfig } from "next";

// Fully static site: every page and /llms.txt are generated at build time into ./out.
// Hosted on Cloudflare Workers static assets (see wrangler.jsonc). Also works on any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
