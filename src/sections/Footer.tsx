import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#030406] py-12 px-6 sm:px-12 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-slate-500">
        <div className="flex items-center gap-3">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-300 font-medium">{personalInfo.name}</span>
          <span className="text-slate-700">//</span>
          <span className="text-slate-400">AI ENGINEER</span>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <span className="hidden sm:inline text-slate-500">PORTFOLIO EDITION 2026</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-[11px] text-slate-600 hidden md:inline">
            COORDINATES: [10.7905° N, 78.7047° E]
          </span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/5 hover:border-cyan-500/30 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
