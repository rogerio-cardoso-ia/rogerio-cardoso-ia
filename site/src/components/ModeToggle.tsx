"use client";

import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Mode, useDualMode } from "@/components/DualModeProvider";

const options: { value: Mode; label: string; Icon: typeof User }[] = [
  { value: "human", label: "Humano", Icon: User },
  { value: "agent", label: "Agente", Icon: Bot },
];

export function ModeToggle() {
  const { mode, setMode } = useDualMode();
  const agent = mode === "agent";
  return (
    <div
      role="radiogroup"
      aria-label="Modo de leitura (atalho: Ctrl ou Cmd + K)"
      className={cn(
        "relative flex items-center gap-1 rounded-full border p-1",
        agent ? "border-zinc-700 bg-zinc-900" : "border-slate-200 bg-white",
      )}
    >
      {options.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(value)}
            className={cn(
              "relative z-0 flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              active ? (agent ? "text-terminal" : "text-white") : agent ? "text-zinc-400 hover:text-zinc-100" : "text-slate-600 hover:text-navy",
            )}
          >
            {active && (
              <motion.span
                layoutId="mode-pill"
                className={cn("absolute inset-0 -z-10 rounded-full", agent ? "bg-terminal-accent" : "bg-navy")}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Icon aria-hidden="true" className="size-4" />
            <span className={value === "agent" ? "font-mono" : undefined}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
