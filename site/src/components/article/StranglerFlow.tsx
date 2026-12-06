"use client";

import { stranglerFlow as copy } from "@/content/interactives/strangler-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import type { Edge } from "./flow-engine";

// Strangler fig: a facade in front of the legacy system routes one slice at a time to the new system,
// can route back on failure, shows the cost of data living in two places and ends with the legacy off.

const EDGES: Edge[] = [
  ["app", "router"],
  ["router", "legacy"],
  ["router", "new"],
  ["legacy", "dblegacy"],
  ["new", "dbnew"],
  // Sync from the new system to the legacy database while both live.
  ["dbnew", "dblegacy", true],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;
  const ms = 800;

  /** One request from the app through the facade to `target` and its database, and back. */
  async function call(id: number, route: string, target: "legacy" | "new", ok = true) {
    mark("app", "on");
    await travel("app-router", route, "req", ms, false, id);
    await travel(`router-${target}`, route, "req", ms, false, id);
    if (!ok) {
      mark(target, "err", t.down);
      await travel(`router-${target}`, "500", "err", ms, true, id);
      return;
    }
    mark(target, "on");
    const db = target === "legacy" ? "dblegacy" : "dbnew";
    await travel(`${target}-${db}`, "SQL", "req", ms, false, id);
    mark(db, "on");
    await travel(`router-${target}`, "200", "ok", ms, true, id);
    await travel("app-router", "200", "ok", ms, true, id);
  }

  const noNew = () => { mark("new", "off", t.notyet); mark("dbnew", "off"); };

  return {
    async before(id) {
      noNew();
      mark("router", "on", t.facade);
      say(m.before[0]);
      await sleep(1200, id);
      say(m.before[1]);
      for (const r of ["/clientes", "/pedidos", "/relatorios"]) await call(id, r, "legacy");
      say(m.before[2], "1 porta", "ok");
    },
    async parallel(id) {
      mark("router", "on", t.facade);
      mark("new", "on", t.shadow);
      say(m.parallel[0]);
      await sleep(1200, id);
      say(m.parallel[1]);
      mark("app", "on");
      await travel("app-router", "/clientes", "req", ms, false, id);
      await Promise.all([
        travel("router-legacy", "/clientes", "req", ms, false, id),
        travel("router-new", "cópia", "req", ms, false, id),
      ]);
      mark("legacy", "on");
      await Promise.all([
        travel("router-legacy", "200", "ok", ms, true, id),
        travel("router-new", "200", "ok", ms, true, id),
      ]);
      await travel("app-router", "200 do legado", "ok", ms, true, id);
      say(m.parallel[2], "compara");
      mark("router", "on", t.same);
      await sleep(1400, id);
      mark("router", "slow", t.diff);
      say(m.parallel[3], "2 regras", "warn");
    },
    async slice(id) {
      mark("router", "on", t.slice);
      say(m.slice[0], "fatia 1");
      await sleep(1000, id);
      say(m.slice[1]);
      await call(id, "/clientes", "new");
      say(m.slice[2]);
      await call(id, "/pedidos", "legacy");
      mark("legacy", "on");
      say(m.slice[2], "0 mudanças no app", "ok");
    },
    async rollback(id) {
      mark("router", "on", t.slice);
      say(m.rollback[0]);
      await call(id, "/clientes", "new", false);
      say(m.rollback[1], "500", "warn");
      await sleep(900, id);
      mark("router", "slow", t.back);
      say(m.rollback[2]);
      await call(id, "/clientes", "legacy");
      say(m.rollback[2], "1 regra", "ok");
    },
    async sync(id) {
      mark("router", "on", t.slice);
      say(m.sync[0]);
      await call(id, "/clientes", "new");
      say(m.sync[1]);
      await travel("dbnew-dblegacy", "copia cliente", "req", ms + 300, false, id);
      mark("dblegacy", "slow", t.sync);
      say(m.sync[2], "+1 risco", "warn");
    },
    async off(id) {
      mark("router", "on", t.all);
      say(m.off[0]);
      for (const r of ["/clientes", "/pedidos", "/relatorios"]) await call(id, r, "new");
      mark("legacy", "off", t.off);
      say(m.off[1], "data marcada");
      await sleep(1200, id);
      mark("dblegacy", "off", t.archived);
      say(m.off[2], "1 sistema", "ok");
    },
  };
}

export function StranglerFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
