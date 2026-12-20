import { AboutHero, AudienceSection, JourneySection, ProjectsSection, StatsStrip, ToolsSection } from "@/components/home/AboutSections";
import { HeroBackground } from "@/components/canvas/HeroBackground";

// Personal home: who the owner serves, numbers, career journey, projects, AI tools and articles split by audience.
// Reskill Trail, the study trail product, lives at /reskill/.
export default function Home() {
  return (
    <>
      <div className="relative isolate">
        <HeroBackground />
        <AboutHero />
      </div>
      <StatsStrip />
      <JourneySection />
      <ProjectsSection />
      <ToolsSection />
      <AudienceSection />
    </>
  );
}
