"use client";

import { useRef, useState } from "react";
import { Bot, Braces, LayoutPanelTop, ShieldCheck, TextCursorInput } from "lucide-react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { cn } from "@/lib/utils";

// Deterministic AI pipeline: Input -> Guardrail -> Router -> Structured Output -> UI.
const steps = [
  { id: "input", label: "Input", Icon: TextCursorInput, text: "A pessoa escreve do jeito dela: com erro de digitação, abreviação e contexto implícito." },
  { id: "guard", label: "Guardrail", Icon: ShieldCheck, text: "Filtra o que não pode entrar: dado pessoal, pedido fora do escopo, tentativa de manipular o modelo." },
  { id: "router", label: "Router", Icon: Bot, text: "Decide qual caminho seguir e quais ferramentas chamar. O modelo entende; regras decidem o que importa." },
  { id: "output", label: "Structured Output", Icon: Braces, text: "A resposta precisa caber num schema estrito. Se não cabe, volta. Regra de negócio é determinística." },
  { id: "ui", label: "UI", Icon: LayoutPanelTop, text: "Só chega à tela o que passou por todas as etapas, com rastro do que foi feito." },
];

export function ArchitectureFlow() {
  const [active, setActive] = useState(2);
  const containerRef = useRef<HTMLOListElement>(null);
  const r0 = useRef<HTMLButtonElement>(null);
  const r1 = useRef<HTMLButtonElement>(null);
  const r2 = useRef<HTMLButtonElement>(null);
  const r3 = useRef<HTMLButtonElement>(null);
  const r4 = useRef<HTMLButtonElement>(null);
  const refs = [r0, r1, r2, r3, r4];
  const current = steps[active];

  return (
    <div className="flex h-full flex-col gap-5">
      <ol
        ref={containerRef}
        aria-label="Fluxo determinístico de um sistema de IA"
        className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-3"
      >
        {steps.map((s, i) => (
          <li key={s.id} className="relative z-10">
            <button
              ref={refs[i]}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors md:w-auto md:flex-col md:gap-1.5 md:px-3 md:py-3",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                active === i ? "border-ink bg-ink text-paper" : "border-slate-200 bg-surface text-ink hover:border-ink",
              )}
            >
              <s.Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[12px] md:text-center">{s.label}</span>
            </button>
          </li>
        ))}
        {refs.slice(0, -1).map((from, i) => (
          <BeamPair key={i} containerRef={containerRef} fromRef={from} toRef={refs[i + 1]} delay={i * 0.35} />
        ))}
      </ol>
      <div aria-live="polite" className="rounded-xl bg-slate-50 p-4 text-[15px] leading-relaxed text-slate-700">
        <span className="font-bold text-ink">{current.label}: </span>
        {current.text}
      </div>
    </div>
  );
}

// Horizontal beam on wide screens, vertical on phones.
function BeamPair(props: {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  delay: number;
}) {
  return (
    <>
      <span className="contents max-md:hidden">
        <AnimatedBeam {...props} />
      </span>
      <span className="contents md:hidden">
        <AnimatedBeam {...props} vertical />
      </span>
    </>
  );
}
