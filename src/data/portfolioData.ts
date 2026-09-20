import type { PersonalInfo, SkillCategory, ConstellationNode, Project, Experience } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Barath R L',
  role: 'AI Engineer',
  location: 'Trichy, Tamil Nadu',
  summary:
    'Entry-level AI Engineer with hands-on experience developing AI agents, LLM-powered applications, and intelligent document processing systems.',
  coreAreas: [
    'AI Agents',
    'LangChain',
    'LangGraph',
    'Retrieval-Augmented Generation',
    'Intelligent Document Processing',
    'Model Evaluation',
    'Prompt Engineering',
    'FastAPI',
    'REST APIs',
    'LLM Integration',
    'Vector Databases',
  ],
  links: {
    email: 'mailto:barathrl.ai@gmail.com',
    linkedin: 'https://linkedin.com/in/barath-rl',
    github: 'https://github.com/barath-rl',
  },
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['Python', 'SQL'],
  },
  {
    title: 'AI Frameworks',
    skills: ['LangChain', 'LangGraph', 'LangSmith'],
  },
  {
    title: 'LLM Technologies',
    skills: [
      'RAG',
      'Prompt Engineering',
      'AI Agents',
      'Function Calling',
      'Tool Calling',
    ],
  },
  {
    title: 'Models & Inference',
    skills: ['Qwen 3.5', 'Mistral Large', 'GPT-OSS 120B', 'Hugging Face Inference API', 'Hugging Face Models'],
  },
  {
    title: 'Backend',
    skills: ['FastAPI', 'REST APIs'],
  },
  {
    title: 'Frontend',
    skills: ['Angular'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'Vector Databases'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const constellationNodes: ConstellationNode[] = [
  {
    id: 'center',
    label: 'AI ENGINEERING',
    category: 'Core',
    description: 'System-level integration of autonomous agents, reasoning loops, and production AI architectures.',
    x: 50,
    y: 50,
  },
  {
    id: 'python',
    label: 'Python',
    category: 'Language',
    description: 'Primary language for developing AI pipelines, asynchronous services, and mathematical agent logic.',
    x: 22,
    y: 28,
  },
  {
    id: 'langchain',
    label: 'LangChain',
    category: 'Framework',
    description: 'Composable abstractions for chaining prompts, parsers, and custom retrieval mechanisms.',
    x: 50,
    y: 18,
  },
  {
    id: 'langgraph',
    label: 'LangGraph',
    category: 'Framework',
    description: 'Stateful, cyclic multi-agent orchestration and human-in-the-loop workflows.',
    x: 78,
    y: 26,
  },
  {
    id: 'rag',
    label: 'RAG',
    category: 'Architecture',
    description: 'Retrieval-Augmented Generation architectures bridging unstructured documents with contextual generation.',
    x: 82,
    y: 52,
  },
  {
    id: 'llms',
    label: 'LLMs',
    category: 'Models',
    description: 'Prompt engineering, structured output formatting, and tool calling with Mistral Large, GPT-OSS 120B, and Hugging Face.',
    x: 74,
    y: 78,
  },
  {
    id: 'fastapi',
    label: 'FastAPI',
    category: 'Backend',
    description: 'High-performance asynchronous RESTful microservices for low-latency AI inference and endpoints.',
    x: 50,
    y: 84,
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    category: 'Database',
    description: 'Relational data persistence, state storage, and relational schemas for production workflows.',
    x: 24,
    y: 76,
  },
  {
    id: 'vector-dbs',
    label: 'Vector Databases',
    category: 'Database',
    description: 'High-dimensional embeddings storage and approximate nearest neighbor (ANN) retrieval for RAG pipelines.',
    x: 16,
    y: 52,
  },
  {
    id: 'langsmith',
    label: 'LangSmith',
    category: 'Observability',
    description: 'Traceability, evaluation datasets, debugging, and prompt optimization across agent execution runs.',
    x: 35,
    y: 16,
  },
];

export const projects: Project[] = [
  {
    id: 'document-intelligence',
    number: '01',
    title: 'AI Document Intelligence Pipeline',
    shortDescription:
      'AI-powered document processing pipeline converting complex PDFs into structured Markdown with classification and LLM extraction.',
    description:
      'Developed an AI-powered document processing pipeline to convert PDFs into structured Markdown. The workflow processes and classifies multiple financial and shipping document types, passing normalized tokens into Large Language Models for deterministic schema extraction.',
    technologies: ['Python', 'FastAPI', 'LangChain', 'Mistral Large', 'GPT-OSS 120B'],
    supportedDocuments: ['Invoice', 'Air Waybill', 'Packing List'],
    pipeline: [
      { id: 'p1', label: 'PDF', sublabel: 'Input source' },
      { id: 'p2', label: 'Document Processing', sublabel: 'Parsing & layout' },
      { id: 'p3', label: 'Document Classification', sublabel: 'Category router' },
      { id: 'p4', label: 'LLM Extraction', sublabel: 'Mistral / GPT-OSS' },
      { id: 'p5', label: 'Structured Markdown', sublabel: 'Normalized output' },
    ],
    detailedPipeline: [
      {
        id: 'dp1',
        label: 'PDF',
        sublabel: 'Raw Document Input',
        description: 'Multi-page digital or scanned document ingestion stream.',
      },
      {
        id: 'dp2',
        label: 'DOCUMENT CLASSIFICATION',
        sublabel: 'Taxonomy Engine',
        description: 'Identifies document taxonomy across Invoice, Air Waybill, and Packing List.',
      },
      {
        id: 'dp3',
        label: 'MISTRAL LARGE / GPT-OSS 120B',
        sublabel: 'Foundation Model Layer',
        description: 'Contextual prompt templates and structured generation via open-weight & frontier models.',
      },
      {
        id: 'dp4',
        label: 'EXTRACTION',
        sublabel: 'Schema Mapping',
        description: 'Parses tabular structures, key-value entities, and line-item hierarchies.',
      },
      {
        id: 'dp5',
        label: 'STRUCTURED MARKDOWN',
        sublabel: 'Clean Output',
        description: 'Machine-readable Markdown with standardized metadata and preserved tables.',
      },
    ],
    features: [
      'Multi-class document categorization (Invoice, Air Waybill, Packing List)',
      'Deterministic structured Markdown output preserving table alignments',
      'Integration with Mistral Large and GPT-OSS 120B via LangChain',
      'Production asynchronous FastAPI service for document ingestion',
    ],
    architectureNotes: [
      'Designed for zero data loss during layout parsing and table extraction.',
      'Prompt optimization strategies to enforce valid schema fidelity.',
      'Asynchronous worker pattern with FastAPI for non-blocking document queues.',
    ],
  },
  {
    id: 'jewel-sales-advisor',
    number: '02',
    title: 'AI Jewel Sales Advisor',
    shortDescription:
      'AI-powered sales analysis system analyzing uploaded jewel sales data with Qwen 3.5 via Hugging Face Inference API for automated insights and conversational query.',
    description:
      'Developed an AI-powered sales analysis system that analyzes uploaded jewel sales data using Qwen 3.5 through the Hugging Face Inference API. Built an automated workflow to generate business insights, identify potential business risks, and provide future recommendations based on sales data. Implemented data visualization capabilities to help users understand sales trends, product performance, and key business metrics, while enabling conversational interaction with uploaded sales data to ask questions and receive AI-generated insights.',
    technologies: ['Python', 'FastAPI', 'Hugging Face Inference API', 'Qwen 3.5'],
    pipeline: [
      { id: 'jp1', label: 'SALES DATA', sublabel: 'CSV / Excel upload' },
      { id: 'jp2', label: 'FASTAPI PIPELINE', sublabel: 'Aggregation & metrics' },
      { id: 'jp3', label: 'QWEN 3.5 INFERENCE', sublabel: 'HF Inference API' },
      { id: 'jp4', label: 'RISK & INSIGHTS', sublabel: 'Predictive advisory' },
      { id: 'jp5', label: 'CONVERSATIONAL UI', sublabel: 'Interactive Q&A' },
    ],
    detailedPipeline: [
      {
        id: 'jdp1',
        label: 'SALES DATA INGESTION',
        sublabel: 'Dataset Parsing',
        description: 'Parses jewelry transactional sales datasets, catalog SKUs, gross margin profiles, and seasonal retail volume.',
      },
      {
        id: 'jdp2',
        label: 'FASTAPI PIPELINE',
        sublabel: 'Data Aggregation Engine',
        description: 'Computes velocity metrics, inventory turnover, revenue anomalies, and prepares structured prompt context.',
      },
      {
        id: 'jdp3',
        label: 'HUGGING FACE INFERENCE (QWEN 3.5)',
        sublabel: 'LLM Reasoning Layer',
        description: 'Leverages Qwen 3.5 via Hugging Face Inference API for high-level semantic analysis, pattern discovery, and reasoning.',
      },
      {
        id: 'jdp4',
        label: 'RISK & RECOMMENDATIONS',
        sublabel: 'Business Advisory Engine',
        description: 'Identifies inventory overhang risks, margin leakage, and formulates strategic procurement recommendations.',
      },
      {
        id: 'jdp5',
        label: 'DATA VISUALIZATION',
        sublabel: 'Metrics & Trends',
        description: 'Visualizes sales performance, product category trends, and real-time business health telemetry.',
      },
      {
        id: 'jdp6',
        label: 'CONVERSATIONAL INTERACTION',
        sublabel: 'Dataset Q&A Chatbot',
        description: 'Enables business users to query their sales data via natural language and receive instant, grounded answers.',
      },
    ],
    features: [
      'Analyzes uploaded jewel sales data using Qwen 3.5 through the Hugging Face Inference API',
      'Built automated workflow to generate business insights, identify potential business risks, and provide future recommendations based on sales data',
      'Implemented data visualization capabilities to help users understand sales trends, product performance, and key business metrics',
      'Enabled conversational interaction with uploaded sales data, allowing users to ask questions and receive AI-generated insights from their dataset',
    ],
    architectureNotes: [
      'Hugging Face Inference API integration provides fast serverless inference with Qwen 3.5.',
      'FastAPI endpoints handle multi-format file uploads, tabular schema validation, and conversational streaming.',
      'Prompt templates strictly ground Qwen 3.5 responses to uploaded sales numbers to eliminate hallucinations.',
    ],
  },
];

export const experience: Experience = {
  role: 'AI Engineer Intern',
  company: 'Opal Minds',
  period: 'June 2026 – Present',
  year: '2026',
  responsibilities: [
    'Developed AI agents and workflows using LangChain and LangGraph.',
    'Built custom tools and integrated Large Language Models into AI applications.',
    'Conducted model evaluation and prompt optimization for LLM-based solutions.',
    'Developed AI Document Intelligence solutions for automated document extraction and classification.',
    'Built FastAPI services to integrate AI capabilities into backend applications.',
  ],
  highlights: [
    'AI Agents',
    'LLM Applications',
    'Document Intelligence',
    'FastAPI',
    'Model Evaluation',
    'Prompt Optimization',
  ],
};

export const terminalSnippets = [
  {
    command: 'whoami',
    output: 'BARATH R L',
    comment: '// Identity verified',
  },
  {
    command: 'role',
    output: 'AI ENGINEER',
    comment: '// Specialized in Intelligent Systems',
  },
  {
    command: 'location',
    output: 'Trichy, Tamil Nadu',
    comment: '// Geographic node',
  },
  {
    command: 'stack',
    output: 'Python  •  LangChain  •  LangGraph  •  RAG  •  FastAPI  •  PostgreSQL  •  LLMs',
    comment: '// Production-proven core toolkit',
  },
  {
    command: 'status',
    output: 'BUILDING INTELLIGENT SYSTEMS...',
    comment: '// Execution state: ACTIVE',
  },
];
