import { contact, primaryContact } from "@/content/registry";
import { ContactOptions } from "@/components/ContactOptions";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import type { L } from "@/lib/i18n";

export function ContactBand({
  title,
  text,
  showEmail = true,
  quickTopics = false,
}: {
  title: L;
  text: L;
  showEmail?: boolean;
  quickTopics?: boolean;
}) {
  return (
    <section id="contato" className="band">
      <div className="wrap band-inner">
        <div className="band-text">
          <h2><T t={title} /></h2>
          <p><T t={text} /></p>
        </div>
        <div className="band-actions">
          {quickTopics && <ContactOptions />}
          <a className="btn btn-light" href={primaryContact.href}><T t={primaryContact.label} /></a>
          {showEmail && contact.email && <a className="btn btn-ghost-light" href={contact.email}><T t={ui.sendEmail} /></a>}
        </div>
      </div>
    </section>
  );
}
