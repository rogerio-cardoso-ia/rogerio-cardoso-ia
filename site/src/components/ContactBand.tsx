import { contact, primaryContact } from "@/content/registry";

export function ContactBand({
  title,
  text,
  showEmail = true,
}: {
  title: string;
  text: string;
  showEmail?: boolean;
}) {
  return (
    <section id="contato" className="band">
      <div className="wrap band-inner">
        <div className="band-text">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="band-actions">
          <a className="btn btn-light" href={primaryContact.href}>{primaryContact.label}</a>
          {showEmail && contact.email && <a className="btn btn-ghost-light" href={contact.email}>Enviar e-mail</a>}
        </div>
      </div>
    </section>
  );
}
