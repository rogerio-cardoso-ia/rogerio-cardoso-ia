import type { Metadata } from "next";
import { T } from "@/components/T";
import { TrailView } from "@/components/trail/TrailView";
import { contact } from "@/content/registry";
import { trailCopy as c } from "@/content/trail";
import { getTrails } from "@/lib/trail";

export const metadata: Metadata = {
  title: "Minha trilha",
  description: "Monte sua persona em dois toques e estude passo a passo, na ordem: do problema ao produto rodando. O próximo passo só abre quando você consegue explicar o atual.",
};

export default function Trilha() {
  const trails = getTrails();
  return (
    <main className="mx-auto max-w-[720px] px-4 pb-24 pt-10 sm:px-6 md:pt-16">
      <p className="trail-eyebrow"><T t={c.eyebrow} /></p>
      <h1 className="mt-2 text-[clamp(30px,5vw,44px)] font-extrabold leading-[1.08] tracking-tight text-ink"><T t={c.title} /></h1>
      <p className="mt-4 text-[17px] leading-relaxed text-slate-600"><T t={c.lead} /></p>
      <div className="mt-8">
        <TrailView trails={trails} whatsapp={contact.whatsapp ?? ""} />
      </div>
    </main>
  );
}
