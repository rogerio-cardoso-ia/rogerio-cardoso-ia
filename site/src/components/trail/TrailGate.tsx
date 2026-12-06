"use client";

import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";
import { T } from "@/components/T";
import { trailCopy as c } from "@/content/trail";
import { useTrail } from "@/lib/trail-state";
import type { Trails } from "@/lib/trail";
import { RankingSync } from "./RankingSync";

// Inside an article, for readers with a persona whose trail includes it.
// Top: says if this step is locked (and which one to finish first) or current.
// Bottom: on the current step, "done" moves the reader on; on a locked step, nothing can be marked.
// The page itself stays public (search engines and AI agents read it); the order is enforced by the trail.

export function TrailGate({ trails, slug, place }: { trails: Trails; slug: string; place: "top" | "bottom" }) {
  const { persona, steps, current, indexOf, add } = useTrail(trails);
  if (!persona) return null;
  const i = indexOf(slug);
  if (i < 0) return null;
  const blocker = steps[current];

  if (place === "top") {
    if (i > current && blocker) {
      return (
        <div className="trail-gate is-locked" role="note">
          <Lock className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <p>
            <T t={c.gateLocked} />{" "}
            <Link href={`/artigos/${blocker.slug}/`}><T pt={blocker.title.pt} en={blocker.title.en} /></Link>
          </p>
        </div>
      );
    }
    if (i === current) {
      return (
        <div className="trail-gate" role="note">
          <ArrowRight className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <p><T t={c.gateCurrent} /> <T t={c.step} /> {i + 1} <T t={c.of} /> {steps.length}.</p>
        </div>
      );
    }
    return null;
  }

  const next = steps[i + 1];
  if (i === current) {
    return (
      <div className="trail-card trail-end">
        <RankingSync trails={trails} />
        <p className="trail-small"><T t={c.readFirst} /></p>
        <button type="button" className="btn btn-primary" onClick={() => add(slug)}>
          <Check className="size-4" strokeWidth={3} aria-hidden="true" />
          <T t={c.done} />
        </button>
      </div>
    );
  }
  if (i < current) {
    return (
      <div className="trail-card trail-end">
        <RankingSync trails={trails} />
        <p className="trail-now-label"><Check className="size-4" strokeWidth={3} aria-hidden="true" /> <T t={c.completed} /></p>
        {next && i + 1 <= current ? (
          <Link className="btn btn-primary" href={`/artigos/${next.slug}/`}>
            <T t={c.next} />: <T pt={next.title.pt} en={next.title.en} />
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : (
          <Link className="btn btn-outline" href="/trilha/"><T t={c.backToTrail} /></Link>
        )}
      </div>
    );
  }
  return (
    <div className="trail-card trail-end">
      <Link className="btn btn-outline" href="/trilha/"><T t={c.backToTrail} /></Link>
    </div>
  );
}

/** True when the reader's trail includes this slug but it is not reachable yet. Used to hide the thumbs up. */
export function useTrailLocked(trails: Trails | undefined, slug: string) {
  const { persona, current, indexOf } = useTrail(trails ?? {});
  if (!trails || !persona) return false;
  const i = indexOf(slug);
  return i > current;
}
