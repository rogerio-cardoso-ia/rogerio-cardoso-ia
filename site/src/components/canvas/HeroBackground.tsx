"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";


const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function canRunWebGL(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  if ((navigator.hardwareConcurrency ?? 8) < 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero background. The CSS technical grid is always there; the R3F scene is
 * added only on capable desktops without reduced motion.
 */
export function HeroBackground() {
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(canRunWebGL()), []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 top-10 size-[28rem] rounded-full bg-engine/15 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 size-[28rem] rounded-full bg-business/15 blur-[120px]" />
      {webgl && (
        <div className="absolute inset-0 opacity-90 [mask-image:linear-gradient(to_bottom,transparent_45%,black_75%,transparent)]">
          <HeroScene />
        </div>
      )}
    </div>
  );
}
