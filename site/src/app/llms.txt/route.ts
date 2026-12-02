import { buildLlmsTxt } from "@/lib/agent-context";

// https://llmstxt.org. Generated at build time from the content registry.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
