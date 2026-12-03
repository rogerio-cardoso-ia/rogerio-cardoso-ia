"use client";

import { useEffect, useRef, useState } from "react";
import { T } from "@/components/T";
import { homeCopy } from "@/content/ui-copy";

// "Living architecture" behind the hero: light pulses travel from the legacy block to cloud + AI.
// Drawn at real pixel size; horizontal on wide screens, vertical on phones.
type Node = { id: "L" | "B" | "M" | "C"; t: [string, string]; s: [string, string]; c: string };
const NODES: Node[] = [
  { id: "L", t: ["Legado", "Legacy"], s: ["monólito • VB6 • WebForms", "monolith • VB6 • WebForms"], c: "#FF6B00" },
  { id: "B", t: ["BFF", "BFF"], s: ["contrato por tela", "one contract per screen"], c: "#A1A1AA" },
  { id: "M", t: ["Microsserviços", "Microservices"], s: ["domínios isolados", "isolated domains"], c: "#A1A1AA" },
  { id: "C", t: ["Cloud + IA", "Cloud + AI"], s: ["em produção", "in production"], c: "#10B981" },
];
const EDGES: [Node["id"], Node["id"], string, number][] = [
  ["L", "B", "#FF6B00", 0],
  ["L", "M", "#FF6B00", 0.6],
  ["B", "C", "#38BDF8", 1.2],
  ["M", "C", "#38BDF8", 1.8],
];

export function HeroBeam() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const v = w > 0 && w < 600;
  const H = v ? 440 : 300;
  const big = v ? Math.min(240, w * 0.72) : Math.min(200, w * 0.26);
  const sm = v ? Math.min(160, w * 0.43) : Math.min(180, w * 0.24);
  const pos: Record<Node["id"], [number, number]> = v
    ? { L: [w * 0.5, 74], B: [w * 0.27, H * 0.52], M: [w * 0.73, H * 0.52], C: [w * 0.5, H - 58] }
    : { L: [w * 0.16, H * 0.54], B: [w * 0.5, H * 0.3], M: [w * 0.5, H * 0.76], C: [w * 0.84, H * 0.54] };
  const size = (id: Node["id"]): [number, number] => (id === "L" || id === "C" ? [big, 74] : [sm, 60]);
  const path = (a: Node["id"], b: Node["id"]) => {
    const [ax, ay] = pos[a], [bx, by] = pos[b], [aw, ah] = size(a), [bw, bh] = size(b);
    if (v) {
      const y1 = ay + ah / 2, y2 = by - bh / 2, m = (y1 + y2) / 2;
      return `M${ax} ${y1}C${ax} ${m},${bx} ${m},${bx} ${y2}`;
    }
    const x1 = ax + aw / 2, x2 = bx - bw / 2, m = (x1 + x2) / 2;
    return `M${x1} ${ay}C${m} ${ay},${m} ${by},${x2} ${by}`;
  };
  const tiny = w < 380;

  return (
    <div ref={box} className="spot bento relative mt-10 overflow-hidden" style={{ height: H, "--glow": "#38BDF8" } as React.CSSProperties}>
      <span className="absolute left-4 top-3 z-10 font-mono text-[11px] text-slate-500"><T t={homeCopy.archCaption} /></span>
      {w > 0 && (
        <svg role="img" width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="absolute inset-0">
          <title>{homeCopy.archAria.pt}</title>
          <defs>
            <linearGradient id="hb-node" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1C1C21" />
              <stop offset="1" stopColor="#121215" />
            </linearGradient>
            <filter id="hb-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
          {EDGES.map(([a, b], i) => (
            <path key={i} id={`hb-e${i}`} d={path(a, b)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
          ))}
          {EDGES.map(([, , c, d], i) =>
            [0, 1.2].map((k) => (
              <g key={`${i}-${k}`} className="motion-reduce:hidden">
                <circle r={6} fill={c} opacity={0.35} filter="url(#hb-glow)">
                  <animateMotion dur="2.4s" begin={`${d + k}s`} repeatCount="indefinite"><mpath href={`#hb-e${i}`} /></animateMotion>
                </circle>
                <circle r={2.8} fill={c}>
                  <animateMotion dur="2.4s" begin={`${d + k}s`} repeatCount="indefinite"><mpath href={`#hb-e${i}`} /></animateMotion>
                </circle>
              </g>
            )),
          )}
          {NODES.map((n) => {
            const [x, y] = pos[n.id], [nw, nh] = size(n.id), isBig = nh === 74;
            const sub = (s: string) => (nw < 170 && s.length > 18 ? s.split(" • ")[0] : s);
            return (
              <g key={n.id} transform={`translate(${x - nw / 2} ${y - nh / 2})`}>
                <rect width={nw} height={nh} rx={14} fill="url(#hb-node)" stroke={n.c} strokeOpacity={isBig ? 0.6 : 0.25} />
                <rect x={1} y={1} width={nw - 2} height={1} fill="rgba(255,255,255,0.08)" />
                <circle cx={16} cy={nh / 2 - 8} r={3.5} fill={n.c} />
                {(["pt", "en"] as const).map((l, li) => (
                  <g key={l} data-l={l}>
                    <text x={28} y={nh / 2 - 3} fill="#FAFAFA" fontFamily="var(--font-sans)" fontWeight={700} fontSize={isBig ? 15 : 13}>{n.t[li]}</text>
                    <text x={16} y={nh / 2 + 16} fill="#71717A" fontFamily="var(--font-mono)" fontSize={tiny ? 9.5 : 10.5}>{sub(n.s[li])}</text>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
