"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Lock, Trophy, UserRound } from "lucide-react";
import { T } from "@/components/T";
import { trailCopy as c, trailGoals, trailRoles, type TrailRole } from "@/content/trail";
import { ui } from "@/content/ui-copy";
import { pick } from "@/lib/i18n";
import { savePersona, useTrail } from "@/lib/trail-state";
import { useMember } from "@/lib/ranking";
import type { TrailStep, Trails } from "@/lib/trail";
import { TrailChat } from "./TrailChat";
import { RankingSync } from "./RankingSync";

// /trilha/: the reader's own module. Without a persona it shows the entry chat; with one, a single clean column:
// the current step, the progress, then the core block and the advanced block (locked until the core is done).

// Old links (/trilha/?perfil=<role>) still preselect the role in the chat.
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
  if (!t.persona || (preset && t.persona.role !== preset)) return <TrailChat trails={trails} preset={preset} />;
  return <TrailBoard trails={trails} />;
}

const stepTitle = (s: TrailStep) => <T pt={s.title.pt} en={s.title.en} />;

function StepList({ steps, offset, current }: { steps: TrailStep[]; offset: number; current: number }) {
  return (
    <div className="trail-ahead"><ol>
      {steps.map((s, k) => {
        const i = offset + k;
        return (
          <li key={s.slug} className={i < current ? "is-done" : i === current ? "is-now" : "is-locked"}>
            {i < current ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i === current ? <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" /> : <Lock className="size-4" strokeWidth={2} aria-hidden="true" />}
            {i <= current ? <Link href={`/artigos/${s.slug}/`}>{stepTitle(s)}</Link> : <span>{stepTitle(s)}<span className="sr-only"> ({pick(c.locked)})</span></span>}
          </li>
        );
      })}
    </ol></div>
  );
}

function TrailBoard({ trails }: { trails: Trails }) {
  const { persona, steps, current, finished, add } = useTrail(trails);
  const { member } = useMember();
  if (!persona) return null;
  const role = trailRoles.find((r) => r.id === persona.role)!;
  const goal = trailGoals.find((g) => g.id === persona.goal)!;
  const step = steps[current];
  const pct = steps.length ? Math.round((current / steps.length) * 100) : 0;
  const core = steps.filter((s) => s.level === "core");
  const advanced = steps.filter((s) => s.level === "advanced");
  const coreDone = current >= core.length;

  return (
    <div className="trail">
      <RankingSync trails={trails} />
      <div className="trail-persona">
        <UserRound className="size-4" strokeWidth={2} aria-hidden="true" />
        <span>
          {member && <b>{member.nickname} · </b>}
          <T t={role.label} /> · <T t={goal.label} />
        </span>
        <button type="button" className="trail-link" onClick={() => savePersona(null)}><T t={c.change} /></button>
      </div>

      <div className="trail-progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={current} aria-label={pick(c.eyebrow)}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="trail-count">
        <T t={c.step} /> {Math.min(current + 1, steps.length)} <T t={c.of} /> {steps.length} · <T t={step?.level === "advanced" ? c.advanced : c.core} />
      </p>

      {finished ? (
        <div className="trail-card trail-now">
          <p className="trail-now-label"><Check className="size-4" strokeWidth={3} aria-hidden="true" /> <T t={c.completed} /></p>
          <h2><T t={c.finishedTitle} /></h2>
          <p><T t={c.finishedText} /></p>
          <div className="trail-actions">
            <Link className="btn btn-primary" href="/ranking/">
              <Trophy className="size-4" strokeWidth={2} aria-hidden="true" /> <T t={ui.ranking} />
            </Link>
            <Link className="btn btn-outline" href="/contribute/"><T t={ui.contribute} /></Link>
          </div>
        </div>
      ) : step ? (
        <div className="trail-card trail-now">
          <p className="trail-now-label"><T t={c.now} /> · {step.readingTime} <T t={c.minutes} /></p>
          <h2>{stepTitle(step)}</h2>
          <ol className="trail-summary">
            {(step.summary.en ?? step.summary.pt).map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="trail-actions">
            <Link className="btn btn-primary" href={`/artigos/${step.slug}/`}>
              <T t={c.open} />
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <div className="trail-done">
            <p className="trail-small"><T t={c.doneHint} /></p>
            <button type="button" className="btn btn-outline" onClick={() => add(step.slug)}>
              <Check className="size-4" strokeWidth={3} aria-hidden="true" />
              <T t={c.done} />
            </button>
          </div>
        </div>
      ) : null}

      {core.length > 0 && (
        <section className="trail-level" aria-label={pick(c.core)}>
          <h3><T t={c.core} /> <span>{Math.min(current, core.length)}/{core.length}</span></h3>
          <StepList steps={core} offset={0} current={current} />
        </section>
      )}
      {advanced.length > 0 && (
        <section className={`trail-level ${coreDone ? "" : "is-locked"}`} aria-label={pick(c.advanced)}>
          <p className={`trail-milestone ${coreDone ? "is-open" : ""}`}>
            {coreDone ? <Check className="mr-1 inline size-4" strokeWidth={3} aria-hidden="true" /> : <Lock className="mr-1 inline size-4" strokeWidth={2} aria-hidden="true" />}
            <T t={coreDone ? c.advancedOpen : c.advancedLocked} />
          </p>
          <h3><T t={c.advanced} /> <span>{Math.max(0, current - core.length)}/{advanced.length}</span></h3>
          <StepList steps={advanced} offset={core.length} current={current} />
        </section>
      )}
    </div>
  );
}
