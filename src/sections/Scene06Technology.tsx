import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { SkillsConstellation } from '../components/SkillsConstellation';
import { Terminal } from '../components/Terminal';
import { LayoutGrid, Network, Terminal as TerminalIcon } from 'lucide-react';

const TECH_GROUPS = [
  {
    category: 'AI & AGENT WORKFLOWS',
    index: '01',
    description: 'Stateful orchestration, reasoning loops & retrieval pipelines',
    skills: [
      'LangChain',
      'LangGraph',
      'LangSmith',
      'RAG',
      'AI Agents',
      'Prompt Engineering',
      'Function Calling',
      'Tool Calling',
    ],
  },
  {
    category: 'MODELS & INFERENCE',
    index: '02',
    description: 'Foundation model integration & inference telemetry',
    skills: [
      'Mistral Large',
      'Qwen 3.5',
      'GPT-OSS 120B',
      'Hugging Face Inference API',
      'Hugging Face Models',
    ],
  },
  {
    category: 'BACKEND & PERSISTENCE',
    index: '03',
    description: 'Asynchronous microservices & high-dimensional vector search',
    skills: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Vector Databases', 'SQL'],
  },
  {
    category: 'DEVELOPMENT & TOOLS',
    index: '04',
    description: 'Version control, API testing & peripheral toolchains',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Angular'],
  },
];

export const Scene06Technology: React.FC = () => {
  const [viewMode, setViewMode] = useState<'field' | 'graph' | 'terminal'>('field');

  return (
    <section
      id="tech"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-center border-t border-white/[0.06]"
    >
      <div id="scene-06" className="sr-only">
        Scene 06 Technology
      </div>

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          sceneNumber="06"
          sceneTag="TECHNICAL STACK"
          title="TECHNOLOGY FIELD"
          subtitle="Production-proven frameworks, foundation models, and asynchronous backend systems powering intelligent architectures."
          meta="STACK COMPILATION // PRODUCTION"
        />

        {/* View Switcher Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
            // INSPECTION PERSPECTIVE
          </span>

          <div className="flex items-center gap-2 p-1 rounded-lg border border-white/10 bg-[#06080d]">
            <button
              onClick={() => setViewMode('field')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer ${
                viewMode === 'field'
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>FIELD</span>
            </button>

            <button
              onClick={() => setViewMode('graph')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer ${
                viewMode === 'graph'
                  ? 'bg-cyan-400 text-black font-semibold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>GRAPH</span>
            </button>

            <button
              onClick={() => setViewMode('terminal')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer ${
                viewMode === 'terminal'
                  ? 'bg-slate-700 text-white font-semibold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>CONSOLE</span>
            </button>
          </div>
        </div>

        {/* Dynamic Perspective Content */}
        <div className="pt-10">
          <AnimatePresence mode="wait">
            {viewMode === 'field' && (
              <motion.div
                key="field-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14"
              >
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="space-y-4 pb-6 border-b border-white/[0.06]"
                  >
                    <div className="flex items-baseline justify-between">
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                        {group.category}
                      </h4>
                      <span className="font-mono text-xs text-cyan-400">
                        [{group.index}]
                      </span>
                    </div>

                    <p className="font-sans text-xs text-slate-400">
                      {group.description}
                    </p>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="group px-3.5 py-1.5 rounded-md border border-white/[0.08] hover:border-cyan-500/40 bg-[#06080e] hover:bg-[#0a0f18] font-mono text-xs sm:text-sm text-slate-200 hover:text-cyan-200 transition-all cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {viewMode === 'graph' && (
              <motion.div
                key="graph-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <SkillsConstellation />
              </motion.div>
            )}

            {viewMode === 'terminal' && (
              <motion.div
                key="terminal-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-4 font-mono text-xs text-slate-500 uppercase tracking-widest">
                  // INTERACTIVE SYSTEM CONSOLE — TYPE COMMANDS OR SELECT PRESETS
                </div>
                <Terminal />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
