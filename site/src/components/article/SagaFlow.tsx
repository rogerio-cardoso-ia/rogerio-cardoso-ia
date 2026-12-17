"use client";

import { sagaFlow as copy } from "@/content/interactives/saga-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import type { Edge } from "./flow-engine";

// Saga pattern: one business transaction split into local transactions, one per service.
// Orchestration (Pedidos calls each step and runs compensations in reverse order) vs choreography
// (services react to events on a queue), plus what happens without a saga.

const EDGES: Edge[] = [
  ["app", "orders"],
  ["orders", "queue"],
  ["queue", "stock"], ["queue", "payment"], ["queue", "shipping"],
  // Orchestration: commands from the coordinator straight to each service.
  ["orders", "stock", true], ["orders", "payment", true], ["orders", "shipping", true],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;
  const ms = 900;

  /** Coordinator sends a command to a service and waits for the reply. */
  async function step(id: number, svc: string, cmd: string, reply: string, ok = true) {
    await travel(`orders-${svc}`, cmd, "req", ms, false, id);
    await travel(`orders-${svc}`, reply, ok ? "ok" : "err", ms, true, id);
  }

  async function start(id: number) {
    await travel("app-orders", "POST /pedidos", "req", ms, false, id);
    mark("app", "on"); mark("orders", "on");
  }

  async function finish(id: number, ok: boolean) {
    await travel("app-orders", ok ? "201" : "409", ok ? "ok" : "err", ms, true, id);
    mark("orders", ok ? "on" : "slow", ok ? t.confirmed : t.cancelled);
  }

  const noQueue = () => mark("queue", "off", t.unused);

  return {
    async nosaga(id) {
      noQueue();
      say(m.nosaga[0], "3 bancos");
      await sleep(1400, id);
      await start(id);
      await step(id, "stock", "reservar", "ok");
      mark("stock", "on", t.reserved);
      say(m.nosaga[1]);
      await step(id, "payment", "cobrar", "recusado", false);
      mark("payment", "err", t.refused);
      say(m.nosaga[2], "402", "warn");
      await travel("app-orders", "erro", "err", ms, true, id);
      mark("stock", "slow", t.stuck);
      say(m.nosaga[3], "inconsistente", "warn");
    },
    async happy(id) {
      noQueue();
      say(m.happy[0], "POST");
      await start(id);
      say(m.happy[1]);
      await step(id, "stock", "reservar", "ok");
      mark("stock", "on", t.reserved);
      say(m.happy[2]);
      await step(id, "payment", "cobrar", "ok");
      mark("payment", "on", t.charged);
      say(m.happy[3]);
      await step(id, "shipping", "agendar", "ok");
      mark("shipping", "on", t.scheduled);
      await finish(id, true);
      say(m.happy[4], "201", "ok");
    },
    async payfail(id) {
      noQueue();
      await start(id);
      say(m.payfail[0]);
      await step(id, "stock", "reservar", "ok");
      mark("stock", "on", t.reserved);
      say(m.payfail[1]);
      await step(id, "payment", "cobrar", "recusado", false);
      mark("payment", "err", t.refused);
      say(m.payfail[2], "compensar", "warn");
      await step(id, "stock", "liberar", "ok");
      mark("stock", "on", t.released);
      await finish(id, false);
      say(m.payfail[3], "0 pela metade", "ok");
    },
    async shipfail(id) {
      noQueue();
      await start(id);
      await step(id, "stock", "reservar", "ok");
      mark("stock", "on", t.reserved);
      await step(id, "payment", "cobrar", "ok");
      mark("payment", "on", t.charged);
      say(m.shipfail[0]);
      await step(id, "shipping", "agendar", "falhou", false);
      mark("shipping", "err", t.failed);
      say(m.shipfail[1], "erro", "warn");
      await sleep(600, id);
      say(m.shipfail[2], "compensar", "warn");
      await step(id, "payment", "estornar", "ok");
      mark("payment", "on", t.refunded);
      say(m.shipfail[3]);
      await step(id, "stock", "liberar", "ok");
      mark("stock", "on", t.released);
      await finish(id, false);
      say(m.shipfail[3], "0 pela metade", "ok");
    },
    async choreo(id) {
      say(m.choreo[0], "POST");
      await start(id);
      mark("orders", "on", t.publishes);
      await travel("orders-queue", "pedido criado", "req", ms, false, id);
      mark("queue", "on");
      await travel("app-orders", "202", "ok", ms, true, id);
      await travel("queue-stock", "pedido criado", "req", ms, false, id);
      mark("stock", "on", t.reserved);
      say(m.choreo[1]);
      await travel("queue-stock", "estoque reservado", "ok", ms, true, id);
      await travel("queue-payment", "estoque reservado", "req", ms, false, id);
      mark("payment", "err", t.refused);
      say(m.choreo[2], "recusado", "warn");
      await travel("queue-payment", "pagamento recusado", "err", ms, true, id);
      await travel("queue-stock", "pagamento recusado", "err", ms, false, id);
      mark("stock", "on", t.released);
      say(m.choreo[3], "sem centro", "warn");
    },
  };
}

export function SagaFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
