import { contact, primaryContact } from "@/content/registry";
import { ContactOptions } from "@/components/ContactOptions";
import { T } from "@/components/T";
import { ui } from "@/content/ui-copy";
import type { L } from "@/lib/i18n";

// Closing call to action: a high-contrast bento card, with the command-palette topics on the home.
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
    <section id="contato" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 py-10 sm:px-6 md:py-16">
      <div className="spot bento bg-gradient-to-b from-[#16161A] to-[#101013] px-5 py-10 text-center sm:px-10 sm:py-14">
        <h2 className="metal mx-auto max-w-[22ch] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.08] tracking-tight"><T t={title} /></h2>
        <p className="mx-auto mt-3 max-w-[52ch] text-slate-600"><T t={text} /></p>
        <div className="mx-auto mt-8 flex max-w-[640px] flex-col gap-4">
          {quickTopics && <ContactOptions />}
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a className="btn btn-primary active:scale-[0.98]" href={primaryContact.href} target="_blank" rel="noopener noreferrer"><T t={primaryContact.label} /></a>
            {showEmail && contact.email && <a className="btn btn-outline active:scale-[0.98]" href={contact.email}><T t={ui.sendEmail} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
