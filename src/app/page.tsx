import { HeroHeader } from "@/components/hero-header";
import { SpotifyCard } from "@/components/spotify-card";
import { TechStack } from "@/components/tech-stack";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { EducationSection } from "@/components/education-section";
import { GitHubActivity } from "@/components/github-activity";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 pt-24 relative z-10 space-y-16 pb-32">
      <HeroHeader />
      <SpotifyCard />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <TechStack />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <ExperienceSection id="work" />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <ProjectsSection id="projects" />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <EducationSection id="education" />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <GitHubActivity />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <ContactSection id="contact" />

      <hr className="border-neutral-200 dark:border-neutral-900" />

      <Footer />
    </main>
  );
}
