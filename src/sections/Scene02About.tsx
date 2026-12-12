import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { personalInfo } from '../data/portfolioData';

export const Scene02About: React.FC = () => {
  return (
    <section
      id="identity"
      className="relative min-h-screen w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 flex flex-col justify-center border-t border-white/[0.06]"
    >
      <div id="scene-02" className="sr-only">
        Scene 02 Identity
      </div>

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          sceneNumber="02"
          sceneTag="IDENTITY & MANIFESTO"
          title="WHO I AM"
          meta="CORE DISCIPLINE // INTELLIGENT SYSTEMS"
        />

        {/* Large Editorial Statement */}
        <div className="my-10 sm:my-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1 sm:space-y-2"
          >
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-white tracking-[-0.03em] leading-[1.05]">
              I BUILD SYSTEMS
            </span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-slate-400 tracking-[-0.03em] leading-[1.05]">
              THAT TURN
            </span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-cyan-400 tracking-[-0.03em] leading-[1.05]">
              COMPLEXITY
            </span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-white tracking-[-0.03em] leading-[1.05]">
              INTO CLARITY.
            </span>
          </motion.div>
        </div>

        {/* Supporting Information Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 border-t border-white/[0.08] items-start">
          {/* Left Column: Authentic Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="font-mono text-xs text-cyan-400/90 tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>PRIMARY PROFILE BRIEF</span>
            </div>

            <p className="text-slate-300 font-sans text-lg sm:text-xl font-light leading-relaxed">
              {personalInfo.summary}
            </p>

            <div className="pt-6 font-mono text-xs text-slate-500 space-y-2">
              <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                <span>IDENTITY</span>
                <span className="text-slate-300 font-medium">{personalInfo.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                <span>ROLE</span>
                <span className="text-cyan-300">{personalInfo.role}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                <span>GEOGRAPHIC BASE</span>
                <span className="text-slate-300">{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural Capability Taxonomy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="font-mono text-xs text-slate-500 tracking-widest uppercase mb-6 flex items-center justify-between">
              <span>// CORE CAPABILITY MATRIX</span>
              <span>{personalInfo.coreAreas.length} SPECIALIZED VECTORS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {personalInfo.coreAreas.map((area, idx) => (
                <div
                  key={area}
                  className="group p-4 rounded-lg border border-white/[0.06] bg-[#07090e] hover:border-cyan-500/40 hover:bg-[#0a0f18] transition-all duration-300 flex items-center justify-between"
                >
                  <span className="font-sans text-sm text-slate-200 group-hover:text-cyan-200 transition-colors">
                    {area}
                  </span>
                  <span className="font-mono text-[11px] text-slate-600 group-hover:text-cyan-400 transition-colors">
                    [{idx < 9 ? `0${idx + 1}` : idx + 1}]
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
