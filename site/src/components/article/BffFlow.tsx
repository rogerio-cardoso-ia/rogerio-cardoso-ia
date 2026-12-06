"use client";

import { bffFlow as copy } from "@/content/interactives/bff-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// Animated BFF request flow. Parallel calls really run in Promise.all().

const EDGES: Edge[] = [
  ["mobile", "bff"], ["web", "bff"],
  ["bff", "auth"], ["bff", "catalog"], ["bff", "orders"], ["bff", "payments"],
  ["auth", "redis"], ["catalog", "redis"], ["orders", "pg"], ["payments", "pg"],
  ["catalog", "pg", true],
];

function build({ travel, sleep, mark, reducedMotion: rm }: Engine, say: Say): Scenarios {
  async function hop(svc: string, label: string, db: string | null, dbLabel: string, backLabel: string, id: number, o: { ms?: number; dbBack?: string } = {}) {
    await travel(`bff-${svc}`, label, "req", o.ms ?? 800, false, id);
    mark(svc, "on");
    if (db) {
      await travel(`${svc}-${db}`, dbLabel, "req", 600, false, id);
      mark(db, "on");
      await travel(`${svc}-${db}`, o.dbBack ?? "OK", "ok", 600, true, id);
    }
    await travel(`bff-${svc}`, backLabel, "ok", 800, true, id);
  }

  const m = copy.messages;
  return {
    async home(id) {
      say(m.home[0], "GET");
      await travel("mobile-bff", "GET /home", "req", 1000, false, id);
      mark("mobile", "on"); mark("bff", "on");
      say(m.home[1]);
      await Promise.all([
        hop("auth", "gRPC", "redis", "GET", "200", id, { dbBack: "< 2 ms" }),
        hop("catalog", "REST", "redis", "GET", "200", id, { dbBack: "HIT" }),
        hop("orders", "gRPC", "pg", "SELECT", "200", id),
      ]);
      say(m.home[2]);
      await sleep(1200, id);
      await travel("mobile-bff", "200 OK", "ok", 1000, true, id);
      say(m.home[3], "200", "ok");
    },
    async checkout(id) {
      say(m.checkout[0], "POST");
      await travel("web-bff", "POST + idem-key", "req", 1000, false, id);
      mark("web", "on"); mark("bff", "on");
      say(m.checkout[1]);
      await sleep(1000, id);
      say(m.checkout[2]);
      await hop("auth", "gRPC", "redis", "GET", "200", id);
      say(m.checkout[3]);
      await hop("orders", "reserva", "pg", "INSERT", "201", id);
      say(m.checkout[4]);
      await hop("payments", "charge", "pg", "COMMIT", "200", id);
      await travel("web-bff", "200 receipt", "ok", 1000, true, id);
      say(m.checkout[5], "200", "ok");
    },
    async down(id) {
      mark("catalog", "err", copy.tags.down);
      say(m.down[0], "GET");
      await travel("mobile-bff", "GET /home", "req", 1000, false, id);
      mark("mobile", "on"); mark("bff", "on");
      say(m.down[1]);
      await Promise.all([
        hop("auth", "gRPC", "redis", "GET", "200", id),
        (async () => {
          await travel("bff-catalog", "REST", "req", 800, false, id);
          await travel("bff-catalog", "503", "err", 800, true, id);
        })(),
        hop("orders", "gRPC", "pg", "SELECT", "200", id),
      ]);
      say(m.down[2]);
      await sleep(1200, id);
      await travel("mobile-bff", "206 partial", "err", 1000, true, id);
      say(m.down[3], "206", "warn");
    },
    async slow(id) {
      say(m.slow[0], "POST");
      await travel("web-bff", "POST + idem-key", "req", 900, false, id);
      mark("web", "on"); mark("bff", "on");
      await hop("auth", "gRPC", null, "", "200", id, { ms: 600 });
      await hop("orders", "reserva", "pg", "INSERT", "201", id, { ms: 600 });
      await travel("bff-payments", "charge", "req", 800, false, id);
      mark("payments", "slow", copy.tags.slow);
      for (let n = 3; n > 0; n--) { say(fill(m.slow[1], { n })); await sleep(rm ? 400 : 1000, id); }
      mark("payments", "err", copy.tags.timeout);
      mark("bff", "err", copy.tags.circuit);
      say(m.slow[2]);
      await sleep(1600, id);
      await travel("web-bff", "standard error", "err", 1000, true, id);
      say(m.slow[3], "503", "warn");
    },
    async peak(id) {
      say(m.peak[0], "x10");
      mark("bff", "on"); mark("catalog", "on");
      let hit = 0, miss = 0;
      const one = async (i: number) => {
        await sleep(i * 260, id);
        const src = i % 2 ? "web" : "mobile";
        await travel(`${src}-bff`, "GET", "req", 700, false, id);
        await travel("bff-catalog", "GET", "req", 600, false, id);
        await travel("catalog-redis", "GET", "req", 450, false, id);
        if (i === 3 || i === 7) {
          await travel("catalog-redis", "MISS", "err", 450, true, id);
          await travel("catalog-pg", "SELECT", "req", 700, false, id);
          mark("pg", "on");
          await travel("catalog-pg", "OK", "ok", 700, true, id);
          miss++;
        } else {
          mark("redis", "on");
          await travel("catalog-redis", "HIT", "ok", 450, true, id);
          hit++;
        }
        say(fill(m.peak[1], { hit, miss }));
        await travel("bff-catalog", "200", "ok", 600, true, id);
        await travel(`${src}-bff`, "200", "ok", 700, true, id);
      };
      await Promise.all(Array.from({ length: 10 }, (_, i) => one(i)));
      say(fill(m.peak[2], { hit, miss }), "80%", "ok");
    },
  };
}

export function BffFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
