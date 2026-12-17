import type { L } from "@/lib/i18n";

// Renders the Portuguese copy (the site language). `en` is accepted for older call sites and ignored.
export function T({ t, pt, en }: { t?: L; pt?: string; en?: string }) {
  return <>{t ? t.pt : pt ?? en ?? ""}</>;
}
