"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Mudar para tema escuro" : "Mudar para tema claro"}
      className="grid size-11 place-items-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-accent"
    >
      {light ? <Moon className="size-5" strokeWidth={1.75} /> : <Sun className="size-5" strokeWidth={1.75} />}
    </button>
  );
}
