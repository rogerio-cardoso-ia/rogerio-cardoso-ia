import type { Metadata } from "next";
import { T } from "@/components/T";
import { TrailView } from "@/components/trail/TrailView";
import { trailCopy as c } from "@/content/trail";
import { getTrails } from "@/lib/trail";

export const metadata: Metadata = {
  title: "My trail",
  description: "Your own module, one step at a time and in order: the core first, the advanced only after it.",
};

export default function Trilha() {
  const trails = getTrails();
  return (
    <main className="mx-auto max-w-[720px] px-4 pb-24 pt-10 sm:px-6 md:pt-16">
      <p className="trail-eyebrow"><T t={c.eyebrow} /></p>
      <h1 className="mt-2 text-[clamp(28px,4.6vw,40px)] font-extrabold leading-[1.08] tracking-tight text-ink"><T t={c.title} /></h1>
      <p className="mt-3 text-[16px] leading-relaxed text-slate-600"><T t={c.lead} /></p>
      <div className="mt-8">
        <TrailView trails={trails} />
      </div>
    </main>
  );
}
