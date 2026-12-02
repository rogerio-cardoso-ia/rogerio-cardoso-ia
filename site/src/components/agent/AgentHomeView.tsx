"use client";

import { useState } from "react";
import { Braces, Check, Copy, ExternalLink, TerminalSquare } from "lucide-react";
import type { AgentContext } from "@/lib/agent-context";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, TerminalLine } from "@/components/magicui/terminal";

type TabId = "llms" | "schema" | "card";

const tabs: { id: TabId; label: string; key: keyof AgentContext }[] = [
  { id: "llms", label: "llms.txt", key: "llmsTxt" },
  { id: "schema", label: "schema.json", key: "schemaJson" },
  { id: "card", label: "agent-card.json", key: "agentCardJson" },
];

type CopyState = { target: "md" | "json"; status: "done" | "error" } | null;

export function AgentHomeView({ context }: { context: AgentContext }) {
  const [active, setActive] = useState<TabId>("llms");
  const [copy, setCopy] = useState<CopyState>(null);
  const jsonForCopy = active === "card" ? context.agentCardJson : context.schemaJson;

  async function copyText(text: string, target: "md" | "json") {
    try {
      await navigator.clipboard.writeText(text);
      setCopy({ target, status: "done" });
    } catch {
      setCopy({ target, status: "error" });
    }
    window.setTimeout(() => setCopy(null), 2200);
  }

  const label = (target: "md" | "json", idle: string) =>
    copy?.target === target ? (copy.status === "done" ? "Copiado" : "Não foi possível copiar") : idle;

  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-24 pt-[112px] font-mono text-zinc-200 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-sm text-terminal-accent">
            <TerminalSquare className="size-4" aria-hidden="true" /> modo agente ativo
          </p>
          <h1 className="font-mono text-[clamp(24px,3.6vw,38px)] font-bold leading-tight tracking-tight text-zinc-50">
            Contexto estruturado para LLMs, crawlers e RAG
          </h1>
          <p className="max-w-[70ch] text-sm leading-relaxed text-zinc-400">
            O mesmo conteúdo do site, gerado da mesma fonte de dados e validado com Zod. Use os endpoints públicos ou copie
            direto daqui.
          </p>
        </div>
        <Terminal title="endpoints">
          <TerminalLine>curl /llms.txt</TerminalLine>
          <TerminalLine>curl /llms-full.txt</TerminalLine>
          <TerminalLine>curl /.well-known/agent.json</TerminalLine>
        </Terminal>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button variant="terminal" size="sm" onClick={() => copyText(context.llmsTxt, "md")}>
          {copy?.target === "md" && copy.status === "done" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {label("md", "Copiar contexto (Markdown)")}
        </Button>
        <Button variant="terminal-outline" size="sm" onClick={() => copyText(jsonForCopy, "json")}>
          {copy?.target === "json" && copy.status === "done" ? <Check aria-hidden="true" /> : <Braces aria-hidden="true" />}
          {label("json", active === "card" ? "Copiar JSON (agent card)" : "Copiar JSON (schema)")}
        </Button>
        <Button variant="terminal-outline" size="sm" asChild>
          <a href="/llms.txt" target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden="true" /> Abrir /llms.txt raw
          </a>
        </Button>
        <span role="status" aria-live="polite" className="sr-only">
          {copy?.status === "done" ? "Copiado para a área de transferência" : copy?.status === "error" ? "Não foi possível copiar" : ""}
        </span>
      </div>

      <Tabs value={active} onValueChange={(v) => setActive(v as TabId)} className="mt-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <TabsList aria-label="Formato" className="border-b border-zinc-800 bg-zinc-900/60">
          {tabs.map((t) => (
            <TabsTrigger
              key={t.id}
              value={t.id}
              className="border-b-2 border-transparent text-zinc-500 hover:text-zinc-200 focus-visible:outline-terminal-accent data-[state=active]:border-terminal-accent data-[state=active]:text-zinc-50"
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((t) => (
          <TabsContent key={t.id} value={t.id} className="max-h-[65vh] overflow-auto p-4 focus-visible:outline-terminal-accent sm:p-6">
            <pre className="whitespace-pre-wrap break-words text-[13px] leading-relaxed text-zinc-300">{context[t.key]}</pre>
          </TabsContent>
        ))}
      </Tabs>

      <p className="mt-6 text-xs text-zinc-500">
        Atalho: <kbd className="rounded border border-zinc-700 px-1.5">M</kbd> ou{" "}
        <kbd className="rounded border border-zinc-700 px-1.5">Ctrl/Cmd + K</kbd> para voltar ao modo humano. Link direto:{" "}
        <code className="text-zinc-400">?mode=agent</code>
      </p>
    </div>
  );
}
