"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { contact } from "@/content/registry";
import { contactTopics, ui } from "@/content/ui-copy";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { pick } from "@/lib/i18n";

// Quick topics before the main button. No backend: with WhatsApp the topic goes in the link,
// otherwise a tap copies the message so the reader pastes it on LinkedIn.
export function ContactOptions() {
  const lang = useLang();
  const [copied, setCopied] = useState<number | null>(null);

  const copy = async (i: number) => {
    try {
      await navigator.clipboard.writeText(pick(contactTopics[i], lang));
      setCopied(i);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold text-[#c9d3ec]"><T t={ui.contactPick} /></p>
      <ul className="flex flex-col gap-2">
        {contactTopics.map((t, i) => {
          const done = copied === i;
          const Icon = done ? Check : Copy;
          const cls =
            "flex min-h-12 w-full items-center gap-3 rounded-xl border border-white/25 px-4 py-3 text-left text-[15px] font-semibold text-white transition-[background,transform] hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
          return (
            <li key={t.pt}>
              {contact.whatsapp ? (
                <a className={cls} href={`${contact.whatsapp}?text=${encodeURIComponent(pick(t, lang))}`} target="_blank" rel="noopener noreferrer">
                  <T t={t} />
                </a>
              ) : (
                <button type="button" className={cls} onClick={() => copy(i)} aria-pressed={done}>
                  <Icon className="size-4 shrink-0 opacity-80" strokeWidth={1.75} aria-hidden="true" />
                  <span><T t={t} /></span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" className="min-h-5 text-sm text-[#ffd84d]">{copied !== null && <T t={ui.copied} />}</p>
    </div>
  );
}
