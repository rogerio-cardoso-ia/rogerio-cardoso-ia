"use client";

import { podFlow as copy } from "@/content/interactives/pod-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// Animated pods x load balancer: splitting load, a pod going down, a single pod,
// and why the session must live outside the pod.

const EDGES: Edge[] = [
  ["app", "lb"], ["web", "lb"],
  ["lb", "pod1"], ["lb", "pod2"],
  ["pod1", "redis"], ["pod2", "redis"],
  ["pod1", "pg", true], ["pod2", "pg", true],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;

  /** One full request: user -> load balancer -> pod -> optional store -> back. */
  async function request(id: number, user: string, pod: string, o: { label?: string; store?: string; storeLabel?: string; storeBack?: string; reply?: string; fail?: boolean } = {}) {
    await travel(`${user}-lb`, o.label ?? "GET", "req", 800, false, id);
    mark(user, "on");
    await travel(`lb-${pod}`, o.label ?? "GET", "req", 700, false, id);
    if (o.store) {
      await travel(`${pod}-${o.store}`, o.storeLabel ?? "SELECT", "req", 500, false, id);
      mark(o.store, "on");
      await travel(`${pod}-${o.store}`, o.storeBack ?? "OK", "ok", 500, true, id);
    }
    const reply = o.reply ?? "200";
    await travel(`lb-${pod}`, reply, o.fail ? "err" : "ok", 700, true, id);
    await travel(`${user}-lb`, reply, o.fail ? "err" : "ok", 800, true, id);
  }

  return {
    async one(id) {
      say(m.one[0], "GET");
      await travel("app-lb", "GET", "req", 1000, false, id);
      mark("app", "on"); mark("lb", "on");
      say(m.one[1]);
      await travel("lb-pod1", "GET", "req", 900, false, id);
      mark("pod1", "on");
      await travel("pod1-pg", "SELECT", "req", 600, false, id);
      mark("pg", "on");
      await travel("pod1-pg", "OK", "ok", 600, true, id);
      await travel("lb-pod1", "200", "ok", 900, true, id);
      await travel("app-lb", "200", "ok", 1000, true, id);
      say(m.one[2], "200", "ok");
    },
    async many(id) {
      say(m.many[0], "x10");
      mark("lb", "on");
      let a = 0, b = 0;
      const one = async (i: number) => {
        await sleep(i * 280, id);
        const user = i % 3 ? "app" : "web";
        const pod = i % 2 ? "pod2" : "pod1";
        await travel(`${user}-lb`, "GET", "req", 700, false, id);
        await travel(`lb-${pod}`, "GET", "req", 700, false, id);
        mark(pod, "on");
        if (pod === "pod1") a++; else b++;
        say(fill(m.many[1], { a, b }));
        await travel(`lb-${pod}`, "200", "ok", 700, true, id);
        await travel(`${user}-lb`, "200", "ok", 700, true, id);
      };
      await Promise.all(Array.from({ length: 10 }, (_, i) => one(i)));
      say(m.many[2], `${a} + ${b}`, "ok");
    },
    async down(id) {
      say(m.down[0], "GET");
      mark("lb", "on");
      await Promise.all([request(id, "app", "pod1"), (async () => { await sleep(400, id); await request(id, "web", "pod2"); })()]);
      mark("pod1", "err", t.down);
      say(m.down[1], "!", "warn");
      await sleep(1600, id);
      mark("pod1", "off", t.out);
      say(m.down[2]);
      await sleep(1600, id);
      say(m.down[3], "GET");
      mark("pod2", "on");
      await Promise.all([0, 1, 2].map(async (i) => { await sleep(i * 450, id); await request(id, i % 2 ? "web" : "app", "pod2"); }));
      say(m.down[3], "200", "ok");
      await sleep(1400, id);
      mark("pod1", "on", t.back);
      say(m.down[4], "200", "ok");
      await Promise.all([request(id, "app", "pod1"), (async () => { await sleep(400, id); await request(id, "web", "pod2"); })()]);
    },
    async single(id) {
      mark("pod2", "off", t.none);
      mark("lb", "on");
      say(m.single[0], "GET");
      await request(id, "app", "pod1", { store: "pg" });
      say(m.single[0], "200", "ok");
      await sleep(800, id);
      mark("pod1", "err", t.down);
      say(m.single[1], "!", "warn");
      await sleep(1400, id);
      await travel("app-lb", "GET", "req", 900, false, id);
      mark("lb", "err");
      await sleep(600, id);
      await travel("app-lb", "503", "err", 900, true, id);
      say(m.single[2], "503", "warn");
    },
    async session(id) {
      mark("lb", "on");
      say(m.session[0], "POST");
      await request(id, "web", "pod1", { label: "login" });
      mark("pod1", "on", t.session);
      await sleep(1000, id);
      mark("pod1", "err", t.down);
      say(m.session[1], "!", "warn");
      await sleep(1600, id);
      await request(id, "web", "pod2", { reply: "401", fail: true });
      say(m.session[2], "401", "warn");
      await sleep(2600, id);

      mark("pod1"); mark("pod2"); mark("web");
      say(m.session[3], "POST");
      await request(id, "web", "pod1", { label: "login", store: "redis", storeLabel: "salva sessão" });
      mark("redis", "on", t.session);
      await sleep(1000, id);
      mark("pod1", "err", t.down);
      say(m.session[4], "!", "warn");
      await sleep(1400, id);
      mark("pod2", "on");
      await request(id, "web", "pod2", { store: "redis", storeLabel: "busca sessão", storeBack: "achou" });
      say(m.session[5], "200", "ok");
    },
  };
}

export function PodFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
