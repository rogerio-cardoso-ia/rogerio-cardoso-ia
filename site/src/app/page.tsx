import { T } from "@/components/T";
import { HomeStart } from "@/components/trail/HomeStart";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ContextSection, LabSection, RoadmapSection, SkillsSection } from "@/components/home/HomeSections";
import { startCopy as c } from "@/content/ui-copy";
import { getTrails } from "@/lib/trail";
import { HeroBackground } from "@/components/canvas/HeroBackground";

// The home opens with the chat that routes the reader to their own module. Below it: newsletter,
// agent skills, articles with a "copy context" button, the lab and the roadmap.
export default function Home() {
  const trails = getTrails();
  return (
    <>
      <div className="relative isolate">
      <HeroBackground />
      <main id="top" className="relative mx-auto max-w-[720px] px-4 pb-12 pt-10 sm:px-6 md:pt-16">
        <h1 className="metal text-[clamp(30px,5.4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance">
          <T t={c.title} />
        </h1>
        <p className="mt-3 text-[17px] leading-relaxed text-slate-600 text-pretty"><T t={c.lead} /></p>
        <div className="mt-8">
          <HomeStart trails={trails} />
        </div>
        <div className="mt-10">
          <NewsletterForm />
        </div>
      </main>
      </div>
      <SkillsSection />
      <ContextSection />
      <LabSection />
      <RoadmapSection />
    </>
  );
}
