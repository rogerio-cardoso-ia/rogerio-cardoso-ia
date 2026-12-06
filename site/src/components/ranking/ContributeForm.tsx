"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { T } from "@/components/T";
import { contributeCopy as c } from "@/content/ui-copy";
import { rpc } from "@/lib/backend";

type Kind = "idea" | "volunteer" | "contact";
const kinds: { id: Kind; label: typeof c.kindIdea }[] = [
  { id: "idea", label: c.kindIdea },
  { id: "volunteer", label: c.kindVolunteer },
  { id: "contact", label: c.kindContact },
];

// Suggestion box: one RPC, no account. The contact field is optional so the sender can stay anonymous.
export function ContributeForm() {
  const [kind, setKind] = useState<Kind>("idea");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "limit" | "error">("idle");
  const valid = message.trim().length >= 10 && message.length <= 1000 && contact.length <= 120;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || state === "sending") return;
    setState("sending");
    const r = await rpc<boolean>("send_suggestion", { p_kind: kind, p_message: message.trim(), p_contact: contact.trim() || null });
    if (r.ok) { setState("sent"); setMessage(""); setContact(""); }
    else setState(r.error === "rate_limited" ? "limit" : "error");
  };

  return (
    <form className="form trail-card" onSubmit={send}>
      <fieldset className="trail-fieldset">
        <legend><T t={c.kind} /></legend>
        <div className="chat-options">
          {kinds.map((k) => (
            <button key={k.id} type="button" className="trail-option" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
              <b><T t={k.label} /></b>
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        <T t={c.message} />
        <textarea className="field" value={message} maxLength={1000} required onChange={(e) => setMessage(e.target.value)} aria-describedby="msg-hint" />
        <span id="msg-hint" className="trail-small font-normal"><T t={c.messageHint} /> {message.length}/1000</span>
      </label>
      <label>
        <T t={c.contact} />
        <input className="field" value={contact} maxLength={120} autoComplete="email" onChange={(e) => setContact(e.target.value)} aria-describedby="contact-hint" />
        <span id="contact-hint" className="trail-small font-normal"><T t={c.contactHint} /></span>
      </label>
      <button type="submit" className="btn btn-primary self-start" disabled={!valid || state === "sending"}>
        <Send className="size-4" strokeWidth={2} aria-hidden="true" />
        <T t={state === "sending" ? c.sending : c.send} />
      </button>
      <p className={`form-status ${state === "sent" ? "is-ok" : state === "limit" || state === "error" ? "is-err" : ""}`} aria-live="polite">
        {state === "sent" && <T t={c.sent} />}
        {state === "limit" && <T t={c.tooMany} />}
        {state === "error" && <T t={c.failed} />}
      </p>
      <p className="trail-small"><T t={c.privacy} /></p>
    </form>
  );
}
