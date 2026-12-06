"use client";

import { useEffect } from "react";
import { pushProgress, useMember } from "@/lib/ranking";
import { useTrail } from "@/lib/trail-state";
import type { Trails } from "@/lib/trail";

// Pushes the reader's progress to the anonymous ranking when it changes (and once per page load).
// Renders nothing. Only for readers who joined the ranking.
let lastSent = "";

export function RankingSync({ trails }: { trails: Trails }) {
  const { persona, steps, current } = useTrail(trails);
  const { member } = useMember();
  useEffect(() => {
    if (!member || !persona || !steps.length) return;
    const key = `${member.id}:${persona.role}:${current}:${steps.length}`;
    if (key === lastSent) return;
    lastSent = key;
    void pushProgress(member, persona.role, current, steps.length);
  }, [member, persona, current, steps.length]);
  return null;
}
