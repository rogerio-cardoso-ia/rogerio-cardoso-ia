"use client";

import { useEffect, useRef, useState } from "react";
import { bffFlow as copy } from "@/content/interactives/bff-flow";

// Animated BFF request flow. Cards are HTML in a grid; an SVG overlay reads each card's
// getBoundingClientRect(), draws cubic Bézier wires and moves particles along them with
// requestAnimationFrame. Parallel calls really run in Promise.all().

type ScenarioId = (typeof copy.scenarios)[number]["id"];
type Kind = "req" | "ok" | "err";
type Pt = { x: number; y: number };
type Curve = { p0: Pt; p1: Pt; p2: Pt; p3: Pt };

const EDGES: [string, string, boolean?][] = [
  ["mobile", "bff"], ["web", "bff"],
  ["bff", "auth"], ["bff", "catalog"], ["bff", "orders"], ["bff", "payments"],
  ["auth", "redis"], ["catalog", "redis"], ["orders", "pg"], ["payments", "pg"],
  ["catalog", "pg", true],
];
const COLOR: Record<Kind, { fill: string; text: string }> = {
  req: { fill: "#2563eb", text: "#ffffff" },
  ok: { fill: "#0f172a", text: "#ffffff" },
  err: { fill: "#fb923c", text: "#0f172a" },
};
const NS = "http://www.w3.org/2000/svg";
const STOP = Symbol("stop");
const fill = (t: string, v: Record<string, number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));

function bez(c: Curve, t: number): Pt {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
  return { x: a * c.p0.x + b * c.p1.x + d * c.p2.x + e * c.p3.x, y: a * c.p0.y + b * c.p1.y + d * c.p2.y + e * c.p3.y };
}
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export function BffFlow() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pathsRef = useRef<SVGGElement>(null);
  const partsRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const startRef = useRef<(id: ScenarioId) => void>(() => {});
  const [active, setActive] = useState<ScenarioId>("home");
  const [msg, setMsg] = useState("");
  const [code, setCode] = useState<{ text: string; tone?: "ok" | "warn" }>({ text: "..." });

  useEffect(() => {
    const stage = stageRef.current!, gPaths = pathsRef.current!, gParts = partsRef.current!, svg = svgRef.current!;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = (id: string) => stage.querySelector<HTMLElement>(`[data-node="${id}"]`)!;
    const curves: Record<string, Curve> = {};
    const paths: Record<string, SVGPathElement> = {};
    const hot: Record<string, number> = {};
    let run = 0;
    const timers = new Set<number>();

    gPaths.replaceChildren();
    for (const [a, b, ghost] of EDGES) {
      const p = document.createElementNS(NS, "path");
      if (ghost) p.setAttribute("class", "ghost");
      gPaths.appendChild(p);
      paths[`${a}-${b}`] = p;
    }

    function layout() {
      const s = stage.getBoundingClientRect();
      const vertical = getComputedStyle(stage).gridTemplateColumns.split(" ").length === 1;
      svg.setAttribute("viewBox", `0 0 ${s.width} ${s.height}`);
      for (const [a, b] of EDGES) {
        const r1 = node(a).getBoundingClientRect(), r2 = node(b).getBoundingClientRect();
        let p0: Pt, p3: Pt, p1: Pt, p2: Pt;
        if (vertical) {
          p0 = { x: r1.left + r1.width / 2 - s.left, y: r1.bottom - s.top };
          p3 = { x: r2.left + r2.width / 2 - s.left, y: r2.top - s.top };
          const d = (p3.y - p0.y) / 2;
          p1 = { x: p0.x, y: p0.y + d }; p2 = { x: p3.x, y: p3.y - d };
        } else {
          p0 = { x: r1.right - s.left, y: r1.top + r1.height / 2 - s.top };
          p3 = { x: r2.left - s.left, y: r2.top + r2.height / 2 - s.top };
          const d = (p3.x - p0.x) / 2;
          p1 = { x: p0.x + d, y: p0.y }; p2 = { x: p3.x - d, y: p3.y };
        }
        const k = `${a}-${b}`;
        curves[k] = { p0, p1, p2, p3 };
        paths[k].setAttribute("d", `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`);
      }
    }
    const ro = new ResizeObserver(layout);
    ro.observe(stage);

    function particle(label: string, kind: Kind) {
      const g = document.createElementNS(NS, "g");
      const { fill: f, text } = COLOR[kind];
      const w = label.length * 7 + 14;
      g.innerHTML = `<circle r="9" fill="${f}" opacity=".2"/><circle r="5" fill="${f}"/><g transform="translate(0,-20)"><rect x="${-w / 2}" y="-10" width="${w}" height="20" rx="6" fill="${f}"/><text text-anchor="middle" y="4" fill="${text}"></text></g>`;
      g.querySelector("text")!.textContent = label;
      gParts.appendChild(g);
      return g;
    }

    function travel(k: string, label: string, kind: Kind, ms: number, back: boolean, id: number) {
      return new Promise<void>((resolve, reject) => {
        const g = particle(label, kind), path = paths[k];
        hot[k] = (hot[k] ?? 0) + 1;
        path.classList.add("hot");
        const dur = rm ? 1 : ms;
        let t0: number | null = null;
        const frame = (ts: number) => {
          if (id !== run) { g.remove(); reject(STOP); return; }
          t0 ??= ts;
          const t = Math.min(1, (ts - t0) / dur), e = ease(t), p = bez(curves[k], back ? 1 - e : e);
          g.setAttribute("transform", `translate(${p.x},${p.y})`);
          if (t < 1) requestAnimationFrame(frame);
          else { g.remove(); if (--hot[k] <= 0) path.classList.remove("hot"); resolve(); }
        };
        requestAnimationFrame(frame);
      });
    }
    const sleep = (ms: number, id: number) =>
      new Promise<void>((resolve, reject) => {
        const h = window.setTimeout(() => { timers.delete(h); if (id === run) resolve(); else reject(STOP); }, ms);
        timers.add(h);
      });
    const mark = (n: string, s?: "on" | "slow" | "err", tag?: string) => {
      const el = node(n);
      if (s) el.dataset.s = s; else delete el.dataset.s;
      if (tag) el.dataset.tag = tag; else delete el.dataset.tag;
    };
    const say = (t: string, c?: string, tone?: "ok" | "warn") => { setMsg(t); if (c !== undefined) setCode({ text: c, tone }); };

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
    const scenarios: Record<ScenarioId, (id: number) => Promise<void>> = {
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
        await hop("payments", "cobra", "pg", "COMMIT", "200", id);
        await travel("web-bff", "200 recibo", "ok", 1000, true, id);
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
        await travel("mobile-bff", "206 parcial", "err", 1000, true, id);
        say(m.down[3], "206", "warn");
      },
      async slow(id) {
        say(m.slow[0], "POST");
        await travel("web-bff", "POST + idem-key", "req", 900, false, id);
        mark("web", "on"); mark("bff", "on");
        await hop("auth", "gRPC", null, "", "200", id, { ms: 600 });
        await hop("orders", "reserva", "pg", "INSERT", "201", id, { ms: 600 });
        await travel("bff-payments", "cobra", "req", 800, false, id);
        mark("payments", "slow", copy.tags.slow);
        for (let n = 3; n > 0; n--) { say(fill(m.slow[1], { n })); await sleep(rm ? 400 : 1000, id); }
        mark("payments", "err", copy.tags.timeout);
        mark("bff", "err", copy.tags.circuit);
        say(m.slow[2]);
        await sleep(1600, id);
        await travel("web-bff", "erro padrão", "err", 1000, true, id);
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

    function reset() {
      gParts.replaceChildren();
      for (const k in paths) { paths[k].classList.remove("hot"); hot[k] = 0; }
      stage.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => { delete n.dataset.s; delete n.dataset.tag; });
      setMsg(""); setCode({ text: "..." });
    }

    startRef.current = (name) => {
      run++;
      const id = run;
      reset();
      layout();
      setActive(name);
      scenarios[name](id).catch((e) => { if (e !== STOP) console.error(e); });
    };

    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      layout();
      const h = window.setTimeout(() => startRef.current("home"), 400);
      timers.add(h);
    });

    return () => {
      alive = false;
      run++;
      ro.disconnect();
      timers.forEach((h) => window.clearTimeout(h));
    };
  }, []);

  return (
    <div className="bff">
      <div className="bff-tabs" role="group" aria-label="Cenários">
        {copy.scenarios.map((s) => (
          <button key={s.id} type="button" aria-pressed={active === s.id} onClick={() => startRef.current(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="bff-board">
        <div className="bff-stage" ref={stageRef} role="img" aria-label={copy.ariaLabel}>
          {copy.columns.map((col) => (
            <div className="bff-col" key={col.label}>
              <span className="bff-lab">{col.label}</span>
              {col.nodes.map((n) => (
                <div key={n.id} data-node={n.id} className={`bff-node${"db" in n && n.db ? " bff-db" : ""}`}>
                  <b>{n.name}</b>
                  <small>{n.detail}</small>
                </div>
              ))}
            </div>
          ))}
          <svg ref={svgRef} className="bff-wires" aria-hidden="true">
            <g ref={pathsRef} />
            <g ref={partsRef} />
          </svg>
        </div>
        <div className="bff-status">
          <span className={`bff-code${code.tone ? ` is-${code.tone}` : ""}`}>{code.text}</span>
          <p aria-live="polite">{msg}</p>
          <button type="button" className="bff-again" onClick={() => startRef.current(active)}>{copy.again}</button>
        </div>
      </div>
      <p className="caption">{copy.note}</p>
    </div>
  );
}
