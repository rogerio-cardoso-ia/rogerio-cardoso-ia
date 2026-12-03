"use client";

import { eventFlow as copy } from "@/content/interactives/event-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// Events and messaging: calling each system synchronously vs publishing one event to a queue,
// a consumer going down, a duplicate delivery and a new consumer joining.

const CONSUMERS = ["stock", "email", "invoice"] as const;

const EDGES: Edge[] = [
  ["app", "orders"],
  ["orders", "queue"],
  ["queue", "stock"], ["queue", "email"], ["queue", "invoice"], ["queue", "loyalty"],
  // Direct calls, used only in the "no queue" scenario.
  ["orders", "stock", true], ["orders", "email", true], ["orders", "invoice", true],
];

function build({ travel, sleep, mark, reducedMotion: rm }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;
  const deliver = (id: number, c: string, label = "pedido criado", ms = 900) => travel(`queue-${c}`, label, "req", ms, false, id);
  const hideLoyalty = () => mark("loyalty", "off", t.none);

  /** App -> Pedidos, the order is saved. */
  async function placeOrder(id: number) {
    await travel("app-orders", "POST", "req", 900, false, id);
    mark("app", "on"); mark("orders", "on");
  }

  return {
    async sync(id) {
      hideLoyalty();
      mark("queue", "off", t.unused);
      say(m.sync[0], "POST");
      await placeOrder(id);
      let waited = 0;
      const steps = [{ c: "stock", s: 1, msg: m.sync[1] }, { c: "email", s: 2, msg: m.sync[2] }, { c: "invoice", s: 2, msg: m.sync[3] }];
      for (const step of steps) {
        await travel(`orders-${step.c}`, "chama", "req", 900, false, id);
        mark(step.c, "slow");
        for (let i = 0; i < step.s; i++) { waited++; say(fill(step.msg, { n: waited })); await sleep(rm ? 300 : 900, id); }
        mark(step.c, "on");
        await travel(`orders-${step.c}`, "ok", "ok", 900, true, id);
      }
      await travel("app-orders", "200", "ok", 900, true, id);
      say(fill(m.sync[4], { n: waited }), `${waited} s`, "warn");
    },
    async events(id) {
      hideLoyalty();
      say(m.events[0], "POST");
      await placeOrder(id);
      await travel("orders-queue", "pedido criado", "req", 900, false, id);
      mark("queue", "on");
      await travel("app-orders", "201", "ok", 900, true, id);
      say(m.events[1], "201", "ok");
      await sleep(900, id);
      say(m.events[2]);
      await Promise.all(CONSUMERS.map(async (c, i) => {
        await sleep(i * 200, id);
        await deliver(id, c);
        mark(c, "on");
      }));
      say(m.events[3], "201", "ok");
    },
    async down(id) {
      hideLoyalty();
      mark("email", "err", t.down);
      say(m.down[0], "POST");
      await placeOrder(id);
      await travel("orders-queue", "pedido criado", "req", 900, false, id);
      mark("queue", "on", fill(t.waiting, { s: 1 }));
      await travel("app-orders", "201", "ok", 900, true, id);
      say(m.down[1], "201", "ok");
      await Promise.all(["stock", "invoice"].map(async (c) => { await deliver(id, c); mark(c, "on"); }));
      say(m.down[2]);
      await sleep(2200, id);
      mark("email", "on", t.back);
      await deliver(id, "email", "pedido criado", 1100);
      mark("queue", "on");
      say(m.down[3], "0 perdidos", "ok");
    },
    async dup(id) {
      hideLoyalty();
      say(m.dup[0], "x2");
      await placeOrder(id);
      await travel("orders-queue", "pedido criado", "req", 800, false, id);
      mark("queue", "on");
      await deliver(id, "stock", "evento 42");
      mark("stock", "on");
      await sleep(600, id);
      say(m.dup[1]);
      await deliver(id, "stock", "evento 42 de novo");
      mark("stock", "on", t.dup);
      say(m.dup[2], "1 vez", "ok");
    },
    async new(id) {
      hideLoyalty();
      say(m.new[0]);
      await sleep(1600, id);
      mark("loyalty", "on", t.fresh);
      say(m.new[1], "+1");
      await sleep(1400, id);
      await placeOrder(id);
      await travel("orders-queue", "pedido criado", "req", 800, false, id);
      mark("queue", "on");
      await travel("app-orders", "201", "ok", 800, true, id);
      await Promise.all([...CONSUMERS, "loyalty"].map(async (c, i) => { await sleep(i * 180, id); await deliver(id, c); mark(c, "on"); }));
      mark("loyalty", "on", t.fresh);
      say(m.new[2], "0 linhas", "ok");
    },
  };
}

export function EventFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
