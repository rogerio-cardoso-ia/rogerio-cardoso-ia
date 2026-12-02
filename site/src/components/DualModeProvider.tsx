"use client";

// Global Human/Agent mode. Opened with ?mode=agent (footer link "Versão para IAs"); closed with "Voltar ao site".
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Mode = "human" | "agent";
type Ctx = { mode: Mode; setMode: (m: Mode) => void; toggle: () => void };

const DualModeContext = createContext<Ctx | null>(null);


export function DualModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("human");

  // Read ?mode=agent once on load (static export: read from window, not from the server).
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "agent") setModeState("agent");
  }, []);

  // Keep <html data-mode> and the URL in sync, so the agent view can be linked directly.
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    const url = new URL(window.location.href);
    if (mode === "agent") url.searchParams.set("mode", "agent");
    else url.searchParams.delete("mode");
    window.history.replaceState(window.history.state, "", url);
  }, [mode]);

  const setMode = useCallback((m: Mode) => setModeState(m), []);
  const toggle = useCallback(() => setModeState((m) => (m === "human" ? "agent" : "human")), []);


  const value = useMemo(() => ({ mode, setMode, toggle }), [mode, setMode, toggle]);
  return <DualModeContext.Provider value={value}>{children}</DualModeContext.Provider>;
}

export function useDualMode(): Ctx {
  const ctx = useContext(DualModeContext);
  if (!ctx) throw new Error("useDualMode must be used inside DualModeProvider");
  return ctx;
}
