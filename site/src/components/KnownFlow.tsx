"use client";

import { useState } from "react";
import { Check, Copy, Send, ThumbsUp } from "lucide-react";
import { T } from "@/components/T";
import { useLang } from "@/components/useLang";
import { pick } from "@/lib/i18n";
import { useKnownFlows } from "@/lib/known-flows";
import { knownFlowCopy as c } from "@/content/ui-copy";
import { useTrailLocked } from "@/components/trail/TrailGate";
import type { Trails } from "@/lib/trail";

/** Thumbs up at the end of an ecosystem article: the reader states they can explain this flow. */
// On a step that is still locked in the reader's trail, the thumbs up is hidden: the trail only moves in order.
export function KnownFlowButton({ slug, trails }: { slug: string; trails?: Trails }) {
  const { known, toggle } = useKnownFlows();
  const locked = useTrailLocked(trails, slug);
  const on = known.includes(slug);
  if (locked) return null;
  return (
    <div className={`known-flow${on ? " is-on" : ""}`}>
      <p className="known-flow-q"><T t={on ? c.done : c.question} /></p>
      <button type="button" className="known-flow-btn" aria-pressed={on} onClick={() => toggle(slug)}>
        <ThumbsUp className="size-5" strokeWidth={2} aria-hidden="true" />
        <T t={on ? c.undo : c.button} />
      </button>
    </div>
  );
}

/** Small check next to a topic on /ecossistema when the reader already gave it a thumbs up. */
export function KnownMark({ slug }: { slug: string }) {
  const { known } = useKnownFlows();
  const lang = useLang();
  if (!known.includes(slug)) return null;
  return (
    <span className="known-mark" role="img" aria-label={pick(c.markLabel, lang)}>
      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
    </span>
  );
}

/** Progress over every published flow of the ecosystem, plus a WhatsApp message to the author with the result. */
export function FlowProgress({ flows, whatsapp }: { flows: { slug: string; title: string }[]; whatsapp: string }) {
  const { known } = useKnownFlows();
  const lang = useLang();
  const [copied, setCopied] = useState(false);
  const done = flows.filter((f) => known.includes(f.slug));
  const missing = flows.filter((f) => !known.includes(f.slug));
  const pct = flows.length ? Math.round((done.length / flows.length) * 100) : 0;
  const message = [
    `${pick(c.msgIntro, lang)} ${done.length}/${flows.length}.`,
    done.length ? `${pick(c.msgKnown, lang)}\n${done.map((f) => `👍 ${f.title}`).join("\n")}` : "",
    missing.length ? `${pick(c.msgMissing, lang)}\n${missing.map((f) => `• ${f.title}`).join("\n")}` : "",
  ].filter(Boolean).join("\n\n");

  return (
    <div className="flow-progress">
      <div className="flow-progress-head">
        <p className="flow-progress-title"><T t={c.progressTitle} /></p>
        <p className="flow-progress-count"><b>{done.length}</b> / {flows.length} <T t={c.flows} /></p>
      </div>
      <div className="flow-progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={flows.length} aria-valuenow={done.length} aria-label={pick(c.progressTitle, lang)}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="flow-progress-text"><T t={done.length === flows.length ? c.allDone : c.howTo} /></p>
      {whatsapp ? (
        <a className="btn btn-outline flow-progress-send" href={`${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
          <Send className="size-4" strokeWidth={2} aria-hidden="true" />
          <T t={c.send} />
        </a>
      ) : (
        <button
          type="button"
          className="btn btn-outline flow-progress-send"
          onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => setCopied(false))}
        >
          <Copy className="size-4" strokeWidth={2} aria-hidden="true" />
          <T t={copied ? c.copied : c.copy} />
        </button>
      )}
    </div>
  );
}
