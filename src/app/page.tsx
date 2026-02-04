import { WaferBackground } from "@/components/wafer-background";
import { HeroSection } from "@/components/hero-section";
import { ImpactTimeline } from "@/components/impact-timeline";
import { SkillsCloud } from "@/components/skills-cloud";
import { ProjectDeepDive } from "@/components/project-deep-dive";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-cyan-500/30">
      <WaferBackground />

      <div className="relative z-10">
        <HeroSection />
        <ImpactTimeline />
        <SkillsCloud />
        <ProjectDeepDive />
        <Footer />
      </div>
    </main>
  );
}
