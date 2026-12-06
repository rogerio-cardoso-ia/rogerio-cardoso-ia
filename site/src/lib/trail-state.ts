"use client";

// The reader's persona for the guided trail, kept only in this browser's localStorage (no backend, no tracking).
// Progress reuses the "I know this flow" marks (known-flows.ts): a step is done when it is marked.
import { useEffect, useState } from "react";
import { type TrailGoal, type TrailRole, trailGoals, trailKey, trailRoles } from "@/content/trail";
import { useKnownFlows } from "@/lib/known-flows";
import type { TrailStep, Trails } from "@/lib/trail";

export type Persona = { role: TrailRole; goal: TrailGoal };

const KEY = "trail-persona";
const EVENT = "trail-persona-change";

function read(): Persona | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (v && trailRoles.some((r) => r.id === v.role) && trailGoals.some((g) => g.id === v.goal)) return v as Persona;
  } catch {
    // Blocked or broken storage: no persona.
  }
  return null;
}

export function savePersona(p: Persona | null) {
  try {
    if (p) localStorage.setItem(KEY, JSON.stringify(p));
    else localStorage.removeItem(KEY);
  } catch {
    // Storage can be blocked (private mode). The persona then lasts only for this page view.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: p }));
}

export function usePersona() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setPersona(read());
    setReady(true);
    const sync = (e: Event) => setPersona(e instanceof CustomEvent ? (e.detail as Persona | null) : read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return { persona, ready };
}

/** The persona's steps and where the reader stands: the current step is the first one not done yet. */
export function useTrail(trails: Trails) {
  const { persona, ready } = usePersona();
  const { known, add, toggle } = useKnownFlows();
  const steps: TrailStep[] = persona ? trails[trailKey(persona.role, persona.goal)] ?? [] : [];
  // Strict order: count consecutive done steps from the start.
  let current = 0;
  while (current < steps.length && known.includes(steps[current].slug)) current++;
  const indexOf = (slug: string) => steps.findIndex((s) => s.slug === slug);
  return { persona, ready, steps, current, finished: steps.length > 0 && current === steps.length, indexOf, add, toggle, known };
}
