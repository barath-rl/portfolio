import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, CheckCircle2, Calendar, MapPin, Terminal } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { experience, projects } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CareerMilestone {
  id: string;
  year: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  associatedProjectIds: string[];
}

const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'opal-minds-intern',
    year: '2026',
    period: experience.period,
    role: experience.role,
    organization: experience.company,
    location: 'Trichy, Tamil Nadu',
    badge: 'ACTIVE ENGAGEMENT // INDUSTRY INTERNSHIP',
    summary:
      'Developing production AI agent architectures, intelligent document processing pipelines, and high-performance FastAPI microservices.',
    contributions: experience.responsibilities,
    technologies: experience.highlights,
    associatedProjectIds: ['document-intelligence'],
  },
  {
    id: 'system-deployments',
    year: '2026',
    period: '2026',
    role: 'Autonomous AI & Vision Systems Engineer',
    organization: 'Independent Production Systems',
    location: 'Trichy, Tamil Nadu',
    badge: 'CORE INITIATIVES // DEPLOYED PIPELINES',
    summary:
      'Engineered multi-modal computer vision and reasoning systems spanning CAD floorplan vectorization and enterprise sales predictive advisory.',
    contributions: [
      'Engineered AI Construction Floorplan & Drawing Processing System with DETR/YOLOv8 and closed-polygon topological graph extraction.',
      'Developed AI Jewel Sales Advisor integrating Qwen 3.5 through Hugging Face Inference API for automated risk synthesis and conversational interaction.',
      'Constructed deterministic schema normalizers converting unstructured PDFs and drawings into valid OpenBIM JSON and Markdown tables.',
      'Implemented vector database indexing for low-latency retrieval-augmented generation pipelines.',
    ],
    technologies: ['PyTorch', 'OpenCV', 'Qwen 3.5', 'Hugging Face Inference API', 'Vector Databases', 'PostgreSQL'],
    associatedProjectIds: ['construction-floorplan-ai', 'jewel-sales-advisor'],
  },
  {
    id: 'engineering-foundations',
    year: '2025–2026',
    period: '2025 – 2026',
    role: 'AI Systems & Backend Foundations',
    organization: 'Technical Discipline & Systems Architecture',
    location: 'Trichy, Tamil Nadu',
    badge: 'FOUNDATIONAL CAPABILITIES // CORE TOOLKIT',
    summary:
      'Established high-precision engineering foundations across cyclic multi-agent orchestration, asynchronous APIs, and prompt optimization.',
    contributions: [
      'Mastered cyclic state graphs with LangGraph, separating cognitive reasoning loops from deterministic tool execution.',
      'Constructed asynchronous REST API services with FastAPI, Pydantic data validation, and non-blocking worker queues.',
      'Developed automated evaluation pipelines in LangSmith to minimize LLM hallucinations and optimize prompt token efficiency.',
      'Implemented relational schemas and indexing in PostgreSQL alongside high-dimensional vector similarity search.',
    ],
    technologies: ['Python', 'LangChain', 'LangGraph', 'LangSmith', 'FastAPI', 'PostgreSQL', 'SQL'],
    associatedProjectIds: ['document-intelligence'],
  },
];

export const Scene05Experience: React.FC = () => {
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(CAREER_MILESTONES[0].id);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-center border-t border-white/[0.06]"
    >
      <div id="scene-05" className="sr-only">
        Scene 05 Experience
      </div>

      <div className="max-w-7xl mx-auto w-full space-y-16">
        {/* Section Header */}
        <SectionHeader
          sceneNumber="05"
          sceneTag="CAPABILITIES & TIMELINE"
          title="CAREER & ENGINEERING TRACK"
          subtitle="Chronological record of production engineering contributions, industry AI internship, and deployed systems."
          meta="VERIFIED TIMELINE // 2025 - 2026"
        />

        {/* Milestone Quick Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] pb-4">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest mr-2">
            SELECT MILESTONE:
          </span>
          {CAREER_MILESTONES.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setActiveMilestoneId(m.id)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer flex items-center gap-2 ${
                activeMilestoneId === m.id
                  ? 'bg-cyan-950/70 border border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'bg-white/[0.02] border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-cyan-400 font-bold">0{idx + 1}.</span>
              <span>{m.organization}</span>
              <span className="text-[10px] text-slate-500 hidden sm:inline">[{m.year}]</span>
            </button>
          ))}
        </div>

        {/* Vertical Progressive Timeline Stream */}
        <div className="relative pl-4 sm:pl-8 border-l border-white/10 space-y-16">
          {/* Timeline Tracking Glow Dot */}
          <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#06b6d4] animate-pulse" />

          {CAREER_MILESTONES.map((milestone, index) => {
            const isSelected = activeMilestoneId === milestone.id;
            const linkedProjects = projects.filter((p) =>
              milestone.associatedProjectIds.includes(p.id)
            );

            return (
              <motion.article
                key={milestone.id}
                id={`milestone-${milestone.id}`}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative group p-6 sm:p-8 md:p-10 rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? 'border-cyan-500/40 bg-[#070b13] shadow-2xl'
                    : 'border-white/[0.06] bg-[#05070b] hover:border-white/15'
                }`}
              >
                {/* Active Indicator Pin */}
                <div
                  className={`absolute -left-[27px] sm:-left-[43px] top-8 w-4 h-4 rounded-full border-2 transition-all ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-950 shadow-[0_0_15px_#06b6d4]'
                      : 'border-slate-700 bg-[#05070b] group-hover:border-slate-500'
                  }`}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Milestone Metadata & Year */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 font-semibold uppercase">
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                      <span>{milestone.badge}</span>
                    </div>

                    <div className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                      {milestone.year}
                    </div>

                    <div className="space-y-1 font-mono text-xs text-slate-400">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{milestone.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{milestone.location}</span>
                      </div>
                    </div>

                    {/* Associated Project Badges */}
                    {linkedProjects.length > 0 && (
                      <div className="pt-4 border-t border-white/[0.05] space-y-2">
                        <span className="font-mono text-[11px] text-slate-500 uppercase tracking-widest block">
                          ASSOCIATED DELIVERABLES:
                        </span>
                        <div className="space-y-1.5">
                          {linkedProjects.map((p) => (
                            <a
                              key={p.id}
                              href="#work"
                              className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 transition-colors"
                            >
                              <span>Project {p.number}: {p.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Role Title, Summary & Contributions */}
                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight uppercase">
                        {milestone.role}
                      </h3>
                      <div className="font-mono text-base sm:text-lg text-cyan-300 mt-1">
                        {milestone.organization}
                      </div>
                    </div>

                    <p className="text-slate-300 font-sans text-base leading-relaxed font-light">
                      {milestone.summary}
                    </p>

                    {/* Technical Contributions */}
                    <div className="space-y-3 pt-2">
                      <span className="font-mono text-[11px] text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                        <span>TECHNICAL CONTRIBUTIONS &amp; IMPLEMENTATION</span>
                      </span>

                      <ul className="space-y-2.5">
                        {milestone.contributions.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm sm:text-base text-slate-300 font-sans font-light leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies Tag Array */}
                    <div className="pt-4 border-t border-white/[0.05]">
                      <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-2">
                        COMPETENCY &amp; TOOLCHAIN MATRIX
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {milestone.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-[#07090e] border border-white/[0.08] text-xs font-mono text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};