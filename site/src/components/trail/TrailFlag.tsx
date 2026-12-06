"use client";

import { useEffect } from "react";
import { usePersona } from "@/lib/trail-state";

/** Keeps <html data-trail> in step with the persona after it changes (chosen, switched or cleared). */
export function TrailFlag() {
  const { persona, ready } = usePersona();
  useEffect(() => {
    if (ready) document.documentElement.dataset.trail = persona ? "on" : "off";
  }, [persona, ready]);
  return null;
}
