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
  relatedNodeIds?: string[];
  relatedProjectIds?: string[];
  practicalEvidence?: string;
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

export type FloorplanElementClass = 'wall' | 'door' | 'window' | 'room' | 'dimension';

export interface FloorplanBoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  polygon?: [number, number][];
}

export interface FloorplanDetection {
  id: string;
  classType: FloorplanElementClass;
  label: string;
  confidence?: number;
  bbox: FloorplanBoundingBox;
  properties: {
    dimensions?: string;
    thickness?: string;
    swingDirection?: 'Left' | 'Right' | 'Double' | 'Sliding' | 'Fixed';
    roomType?: string;
    areaSqFt?: number;
    layer?: string;
    orientation?: string;
    material?: string;
    [key: string]: string | number | boolean | undefined;
  };
}

export interface FloorplanSample {
  id: string;
  name: string;
  code: string;
  type: string;
  areaSqFt: number;
  scale: string;
  viewBox: { width: number; height: number };
  detections: FloorplanDetection[];
}

export interface ArchitectureComponent {
  id: string;
  layer: 'client' | 'api' | 'pipeline' | 'model' | 'persistence';
  layerName: string;
  name: string;
  shortDesc: string;
  responsibilities: string[];
  inputs: string[];
  outputs: string[];
  technologies: string[];
  relationships: string[];
}

export interface ProjectArchitecture {
  projectId: string;
  projectName: string;
  overview: string;
  dataFlowDescription: string;
  components: ArchitectureComponent[];
}
