import { buildLlmsFullTxt } from "@/lib/agent-context";

// Same index as /llms.txt plus the full text of every article.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
