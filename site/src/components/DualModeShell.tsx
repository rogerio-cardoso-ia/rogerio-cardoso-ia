"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import type { AgentContext } from "@/lib/agent-context";
import { useDualMode } from "@/components/DualModeProvider";
import { AgentHomeView } from "@/components/agent/AgentHomeView";

// Swaps the human page (server-rendered children) for the Agent projection.
export function DualModeShell({ context, children }: { context: AgentContext; children: React.ReactNode }) {
  const { mode } = useDualMode();
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        {mode === "agent" ? (
          <motion.main key="agent" id="conteudo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <AgentHomeView context={context} />
          </motion.main>
        ) : (
          <motion.div key="human" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
