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
  const now = data.experience.find((e) => /present/i.test(e.endDate));
  const currentPosition = now?.employmentType === "Freelance"
    ? `Freelance ${now.position}`
    : now?.position;
  const flagship = [...data.projects]
    .filter((p) => p.demoLink && !p.demoLabel)
    .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999))[0];

  return (
    <main className="min-h-screen selection:bg-primary-500/30">
      <Navbar />
      <HeroSection
        data={data.basics}
        current={now && `${currentPosition}, ${now.company.split(",")[0]}`}
        demo={flagship && { name: flagship.name.split(":")[0], url: flagship.demoLink! }}
      />
      <AboutSection data={data.basics} />
      <ProjectsSection data={data.projects} />
      <ExperienceTimeline data={data.experience} />
      <OSSSection data={data.oss_contributions} />
      <SkillsSection data={data.skills} projects={data.projects} />
      <EducationSection data={data.education} certifications={data.certifications} />
      <ContactSection data={data.basics} />
      <Footer data={data.basics} />
    </main>
  );
}
