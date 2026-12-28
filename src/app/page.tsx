import { HeroHeader } from "@/components/hero-header";
import { SpotifyCard } from "@/components/spotify-card";
import { TechStack } from "@/components/tech-stack";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { EducationSection } from "@/components/education-section";
import { GitHubActivity } from "@/components/github-activity";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { BlueprintDivider } from "@/components/blueprint-frame";

export default function Page() {
  return (
    <main className="relative mx-auto max-w-[660px] px-4 sm:px-5 pt-20 pb-0 space-y-11">
      <HeroHeader />
      <SpotifyCard />

      <BlueprintDivider />

      <TechStack />

      <BlueprintDivider />

      <ExperienceSection id="work" />

      <BlueprintDivider />

      <ProjectsSection id="projects" />

      <BlueprintDivider />

      <GitHubActivity />

      <BlueprintDivider />

      <EducationSection id="education" />

      <BlueprintDivider />

      <ContactSection id="contact" className="scroll-mt-20" />

      <BlueprintDivider />

      <Footer />
    </main>
  );
}
