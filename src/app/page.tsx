import SceneWrapper from "@/components/three/SceneWrapper";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import PhilosophySection from "@/components/ui/PhilosophySection";
import ArchitectureVisualizer from "@/components/ui/ArchitectureVisualizer";
import SystemsSection from "@/components/ui/SystemsSection";
import ExperienceSection from "@/components/ui/ExperienceSection";
import SkillsEducationSection from "@/components/ui/SkillsEducationSection";
import ContactSection from "@/components/ui/ContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-grid-pattern">
      <SceneWrapper />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <PhilosophySection />
        <ArchitectureVisualizer />
        <SystemsSection />
        <ExperienceSection />
        <SkillsEducationSection />
      </main>
      <ContactSection />
    </div>
  );
}
