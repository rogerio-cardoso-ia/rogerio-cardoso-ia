import { listSkills } from "@/lib/skills";

// Each skill as a raw SKILL.md, so an agent can fetch it and save it as <skills dir>/<name>/SKILL.md.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listSkills().map((s) => ({ file: `${s.name}.md` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const skill = listSkills().find((s) => `${s.name}.md` === file);
  if (!skill) return new Response("Not found", { status: 404 });
  return new Response(skill.raw, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
