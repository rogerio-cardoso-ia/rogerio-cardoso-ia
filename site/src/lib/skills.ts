// Agent skills served as plain SKILL.md files at /skills/<name>.md. Read at build time only.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src/content/skills");

export type Skill = { name: string; description: string; raw: string };

export function listSkills(): Skill[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
      if (!fm) throw new Error(`Missing frontmatter in skills/${f}`);
      const field = (k: string) => fm[1].match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1].trim();
      const name = field("name");
      const description = field("description");
      if (!name || name !== f.replace(/\.md$/, "") || !description) throw new Error(`skills/${f} needs a name matching the file and a description`);
      return { name, description, raw };
    });
}
