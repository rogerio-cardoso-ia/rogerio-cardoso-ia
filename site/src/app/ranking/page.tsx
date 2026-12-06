import type { Metadata } from "next";
import { T } from "@/components/T";
import { RankingBoard } from "@/components/ranking/RankingBoard";
import { rankingCopy as c } from "@/content/ui-copy";

export const metadata: Metadata = {
  title: "Ranking",
  description: "Anonymous ranking by role: nicknames only, scored by how much of the role's trail each one finished.",
};

export default function Ranking() {
  return (
    <main className="mx-auto max-w-[720px] px-4 pb-24 pt-10 sm:px-6 md:pt-16">
      <h1 className="text-[clamp(28px,4.6vw,40px)] font-extrabold leading-[1.08] tracking-tight text-ink"><T t={c.title} /></h1>
      <p className="mt-3 text-[16px] leading-relaxed text-slate-600"><T t={c.lead} /></p>
      <div className="mt-8">
        <RankingBoard />
      </div>
    </main>
  );
}
