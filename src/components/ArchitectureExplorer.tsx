import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  ArrowRight,
  RotateCcw,
  Cpu,
  Database,
  Globe,
  GitBranch,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { projectArchitectures } from '../data/architectureData';
import type { ArchitectureComponent, ProjectArchitecture } from '../types';

const LAYER_CONFIG: Record<
  ArchitectureComponent['layer'],
  { label: string; icon: React.ComponentType<{ className?: string }>; border: string; text: string; bg: string }
> = {
  client: { label: 'CLIENT / INGEST', icon: Globe, border: 'border-blue-500/40', text: 'text-blue-300', bg: 'bg-blue-950/20' },
  api: { label: 'API GATEWAY', icon: GitBranch, border: 'border-cyan-500/40', text: 'text-cyan-300', bg: 'bg-cyan-950/20' },
  pipeline: { label: 'PIPELINE LOGIC', icon: Layers, border: 'border-indigo-500/40', text: 'text-indigo-300', bg: 'bg-indigo-950/20' },
  model: { label: 'AI / MODEL LAYER', icon: Cpu, border: 'border-purple-500/40', text: 'text-purple-300', bg: 'bg-purple-950/20' },
  persistence: { label: 'STORAGE & SCHEMA', icon: Database, border: 'border-emerald-500/40', text: 'text-emerald-300', bg: 'bg-emerald-950/20' },
};

export const ArchitectureExplorer: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projectArchitectures[0].projectId);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const currentArchitecture: ProjectArchitecture = useMemo(() => {
    return (
      projectArchitectures.find((a) => a.projectId === selectedProjectId) || projectArchitectures[0]
    );
  }, [selectedProjectId]);

  const selectedComponent: ArchitectureComponent | null = useMemo(() => {
    if (!selectedComponentId) {
      return currentArchitecture.components[0] || null;
    }
    return (
      currentArchitecture.components.find((c) => c.id === selectedComponentId) ||
      currentArchitecture.components[0] ||
      null
    );
  }, [currentArchitecture, selectedComponentId]);

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setSelectedComponentId(null);
  };

  const handleReset = () => {
    setSelectedComponentId(null);
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#060911] shadow-2xl overflow-hidden font-sans">
      {/* Top Header */}
      <div className="p-4 sm:p-6 border-b border-white/[0.08] bg-[#070b14] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-1.5">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>INTERACTIVE ARCHITECTURE EXPLORER</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-400 text-[11px] font-mono hidden sm:inline">
              [COMPONENT TOPOLOGY &amp; DATA FLOW]
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            System Component &amp; Pipeline Architecture
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Select a project architecture to inspect connected microservice components, data transformation pipelines, model reasoning stages, and I/O contracts.
          </p>
        </div>

        {/* Reset Action */}
        {selectedComponentId && (
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400 bg-white/[0.03] text-slate-400 hover:text-white font-mono text-xs flex items-center gap-1.5 cursor-pointer self-start md:self-center transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Component</span>
          </button>
        )}
      </div>

      {/* Project Switcher Bar */}
      <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#04060c] flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-slate-400 uppercase tracking-wider mr-2">
          SYSTEM ARCHITECTURE:
        </span>
        {projectArchitectures.map((arch) => (
          <button
            key={arch.projectId}
            onClick={() => handleSelectProject(arch.projectId)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer flex items-center gap-2 ${
              selectedProjectId === arch.projectId
                ? 'bg-cyan-950/70 border border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                : 'bg-white/[0.02] border border-white/10 text-slate-400 hover:text-white hover:border-white/20'
            }`}
          >
            <span>{arch.projectName}</span>
          </button>
        ))}
      </div>

      {/* End-to-End Data Flow Banner */}
      <div className="px-4 sm:px-6 py-3 border-b border-white/[0.06] bg-[#05070e] font-mono text-xs text-slate-400 flex flex-wrap items-center gap-2">
        <span className="text-cyan-400 font-semibold uppercase flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>DATA FLOW:</span>
        </span>
        <span className="text-slate-300">{currentArchitecture.dataFlowDescription}</span>
      </div>

      {/* Main Interactive Stage */}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Flowchart Component Chain */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400 mb-2">
            <span>// ARCHITECTURAL COMPONENT PIPELINE</span>
            <span>Click any node to inspect layer specs</span>
          </div>

          <div className="space-y-3">
            {currentArchitecture.components.map((comp, idx) => {
              const isSelected = selectedComponent?.id === comp.id;
              const config = LAYER_CONFIG[comp.layer] || LAYER_CONFIG.pipeline;
              const Icon = config.icon;
              const isLast = idx === currentArchitecture.components.length - 1;

              return (
                <React.Fragment key={comp.id}>
                  {/* Interactive Component Node */}
                  <div
                    onClick={() => setSelectedComponentId(comp.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${comp.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedComponentId(comp.id);
                      }
                    }}
                    className={`p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? `border-cyan-400 bg-[#08121f] shadow-[0_0_20px_rgba(6,182,212,0.25)]`
                        : `border-white/10 bg-[#060910] hover:border-cyan-500/40 hover:bg-[#090d16]`
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-950/60 text-cyan-300'
                            : `${config.border} ${config.bg} ${config.text}`
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-cyan-400 font-semibold uppercase">
                            LAYER 0{idx + 1} • {comp.layerName}
                          </span>
                        </div>
                        <h4 className="font-mono text-sm sm:text-base font-bold text-white">
                          {comp.name}
                        </h4>
                        <p className="text-slate-400 text-xs font-sans">
                          {comp.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col items-end gap-1.5 shrink-0 font-mono text-[11px]">
                      {comp.technologies.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Flow Arrow with Animated Packet Indicator */}
                  {!isLast && (
                    <div className="flex items-center justify-center py-0.5 text-slate-600">
                      <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
                        <ArrowRight className="w-3.5 h-3.5 text-cyan-500/70 rotate-90 sm:rotate-0" />
                        <span className="text-[10px]">Data Flow</span>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right Column: Deep-Dive Component Inspector */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {selectedComponent ? (
              <motion.div
                key={selectedComponent.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:p-6 rounded-2xl border border-cyan-500/30 bg-[#070d17] space-y-5 sticky top-28"
              >
                {/* Inspector Header */}
                <div className="border-b border-white/[0.08] pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase font-bold tracking-wider bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                      {selectedComponent.layerName}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      ID: {selectedComponent.id}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    {selectedComponent.name}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm font-sans mt-1">
                    {selectedComponent.shortDesc}
                  </p>
                </div>

                {/* Core Responsibilities */}
                <div>
                  <span className="font-mono text-xs text-cyan-400 uppercase tracking-wider block mb-2">
                    CORE RESPONSIBILITIES:
                  </span>
                  <ul className="space-y-1.5 font-sans text-xs sm:text-sm text-slate-300">
                    {selectedComponent.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inputs & Outputs Contract */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 font-mono text-xs">
                    <span className="text-cyan-400 font-semibold block text-[11px] uppercase">
                      INPUTS
                    </span>
                    <div className="space-y-1 text-slate-300 text-[11px]">
                      {selectedComponent.inputs.map((inp) => (
                        <div key={inp} className="truncate">
                          • {inp}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 font-mono text-xs">
                    <span className="text-emerald-400 font-semibold block text-[11px] uppercase">
                      OUTPUTS
                    </span>
                    <div className="space-y-1 text-slate-300 text-[11px]">
                      {selectedComponent.outputs.map((out) => (
                        <div key={out} className="truncate">
                          • {out}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="pt-2 border-t border-white/[0.06]">
                  <span className="font-mono text-[11px] text-slate-500 uppercase tracking-wider block mb-2">
                    DEPLOYED TECHNOLOGIES &amp; LIBRARIES
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                    {selectedComponent.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-cyan-950/30 border border-cyan-500/20 text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="p-8 rounded-2xl border border-white/10 bg-[#070b14] text-center font-mono text-xs text-slate-500">
                Click any architectural layer node on the left to inspect its responsibility contract, inputs, and outputs.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};