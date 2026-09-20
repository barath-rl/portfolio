export interface PersonalInfo {
  name: string;
  role: string;
  location: string;
  summary: string;
  coreAreas: string[];
  links: {
    email: string;
    linkedin: string;
    github: string;
  };
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ConstellationNode {
  id: string;
  label: string;
  category: string;
  description: string;
  x: number; // percentage in constellation canvas
  y: number;
}

export interface ProjectPipelineStep {
  id: string;
  label: string;
  sublabel?: string;
  description?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  pipeline: ProjectPipelineStep[];
  detailedPipeline: ProjectPipelineStep[];
  supportedDocuments?: string[];
  features?: string[];
  architectureNotes?: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  year: string;
  responsibilities: string[];
  highlights: string[];
}
