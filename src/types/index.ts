export interface PortfolioData {
  basics: {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    portfolio: string;
    location: string;
    summary: string;
  };
  education: Education[];
  skills: {
    categories: SkillCategory[];
  };
  projects: Project[];
  experience: Experience[];
  certifications: string[];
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
  githubLink?: string;
  isMain?: boolean;
  image?: string;
  category: string;
  keyOutcome?: string;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
  logo?: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}
