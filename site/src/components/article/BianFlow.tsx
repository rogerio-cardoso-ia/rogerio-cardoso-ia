"use client";

import { bianFlow as copy } from "@/content/interactives/bian-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// BIAN modeling pipeline: the engineer describes the solution, the AI reads the official catalog and
// suggests domains, the architect picks one, the AI generates the model and the linter validates it
// (up to 3 tries) before human review.

const EDGES: Edge[] = [
  ["engineer", "ai"],
  ["ai", "catalog"],
  ["ai", "architect"],
  ["catalog", "architect"],
  ["catalog", "gen"],
  ["gen", "linter"],
  ["linter", "pr"],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;
  const ms = 1000;

  /** Steps 1 to 4: description, catalog lookup, architect's choice, rules from the catalog. */
  async function upToRules(id: number, quick: boolean) {
    const msgs = quick ? null : m.happy;
    mark("engineer", "on", t.writing);
    if (msgs) say(msgs[0], "1. descrever");
    await sleep(quick ? 600 : 1600, id);
    await travel("engineer-ai", "desenho", "req", ms, false, id);
    mark("engineer", undefined, t.done);

    mark("ai", "on", t.reading);
    if (msgs) say(msgs[1], "2. entender");
    await travel("ai-catalog", "busca domínios", "req", ms, false, id);
    mark("catalog", "on", t.fixed);
    await travel("ai-catalog", "candidatos", "ok", ms, true, id);
    mark("ai", undefined, t.options);

    if (msgs) say(msgs[2], "3. decidir");
    await travel("ai-architect", "3 candidatos", "req", ms, false, id);
    mark("architect", "on", t.choosing);
    await sleep(quick ? 600 : 1800, id);
    mark("architect", undefined, t.chosen);

    if (msgs) say(msgs[3], "4. buscar");
    await travel("catalog-architect", "domínio", "req", ms, true, id);
    mark("catalog", "on", t.fixed);
    await travel("catalog-gen", "CR, BQ, BOM", "req", ms, false, id);
    mark("catalog", undefined, t.fixed);
  }

  /** One generate-and-check round. Returns after the linter answers. */
  async function round(id: number, n: number, pass: boolean, error: string) {
    mark("gen", "on", n > 1 ? fill(t.tries, { n }) : t.generating);
    await sleep(900, id);
    await travel("gen-linter", `DBML v${n}`, "req", ms, false, id);
    mark("gen", undefined, fill(t.tries, { n }));
    mark("linter", "on", t.checking);
    await sleep(800, id);
    if (pass) { mark("linter", undefined, t.pass); return; }
    mark("linter", "err", fill(t.fail, { n: error }));
    await travel("gen-linter", "corrigir", "err", ms, true, id);
  }

  return {
    async happy(id) {
      await upToRules(id, false);
      say(m.happy[4], "5. gerar");
      await round(id, 1, false, copy.errors[0]);
      say(m.happy[5], "FAIL", "warn");
      await sleep(600, id);
      await round(id, 2, true, "");
      say(m.happy[6], "PASS", "ok");
      await sleep(700, id);
      await travel("linter-pr", "modelo validado", "ok", ms, false, id);
      mark("pr", "on", t.reviewing);
      say(m.happy[7], "6. revisar", "ok");
    },
    async stuck(id) {
      say(m.stuck[0], "1 a 4");
      await upToRules(id, true);
      say(m.stuck[1], "5. gerar");
      for (const n of [1, 2, 3]) {
        await round(id, n, false, copy.errors[n - 1]);
        if (n === 1) say(m.stuck[2], "FAIL", "warn");
      }
      mark("gen", "off", fill(t.tries, { n: 3 }));
      mark("architect", "on", t.decide);
      say(m.stuck[3], "volta para gente", "warn");
    },
  };
}

export function BianFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
