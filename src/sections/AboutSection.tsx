import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, Sparkles, Database, Terminal } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { personalInfo } from '../data/portfolioData';

const ARCHITECTURE_FLOW = [
  {
    title: 'AI AGENTS',
    desc: 'Autonomous multi-step reasoning, cyclic state machines, tool orchestration',
    icon: Sparkles,
  },
  {
    title: 'LLM APPLICATIONS',
    desc: 'Frontier model integration, prompt engineering, structured extraction',
    icon: Cpu,
  },
  {
    title: 'RAG SYSTEMS',
    desc: 'Semantic retrieval, high-dimensional vector stores, grounded generation',
    icon: Database,
  },
  {
    title: 'DOCUMENT INTELLIGENCE',
    desc: 'Complex multi-page layout parsing, classification, Markdown extraction',
    icon: Terminal,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-6 sm:px-8 max-w-6xl mx-auto">
      <SectionHeading
        number="01"
        title="I BUILD INTELLIGENT SYSTEMS."
        subtitle="Specializing in production AI architectures that translate ambiguous enterprise inputs into deterministic, high-fidelity agentic workflows."
      />

      {/* Two-Column Grid: Summary Card + Animated Cascade */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Professional Summary & Core Competency Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#06080e] shadow-xl">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-4">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>CORE PROFILE // SUMMARY</span>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans mb-6">
              {personalInfo.summary}
            </p>

            <div className="pt-6 border-t border-white/[0.06]">
              <span className="font-mono text-xs text-slate-400 tracking-wider uppercase block mb-3">
                Core Focus Areas
              </span>
              <div className="flex flex-wrap gap-2">
                {personalInfo.coreAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Animated Scroll Typography Sequence */}
        <div className="lg:col-span-7 flex flex-col items-center sm:items-start gap-4">
          <div className="w-full">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest block mb-4">
              // ARCHITECTURAL CONTINUUM
            </span>

            <div className="space-y-4 w-full">
              {ARCHITECTURE_FLOW.map((item, index) => {
                const Icon = item.icon;
                const isLast = index === ARCHITECTURE_FLOW.length - 1;

                return (
                  <React.Fragment key={item.title}>
                    <motion.div
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.5, delay: index * 0.12 }}
                      whileHover={{ scale: 1.01, x: 4 }}
                      className="group p-5 sm:p-6 rounded-xl border border-white/[0.08] hover:border-cyan-500/40 bg-[#06080d] hover:bg-[#090e18] transition-all duration-300 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.02] group-hover:border-cyan-500/40 group-hover:bg-cyan-950/20 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xl sm:text-2xl text-white tracking-wide group-hover:text-cyan-200 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs sm:text-sm text-slate-400 font-sans mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-slate-600 group-hover:text-cyan-400 transition-colors hidden sm:inline">
                        0{index + 1}
                      </span>
                    </motion.div>

                    {!isLast && (
                      <div className="flex justify-center sm:justify-start sm:pl-10 py-1">
                        <ArrowDown className="w-4 h-4 text-cyan-500/60 animate-bounce" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
