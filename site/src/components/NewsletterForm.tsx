"use client";

import { useState } from "react";
import { rpc } from "@/lib/backend";
import { newsletterCopy as c } from "@/content/home";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

// Email signup. Goes through the subscribe_newsletter RPC (site/supabase/migrations), rate limited per IP.
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "invalid" | "tooMany" | "failed">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL.test(value)) return setState("invalid");
    setState("sending");
    const res = await rpc<boolean>("subscribe_newsletter", { p_email: value });
    if (res.ok) {
      setEmail("");
      return setState("done");
    }
    setState(res.error === "rate_limited" ? "tooMany" : res.error === "invalid" ? "invalid" : "failed");
  };

  const message = state === "done" ? c.done : state === "invalid" ? c.invalid : state === "tooMany" ? c.tooMany : state === "failed" ? c.failed : null;

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <p id="newsletter-title" className="newsletter-title">{c.title}</p>
      <p className="newsletter-text">{c.text}</p>
      <form onSubmit={onSubmit} className="newsletter-form" noValidate>
        <label htmlFor="newsletter-email" className="sr-only">{c.label}</label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder={c.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={state === "invalid"}
          aria-describedby="newsletter-privacy"
        />
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
          {state === "sending" ? c.sending : c.send}
        </button>
      </form>
      <p role="status" className={state === "done" ? "newsletter-ok" : "newsletter-err"}>{message}</p>
      <p id="newsletter-privacy" className="caption">{c.privacy}</p>
    </section>
  );
}
