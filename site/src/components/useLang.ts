import type { Lang } from "@/lib/i18n";

/** The site is English only. Kept so components that build attribute strings stay simple. */
export const useLang = (): Lang => "en";
