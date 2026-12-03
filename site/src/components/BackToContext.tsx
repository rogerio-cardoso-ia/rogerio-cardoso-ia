"use client";

import Link from "next/link";
import { contextLabel, contextPath, useReaderContext } from "@/lib/reader-context";

// Article "back" link: returns to the reader's context page when there is one, else to the article list.
export function BackToContext() {
  const ctx = useReaderContext();
  return ctx ? (
    <Link className="back" href={contextPath(ctx)}>Voltar para {contextLabel[ctx]}</Link>
  ) : (
    <Link className="back" href="/artigos/">Todos os artigos</Link>
  );
}
