import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#020306] py-10 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
          <Terminal className="w-4 h-4 text-cyan-500" />
          <span>{personalInfo.name} — AI ENGINEER</span>
          <span className="text-slate-700">•</span>
          <span>INTELLIGENT SYSTEMS</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-xs text-slate-600">
            LOC: {personalInfo.location.toUpperCase()}
          </span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-cyan-300 transition-colors p-2 rounded border border-white/5 hover:border-cyan-500/30 cursor-pointer"
            aria-label="Back to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
