import { Bot } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";

export function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Rogério Cardoso de Oliveira. <T t={ui.footerLicense} /></span>
      <nav aria-label="Rodapé" className="items-center">
        <SocialLinks className="-my-2" />
        <a href="/feed.xml">RSS</a>
        {/* Full page load on purpose: the mode is read from the URL when the page loads. */}
        <a href="/?mode=agent" className="inline-flex items-center gap-1.5">
          <Bot className="size-4" strokeWidth={1.75} aria-hidden="true" />
          <T t={ui.agentVersion} />
        </a>
        <a href="/llms.txt" className="font-mono" title="llms.txt">llms.txt</a>
      </nav>
      <p className="w-full text-xs"><span className="font-mono">llms.txt</span>: <T t={ui.agentHint} />.</p>
    </footer>
  );
}
