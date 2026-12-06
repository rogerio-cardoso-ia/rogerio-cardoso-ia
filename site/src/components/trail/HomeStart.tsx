"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { T } from "@/components/T";
import { trailCopy, trailGoals, trailRoles } from "@/content/trail";
import { startCopy as c } from "@/content/ui-copy";
import { savePersona, useTrail } from "@/lib/trail-state";
import { useMember } from "@/lib/ranking";
import type { Trails } from "@/lib/trail";
import { TrailChat } from "./TrailChat";

// Home body: the entry chat for new readers; for readers with a module, one card to continue where they stopped.
export function HomeStart({ trails }: { trails: Trails }) {
  const { persona, ready, steps, current, finished } = useTrail(trails);
  const { member } = useMember();
  if (!ready) return <div className="min-h-[50vh]" aria-hidden="true" />;
  if (!persona) return <TrailChat trails={trails} preset={null} />;
  const role = trailRoles.find((r) => r.id === persona.role)!;
  const goal = trailGoals.find((g) => g.id === persona.goal)!;
  const step = steps[current];
  return (
    <section className="trail-card trail-now">
      <p className="trail-now-label">
        <T t={trailCopy.welcomeBack} />{member ? `, ${member.nickname}` : ""}
      </p>
      <h2><T t={role.label} /> · <T t={goal.label} /></h2>
      <p className="trail-count">
        {finished ? <T t={trailCopy.finishedTitle} /> : <><T t={trailCopy.step} /> {current + 1} <T t={trailCopy.of} /> {steps.length}</>}
      </p>
      {step && <p className="text-[17px] font-bold"><T pt={step.title.pt} en={step.title.en} /></p>}
      <div className="trail-actions">
        <Link className="btn btn-primary" href="/trilha/">
          <T t={c.continue} /> <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </Link>
        <button type="button" className="btn btn-outline" onClick={() => savePersona(null)}>
          <T t={c.newModule} />
        </button>
      </div>
    </section>
  );
}
