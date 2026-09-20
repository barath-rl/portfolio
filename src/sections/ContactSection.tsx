import React from 'react';
import { Mail, ArrowUpRight, MapPin, Send } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { personalInfo } from '../data/portfolioData';

// Clean inline SVGs for GitHub and LinkedIn for maximum reliability and sharpness
const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-6xl mx-auto border-t border-white/[0.06]">
      <div className="flex flex-col items-start space-y-10">
        {/* Header Tag */}
        <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>SYS_CONNECTION // INITIATE_HANDSHAKE</span>
        </div>

        {/* Large Typography */}
        <div className="space-y-1 sm:space-y-2">
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tight text-white leading-none">
            LET'S BUILD
          </h2>
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tight text-slate-400 leading-none">
            SOMETHING
          </h2>
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tight text-cyan-400 leading-none">
            INTELLIGENT.
          </h2>
        </div>

        {/* Subtext */}
        <p className="max-w-xl text-slate-400 text-base sm:text-lg font-sans leading-relaxed">
          Open to AI engineering collaborations, agentic system design, and production LLM integrations.
        </p>

        {/* Interactive Magnetic Contact Button */}
        <div className="pt-4">
          <MagneticButton href={personalInfo.links.email}>
            <div className="px-8 sm:px-10 py-4 sm:py-5 rounded-xl bg-cyan-400 text-black font-display font-bold text-base sm:text-lg flex items-center gap-3 shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] hover:bg-cyan-300 transition-all cursor-pointer">
              <Send className="w-5 h-5 text-black" />
              <span>TRANSMIT INQUIRY</span>
            </div>
          </MagneticButton>
        </div>

        {/* Links & Verified Channels */}
        <div className="w-full pt-12 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Email */}
          <a
            href={personalInfo.links.email}
            className="group p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-white/[0.03] group-hover:bg-cyan-950/30 text-slate-400 group-hover:text-cyan-400 transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-500 block uppercase">
                  Email Channel
                </span>
                <span className="font-mono text-xs sm:text-sm text-slate-200 group-hover:text-cyan-300 transition-colors">
                  barathrl.ai@gmail.com
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
          </a>

          {/* LinkedIn */}
          <a
            href={personalInfo.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-white/[0.03] group-hover:bg-cyan-950/30 text-slate-400 group-hover:text-cyan-400 transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-500 block uppercase">
                  Professional Network
                </span>
                <span className="font-mono text-xs sm:text-sm text-slate-200 group-hover:text-cyan-300 transition-colors">
                  linkedin.com/in/barath-rl
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
          </a>

          {/* GitHub */}
          <a
            href={personalInfo.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl border border-white/[0.08] bg-[#06080d] hover:border-cyan-500/40 transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-white/[0.03] group-hover:bg-cyan-950/30 text-slate-400 group-hover:text-cyan-400 transition-colors">
                <GithubIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-500 block uppercase">
                  Code Repositories
                </span>
                <span className="font-mono text-xs sm:text-sm text-slate-200 group-hover:text-cyan-300 transition-colors">
                  github.com/barath-rl
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
          </a>
        </div>

        {/* Location Footer Badge */}
        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 pt-4">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          <span>LOCATION: {personalInfo.location}</span>
        </div>
      </div>
    </section>
  );
};
