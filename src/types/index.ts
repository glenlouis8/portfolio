export interface OSSContribution {
  repo: string;
  repoUrl: string;
  issue?: number;
  issueUrl?: string;
  pr?: number;
  prUrl?: string;
  status: string;
  date: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface PortfolioData {
  basics: {
    name: string;
    email: string;
    linkedin: string;
    github: string;
    portfolio: string;
    location: string;
    summary: string;
    currentlyBuilding?: string;
    about?: {
      headline: string;
      body: string;
      differentiators: string[];
      status: string;
      proof?: { claim: string; detail: string; value: string; label: string; href: string; linkText: string }[];
    };
  };
  education: Education[];
  skills: {
    technical: string[];
  };
  projects: Project[];
  experience: Experience[];
  oss_contributions: OSSContribution[];
  certifications: Certification[];
}

export interface Education {
  institution: string;
  area: string;
  studyType: string;
  endDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  skills: string[];
  highlights: string[];
  summary?: string;
  demoLink?: string;
  demoLabel?: string;
  githubLink?: string;
  isMain?: boolean;
  priority?: number;
  image?: string;
  category: string;
  keyOutcome?: string;
  problem?: string;
  metrics?: { value: string; label: string }[];
  approach?: { title: string; body: string }[];
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  employmentType?: string;
  githubLink?: string;
  githubLabel?: string;
  highlights: string[];
  logo?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}
