import type { Metadata } from "next";
import { T } from "@/components/T";
import { ContributeForm } from "@/components/ranking/ContributeForm";
import { contributeCopy as c } from "@/content/ui-copy";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Ideas, suggestions, volunteering or a message to the people who keep this site.",
};

export default function Contribute() {
  return (
    <main className="mx-auto max-w-[720px] px-4 pb-24 pt-10 sm:px-6 md:pt-16">
      <h1 className="text-[clamp(28px,4.6vw,40px)] font-extrabold leading-[1.08] tracking-tight text-ink"><T t={c.title} /></h1>
      <p className="mt-3 text-[16px] leading-relaxed text-slate-600"><T t={c.lead} /></p>
      <div className="mt-8">
        <ContributeForm />
      </div>
    </main>
  );
}
