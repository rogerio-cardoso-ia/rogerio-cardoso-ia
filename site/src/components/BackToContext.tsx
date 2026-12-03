"use client";

import Link from "next/link";
import { contextLabelL, contextPath, useReaderContext } from "@/lib/reader-context";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";

// Article "back" link: returns to the reader's context page when there is one, else to the article list.
export function BackToContext() {
  const ctx = useReaderContext();
  return ctx ? (
    <Link className="back" href={contextPath(ctx)}><T t={ui.backTo} /> <T t={contextLabelL[ctx]} /></Link>
  ) : (
    <Link className="back" href="/artigos/"><T t={ui.allArticles} /></Link>
  );
}
