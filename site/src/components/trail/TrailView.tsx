"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bot, Check, Lock, UserRound } from "lucide-react";
import { primaryContact } from "@/content/registry";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { trailCopy as c, trailGoals, trailRoles, type TrailGoal, type TrailRole } from "@/content/trail";
import { pick } from "@/lib/i18n";
import { savePersona, useTrail } from "@/lib/trail-state";
import type { TrailStep, Trails } from "@/lib/trail";
import { buildAiPrompt } from "./ai-prompt";

// /trilha/: persona picker first, then a single clean column with the current step, the progress
// and the locked steps ahead. Only the current step can be opened from here.

// The home sends each niche here as /trilha/?perfil=<role>: the role comes preselected,
// and a saved persona of another role is reset so the reader starts their own study.
function roleFromUrl(): TrailRole | null {
  const v = new URLSearchParams(window.location.search).get("perfil");
  return trailRoles.find((r) => r.id === v)?.id ?? null;
}

export function TrailView({ trails }: { trails: Trails }) {
  const t = useTrail(trails);
  const [preset, setPreset] = useState<TrailRole | null | undefined>(undefined);
  useEffect(() => {
    setPreset(roleFromUrl());
  }, []);
  useEffect(() => {
    if (t.ready && preset && t.persona && t.persona.role !== preset) savePersona(null);
  }, [t.ready, t.persona, preset]);
  if (!t.ready || preset === undefined) return <div className="min-h-[60vh]" aria-hidden="true" />;
  if (!t.persona || (preset && t.persona.role !== preset)) return <PersonaPicker preset={preset} />;
  return <TrailBoard trails={trails} />;
}

function PersonaPicker({ preset }: { preset: TrailRole | null }) {
  const [role, setRole] = useState<TrailRole | null>(preset);
  const [goal, setGoal] = useState<TrailGoal | null>(null);
  return (
    <div className="trail-card">
      <fieldset className="trail-fieldset">
        <legend><T t={c.whoAreYou} /></legend>
        <div className="trail-options">
          {trailRoles.map((r) => (
            <button key={r.id} type="button" className="trail-option" aria-pressed={role === r.id} onClick={() => setRole(r.id)}>
              <b><T t={r.label} /></b>
              <small><T t={r.hint} /></small>
            </button>
          ))}
        </div>
      </fieldset>
      {role && (
        <fieldset className="trail-fieldset">
          <legend><T t={c.goal} /></legend>
          <div className="trail-options trail-options-2">
            {trailGoals.map((g) => (
              <button key={g.id} type="button" className="trail-option" aria-pressed={goal === g.id} onClick={() => setGoal(g.id)}>
                <b><T t={g.label} /></b>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <button type="button" className="btn btn-primary w-full sm:w-auto" disabled={!role || !goal} onClick={() => role && goal && savePersona({ role, goal })}>
        <T t={c.start} />
        <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
      </button>
      <p className="trail-small"><T t={c.savedHere} /></p>
    </div>
  );
}

function stepTitle(s: TrailStep) {
  return <T pt={s.title.pt} en={s.title.en} />;
}

function TrailBoard({ trails }: { trails: Trails }) {
  const { persona, steps, current, finished, add } = useTrail(trails);
  const lang = useLang();
  const [copied, setCopied] = useState(false);
  if (!persona) return null;
  const role = trailRoles.find((r) => r.id === persona.role)!;
  const goal = trailGoals.find((g) => g.id === persona.goal)!;
  const step = steps[current];
  const pct = steps.length ? Math.round((current / steps.length) * 100) : 0;

  const copyPrompt = () => {
    if (!step) return;
    navigator.clipboard?.writeText(buildAiPrompt(step, steps[current + 1], persona, lang)).then(
      () => { setCopied(true); window.setTimeout(() => setCopied(false), 3000); },
      () => setCopied(false),
    );
  };

  return (
    <div className="trail">
      <div className="trail-persona">
        <UserRound className="size-4" strokeWidth={2} aria-hidden="true" />
        <span><T t={role.label} /> · <T t={goal.label} /></span>
        <button type="button" className="trail-link" onClick={() => savePersona(null)}><T t={c.change} /></button>
      </div>

      <div className="trail-progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={current} aria-label={pick(c.eyebrow, lang)}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="trail-count"><T t={c.step} /> {Math.min(current + 1, steps.length)} <T t={c.of} /> {steps.length}</p>

      {finished ? (
        <div className="trail-card trail-now">
          <p className="trail-now-label"><Check className="size-4" strokeWidth={3} aria-hidden="true" /> <T t={c.completed} /></p>
          <h2><T t={c.finishedTitle} /></h2>
          <p><T t={c.finishedText} /></p>
          <a className="btn btn-primary" href={primaryContact.href} target="_blank" rel="noopener noreferrer">
            <T t={primaryContact.label} />
          </a>
        </div>
      ) : step ? (
        <div className="trail-card trail-now">
          <p className="trail-now-label"><T t={c.now} /> · {step.readingTime} <T t={c.minutes} /></p>
          <h2>{stepTitle(step)}</h2>
          <ol className="trail-summary">
            {(lang === "en" && step.summary.en ? step.summary.en : step.summary.pt).map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="trail-actions">
            <Link className="btn btn-primary" href={`/artigos/${step.slug}/`}>
              <T t={c.open} />
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
            <button type="button" className="btn btn-outline" onClick={copyPrompt}>
              <Bot className="size-5" strokeWidth={1.75} aria-hidden="true" />
              <T t={copied ? c.copied : c.studyAi} />
            </button>
          </div>
          <p className="trail-small"><T t={c.studyAiHint} /></p>
          <div className="trail-done">
            <p className="trail-small"><T t={c.doneHint} /></p>
            <button type="button" className="btn btn-outline" onClick={() => add(step.slug)}>
              <Check className="size-4" strokeWidth={3} aria-hidden="true" />
              <T t={c.done} />
            </button>
          </div>
        </div>
      ) : null}

      {steps.length > 0 && (
        <details className="trail-ahead">
          <summary><T t={c.ahead} /></summary>
          <ol>
            {steps.map((s, i) => (
              <li key={s.slug} className={i < current ? "is-done" : i === current ? "is-now" : "is-locked"}>
                {i < current ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i === current ? <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" /> : <Lock className="size-4" strokeWidth={2} aria-hidden="true" />}
                {i <= current ? <Link href={`/artigos/${s.slug}/`}>{stepTitle(s)}</Link> : <span>{stepTitle(s)}<span className="sr-only"> ({pick(c.locked, lang)})</span></span>}
              </li>
            ))}
          </ol>
        </details>
      )}

    </div>
  );
}
