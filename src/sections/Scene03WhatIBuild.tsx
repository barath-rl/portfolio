import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Database, Cpu, FileText } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ArchitectureExplorer } from '../components/ArchitectureExplorer';

const ARCHITECTURAL_PILLARS = [
  {
    id: 'agents',
    number: '01',
    title: 'AUTONOMOUS AI AGENTS',
    tagline: 'Cyclic state graphs & multi-agent orchestration',
    description:
      'Designing stateful, cyclic agent workflows using LangGraph and LangChain. Implementing dynamic tool routing, reasoning loops, and deterministic schema outputs for complex multi-step objectives.',
    specs: ['LangGraph', 'LangChain', 'Tool Calling', 'Cyclic Execution'],
    icon: Sparkles,
  },
  {
    id: 'rag',
    number: '02',
    title: 'RETRIEVAL-AUGMENTED GENERATION',
    tagline: 'High-dimensional embeddings & grounded generation',
    description:
      'Engineering low-latency RAG architectures bridging unstructured enterprise datasets with Large Language Models. Eliminating hallucinations through strictly grounded prompt constraints and vector retrieval.',
    specs: ['Vector Databases', 'Semantic Chunking', 'Hybrid Search', 'LangSmith'],
    icon: Database,
  },
  {
    id: 'doc-intel',
    number: '03',
    title: 'DOCUMENT INTELLIGENCE',
    tagline: 'Layout parsing & structured extraction pipelines',
    description:
      'Building automated document pipelines converting complex multi-page financial and logistics documents (Invoices, Air Waybills, Packing Lists) into normalized, machine-readable Markdown with schema validation.',
    specs: ['FastAPI Services', 'Taxonomy Classification', 'Table Extraction', 'Mistral / GPT-OSS'],
    icon: FileText,
  },
  {
    id: 'llm-prod',
    number: '04',
    title: 'PRODUCTION LLM INTEGRATION',
    tagline: 'Frontier models & asynchronous microservices',
    description:
      'Deploying high-throughput FastAPI microservices interfacing with Hugging Face Inference APIs, Mistral Large, and Qwen 3.5. Performing systematic prompt optimization and automated model evaluation.',
    specs: ['FastAPI', 'Qwen 3.5', 'Hugging Face APIs', 'Model Evaluation'],
    icon: Cpu,
  },
];

export const Scene03WhatIBuild: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string>('agents');

  return (
    <section
      id="systems"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-center border-t border-white/[0.06]"
    >
      <div id="scene-03" className="sr-only">
        Scene 03 Systems
      </div>

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          sceneNumber="03"
          sceneTag="ENGINEERING PILLARS"
          title="WHAT I BUILD"
          subtitle="Four core engineering disciplines focused on converting probabilistic neural models into production-grade deterministic enterprise systems."
          meta="ARCHITECTURE CONTINUUM // PRODUCTION SCALE"
        />

        {/* Cinematic Continuum List */}
        <div className="space-y-4 pt-6">
          {ARCHITECTURAL_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activePillar === pillar.id;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
                className={`group relative p-6 sm:p-8 md:p-10 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                  isActive
                    ? 'border-cyan-500/40 bg-[#070b13]'
                    : 'border-white/[0.06] bg-[#05070b] hover:border-white/20'
                }`}
              >
                {/* Active subtle cyan corner accent */}
                {isActive && (
                  <div className="absolute top-0 right-0 w-24 h-24 ambient-glow-cyan pointer-events-none opacity-40" />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Pillar Index & Title */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
                      <span className="text-cyan-400 font-bold">[{pillar.number}]</span>
                      <span className="uppercase tracking-widest">// ARCHITECTURAL TIER</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                          isActive
                            ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3
                        className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                          isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="font-mono text-xs text-cyan-300/80 tracking-wide">
                      {pillar.tagline}
                    </p>
                  </div>

                  {/* Pillar Description & Technical Tags */}
                  <div className="lg:col-span-7 space-y-5">
                    <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed font-light">
                      {pillar.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {pillar.specs.map((spec) => (
                        <span
                          key={spec}
                          className="px-2.5 py-1 rounded border border-white/[0.06] bg-white/[0.02] font-mono text-[11px] text-slate-300 group-hover:border-cyan-500/20 transition-colors"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Architecture Explorer Section */}
        <div id="architecture" className="pt-20 border-t border-white/[0.08]">
          <div className="mb-8">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>SYSTEM ARCHITECTURE TOPOLOGY // DEEP DIVE</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight uppercase">
              Project Architecture Explorer
            </h3>
          </div>

          <ArchitectureExplorer />
        </div>
      </div>
    </section>
  );
};
