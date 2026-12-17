"use client";

import { dnsFlow as copy } from "@/content/interactives/dns-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import { fillTemplate as fill, type Edge } from "./flow-engine";

// DNS and CDN: resolving the name (with resolver cache and TTL), then fetching from the nearest edge,
// which only goes to the origin on a cache miss, and can serve a stale copy when the origin is down.

const EDGES: Edge[] = [
  ["sp", "resolver"], ["pt", "resolver"],
  ["resolver", "auth"],
  ["sp", "edgeSp"], ["pt", "edgePt"],
  ["edgeSp", "origin"], ["edgeSp", "files"],
  ["edgePt", "origin", true], ["edgePt", "files"],
];

function build({ travel, sleep, mark, reducedMotion: rm }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;

  /** Asks the resolver; on a miss it asks the authoritative DNS. */
  async function resolve(id: number, who: string, cached: boolean) {
    await travel(`${who}-resolver`, "loja.com?", "req", 900, false, id);
    mark(who, "on");
    if (cached) {
      mark("resolver", "on", t.hit);
    } else {
      mark("resolver", "on", t.miss);
      await travel("resolver-auth", "loja.com?", "req", 800, false, id);
      mark("auth", "on");
      await travel("resolver-auth", "IP", "ok", 800, true, id);
      mark("resolver", "on", fill(t.ttl, { n: 300 }));
    }
    await travel(`${who}-resolver`, "IP da CDN", "ok", 900, true, id);
  }

  return {
    async first(id) {
      say(m.first[0], "DNS");
      await travel("sp-resolver", "loja.com?", "req", 1000, false, id);
      mark("sp", "on"); mark("resolver", "on", t.miss);
      say(m.first[1]);
      await travel("resolver-auth", "loja.com?", "req", 900, false, id);
      mark("auth", "on");
      await travel("resolver-auth", "IP", "ok", 900, true, id);
      mark("resolver", "on", fill(t.ttl, { n: 300 }));
      say(m.first[2]);
      await travel("sp-resolver", "IP da CDN", "ok", 900, true, id);
      say(m.first[3], "GET");
      await travel("sp-edgeSp", "GET /", "req", 900, false, id);
      mark("edgeSp", "on", t.miss);
      say(m.first[4], "MISS", "warn");
      await Promise.all([
        (async () => { await travel("edgeSp-origin", "página", "req", 800, false, id); mark("origin", "on"); await travel("edgeSp-origin", "HTML", "ok", 800, true, id); })(),
        (async () => { await travel("edgeSp-files", "logo, CSS", "req", 800, false, id); mark("files", "on"); await travel("edgeSp-files", "arquivos", "ok", 800, true, id); })(),
      ]);
      mark("edgeSp", "on", t.cached);
      await travel("sp-edgeSp", "200", "ok", 900, true, id);
      say(m.first[5], "200", "ok");
    },
    async again(id) {
      mark("edgeSp", undefined, t.cached);
      say(m.again[0], "DNS");
      await resolve(id, "sp", true);
      say(m.again[1], "HIT", "ok");
      await travel("sp-edgeSp", "logo, CSS", "req", 800, false, id);
      mark("edgeSp", "on", t.hit);
      await travel("sp-edgeSp", "HIT", "ok", 600, true, id);
      say(m.again[2], "GET");
      await travel("sp-edgeSp", "/carrinho", "req", 800, false, id);
      await travel("edgeSp-origin", "/carrinho", "req", 800, false, id);
      mark("origin", "on");
      await travel("edgeSp-origin", "carrinho", "ok", 800, true, id);
      await travel("sp-edgeSp", "200", "ok", 800, true, id);
      say(m.again[3], "200", "ok");
    },
    async far(id) {
      mark("edgePt", undefined, t.cached);
      say(m.far[0], "DNS");
      await resolve(id, "pt", false);
      say(m.far[1], "GET");
      await travel("pt-edgePt", "GET /", "req", 900, false, id);
      mark("edgePt", "on", t.hit);
      say(m.far[2], "HIT", "ok");
      await travel("pt-edgePt", "HIT", "ok", 700, true, id);
      say(m.far[3], "HIT", "ok");
    },
    async down(id) {
      mark("edgeSp", undefined, t.cached);
      mark("origin", "err", t.down);
      say(m.down[0], "GET");
      await resolve(id, "sp", true);
      await travel("sp-edgeSp", "GET /", "req", 900, false, id);
      mark("edgeSp", "on");
      say(m.down[1]);
      await travel("edgeSp-origin", "página", "req", 800, false, id);
      await travel("edgeSp-origin", "erro", "err", 800, true, id);
      say(m.down[2], "cópia", "warn");
      mark("edgeSp", "on", t.stale);
      await travel("sp-edgeSp", "200 (cópia)", "ok", 900, true, id);
      say(m.down[3], "200", "warn");
    },
    async ttl(id) {
      mark("auth", "on", t.fresh);
      say(m.ttl[0], "DNS");
      await sleep(1400, id);
      mark("resolver", "on", t.old);
      await travel("sp-resolver", "loja.com?", "req", 800, false, id);
      mark("sp", "on");
      await travel("sp-resolver", "IP antigo", "err", 800, true, id);
      for (let n = 3; n > 0; n--) {
        mark("resolver", "slow", fill(t.ttl, { n }));
        say(fill(m.ttl[1], { n }), `${n} s`, "warn");
        await sleep(rm ? 400 : 1000, id);
      }
      say(m.ttl[2]);
      mark("resolver", "on", t.miss);
      await travel("resolver-auth", "loja.com?", "req", 800, false, id);
      await travel("resolver-auth", "IP novo", "ok", 800, true, id);
      mark("resolver", "on", t.fresh);
      await travel("sp-resolver", "IP novo", "ok", 800, true, id);
      say(m.ttl[3], "TTL", "ok");
    },
  };
}

export function DnsFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
