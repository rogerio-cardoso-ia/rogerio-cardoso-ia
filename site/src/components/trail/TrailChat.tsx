"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Undo2 } from "lucide-react";
import { T } from "@/components/T";
import {
  type ChatNodeId,
  type TrailGoal,
  type TrailRole,
  trailChat,
  trailCopy as c,
  trailGoals,
  trailKey,
  trailRoles,
} from "@/content/trail";
import { pick } from "@/lib/i18n";
import { useLang } from "@/components/useLang";
import { savePersona } from "@/lib/trail-state";
import type { Trails } from "@/lib/trail";

// Entry chat for /trilha/: scripted questions (content/trail.ts) route the reader to one role,
// then the goal question, then a short result with the module and its step count.
// No AI and no network: answers stay in memory until the reader starts the trail.

type Answer = { node: ChatNodeId; option: number };

export function TrailChat({ trails, preset }: { trails: Trails; preset: TrailRole | null }) {
  const lang = useLang();
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [goal, setGoal] = useState<TrailGoal | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Walk the answers to find the role (if picked) and the next question.
  let node: ChatNodeId | null = "area";
  let role: TrailRole | null = preset;
  if (!preset) {
    for (const a of answers) {
      const opt = trailChat[a.node].options[a.option];
      if (opt.role) { role = opt.role; node = null; break; }
      node = opt.next ?? null;
    }
  } else {
    node = null;
  }

  useEffect(() => {
    if (answers.length || goal) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      endRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
    }
  }, [answers.length, goal]);

  const undo = () => {
    if (goal) setGoal(null);
    else setAnswers((a) => a.slice(0, -1));
  };
  const restart = () => { setGoal(null); setAnswers([]); };

  const roleInfo = role ? trailRoles.find((r) => r.id === role)! : null;
  const goalInfo = goal ? trailGoals.find((g) => g.id === goal)! : null;
  const steps = role && goal ? trails[trailKey(role, goal)]?.length ?? 0 : 0;
  const canUndo = goal !== null || answers.length > 0;

  return (
    <section className="trail-card trail-chat" aria-label={pick(c.chatLabel, lang)}>
      <ol className="chat-log" aria-live="polite">
        {!preset &&
          answers.map((a, i) => (
            <li key={i} className="chat-pair">
              <p className="chat-bot"><T t={trailChat[a.node].ask} /></p>
              <p className="chat-me"><T t={trailChat[a.node].options[a.option].label} /></p>
            </li>
          ))}

        {node && (
          <li className="chat-pair">
            <p className="chat-bot"><T t={trailChat[node].ask} /></p>
            <div className="chat-options">
              {trailChat[node].options.map((o, i) => (
                <button key={i} type="button" className="trail-option" onClick={() => setAnswers((a) => [...a, { node: node!, option: i }])}>
                  <b><T t={o.label} /></b>
                  {o.hint && <small><T t={o.hint} /></small>}
                </button>
              ))}
            </div>
          </li>
        )}

        {roleInfo && (
          <li className="chat-pair">
            <p className="chat-bot"><T t={c.goal} /></p>
            {goalInfo ? (
              <p className="chat-me"><T t={goalInfo.label} /></p>
            ) : (
              <div className="chat-options chat-options-2">
                {trailGoals.map((g) => (
                  <button key={g.id} type="button" className="trail-option" onClick={() => setGoal(g.id)}>
                    <b><T t={g.label} /></b>
                  </button>
                ))}
              </div>
            )}
          </li>
        )}

        {roleInfo && goalInfo && (
          <li className="chat-pair">
            <div className="chat-bot chat-result">
              <p><T t={c.result} /></p>
              <p className="chat-module"><T t={roleInfo.label} /> · <T t={goalInfo.label} /></p>
              <p className="trail-small"><T t={roleInfo.hint} /></p>
              {steps > 0 && <p className="trail-count">{steps} <T t={c.steps} /></p>}
            </div>
          </li>
        )}
      </ol>
      <div ref={endRef} />

      {roleInfo && goalInfo && (
        <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={() => savePersona({ role: roleInfo.id, goal: goalInfo.id })}>
          <T t={c.start} />
          <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>
      )}

      <div className="chat-tools">
        {canUndo && (
          <button type="button" className="trail-link chat-tool" onClick={undo}>
            <Undo2 className="size-4" strokeWidth={2} aria-hidden="true" /> <T t={c.undo} />
          </button>
        )}
        {!preset && answers.length > 1 && (
          <button type="button" className="trail-link chat-tool" onClick={restart}>
            <RotateCcw className="size-4" strokeWidth={2} aria-hidden="true" /> <T t={c.restart} />
          </button>
        )}
      </div>
      <p className="trail-small"><T t={c.savedHere} /></p>
    </section>
  );
}
