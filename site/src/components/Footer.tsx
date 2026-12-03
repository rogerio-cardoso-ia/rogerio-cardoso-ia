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
        <a href="/?mode=agent"><T t={ui.agentVersion} /></a>
      </nav>
    </footer>
  );
}
