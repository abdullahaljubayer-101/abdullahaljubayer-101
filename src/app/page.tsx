import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import {
  About,
  AchievementsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  ReferencesSection,
  SkillsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 sm:px-8">
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <AchievementsSection />
        <ReferencesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
