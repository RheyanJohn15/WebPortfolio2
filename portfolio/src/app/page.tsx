import ScrollWorld from "@/Components/scroll-world";
import Hero from "@/Components/hero";
import RoleStrip from "@/Components/role-strip";
import SelectedWork from "@/Components/selected-work";
import Experience from "@/Components/experience";
import SkillsFromWork from "@/Components/skills-from-work";
import ExpertiseSnapshot from "@/Components/expertise-snapshot";
import HowIWork from "@/Components/how-i-work";
import { PrincipleBand } from "@/Components/principle-band";
import AboutContact from "@/Components/about-contact";
import Footer from "@/Components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent text-foreground selection:bg-primary/30">
      <ScrollWorld />
      <div className="relative z-10">
        <Hero />
        <RoleStrip />
        <SelectedWork />
        <Experience />
        <SkillsFromWork />
        <ExpertiseSnapshot />
        <HowIWork />
        <PrincipleBand />
        <AboutContact />
        <Footer />
      </div>
    </main>
  );
}
