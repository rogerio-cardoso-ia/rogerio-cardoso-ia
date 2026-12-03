// Shared engine for animated flow diagrams (BffFlow, PodFlow).
// Cards are HTML in a grid; an SVG overlay reads each card's getBoundingClientRect(),
// draws cubic Bézier wires and moves labelled particles along them with requestAnimationFrame.

export type Kind = "req" | "ok" | "err";
export type NodeState = "on" | "slow" | "err" | "off";
export type Edge = [from: string, to: string, ghost?: boolean];
type Pt = { x: number; y: number };
type Curve = { p0: Pt; p1: Pt; p2: Pt; p3: Pt };

const COLOR: Record<Kind, { fill: string; text: string }> = {
  req: { fill: "#2563eb", text: "#ffffff" },
  ok: { fill: "#0f172a", text: "#ffffff" },
  err: { fill: "#fb923c", text: "#0f172a" },
};
const NS = "http://www.w3.org/2000/svg";
export const STOP = Symbol("stop");

export const fillTemplate = (t: string, v: Record<string, number | string>) =>
  t.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));

function bez(c: Curve, t: number): Pt {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
  return { x: a * c.p0.x + b * c.p1.x + d * c.p2.x + e * c.p3.x, y: a * c.p0.y + b * c.p1.y + d * c.p2.y + e * c.p3.y };
}
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export type FlowEls = { stage: HTMLDivElement; svg: SVGSVGElement; paths: SVGGElement; parts: SVGGElement };

export function createFlowEngine(els: FlowEls, edges: Edge[]) {
  const { stage, svg, paths: gPaths, parts: gParts } = els;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const node = (id: string) => stage.querySelector<HTMLElement>(`[data-node="${id}"]`)!;
  const curves: Record<string, Curve> = {};
  const paths: Record<string, SVGPathElement> = {};
  const hot: Record<string, number> = {};
  const timers = new Set<number>();
  let run = 0;

  gPaths.replaceChildren();
  for (const [a, b, ghost] of edges) {
    const p = document.createElementNS(NS, "path");
    if (ghost) p.setAttribute("class", "ghost");
    gPaths.appendChild(p);
    paths[`${a}-${b}`] = p;
  }

  function layout() {
    const s = stage.getBoundingClientRect();
    const vertical = getComputedStyle(stage).gridTemplateColumns.split(" ").length === 1;
    svg.setAttribute("viewBox", `0 0 ${s.width} ${s.height}`);
    for (const [a, b] of edges) {
      const r1 = node(a).getBoundingClientRect(), r2 = node(b).getBoundingClientRect();
      let p0: Pt, p3: Pt, p1: Pt, p2: Pt;
      // Two cards in the same column (side by side in the same row on phones) connect across their facing edges.
      const sameColumn = !vertical && r2.left < r1.right && r1.left < r2.right;
      const sameRow = vertical && r2.top < r1.bottom && r1.top < r2.bottom;
      if (sameRow) {
        p0 = { x: r1.right - s.left, y: r1.top + r1.height / 2 - s.top };
        p3 = { x: r2.left - s.left, y: r2.top + r2.height / 2 - s.top };
        p1 = { x: (p0.x + p3.x) / 2, y: p0.y }; p2 = { x: (p0.x + p3.x) / 2, y: p3.y };
      } else if (sameColumn) {
        p0 = { x: r1.left + r1.width / 2 - s.left, y: r1.bottom - s.top };
        p3 = { x: r2.left + r2.width / 2 - s.left, y: r2.top - s.top };
        p1 = { x: p0.x, y: (p0.y + p3.y) / 2 }; p2 = { x: p3.x, y: (p0.y + p3.y) / 2 };
      } else if (vertical) {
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

  /** Moves a labelled particle along edge `k` ("from-to"). `back` runs it from `to` to `from`. */
  function travel(k: string, label: string, kind: Kind, ms: number, back: boolean, id: number) {
    return new Promise<void>((resolve, reject) => {
      const g = particle(label, kind), path = paths[k];
      hot[k] = (hot[k] ?? 0) + 1;
      path.classList.add("hot");
      const dur = reducedMotion ? 1 : ms;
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

  function mark(n: string, s?: NodeState, tag?: string) {
    const el = node(n);
    if (s) el.dataset.s = s; else delete el.dataset.s;
    if (tag) el.dataset.tag = tag; else delete el.dataset.tag;
  }

  function reset() {
    gParts.replaceChildren();
    for (const k in paths) { paths[k].classList.remove("hot"); hot[k] = 0; }
    stage.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => { delete n.dataset.s; delete n.dataset.tag; });
  }

  /** Cancels whatever is running, clears the board and returns the id for the new run. */
  function begin() {
    run++;
    reset();
    layout();
    return run;
  }

  /** Runs `fn` once fonts are ready (so card sizes are final), after `delay` ms. */
  function whenReady(fn: () => void, delay = 400) {
    document.fonts.ready.then(() => {
      if (disposed) return;
      layout();
      const h = window.setTimeout(fn, delay);
      timers.add(h);
    });
  }

  let disposed = false;
  function dispose() {
    disposed = true;
    run++;
    ro.disconnect();
    timers.forEach((h) => window.clearTimeout(h));
  }

  return { travel, sleep, mark, begin, whenReady, dispose, reducedMotion };
}
