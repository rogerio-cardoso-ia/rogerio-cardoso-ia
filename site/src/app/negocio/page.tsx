import type { Metadata } from "next";
import { ContextHub } from "@/components/ContextHub";
import { contexts } from "@/content/registry";

export const metadata: Metadata = { title: contexts.negocio.label, description: contexts.negocio.text };

export default function Negocio() {
  return <ContextHub audience="negocio" />;
}
