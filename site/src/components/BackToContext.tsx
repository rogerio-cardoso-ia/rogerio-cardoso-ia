"use client";

import Link from "next/link";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { trailCopy } from "@/content/trail";
import { usePersona } from "@/lib/trail-state";

// Article "back" link: to the reader's trail when they have one, else to the article list.
export function BackToContext() {
  const { persona } = usePersona();
  if (persona) return <Link className="back" href="/trilha/"><T t={trailCopy.backToTrail} /></Link>;
  return <Link className="back" href="/artigos/"><T t={ui.allArticles} /></Link>;
}
