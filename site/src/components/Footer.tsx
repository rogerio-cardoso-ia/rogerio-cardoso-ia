import { SocialLinks } from "@/components/SocialLinks";

export function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Rogério Cardoso de Oliveira. Textos sob CC BY-NC 4.0.</span>
      <nav aria-label="Rodapé" className="items-center">
        <SocialLinks className="-my-2" />
        <a href="/feed.xml">RSS</a>
        {/* Full page load on purpose: the mode is read from the URL when the page loads. */}
        <a href="/?mode=agent">Versão para IAs</a>
      </nav>
    </footer>
  );
}
