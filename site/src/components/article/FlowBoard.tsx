"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Bot, ShieldCheck, UserRound } from "lucide-react";
import { STOP, createFlowEngine, type Edge } from "./flow-engine";

// Generic animated flow board: scenario buttons, columns of cards, wires with particles
// and a status line. Each diagram (BffFlow, PodFlow) gives its copy, edges and scenarios.

export type FlowCopy = {
  ariaLabel: string;
  again: string;
  note: string;
  columns: readonly { label: string; nodes: readonly { id: string; name: string; detail: string; api?: string; db?: boolean; actor?: Actor }[] }[];
  scenarios: readonly { id: string; label: string }[];
};
// A small figure on the card (a person, the AI or a checker). It moves while the card is "on".
export type Actor = "person" | "ai" | "check";
const ACTOR_ICON = { person: UserRound, ai: Bot, check: ShieldCheck } as const;
export type Tone = "ok" | "warn";
export type Say = (text: string, code?: string, tone?: Tone) => void;
export type Engine = ReturnType<typeof createFlowEngine>;
export type Scenarios = Record<string, (id: number) => Promise<void>>;

type Props = {
  copy: FlowCopy;
  edges: Edge[];
  build: (engine: Engine, say: Say) => Scenarios;
};

export function FlowBoard({ copy, edges, build }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pathsRef = useRef<SVGGElement>(null);
  const partsRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const startRef = useRef<(id: string) => void>(() => {});
  const [active, setActive] = useState(copy.scenarios[0].id);
  const [msg, setMsg] = useState("");
  const [code, setCode] = useState<{ text: string; tone?: Tone }>({ text: "..." });

  useEffect(() => {
    const engine = createFlowEngine(
      { stage: stageRef.current!, svg: svgRef.current!, paths: pathsRef.current!, parts: partsRef.current! },
      edges,
    );
    const say: Say = (t, c, tone) => { setMsg(t); if (c !== undefined) setCode({ text: c, tone }); };
    const scenarios = build(engine, say);

    startRef.current = (name) => {
      const id = engine.begin();
      setMsg(""); setCode({ text: "..." });
      setActive(name);
      scenarios[name](id).catch((e) => { if (e !== STOP) console.error(e); });
    };
    engine.whenReady(() => startRef.current(copy.scenarios[0].id));
    return engine.dispose;
    // Built once: copy, edges and build are static module values.
  }, []);

  return (
    <div className={`bff${copy.columns.length > 4 ? " bff-wide" : ""}`}>
      <div className="bff-tabs" role="group" aria-label="Cenários">
        {copy.scenarios.map((s) => (
          <button key={s.id} type="button" aria-pressed={active === s.id} onClick={() => startRef.current(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="bff-board">
        <div className="bff-stage" ref={stageRef} role="img" aria-label={copy.ariaLabel} style={{ "--cols": copy.columns.length } as CSSProperties}>
          {copy.columns.map((col) => (
            <div className="bff-col" key={col.label}>
              <span className="bff-lab">{col.label}</span>
              {col.nodes.map((n) => (
                <div key={n.id} data-node={n.id} className={`bff-node${n.db ? " bff-db" : ""}`}>
                  {"actor" in n && n.actor ? (() => { const Icon = ACTOR_ICON[n.actor]; return <span className={`bff-actor bff-actor-${n.actor}`} aria-hidden="true"><Icon size={20} strokeWidth={2.2} /></span>; })() : null}
                  <b>{n.name}</b>
                  <small>{n.detail}</small>
                  {"api" in n && n.api ? <code className="bff-api">{n.api}</code> : null}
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
