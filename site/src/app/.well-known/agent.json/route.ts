import { buildAgentCard } from "@/lib/agent-context";

// Static metadata card for agents. Describes the public endpoints of the site.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildAgentCard(), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
