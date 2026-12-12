import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import type { Project } from '../types';
import { ProjectVisual } from './ProjectVisual';
import { ProjectPipeline } from './ProjectPipeline';

interface ProjectSceneProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
  index?: number;
}

export const ProjectScene: React.FC<ProjectSceneProps> = ({
  project,
  onOpenDetails,
  index: _index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="project-article relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
    >
      {/* Project Meta Bar */}
      <div className="project-meta-bar flex flex-wrap items-center justify-between gap-4 mb-8 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-cyan-400 tracking-wider text-sm">
            PROJECT {project.number}
          </span>
          <span className="text-slate-600">//</span>
          <span className="text-slate-400 uppercase tracking-widest">
            PRODUCTION SYSTEM ARCHITECTURE
          </span>
        </div>

        <button
          onClick={() => onOpenDetails(project)}
          data-cursor="view"
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors uppercase tracking-widest text-[11px] cursor-pointer"
        >
          <span>EXAMINE ARCHITECTURE SPEC</span>
          <ArrowUpRight className="w-4 h-4 text-cyan-400" />
        </button>
      </div>

      {/* Main Title */}
      <h3
        onClick={() => onOpenDetails(project)}
        data-cursor="view"
        className="project-title text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight uppercase leading-[1.05] mb-8 hover:text-cyan-100 transition-colors cursor-pointer"
      >
        {project.title}
      </h3>

      {/* Large Cinematic Visual Frame */}
      <motion.div
        onClick={() => onOpenDetails(project)}
        data-cursor="view"
        className="project-visual-wrapper relative w-full rounded-2xl border border-white/10 hover:border-cyan-500/40 overflow-hidden cursor-pointer transition-all duration-500 shadow-2xl mb-10 group"
      >
        <ProjectVisual projectId={project.id} isHovered={isHovered} />

        {/* Floating Spec CTA */}
        <div className="project-floating-cta absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-md font-mono text-xs text-slate-300 group-hover:border-cyan-400/50 group-hover:text-white transition-all shadow-lg">
          <span>INSPECT PIPELINE</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
        </div>
      </motion.div>

      {/* Description & Architecture Details */}
      <div className="project-content-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="project-description-col lg:col-span-7 space-y-4">
          <p className="text-slate-300 font-sans text-base sm:text-lg font-light leading-relaxed">
            {project.shortDescription}
          </p>

          <p className="text-slate-400 font-sans text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Interactive Pipeline Steps */}
          <div className="pt-4 border-t border-white/[0.05]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-500" />
                EXECUTION FLOWGRAPH
              </span>
              <span className="font-mono text-[10px] text-cyan-400/80">
                {isHovered ? 'STREAMING ACTIVE' : 'TAP / HOVER TO SIMULATE'}
              </span>
            </div>

            <ProjectPipeline steps={project.pipeline} isHovered={isHovered} />
          </div>
        </div>

        {/* Right Column: Technology Matrix & Trigger Button */}
        <div className="project-tech-col lg:col-span-5 space-y-6 lg:pl-8 lg:border-l lg:border-white/[0.06]">
          <div>
            <span className="font-mono text-[11px] text-slate-500 uppercase tracking-widest block mb-3">
              DEPLOYED STACK & MODELS
            </span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded border border-white/[0.08] bg-[#07090e] font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.supportedDocuments && (
            <div>
              <span className="font-mono text-[11px] text-slate-500 uppercase tracking-widest block mb-2">
                VERIFIED TAXONOMIES
              </span>
              <div className="flex flex-wrap gap-2">
                {project.supportedDocuments.map((doc) => (
                  <span
                    key={doc}
                    className="px-2.5 py-1 rounded bg-cyan-950/20 border border-cyan-500/20 font-mono text-xs text-cyan-300"
                  >
                    {doc}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={() => onOpenDetails(project)}
              data-cursor="view"
              className="project-action-btn w-full py-3.5 px-6 rounded-xl border border-white/10 hover:border-cyan-400/50 bg-[#070a10] hover:bg-cyan-950/20 text-slate-200 hover:text-white font-mono text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>DEEP DIVE SPECIFICATION</span>
              <ArrowUpRight className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
