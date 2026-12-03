"use client";

import { cn } from "@/lib/utils";
import { useDualMode } from "@/components/DualModeProvider";
import { useLang } from "@/components/useLang";
import { pick } from "@/lib/i18n";
import { modeCopy } from "@/content/ui-copy";

// [ UI ] | [ >_ IA ]: swaps the human site for the Agent view (terminal) and back.
export function ModeSwitch({ className }: { className?: string }) {
  const { mode, setMode } = useDualMode();
  const lang = useLang();
  const btn = (on: boolean) =>
    cn(
      "min-h-9 rounded-[9px] px-3 font-mono text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      on ? "bg-surface-2 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_0_1px_rgba(255,255,255,0.08)]" : "text-slate-500 hover:text-ink",
    );
  return (
    <div role="group" aria-label={pick(modeCopy.aria, lang)} className={cn("flex rounded-xl border border-white/10 bg-[#0E0E11] p-[3px]", className)}>
      <button type="button" aria-pressed={mode === "human"} onClick={() => setMode("human")} className={btn(mode === "human")}>
        {pick(modeCopy.human, lang)}
      </button>
      <button type="button" aria-pressed={mode === "agent"} onClick={() => setMode("agent")} className={cn(btn(mode === "agent"), mode === "agent" && "text-mission")}>
        {pick(modeCopy.agent, lang)}
      </button>
    </div>
  );
}
