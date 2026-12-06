"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { T } from "@/components/T";
import { trailCopy as c } from "@/content/trail";
import { useTrail } from "@/lib/trail-state";
import type { Trails } from "@/lib/trail";

/** Home hero for readers with a persona: one button straight to the step they are on. */
export function ContinueTrail({ trails }: { trails: Trails }) {
  const { persona, steps, current, finished } = useTrail(trails);
  if (!persona || !steps.length) return null;
  const step = steps[current];
  return (
    <Link href={finished || !step ? "/trilha/" : `/artigos/${step.slug}/`} className="btn btn-primary active:scale-[0.98]">
      {finished || !step ? (
        <T t={c.finishedTitle} />
      ) : (
        <span>
          <T t={c.continueStep} /> {current + 1} <T t={c.of} /> {steps.length}
        </span>
      )}
      <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
    </Link>
  );
}
