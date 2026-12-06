"use client";

import { purchaseFlow as copy } from "@/content/interactives/purchase-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// One click on "Finalizar compra" crossing the whole ecosystem:
// DNS/CDN, load balancer, BFF pods, services, database and the event queue.

const EDGES: Edge[] = [
  ["app", "cdn"], ["web", "cdn"],
  ["cdn", "lb"],
  ["lb", "bff1"], ["lb", "bff2"],
  ["bff1", "auth"], ["bff1", "orders"], ["bff1", "payments"],
  ["bff2", "auth", true], ["bff2", "orders", true], ["bff2", "payments", true],
  ["orders", "pg"], ["orders", "queue"],
];

function build({ travel, sleep, mark, reducedMotion: rm }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;

  /** User -> CDN -> load balancer -> pod. */
  async function inbound(id: number, user: string, pod: string, ms = 800) {
    await travel(`${user}-cdn`, "POST", "req", ms, false, id);
    mark(user, "on"); mark("cdn", "on");
    await travel("cdn-lb", "POST", "req", ms * 0.8, false, id);
    mark("lb", "on");
    await travel(`lb-${pod}`, "POST", "req", ms * 0.8, false, id);
    mark(pod, "on");
  }
  /** Pod -> load balancer -> CDN -> user. */
  async function outbound(id: number, user: string, pod: string, code: string, kind: "ok" | "err" = "ok", ms = 800) {
    await travel(`lb-${pod}`, code, kind, ms * 0.8, true, id);
    await travel("cdn-lb", code, kind, ms * 0.8, true, id);
    await travel(`${user}-cdn`, code, kind, ms, true, id);
  }
  async function call(id: number, pod: string, svc: string, label: string, back: string, ms = 700) {
    await travel(`${pod}-${svc}`, label, "req", ms, false, id);
    mark(svc, "on");
    await travel(`${pod}-${svc}`, back, "ok", ms, true, id);
  }
  async function saveOrder(id: number, pod: string, ms = 700) {
    await travel(`${pod}-orders`, "create", "req", ms, false, id);
    mark("orders", "on");
    await travel("orders-pg", "INSERT", "req", ms * 0.8, false, id);
    mark("pg", "on");
    await travel("orders-pg", "OK", "ok", ms * 0.8, true, id);
    await travel(`${pod}-orders`, "201", "ok", ms, true, id);
  }

  return {
    async ok(id) {
      say(m.ok[0], "POST");
      await travel("app-cdn", "POST /orders", "req", 1000, false, id);
      mark("app", "on"); mark("cdn", "on");
      say(m.ok[1]);
      await travel("cdn-lb", "POST", "req", 900, false, id);
      mark("lb", "on");
      say(m.ok[2]);
      await travel("lb-bff1", "POST", "req", 900, false, id);
      mark("bff1", "on");
      say(m.ok[3]);
      await call(id, "bff1", "auth", "JWT", "ok");
      say(m.ok[4]);
      await saveOrder(id, "bff1");
      say(m.ok[5]);
      await call(id, "bff1", "payments", "charge", "aprovado");
      say(m.ok[6]);
      await travel("orders-queue", "order created", "req", 900, false, id);
      mark("queue", "on", t.event);
      say(m.ok[7]);
      await sleep(1200, id);
      await outbound(id, "app", "bff1", "201", "ok", 1000);
      say(m.ok[8], "201", "ok");
    },
    async expired(id) {
      say(m.expired[0], "POST");
      await inbound(id, "web", "bff1");
      await travel("bff1-auth", "JWT", "req", 800, false, id);
      mark("auth", "err", t.expired);
      say(m.expired[1], "401", "warn");
      await travel("bff1-auth", "401", "err", 800, true, id);
      say(m.expired[2]);
      await outbound(id, "web", "bff1", "401", "err");
      say(m.expired[3], "401", "warn");
    },
    async down(id) {
      mark("bff1", "err", t.down);
      say(m.down[0], "!", "warn");
      await sleep(1600, id);
      mark("bff1", "off", t.out);
      say(m.down[1]);
      await sleep(1400, id);
      say(m.down[2], "POST");
      await inbound(id, "app", "bff2");
      await call(id, "bff2", "auth", "JWT", "ok", 600);
      await saveOrder(id, "bff2", 600);
      await call(id, "bff2", "payments", "charge", "aprovado", 600);
      await travel("orders-queue", "order created", "req", 700, false, id);
      mark("queue", "on", t.event);
      await outbound(id, "app", "bff2", "201");
      say(m.down[3], "201", "ok");
    },
    async slow(id) {
      say(m.slow[0], "POST");
      await inbound(id, "web", "bff1", 700);
      await call(id, "bff1", "auth", "JWT", "ok", 500);
      await saveOrder(id, "bff1", 500);
      await travel("bff1-payments", "charge", "req", 700, false, id);
      mark("payments", "slow", t.slow);
      for (let n = 3; n > 0; n--) { say(fill(m.slow[1], { n })); await sleep(rm ? 400 : 1000, id); }
      mark("payments", "err", t.timeout);
      say(m.slow[2]);
      await sleep(1200, id);
      say(m.slow[3]);
      await travel("orders-queue", "awaiting payment", "err", 900, false, id);
      mark("queue", "on", t.waiting);
      await outbound(id, "web", "bff1", "202", "ok");
      say(m.slow[4], "202", "warn");
    },
    async peak(id) {
      say(m.peak[0], "x10");
      mark("lb", "on"); mark("cdn", "on");
      let a = 0, b = 0, e = 0;
      const one = async (i: number) => {
        await sleep(i * 300, id);
        const user = i % 3 ? "app" : "web";
        const pod = i % 2 ? "bff2" : "bff1";
        await inbound(id, user, pod, 600);
        if (pod === "bff1") a++; else b++;
        say(fill(m.peak[1], { a, b, e }));
        await travel(`${pod}-orders`, "create", "req", 600, false, id);
        mark("orders", "on");
        await travel("orders-queue", "event", "req", 600, false, id);
        mark("queue", "on");
        e++;
        say(fill(m.peak[1], { a, b, e }));
        await travel(`${pod}-orders`, "201", "ok", 600, true, id);
        await outbound(id, user, pod, "201", "ok", 600);
      };
      await Promise.all(Array.from({ length: 10 }, (_, i) => one(i)));
      say(m.peak[2], `${a} + ${b}`, "ok");
    },
  };
}

export function PurchaseFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
