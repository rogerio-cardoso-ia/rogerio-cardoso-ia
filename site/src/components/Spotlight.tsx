"use client";

import { useEffect } from "react";

// One listener for the whole site: any element with the .spot class gets a light that follows
// the cursor or the finger along its border (CSS in globals.css). Also drifts the dot grid on scroll.
export function Spotlight() {
  useEffect(() => {
    let lit: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".spot") ?? null;
      if (lit && lit !== el) lit.removeAttribute("data-lit");
      lit = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
      el.setAttribute("data-lit", "");
    };
    const leave = () => {
      lit?.removeAttribute("data-lit");
      lit = null;
    };
    let frame = 0;
    const scroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--sy", `${-window.scrollY * 0.15}px`);
        frame = 0;
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return null;
}
