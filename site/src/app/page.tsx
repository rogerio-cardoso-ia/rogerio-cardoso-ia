import { T } from "@/components/T";
import { HomeStart } from "@/components/trail/HomeStart";
import { startCopy as c } from "@/content/ui-copy";
import { getTrails } from "@/lib/trail";

// The home is the chat: a title, one line and the conversation that routes the reader to their own module.
export default function Home() {
  const trails = getTrails();
  return (
    <main className="mx-auto max-w-[720px] px-4 pb-20 pt-10 sm:px-6 md:pt-16">
      <h1 className="metal text-[clamp(30px,5.4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance">
        <T t={c.title} />
      </h1>
      <p className="mt-3 text-[17px] leading-relaxed text-slate-600 text-pretty"><T t={c.lead} /></p>
      <div className="mt-8">
        <HomeStart trails={trails} />
      </div>
    </main>
  );
}
