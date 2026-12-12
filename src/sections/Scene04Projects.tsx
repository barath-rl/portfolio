import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectScene } from '../components/ProjectScene';
import { ProjectModal } from '../components/ProjectModal';
import { FloorplanPlayground } from '../components/FloorplanPlayground';
import { projects } from '../data/portfolioData';
import type { Project } from '../types';

export const Scene04Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="work"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-center border-t border-white/[0.06]"
    >
      <div id="scene-04" className="sr-only">
        Scene 04 Selected Work
      </div>

      <div className="max-w-7xl mx-auto w-full space-y-24">
        {/* Section Header */}
        <div className="projects-header-wrapper">
          <SectionHeader
            sceneNumber="04"
            sceneTag="SELECTED WORK"
            title="PRODUCTION SYSTEMS"
            subtitle="Architectural case studies of production AI systems spanning multi-modal document extraction, architectural drawing analysis, and automated financial intelligence."
            meta="CORE DEPLOYMENTS // HIGH FIDELITY"
          />
        </div>

        {/* Cinematic Projects Showcase */}
        <div className="projects-showcase space-y-12">
          {projects.map((project, idx) => (
            <ProjectScene
              key={project.id}
              project={project}
              index={idx}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Live Project Playground Anchor & Container */}
        <div id="playground" className="pt-12 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>INTERACTIVE LAB // TESTBENCH 01</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight uppercase">
                Floorplan AI Live Playground
              </h3>
            </div>
            <div className="font-mono text-xs text-slate-400">
              [INTERACTIVE VISUALIZATION &amp; STRUCTURED JSON INSPECTOR]
            </div>
          </div>

          <FloorplanPlayground />
        </div>

        {/* Detailed Spec Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
