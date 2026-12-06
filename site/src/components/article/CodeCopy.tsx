"use client";

import { useEffect } from "react";

// Adds a "Copy" button to every .code-block rendered from Markdown.
export function CodeCopy() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".prose .code-block");
    const cleanups: (() => void)[] = [];
    blocks.forEach((block) => {
      if (block.querySelector("button.code-copy")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code");
      const onClick = async () => {
        const code = block.querySelector("code")?.textContent ?? "";
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copied";
        } catch {
          btn.textContent = "Copy failed";
        }
        window.setTimeout(() => (btn.textContent = "Copy"), 1800);
      };
      btn.addEventListener("click", onClick);
      block.appendChild(btn);
      cleanups.push(() => btn.remove());
    });
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
