import { ContextSection } from "@/components/home/HomeSections";
import { AboutHero, ProjectsSection, ToolsSection } from "@/components/home/AboutSections";
import { HeroBackground } from "@/components/canvas/HeroBackground";

// Personal home: who the owner is, projects, the AI tools the owner built and the latest articles.
// Reskill Trail, the study trail product, lives at /reskill/.
export default function Home() {
  return (
    <>
      <div className="relative isolate">
        <HeroBackground />
        <AboutHero />
      </div>
      <ProjectsSection />
      <ToolsSection />
      <ContextSection />
    </>
  );
}
