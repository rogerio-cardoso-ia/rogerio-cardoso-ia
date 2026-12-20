import { AboutHero, AudienceSection, ProjectsSection, StatsStrip } from "@/components/home/AboutSections";
import { HeroBackground } from "@/components/canvas/HeroBackground";

// Personal home: who the owner is, a few numbers, projects (AI tools included) and articles split by audience.
// Reskill Trail, the study trail product, lives at /reskill/.
export default function Home() {
  return (
    <>
      <div className="relative isolate">
        <HeroBackground />
        <AboutHero />
      </div>
      <StatsStrip />
      <ProjectsSection />
      <AudienceSection />
    </>
  );
}
