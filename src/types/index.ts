export interface PortfolioData {
  basics: {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    portfolio: string;
    location: string;
  };
  education: Education[];
  skills: {
    technical: string[];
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
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}
