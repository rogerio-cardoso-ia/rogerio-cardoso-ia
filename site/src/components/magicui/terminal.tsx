// Terminal window frame (Magic UI style), used in the Agent view.
import { cn } from "@/lib/utils";

export function Terminal({ title, className, children }: { title?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-[13px] text-zinc-300", className)}>
      <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
        <span aria-hidden="true" className="size-3 rounded-full bg-red-400/80" />
        <span aria-hidden="true" className="size-3 rounded-full bg-amber-400/80" />
        <span aria-hidden="true" className="size-3 rounded-full bg-emerald-400/80" />
        {title && <span className="ml-2 text-xs text-zinc-500">{title}</span>}
      </div>
      <div className="p-4 leading-relaxed">{children}</div>
    </div>
  );
}

export function TerminalLine({ prompt = "$", children }: { prompt?: string; children: React.ReactNode }) {
  return (
    <p className="break-all">
      <span className="select-none text-terminal-accent">{prompt} </span>
      {children}
    </p>
  );
}
