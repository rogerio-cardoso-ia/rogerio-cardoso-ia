import Link from "next/link";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import { brand } from "@/content/brand";

export function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} {brand.name}. <T t={ui.footerLine} /> <T t={ui.footerLicense} /></span>
      <nav aria-label="Footer" className="items-center">
        <Link href="/contribute/"><T t={ui.footerIdeas} /></Link>
        <Link href="/artigos/"><T t={ui.allArticles} /></Link>
        <a href="/feed.xml">RSS</a>
      </nav>
    </footer>
  );
}
