import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <div className="relative max-w-4xl mx-auto py-6">
      {/* Central vertical glowing line */}
      <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-cyan-500/50 via-slate-700/50 to-transparent" />

      {/* 2026 Year Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex justify-start sm:justify-center mb-10 pl-1 sm:pl-0"
      >
        <div className="px-4 py-1.5 rounded-full border border-cyan-500/40 bg-[#060b13] text-cyan-300 font-mono text-xs tracking-widest uppercase shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          {experience.year} — PRESENT
        </div>
      </motion.div>

      {/* Main Experience Card */}
      <div className="relative z-10 pl-10 sm:pl-0">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-white/[0.08] hover:border-cyan-500/30 rounded-2xl bg-[#06080e] p-6 sm:p-8 md:p-10 shadow-2xl transition-all"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-5 mb-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
                <Briefcase className="w-3.5 h-3.5" />
                <span>INTERNSHIP // CORE ENGINEERING</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                {experience.role}
              </h3>
              <div className="text-base sm:text-lg font-mono text-cyan-200 mt-0.5">
                {experience.company}
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                {experience.period}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                Trichy, Tamil Nadu
              </span>
            </div>
          </div>

          {/* Key Competency Badges */}
          <div className="mb-6">
            <div className="font-mono text-[11px] text-slate-500 uppercase tracking-widest mb-3">
              PRIMARY ARCHITECTURAL FOCUS
            </div>
            <div className="flex flex-wrap gap-2">
              {experience.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-cyan-950/30 border border-cyan-500/30 text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Verified Responsibilities */}
          <div>
            <div className="font-mono text-[11px] text-slate-500 uppercase tracking-widest mb-3">
              ENGINEERING RESPONSIBILITIES
            </div>
            <ul className="space-y-3">
              {experience.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
