"use client";

import { outboxFlow as copy } from "@/content/interactives/outbox-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// Transactional outbox: the dual-write problem (crash between save and publish, publish then rollback)
// vs saving the order and the event in one local transaction, with a relay publishing from the outbox.

const EDGES: Edge[] = [
  ["orders", "table"],
  ["orders", "outbox"],
  ["outbox", "relay"],
  ["relay", "queue"],
  ["queue", "stock"],
  // Direct publish, used only in the "no outbox" scenarios.
  ["orders", "queue", true],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;
  const ms = 900;

  /** Order row and event row written in the same local transaction. */
  async function saveBoth(id: number) {
    mark("orders", "on", t.tx);
    await Promise.all([
      travel("orders-table", "INSERT pedido", "req", ms, false, id),
      travel("orders-outbox", "INSERT evento", "req", ms, false, id),
    ]);
    mark("table", "on", t.saved);
  }

  /** Relay reads one pending row, publishes it and the consumer reacts. */
  async function relayOnce(id: number, label = "pedido criado") {
    await travel("outbox-relay", "lê pendente", "req", ms, false, id);
    mark("relay", "on");
    await travel("relay-queue", label, "req", ms, false, id);
    mark("queue", "on");
  }

  async function consume(id: number) {
    await travel("queue-stock", "pedido criado", "req", ms, false, id);
    mark("stock", "on");
  }

  const noOutbox = () => { mark("outbox", "off", t.unused); mark("relay", "off", t.unusedM); };

  return {
    async crash(id) {
      noOutbox();
      say(m.crash[0], "2 passos");
      await sleep(1200, id);
      await travel("orders-table", "INSERT pedido", "req", ms, false, id);
      mark("table", "on", t.saved);
      say(m.crash[1], "COMMIT", "ok");
      await sleep(700, id);
      mark("orders", "err", t.down);
      say(m.crash[2], "perdido", "warn");
      await sleep(1200, id);
      mark("stock", "slow", t.neverknew);
      say(m.crash[3], "inconsistente", "warn");
    },
    async ghost(id) {
      noOutbox();
      say(m.ghost[0], "2 passos");
      await sleep(1000, id);
      mark("orders", "on");
      await travel("orders-queue", "pedido criado", "req", ms, false, id);
      mark("queue", "on");
      await consume(id);
      say(m.ghost[1]);
      await travel("orders-table", "INSERT pedido", "req", ms, false, id);
      await travel("orders-table", "erro", "err", ms, true, id);
      mark("table", "err", t.rolledback);
      say(m.ghost[2], "ROLLBACK", "warn");
      await sleep(900, id);
      mark("stock", "slow", t.phantom);
      say(m.ghost[3], "fantasma", "warn");
    },
    async outbox(id) {
      say(m.outbox[0], "BEGIN");
      await saveBoth(id);
      mark("outbox", "on", fill(t.pending, { n: 1 }));
      say(m.outbox[1], "COMMIT", "ok");
      await sleep(1000, id);
      say(m.outbox[2]);
      await relayOnce(id);
      mark("outbox", "on", t.sent);
      await consume(id);
      say(m.outbox[3], "0 perdidos", "ok");
    },
    async relaydown(id) {
      mark("relay", "err", t.down);
      say(m.relaydown[0], "COMMIT", "ok");
      await saveBoth(id);
      mark("outbox", "slow", fill(t.pending, { n: 1 }));
      await sleep(600, id);
      for (const n of [2, 3]) {
        await saveBoth(id);
        mark("outbox", "slow", fill(t.pending, { n }));
        say(fill(m.relaydown[1], { n }));
      }
      await sleep(1200, id);
      mark("relay", "on", t.back);
      say(m.relaydown[2]);
      for (const left of [2, 1, 0]) {
        await relayOnce(id, "evento");
        mark("outbox", left ? "slow" : "on", left ? fill(t.pending, { n: left }) : t.sent);
      }
      await consume(id);
      say(m.relaydown[3], "0 perdidos", "ok");
    },
    async dup(id) {
      await saveBoth(id);
      mark("outbox", "on", fill(t.pending, { n: 1 }));
      say(m.dup[0]);
      await relayOnce(id, "evento 42");
      await consume(id);
      mark("relay", "err", t.down);
      say(m.dup[1], "sem marcar", "warn");
      await sleep(1400, id);
      mark("relay", "on", t.back);
      say(m.dup[2]);
      await relayOnce(id, "evento 42 de novo");
      mark("outbox", "on", t.sent);
      await travel("queue-stock", "evento 42", "req", ms, false, id);
      mark("stock", "on", t.dup);
      say(m.dup[3], "1 vez", "ok");
    },
  };
}

export function OutboxFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
