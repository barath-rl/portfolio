import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import type { Project } from '../types';
import { ProjectPipeline } from './ProjectPipeline';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenDetails,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpenDetails(project)}
      className="group relative border border-white/[0.08] hover:border-cyan-500/40 rounded-2xl bg-[#06080d] p-6 sm:p-8 md:p-10 transition-all duration-300 cursor-pointer overflow-hidden shadow-xl"
    >
      {/* Subtle fine corner accents */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 group-hover:border-cyan-400/40 transition-colors pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10 group-hover:border-cyan-400/40 transition-colors pointer-events-none" />

      {/* Header with Project Index and Details link */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs sm:text-sm font-bold text-cyan-400 tracking-wider">
            [{project.number}]
          </span>
          <span className="text-slate-600 font-mono text-xs">// PRODUCTION SYSTEM</span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">
          <span>VIEW SPEC</span>
          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Project Title with typography shift on hover */}
      <motion.h3
        animate={{ x: isHovered ? 4 : 0 }}
        transition={{ duration: 0.2 }}
        className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-4 group-hover:text-cyan-100 transition-colors"
      >
        {project.title}
      </motion.h3>

      {/* Short Description */}
      <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-3xl mb-8 font-sans">
        {project.shortDescription}
      </p>

      {/* Interactive Architecture Visualization */}
      <div className="mb-8 pt-4 border-t border-white/[0.05]">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-500" />
            ARCHITECTURE VISUALIZATION
          </span>
          <span className="font-mono text-[10px] text-cyan-400/70 hidden sm:inline">
            {isHovered ? 'STREAMING ACTIVE' : 'HOVER TO SIMULATE'}
          </span>
        </div>

        <ProjectPipeline steps={project.pipeline} isHovered={isHovered} />
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap items-center gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded text-xs font-mono text-slate-300 bg-white/[0.03] border border-white/[0.06] group-hover:border-cyan-500/20 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};
