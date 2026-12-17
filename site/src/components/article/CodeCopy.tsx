"use client";

import { useEffect } from "react";

// Adds a "Copiar" button to every .code-block rendered from Markdown.
export function CodeCopy() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".prose .code-block");
    const cleanups: (() => void)[] = [];
    blocks.forEach((block) => {
      if (block.querySelector("button.code-copy")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy";
      btn.textContent = "Copiar";
      btn.setAttribute("aria-label", "Copiar código");
      const onClick = async () => {
        const code = block.querySelector("code")?.textContent ?? "";
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copiado";
        } catch {
          btn.textContent = "Não copiou";
        }
        window.setTimeout(() => (btn.textContent = "Copiar"), 1800);
      };
      btn.addEventListener("click", onClick);
      block.appendChild(btn);
      cleanups.push(() => btn.remove());
    });
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
