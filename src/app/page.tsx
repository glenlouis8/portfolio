"use client";

import { Navbar } from "@/components/ui/navbar";
import { HeroSection } from "@/components/ui/hero-section";
import { AboutSection } from "@/components/ui/about-section";
import { ProjectsSection } from "@/components/ui/projects-section";
import { ExperienceTimeline } from "@/components/ui/experience-timeline";
import { SkillsSection } from "@/components/ui/skills-section";
import { EducationSection } from "@/components/ui/education-section";
import { OSSSection } from "@/components/ui/oss-section";
import { ContactSection } from "@/components/ui/contact-section";
import { Footer } from "@/components/ui/footer";
import portfolioData from "@/data/portfolio.json";
import { PortfolioData } from "@/types";

export default function Home() {
  const data = portfolioData as PortfolioData;

  return (
    <main className="min-h-screen bg-background selection:bg-primary-500/30">
      <Navbar />
      <HeroSection data={data.basics} />
      <AboutSection data={data.basics} />
      <ProjectsSection data={data.projects} />
      <ExperienceTimeline data={data.experience} />
      <OSSSection data={data.oss_contributions} />
      <SkillsSection data={data.skills} />
      <EducationSection data={data.education} certifications={data.certifications} />
      <ContactSection data={data.basics} />
      <Footer data={data.basics} />
    </main>
  );
}
