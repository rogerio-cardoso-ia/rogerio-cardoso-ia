// Tiny client for the public RPCs (no SDK: one fetch per call).
// Errors come back as a short code the UI maps to friendly copy; nothing internal reaches the screen.
import { backend } from "@/content/brand";

export type RpcError = "rate_limited" | "invalid" | "offline";

export async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<{ ok: true; data: T } | { ok: false; error: RpcError }> {
  try {
    const res = await fetch(`${backend.url}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: backend.publishableKey },
      body: JSON.stringify(args),
    });
    if (res.ok) return { ok: true, data: (await res.json()) as T };
    const body = await res.json().catch(() => ({}));
    return { ok: false, error: body?.message === "rate_limited" ? "rate_limited" : "invalid" };
  } catch {
    return { ok: false, error: "offline" };
  }
}
