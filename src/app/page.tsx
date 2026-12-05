import { PortfolioProvider } from "@/components/context/PortfolioContext";
import SceneWrapper from "@/components/three/SceneWrapper";
import Preloader from "@/components/ui/Preloader";
import CursorGlow from "@/components/ui/CursorGlow";
import CommandPalette from "@/components/ui/CommandPalette";
import SceneHud from "@/components/ui/SceneHud";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import PhilosophySection from "@/components/ui/PhilosophySection";
import ArchitectureVisualizer from "@/components/ui/ArchitectureVisualizer";
import RagSimulator from "@/components/ui/RagSimulator";
import SystemsSection from "@/components/ui/SystemsSection";
import ExperienceSection from "@/components/ui/ExperienceSection";
import SkillsEducationSection from "@/components/ui/SkillsEducationSection";
import ContactSection from "@/components/ui/ContactSection";

export default function Home() {
  return (
    <PortfolioProvider>
      <div className="relative min-h-screen bg-grid-pattern">
        <Preloader />
        <CursorGlow />
        <SceneWrapper />
        <CommandPalette />
        <SceneHud />
        <Navbar />
        <main className="relative z-10 pointer-events-auto">
          <Hero />
          <PhilosophySection />
          <ArchitectureVisualizer />
          <RagSimulator />
          <SystemsSection />
          <ExperienceSection />
          <SkillsEducationSection />
        </main>
        <div className="relative z-10">
          <ContactSection />
        </div>
      </div>
    </PortfolioProvider>
  );
}
