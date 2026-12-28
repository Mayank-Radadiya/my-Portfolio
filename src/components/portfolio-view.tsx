"use client";

import React from "react";
import { useUiTheme } from "@/components/ui-theme-provider";

import { HeroHeader as MinecraftHeroHeader } from "@/components/hero-header";
import { SpotifyCard as MinecraftSpotifyCard } from "@/components/spotify-card";
import { TechStack as MinecraftTechStack } from "@/components/tech-stack";
import { ExperienceSection as MinecraftExperienceSection } from "@/components/experience-section";
import { ProjectsSection as MinecraftProjectsSection } from "@/components/projects-section";
import { EducationSection as MinecraftEducationSection } from "@/components/education-section";
import { GitHubActivity as MinecraftGitHubActivity } from "@/components/github-activity";
import { ContactSection as MinecraftContactSection } from "@/components/contact-section";
import { Footer as MinecraftFooter } from "@/components/footer";
import { BlueprintDivider as MinecraftDivider } from "@/components/blueprint-frame";

import { HeroHeader as ClassicHeroHeader } from "@/components/classic/hero-header";
import { SpotifyCard as ClassicSpotifyCard } from "@/components/classic/spotify-card";
import { TechStack as ClassicTechStack } from "@/components/classic/tech-stack";
import { ExperienceSection as ClassicExperienceSection } from "@/components/classic/experience-section";
import { ProjectsSection as ClassicProjectsSection } from "@/components/classic/projects-section";
import { EducationSection as ClassicEducationSection } from "@/components/classic/education-section";
import { GitHubActivity as ClassicGitHubActivity } from "@/components/classic/github-activity";
import { ContactSection as ClassicContactSection } from "@/components/classic/contact-section";
import { Footer as ClassicFooter } from "@/components/classic/footer";
import { BlueprintDivider as ClassicDivider } from "@/components/classic/blueprint-frame";

export function PortfolioView() {
  const { isClean } = useUiTheme();

  if (isClean) {
    return (
      <main className="relative z-10 mx-auto max-w-[660px] px-4 sm:px-5 pt-[112px] pb-0 space-y-11">
        <ClassicHeroHeader />
        <ClassicSpotifyCard />

        <ClassicDivider />

        <ClassicTechStack />

        <ClassicDivider />

        <ClassicExperienceSection id="work" />

        <ClassicDivider />

        <ClassicProjectsSection id="projects" />

        <ClassicDivider />

        <ClassicGitHubActivity />

        <ClassicDivider />

        <ClassicEducationSection id="education" />

        <ClassicDivider />

        <ClassicContactSection id="contact" className="scroll-mt-28" />

        <ClassicDivider />

        <ClassicFooter />
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto max-w-[660px] px-4 sm:px-5 pt-[112px] pb-0 space-y-11">
      <MinecraftHeroHeader />
      <MinecraftSpotifyCard />

      <MinecraftDivider />

      <MinecraftTechStack />

      <MinecraftDivider />

      <MinecraftExperienceSection id="work" />

      <MinecraftDivider />

      <MinecraftProjectsSection id="projects" />

      <MinecraftDivider />

      <MinecraftGitHubActivity />

      <MinecraftDivider />

      <MinecraftEducationSection id="education" />

      <MinecraftDivider />

      <MinecraftContactSection id="contact" className="scroll-mt-28" />

      <MinecraftDivider />

      <MinecraftFooter />
    </main>
  );
}

export default PortfolioView;
