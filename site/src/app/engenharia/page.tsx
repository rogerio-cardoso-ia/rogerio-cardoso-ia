import type { Metadata } from "next";
import { ContextHub } from "@/components/ContextHub";
import { contexts } from "@/content/registry";

export const metadata: Metadata = { title: contexts.engenharia.label, description: contexts.engenharia.text };

export default function Engenharia() {
  return <ContextHub audience="engenharia" />;
}
