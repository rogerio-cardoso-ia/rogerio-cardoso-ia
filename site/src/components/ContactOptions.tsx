"use client";

import { useState } from "react";
import { Brain, Briefcase, Check, ChevronRight, Copy, Handshake, Search } from "lucide-react";
import { contact } from "@/content/registry";
import { contactTopics, ui } from "@/content/ui-copy";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const looks = [
  { Icon: Handshake, cls: "bg-emerald-500/15 text-emerald-400" },
  { Icon: Brain, cls: "bg-engine/15 text-engine" },
  { Icon: Briefcase, cls: "bg-business/15 text-business" },
];

// Command-palette style quick topics. No backend: with WhatsApp the message goes in the link,
// otherwise a tap copies it so the reader pastes it on LinkedIn.
export function ContactOptions() {
  const lang = useLang();
  const [copied, setCopied] = useState<number | null>(null);

  const copy = async (i: number) => {
    try {
      await navigator.clipboard.writeText(pick(contactTopics[i].message, lang));
      setCopied(i);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0E] text-left">
      <p className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3.5 font-mono text-[13px] text-slate-500">
        <Search className="size-4" strokeWidth={1.75} aria-hidden="true" />
        <T t={ui.contactPick} />
      </p>
      <ul>
        {contactTopics.map((t, i) => {
          const { Icon, cls } = looks[i % looks.length];
          const done = copied === i;
          const row =
            "flex min-h-[60px] w-full items-center gap-3.5 border-b border-white/10 px-4 py-3 text-left transition-colors hover:bg-white/[0.04] focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent";
          const inner = (
            <>
              <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center rounded-[10px]", cls)}>
                <Icon className="size-[18px]" strokeWidth={1.75} />
              </span>
              <span className="flex-1">
                <span className="block text-[15px] font-semibold text-ink"><T t={t.label} /></span>
                <span className="block text-[12.5px] text-slate-500"><T t={t.hint} /></span>
              </span>
              {contact.whatsapp ? (
                <ChevronRight className="size-4 text-slate-500" aria-hidden="true" />
              ) : done ? (
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="size-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
              )}
            </>
          );
          return (
            <li key={t.label.pt} className="last:[&>*]:border-b-0">
              {contact.whatsapp ? (
                <a className={row} href={`${contact.whatsapp}?text=${encodeURIComponent(pick(t.message, lang))}`} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <button type="button" className={row} onClick={() => copy(i)} aria-pressed={done}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" className={cn("px-4 text-[13px] text-emerald-400", copied !== null && "border-t border-white/10 py-3")}>
        {copied !== null && <T t={ui.copied} />}
      </p>
    </div>
  );
}
