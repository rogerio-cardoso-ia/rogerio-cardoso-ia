import { contact } from "@/content/registry";

export function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Rogério Cardoso de Oliveira. Textos sob CC BY-NC 4.0.</span>
      <nav aria-label="Rodapé">
        <a href={contact.github}>GitHub</a>
        <a href={contact.linkedin}>LinkedIn</a>
      </nav>
    </footer>
  );
}
