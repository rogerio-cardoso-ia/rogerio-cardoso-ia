"use client";

import { useState } from "react";
import { ArrowUpRight, HandHeart, MessageCircleQuestion } from "lucide-react";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { homeCopy } from "@/content/ui-copy";
import { pick, type L } from "@/lib/i18n";

// Three direct actions. No backend: refer/ask open LinkedIn and copy a ready message to paste there.
export function HelpActions({ href }: { href: string }) {
  const lang = useLang();
  const [copied, setCopied] = useState(false);

  const go = (msg: L) => {
    window.open(href, "_blank", "noopener,noreferrer");
    navigator.clipboard?.writeText(pick(msg, lang)).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  const btn =
    "inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/10 bg-[#0E0E11] px-4 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:border-mission/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        <button type="button" className={btn} onClick={() => go(homeCopy.helpReferMsg)}>
          <HandHeart className="size-[18px] text-mission" strokeWidth={1.75} aria-hidden="true" />
          <T t={homeCopy.helpRefer} />
        </button>
        <button type="button" className={btn} onClick={() => go(homeCopy.helpAskMsg)}>
          <MessageCircleQuestion className="size-[18px] text-engine" strokeWidth={1.75} aria-hidden="true" />
          <T t={homeCopy.helpAsk} />
        </button>
        <a className={btn} href={href} target="_blank" rel="noopener noreferrer">
          <T t={homeCopy.helpLinkedIn} />
          <ArrowUpRight className="size-4 text-slate-500" aria-hidden="true" />
        </a>
      </div>
      <p role="status" className="mt-2 min-h-5 text-[13px] text-emerald-400">
        {copied && <T t={homeCopy.helpCopied} />}
      </p>
    </div>
  );
}
